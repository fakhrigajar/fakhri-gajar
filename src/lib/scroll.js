// The page scrolls smoothly (scroll-behavior on <html>). Route changes should jump instead.
export function scrollInstantly(scroll) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  scroll();
  root.style.scrollBehavior = previous;
}
