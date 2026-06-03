// Global server-side error capturing helper for SSR request handshakes
let lastError: Error | null = null;

if (typeof window === "undefined") {
  process.on("unhandledRejection", (reason) => {
    lastError = reason instanceof Error ? reason : new Error(String(reason));
  });
  process.on("uncaughtException", (error) => {
    lastError = error;
  });
}

// Retrieves the last captured runtime error and resets the buffer
export function consumeLastCapturedError(): Error | null {
  const err = lastError;
  lastError = null;
  return err;
}
