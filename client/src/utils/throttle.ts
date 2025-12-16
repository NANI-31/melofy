export function throttle<Args extends unknown[]>(
  fn: (...args: Args) => void,
  limit = 300
) {
  let inThrottle: boolean;

  return (...args: Args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
