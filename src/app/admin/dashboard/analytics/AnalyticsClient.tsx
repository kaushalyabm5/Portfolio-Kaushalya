
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Users,
  Eye,
  MousePointerClick,
  RefreshCw,
  Globe2,
  FileText,
  ChartNoAxesCombined,
  ArrowUpRight,
  Radio,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

type AnalyticsItem = {
  dimension: string;
  value: number;
};

type AnalyticsData = {
  success: boolean;
  period: string;
  overview: {
    totalUsers: number;
    activeUsers: number;
    pageViews: number;
    sessions: number;
  };
  dailyVisitors: AnalyticsItem[];
  topPages: AnalyticsItem[];
  countries: AnalyticsItem[];
  trafficSources: AnalyticsItem[];
};

const statCards = [
  {
    key: "totalUsers",
    title: "Total Users",
    description: "Unique visitors during this period",
    icon: Users,
  },
  {
    key: "activeUsers",
    title: "Active Users",
    description: "Users who engaged with your website",
    icon: Activity,
  },
  {
    key: "pageViews",
    title: "Page Views",
    description: "Total pages viewed",
    icon: Eye,
  },
  {
    key: "sessions",
    title: "Sessions",
    description: "Total website sessions",
    icon: MousePointerClick,
  },
] as const;

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#202326] via-[#111315] to-[#08090a] p-6 shadow-[0_15px_45px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.13)] transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_20px_55px_rgba(0,0,0,0.7),0_0_25px_rgba(255,255,255,0.045)]">
      <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/[0.07] blur-[65px]" />

      <div className="relative flex items-center justify-between">
        <p className="text-xs font-medium tracking-wide text-white/45">
          {title}
        </p>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-white/20 via-white/[0.06] to-transparent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_5px_15px_rgba(0,0,0,0.4)]">
          <Icon size={19} strokeWidth={1.6} />
        </div>
      </div>

      <div className="relative mt-8">
        <p className="bg-gradient-to-b from-white via-[#d6d6d6] to-[#777] bg-clip-text text-4xl font-semibold tracking-tight text-transparent">
          {value.toLocaleString()}
        </p>

        <p className="mt-2 text-[11px] text-white/35">
          {description}
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
}

function DataList({
  title,
  subtitle,
  items,
  icon: Icon,
  emptyText,
}: {
  title: string;
  subtitle: string;
  items: AnalyticsItem[];
  icon: React.ElementType;
  emptyText: string;
}) {
  const maxValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <section className="overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#191c1f] via-[#0e1012] to-[#08090a] shadow-[0_20px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)]">
      <div className="border-b border-white/[0.09] px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-white/75">
            <Icon size={16} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white/90">
              {title}
            </h2>
            <p className="mt-1 text-[10px] text-white/35">
              {subtitle}
            </p>
          </div>
        </div>
      </div>

      {items.length > 0 ? (
        <div className="divide-y divide-white/[0.06] px-6">
          {items.map((item, index) => (
            <div key={`${item.dimension}-${index}`} className="py-4">
              <div className="mb-2 flex items-center justify-between gap-4">
                <p className="min-w-0 truncate text-xs text-white/75">
                  {item.dimension || "Not specified"}
                </p>

                <span className="shrink-0 text-xs font-medium tabular-nums text-white/90">
                  {item.value.toLocaleString()}
                </span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#777] via-[#d6d6d6] to-white transition-all duration-700"
                  style={{
                    width: `${(item.value / maxValue) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="px-6 py-12 text-center">
          <p className="text-xs text-white/35">{emptyText}</p>
        </div>
      )}
    </section>
  );
}

export default function AnalyticsClient() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/analytics", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to load analytics");
      }

      setData(result);
    } catch (err) {
      console.error("Analytics dashboard error:", err);
      setError("Unable to load analytics data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const chartData = (data?.dailyVisitors ?? []).map((item) => ({
    date:
      item.dimension.length === 8
        ? `${item.dimension.slice(4, 6)}/${item.dimension.slice(6, 8)}`
        : item.dimension,
    visitors: item.value,
  }));

  return (
    <div className="mx-auto max-w-[1500px]">
      {/* Heading */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/70" />
            <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-white/50">
              Performance Intelligence
            </p>
          </div>

          <h1 className="bg-gradient-to-b from-white via-[#dedede] to-[#777] bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl">
            Website Analytics
          </h1>

          <p className="mt-3 text-xs text-white/40 sm:text-sm">
            Monitor your portfolio traffic and visitor activity.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchAnalytics}
          disabled={loading}
          className="group flex items-center gap-3 rounded-xl border border-white/25 bg-gradient-to-b from-[#f1f1f1] via-[#b8b8b8] to-[#777] px-5 py-3 text-xs font-semibold text-black shadow-[0_5px_20px_rgba(255,255,255,0.09),inset_0_1px_0_white] transition hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,255,255,0.16)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={15}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Data
          <ArrowUpRight size={14} />
        </button>
      </div>

      {/* Status */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.09] bg-gradient-to-r from-white/[0.07] via-white/[0.025] to-transparent px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07]">
            <Radio size={16} className="text-white/80" />
          </div>

          <div>
            <p className="text-xs font-medium text-white/85">
              Google Analytics 4
            </p>
            <p className="mt-1 text-[10px] text-white/35">
              {data ? `Reporting period: ${data.period}` : "Connecting to analytics service..."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-white/50">
          <span className={`h-1.5 w-1.5 rounded-full ${data ? "bg-[#d7e0e8] shadow-[0_0_8px_rgba(255,255,255,0.7)]" : "bg-white/30"}`} />
          {data ? "Analytics Connected" : "Awaiting Data"}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-7 rounded-xl border border-red-400/20 bg-red-400/[0.06] px-5 py-4 text-xs text-red-200">
          {error}
          <button
            type="button"
            onClick={fetchAnalytics}
            className="ml-3 underline underline-offset-4"
          >
            Try again
          </button>
        </div>
      )}

      {/* Metrics */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <MetricCard
            key={card.key}
            title={card.title}
            value={data?.overview[card.key] ?? 0}
            description={card.description}
            icon={card.icon}
          />
        ))}
      </section>

      {/* Daily visitors */}
      <section className="mt-9 overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#191c1f] via-[#0e1012] to-[#08090a] shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.09] px-6 py-6 sm:px-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-5 w-[2px] bg-gradient-to-b from-white to-white/20" />
              <h2 className="text-sm font-semibold tracking-wide text-white/90">
                Daily Visitors
              </h2>
            </div>

            <p className="mt-2 text-[10px] text-white/35">
              Visitor activity over the last 30 days
            </p>
          </div>

          <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-wider text-white/65">
            Last 30 Days
          </span>
        </div>

        <div className="h-[300px] px-3 py-6 sm:px-6">
          {loading && !data ? (
            <div className="flex h-full items-center justify-center text-xs text-white/35">
              Loading visitor activity...
            </div>
          ) : chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="visitorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e5e7eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#e5e7eb" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="rgba(255,255,255,0.07)"
                  strokeDasharray="4 5"
                  vertical={false}
                />

                <XAxis
                  dataKey="date"
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={35}
                />

                <Tooltip
                  contentStyle={{
                    background: "#111315",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: "11px",
                  }}
                  labelStyle={{ color: "#aaa" }}
                />

                <Area
                  type="monotone"
                  dataKey="visitors"
                  name="Visitors"
                  stroke="#e5e7eb"
                  strokeWidth={2}
                  fill="url(#visitorGradient)"
                  activeDot={{ r: 5, fill: "#fff", stroke: "#777" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-white/35">
              No visitor activity available yet.
            </div>
          )}
        </div>
      </section>

      {/* Detailed reports */}
      <section className="mt-9 grid gap-5 xl:grid-cols-2">
        <DataList
          title="Top Pages"
          subtitle="Most viewed pages on your website"
          items={data?.topPages ?? []}
          icon={FileText}
          emptyText="No page data available yet."
        />

        <DataList
          title="Top Countries"
          subtitle="Visitor locations by active users"
          items={data?.countries ?? []}
          icon={Globe2}
          emptyText="No country data available yet."
        />

        <DataList
          title="Traffic Sources"
          subtitle="Where your visitors come from"
          items={data?.trafficSources ?? []}
          icon={ChartNoAxesCombined}
          emptyText="No traffic source data available yet."
        />
      </section>

      {/* Footer */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
        <p className="text-[9px] uppercase tracking-[0.2em] text-white/25">
          KAUSHALYA / ANALYTICS
        </p>

        <p className="text-[9px] text-white/25">
          Powered by Google Analytics 4
        </p>
      </footer>
    </div>
  );
}
