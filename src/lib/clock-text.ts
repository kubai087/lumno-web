/** The time as the extension's clock shows it: 24 hours, two digits each. */
export const clockText = (now = new Date()) =>
  [now.getHours(), now.getMinutes()].map((part) => String(part).padStart(2, "0")).join(":");
