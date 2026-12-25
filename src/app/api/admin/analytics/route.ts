
import { NextResponse } from "next/server";
import { getGoogleAnalyticsClient } from "@/lib/google-analytics";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";



function getRows(response: any) {
  return (response.rows ?? []).map((row: any) => ({
    dimension: row.dimensionValues?.[0]?.value ?? "",
    value: Number(row.metricValues?.[0]?.value ?? 0),
  }));
}

export async function GET() {
  try {
    // 1. Verify logged-in user
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Verify admin role
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    // 3. Get GA4 Property ID
    const propertyId = process.env.GOOGLE_ANALYTICS_PROPERTY_ID;

    if (!propertyId) {
      throw new Error("Google Analytics Property ID is missing");
    }

    const analyticsClient = getGoogleAnalyticsClient();

    const property = `properties/${propertyId}`;

    // 4. Fetch all analytics reports
    const [
      overview,
      daily,
      pages,
      countries,
      sources,
    ] = await Promise.all([
      analyticsClient.runReport({
        property,
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        metrics: [
          { name: "totalUsers" },
          { name: "activeUsers" },
          { name: "screenPageViews" },
          { name: "sessions" },
        ],
      }),

      analyticsClient.runReport({
        property,
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        dimensions: [{ name: "date" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ dimension: { dimensionName: "date" } }],
      }),

      analyticsClient.runReport({
        property,
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        dimensions: [{ name: "pagePath" }],
        metrics: [{ name: "screenPageViews" }],
        orderBys: [
          { metric: { metricName: "screenPageViews" }, desc: true },
        ],
        limit: 10,
      }),

      analyticsClient.runReport({
        property,
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        dimensions: [{ name: "country" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [
          { metric: { metricName: "activeUsers" }, desc: true },
        ],
        limit: 10,
      }),

      analyticsClient.runReport({
        property,
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        dimensions: [{ name: "sessionSourceMedium" }],
        metrics: [{ name: "sessions" }],
        orderBys: [
          { metric: { metricName: "sessions" }, desc: true },
        ],
        limit: 10,
      }),
    ]);

    // 5. Return dashboard data
    const overviewValues =
      overview[0].rows?.[0]?.metricValues ?? [];

    return NextResponse.json({
      success: true,
      period: "Last 30 days",

      overview: {
        totalUsers: Number(overviewValues[0]?.value ?? 0),
        activeUsers: Number(overviewValues[1]?.value ?? 0),
        pageViews: Number(overviewValues[2]?.value ?? 0),
        sessions: Number(overviewValues[3]?.value ?? 0),
      },

      dailyVisitors: getRows(daily[0]),
      topPages: getRows(pages[0]),
      countries: getRows(countries[0]),
      trafficSources: getRows(sources[0]),
    });
  } catch (error) {
    console.error("Analytics API Error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve analytics data" },
      { status: 500 }
    );
  }
}
