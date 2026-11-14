import { C as useRouter, S as useNavigate, m as useRouterState, p as useCanGoBack, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as MessageCircle, b as House, n as User, s as Star, t as Users, w as ChevronLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-DBxt67Qd.js
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	{
		to: "/",
		label: "Home",
		icon: House,
		match: (p) => p === "/"
	},
	{
		to: "/messages",
		label: "Messages",
		icon: MessageCircle,
		match: (p) => p.startsWith("/messages")
	},
	{
		to: "/community",
		label: "Community",
		icon: Users,
		match: (p) => p.startsWith("/community")
	},
	{
		to: "/profile",
		label: "Profile",
		icon: User,
		match: (p) => p.startsWith("/profile")
	}
];
function Screen({ children, nav = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "stage",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "phone",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: nav ? "scroll with-nav" : "scroll",
					children
				}),
				nav ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {}) : null
			]
		})
	});
}
function TopBar() {
	const router = useRouter();
	const navigate = useNavigate();
	const canGoBack = useCanGoBack();
	const path = useRouterState({ select: (s) => s.location.pathname });
	const onProvider = /^\/tools\/(provider|provider-dash|provider-account|provider-practice|outreach|case|soap|peer-dash|ride-review|admission-review)$/.test(path);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "topbar",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Back",
			disabled: !canGoBack && path === "/",
			onClick: () => {
				if (canGoBack) router.history.back();
				else if (path !== "/") navigate({ to: "/" });
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 22 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/tools/$page",
			params: { page: "provider" },
			"aria-label": "Provider console",
			"data-active": onProvider ? "true" : "false",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
				size: 18,
				fill: onProvider ? "currentColor" : "none"
			})
		})]
	});
}
function BottomNav() {
	const path = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "nav",
		"aria-label": "Primary",
		children: TABS.map((tab) => {
			const Icon = tab.icon;
			const active = tab.match(path);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: tab.to,
				"data-active": active ? "true" : "false",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					size: 22,
					strokeWidth: active ? 2.4 : 1.8
				}), tab.label]
			}, tab.to);
		})
	});
}
function Back({ to, label = "Back" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "inline-flex items-center gap-1 text-sm font-semibold text-teal",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 18 }), label]
	});
}
//#endregion
export { Screen as n, Back as t };
