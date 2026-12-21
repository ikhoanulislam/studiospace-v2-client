"use client";

import { useMemo } from "react";
import {
  CalendarDays,
  Wallet,
  Clock,
  CheckCircle2
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

type Booking = {
  _id: string;
  bookingDate: string;
  price: number;
  status: string;
  studioId: string;
  studioName: string;
};

const colors = ["#10b981", "#f59e0b", "#ec4899"];

export default function BookingAnalytics({
  bookings,
  variant = "customer"
}: {
  bookings: Booking[];
  variant?: "customer" | "host";
}) {

  const analytics = useMemo(() => {

    const confirmed = bookings.filter(
      b => b.status === "confirmed"
    );

    const pending = bookings.filter(
      b => b.status === "pending"
    );

    const cancelled = bookings.filter(
      b => b.status === "cancelled"
    );

    const confirmedValue = confirmed.reduce(
      (total, booking) => {
        const price = Number(booking.price);

        return total + (
          Number.isFinite(price) && price >= 0
            ? price
            : 0
        );
      },
      0
    );

    const monthly = new Map<string, number>();

    bookings.forEach(booking => {

      const month = booking.bookingDate?.match(
        /^\d{4}-(0[1-9]|1[0-2])/
      )?.[0];

      if (month) {
        monthly.set(
          month,
          (monthly.get(month) || 0) + 1
        );
      }
    });

    const trend = Array.from(monthly.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, count]) => ({
        month,
        bookings: count
      }));

    return {
      total: bookings.length,
      confirmed: confirmed.length,
      pending: pending.length,
      cancelled: cancelled.length,
      confirmedValue,
      trend,
      distribution: [
        { name: "Confirmed", value: confirmed.length },
        { name: "Pending", value: pending.length },
        { name: "Cancelled", value: cancelled.length }
      ]
    };

  }, [bookings]);

  const cards = [
    {
      label: "Total bookings",
      value: analytics.total,
      icon: CalendarDays,
      color: "#8b5cf6"
    },
    {
      label: "Confirmed booking value",
      value: analytics.confirmedValue.toLocaleString("en-BD"),
      icon: Wallet,
      color: "#10b981"
    },
    {
      label: "Pending bookings",
      value: analytics.pending,
      icon: Clock,
      color: "#f59e0b"
    },
    {
      label: "Confirmed bookings",
      value: analytics.confirmed,
      icon: CheckCircle2,
      color: "#06b6d4"
    }
  ];

  return (
    <section className="ss-analytics">

      <div className="ss-analytics-heading">
        <p>LIVE BOOKING INSIGHTS</p>

        <h2>
          {variant === "host"
            ? "Business performance"
            : "Your booking activity"}
        </h2>

        <span>
          Based on your current booking records.
        </span>
      </div>

      <div className="ss-analytics-grid">

        {cards.map(card => {
          const Icon = card.icon;

          return (
            <article
              key={card.label}
              className="ss-analytics-card"
            >
              <div
                className="ss-analytics-icon"
                style={{
                  color: card.color,
                  backgroundColor: `${card.color}18`
                }}
              >
                <Icon size={24} />
              </div>

              <p>{card.label}</p>
              <strong>{card.value}</strong>
            </article>
          );
        })}

      </div>

      <p className="ss-analytics-note">
        Confirmed booking value is not verified payment
        revenue. Currency is not specified in the booking
        records.
      </p>

      {bookings.length > 0 ? (

        <div className="ss-chart-grid">

          <article className="ss-chart-card">

            <h3>Monthly reservations</h3>
            <p>Bookings grouped by reservation month</p>

            {analytics.trend.length > 0 ? (
              <div className="ss-chart-area">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.trend}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#88888830"
                    />

                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11 }}
                    />

                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 11 }}
                    />

                    <Tooltip />

                    <Area
                      type="monotone"
                      dataKey="bookings"
                      name="Reservations"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      fill="#8b5cf6"
                      fillOpacity={0.18}
                      isAnimationActive={false}
                    />

                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p>No valid reservation dates available.</p>
            )}

          </article>

          <article className="ss-chart-card">

            <h3>Booking status</h3>
            <p>Current reservation distribution</p>

            <div className="ss-chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>

                  <Pie
                    data={analytics.distribution}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={3}
                    isAnimationActive={false}
                  >
                    {analytics.distribution.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={colors[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />

                </PieChart>
              </ResponsiveContainer>
            </div>

            <p>
              Confirmed: {analytics.confirmed} |
              Pending: {analytics.pending} |
              Cancelled: {analytics.cancelled}
            </p>

          </article>

        </div>

      ) : (

        <div className="ss-analytics-empty">
          <CalendarDays size={40} />
          <h3>No booking activity yet</h3>
          <p>Analytics will appear when bookings are available.</p>
        </div>

      )}

    </section>
  );
}
