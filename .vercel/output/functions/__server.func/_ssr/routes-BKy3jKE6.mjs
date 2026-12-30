import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BKy3jKE6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HOLDS = [
	"তোমাকে মাথা নত করতে দিবো না।",
	"প্রতিদিন নতুন করে তোমাকে শিখব।",
	"তোমার আনন্দ আগলে রাখব।"
];
var BENGALI_DIGITS = [
	"০",
	"১",
	"২",
	"৩",
	"৪",
	"৫",
	"৬",
	"৭",
	"৮",
	"৯"
];
function toBengaliNumber(value) {
	return String(value).replace(/[0-9]/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}
function LetterPage() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const headingRef = (0, import_react.useRef)(null);
	function openLetter() {
		setOpen(true);
		window.setTimeout(() => {
			headingRef.current?.focus();
		}, 40);
	}
	if (!open) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "opening-page letter-rise relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-10 font-bengali",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "opening-glow",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 flex flex-col items-center text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "opening-name text-balance text-paper",
					children: "প্রিয় ঈশ্বরী"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "opening-portrait mt-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/lokkhi.jpeg",
						alt: "লক্ষ্মী"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "opening-heart mt-5",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "♡" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: openLetter,
					className: "opening-button mt-10 min-h-12 rounded-full px-8 text-base text-ink transition-transform duration-150 ease-out active:scale-[0.96]",
					children: "শোনো"
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 py-10 font-bengali sm:px-6 sm:py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "letter-sheet letter-rise relative rounded-sheet px-6 py-10 text-ink shadow-sheet sm:px-10 sm:py-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mute",
					children: "প্রিয় লক্ষ্মী"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					ref: headingRef,
					tabIndex: -1,
					className: "mt-3 text-5xl leading-tight font-medium text-balance outline-none sm:text-6xl",
					children: "জানো পূর্ণা,"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5 text-lg leading-loose text-pretty",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "তুমি যখন শুনতে চাইলে ওইদিন — আমার প্রিয় ফুল কী?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
							className: "letter-memory",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "letter-memory-frame",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/lokkhi.jpeg",
									alt: "লক্ষ্মী"
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমি না অনেক ভাবলাম। মানুষ প্রিয় ফুল কোনটাকে বলে? যেটা দেখলে তার মন ভালো হয়। যেটা কেউ তাকে দিলে তার আনন্দ হয়। যে ফুলের গন্ধে তার পৃথিবীর চারপাশটা কিছু মুহূর্তের জন্য হলেও অন্যরকম লাগে। যেটা অন্য সব ফুল থেকে আলাদা — অনুভূতিটা আলাদা।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমি যখনই ভাবলাম কোন ফুলটা দেখলে আমার আনন্দ হয়… গাছভর্তি কৃষ্ণচূড়া, জারুল, কিংবা বাগানবিলাস। তার চেয়ে আগে ভেসে ওঠে তোমার মুখ। চোখে। বুকে। আমার আনন্দ হয়।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "যখন প্রিয় ঘ্রাণের কথা ভাবি, বুকের ভেতর তোমার ঘ্রাণের তৃষ্ণা পাই।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমি তোমার বাইরে গিয়ে আর ভাবতে পারি না। একের পর এক তুমি, তোমার স্মৃতি, আর তোমার প্রতি মুগ্ধতা ভেসে আসতে থাকে। আমি মন্ত্রমুগ্ধ হই।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "তুমি যখন আমাকে জিজ্ঞেস করলে, “তুমি কোন ফুল?” — আমার চোখে ভাসলো শুধু তুমি। আর রঙের কথা ভাবতে গিয়ে দেখলাম সাজানো বিস্তীর্ণ এক মাঠ। কত রঙের ফুল, বাহারি তার রং, আর প্রজাপতি। কোথাও কোথাও ঠায় দাঁড়িয়ে জারুল, কৃষ্ণচূড়া, আর চেরি ব্লসম।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমার কাছে পৃথিবীর সবচেয়ে সুন্দর তুমি, লক্ষ্মী। প্রিয় তুমি। যার উপস্থিতিতে, অনুপস্থিতিতেও, আমার সবটা জুড়ে শুধু মুগ্ধতা থাকে।" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "mt-8 border-l-2 border-rose pl-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl leading-loose text-ink",
						children: "তুমি শতরূপা। তুমি শ্রেষ্ঠা। অনন্ত তোমার মুগ্ধতা।"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5 text-lg leading-loose text-pretty",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "লক্ষ্মী, আমি তোমার ভালোবাসা বুঝি। তোমার মায়া, তোমার অভিমান — সবকিছু আমার জানতে ইচ্ছে করে। তুমি বললে, আমার কাছে ওটুকুও আশীর্বাদ। পূর্ণতা। তোমার ভালোবাসা।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "প্রিয় লক্ষ্মী, তুমি তো আমাকে অলি বলে ডাকো। তোমার জবাফুল বলো। আমি যখন বলি, আমি তোমার কাছে পৌঁছতে পারছি না — এর মানে এই নয় যে তুমি আমাকে দূরে সরিয়ে দিচ্ছো।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-2xl leading-loose font-medium",
							children: "ওটা আমার আবদার। আমাকে আরো কাছে নাও। হাতটা আরো শক্ত করে ধরো। আরো অধিকার নিয়ে, তোমার করে নাও।"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5 border-t border-ink/10 pt-8 text-lg leading-loose text-pretty",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "লক্ষ্মী, আমার কাছে সবচেয়ে বড় তোমার খুশি। তোমার আত্মসম্মান। তোমার গর্ব। তোমার ভালোবাসা।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমার সবচেয়ে বড় ভয় — জীবনে তোমাকে আঘাত করা। তোমাকে কষ্ট দেওয়া।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "তোমার অথর্ব অলি আমি। ভয়ে ভয়ে সেই আঘাতটাই করে ফেলি।" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5 text-lg leading-loose text-pretty",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমি না প্রতিদিন নতুন করে তোমাকে, তোমার ভালোবাসাকে আবিষ্কার করি। মুগ্ধ হই।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমার আরো বেশি করে তোমাকে শিখতে ইচ্ছে করে।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমি মুগ্ধ হই… একটা মানুষ কী করে এত সূক্ষ্ম করে জীবনের সবকিছু বোধ করতে পারে, ভালোবাসতে পারে, আবেগ আর মায়ায় জড়াতে পারে।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "লক্ষ্মী… আমি তোমাকে ঠিক করে বলতে পারি না। কিন্তু আমার তোমার কাছে নিঃশর্ত ক্ষমা চাইতে ইচ্ছে করে। আবার সাথে অধিকার নিয়ে বলতেও ইচ্ছে করে —" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
					className: "mt-8 border-l-2 border-rose pl-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-mute",
						children: "প্রিয় দেবী,"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-2xl leading-loose",
						children: "আমি তো তোমারই। তুমি আমাকে সুযোগ দাও। আমি আর তোমাকে আঘাত পেতে দিবো না। আমি আগলে রাখবো তোমাকে, তোমার আনন্দ।"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-8 space-y-4",
					children: HOLDS.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "grid grid-cols-[2.75rem_1fr] gap-2 text-lg leading-loose",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-rose tabular-nums",
							children: toBengaliNumber(index + 1).padStart(2, "০")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: line })]
					}, line))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5 text-lg leading-loose text-pretty",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "সাথে থাকে অনুতাপ, কষ্ট, আর ভয়।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "অনুতাপ আর কষ্টটা — নিজের ভালোবাসাকে আগলে রাখতে না পারার থেকে।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আর ভয়টা… আমার দেবীর মনে কষ্ট রেখে, দূরে সরে যাওয়ার।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-2xl leading-loose font-medium",
							children: "আমাকে ক্ষমা করে দিবা, লক্ষ্মী?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "আমি তোমাকে ভালোবাসি, লক্ষ্মী। ভালোবাসি তোমার পূর্ণ অস্তিত্ব, তোমার সব অনুভূতি আর প্রকাশ।" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-2xl leading-loose font-medium",
							children: "আমাকে এভাবেই ভালোবাসবা, লক্ষ্মী? আমাকে তোমাকে ভালোবাসতে দিবা, পূর্ণা, আমৃত্যু?"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "চিঠিটা বন্ধ করো",
					onClick: () => {
						setOpen(false);
						window.scrollTo({ top: 0 });
					},
					className: "mt-10 min-h-11 text-base text-mute underline decoration-ink/20 underline-offset-4",
					children: "তোমাকে ভালোবাসি, আমার ঈশ্বরী"
				})
			]
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPage, {});
}
export { Home as component };
