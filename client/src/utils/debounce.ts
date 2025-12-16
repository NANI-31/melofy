export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  delay = 300
) {
  let timer: number;

  return (...args: Args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
