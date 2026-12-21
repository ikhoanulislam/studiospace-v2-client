"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Calculator,
  Clock3,
  ShieldCheck,
  Info
} from "lucide-react";

type Props = {
  hourlyRate: number;
  hours: number;
  securityDeposit?: number;
  serviceFeePercent?: number;
  currency?: string;
};

export default function BookingPriceSummary({
  hourlyRate,
  hours,
  securityDeposit = 0,
  serviceFeePercent = 0,
  currency = "USD"
}: Props) {

  const reduced = useReducedMotion();

  const valid = [
    hourlyRate,
    hours,
    securityDeposit,
    serviceFeePercent
  ].every(Number.isFinite)
    && hourlyRate >= 0
    && hours > 0
    && securityDeposit >= 0
    && serviceFeePercent >= 0;

  if (!valid) {
    return (
      <p role="alert" className="text-sm text-red-600">
        Please select a valid reservation duration.
      </p>
    );
  }

  const rental = Math.round(hourlyRate * hours * 100) / 100;

  const serviceFee =
    Math.round(rental * serviceFeePercent) / 100;

  const total =
    Math.round((rental + serviceFee + securityDeposit) * 100) / 100;

  const money = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency
    }).format(amount);

  return (
    <motion.div
      className="ss-booking-summary"
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
    >

      <div className="ss-booking-summary-heading">

        <Calculator size={22} />

        <h3>Price breakdown</h3>

      </div>

      <div className="ss-booking-line">

        <span>
          <Clock3 size={16} />
          {money(hourlyRate)} x {hours} hours
        </span>

        <strong>{money(rental)}</strong>

      </div>

      {serviceFee > 0 && (
        <div className="ss-booking-line">
          <span>Service fee</span>
          <strong>{money(serviceFee)}</strong>
        </div>
      )}

      {securityDeposit > 0 && (
        <div className="ss-booking-line">
          <span>Security deposit</span>
          <strong>{money(securityDeposit)}</strong>
        </div>
      )}

      <div className="ss-booking-total">

        <div>
          <p>Estimated total</p>
          <small>Before final server verification</small>
        </div>

        <strong>{money(total)}</strong>

      </div>

      <div className="ss-booking-note">
        <Info size={17} />

        <p>
          Final pricing and availability must be
          verified before payment.
        </p>
      </div>

      <div className="ss-booking-security">
        <ShieldCheck size={18} />
        Review your reservation before checkout.
      </div>

    </motion.div>
  );
}
