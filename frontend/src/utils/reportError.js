import * as Sentry from "@sentry/react";

/**
 * Captures an exception or message with optional context
 * @param {Error|string} error - The error or message to report
 * @param {'email' | 'google' | string} method - Auth method or context
 * @param {Object} [extra] - Any extra data (e.g., email)
 */
export const reportError = (error, method = "unknown", extra = {}) => {
  if (error instanceof Error) {
    Sentry.captureException(error, {
      tags: { method },
      extra,
    });
  } else {
    Sentry.captureMessage(error, {
      level: "warning",
      tags: { method },
      extra,
    });
  }
};
