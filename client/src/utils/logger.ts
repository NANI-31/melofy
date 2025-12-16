const isDev = import.meta.env.DEV;

export const logger = {
  log: (...args: unknown[]) => {
    if (isDev) console.log("[LOG]", ...args);
  },

  warn: (...args: unknown[]) => {
    if (isDev) console.warn("[WARN]", ...args);
  },

  error: (...args: unknown[]) => {
    if (isDev) console.error("[ERROR]", ...args);
  },
};
