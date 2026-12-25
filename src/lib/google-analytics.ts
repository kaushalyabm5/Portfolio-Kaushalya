
import "server-only";

import { BetaAnalyticsDataClient } from "@google-analytics/data";

let analyticsClient: BetaAnalyticsDataClient | null = null;

export function getGoogleAnalyticsClient() {
  if (analyticsClient) {
    return analyticsClient;
  }

  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  // Use Vercel Environment Variables when available
  if (clientEmail && privateKey) {
    analyticsClient = new BetaAnalyticsDataClient({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey.replace(/\\n/g, "\n"),
      },
    });

    return analyticsClient;
  }

  // Prevent incomplete credentials from silently falling back
  if (clientEmail || privateKey) {
    throw new Error(
      "Google Analytics credentials are incomplete."
    );
  }

  // Local development fallback:
  // Uses GOOGLE_APPLICATION_CREDENTIALS
  analyticsClient = new BetaAnalyticsDataClient();

  return analyticsClient;
}
