/** Dial or text without navigating this page away. A normal tel: link replaces the app inside the preview. */
export function openPhoneLink(href: string) {
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.setAttribute("aria-hidden", "true");
  frame.src = href;
  document.body.appendChild(frame);
  window.setTimeout(() => frame.remove(), 1500);
}
