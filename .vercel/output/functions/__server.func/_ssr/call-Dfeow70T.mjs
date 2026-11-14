//#region node_modules/.nitro/vite/services/ssr/assets/call-Dfeow70T.js
/** Dial or text without navigating this page away. A normal tel: link replaces the app inside the preview. */
function openPhoneLink(href) {
	const frame = document.createElement("iframe");
	frame.hidden = true;
	frame.setAttribute("aria-hidden", "true");
	frame.src = href;
	document.body.appendChild(frame);
	window.setTimeout(() => frame.remove(), 1500);
}
//#endregion
export { openPhoneLink as t };
