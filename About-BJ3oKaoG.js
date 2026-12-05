import "./rolldown-runtime-DpEnGzO4.js";
import { $ as SiKofi, A as require_jsx_runtime, At as require_react, m as IoSparklesSharp, st as BsBoxArrowUpRight } from "./vendor-DRZtk3Q_.js";
import { l as ExternalLink } from "./index--gcv7l4U.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var Example = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "card mb-4",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "card-body",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "mb-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children })
		})
	})
});
var Attr = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
	className: "text-primary font-weight-bolder",
	children
});
var Term = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
	className: "text-dark font-weight-bolder",
	children
});
var SearchHelp = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "row",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "col-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				id: "searching",
				className: "mb-4",
				children: "Advanced Searching"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4",
				children: [
					"Generally, a search query will search across all indexed attributes of a sticker pack. These attributes are ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "title" }),
					", ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "author" }),
					", and ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "tags" }),
					". It is also possible to perform a more targeted query that only searches on a specific attribute of a sticker pack. For instance, to search on just the ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "author" }),
					" attribute with the query ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, { children: "Sindre" }),
					":"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Example, { children: "author:Sindre" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4",
				children: [
					"A search may be further refined by providing additional attribute clauses, each separated by a space. For example, to search for all packs whose ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "author" }),
					" contains the term ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, { children: "Sindre" }),
					" and that have a ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "tag" }),
					" containing the term ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, { children: "awesome" }),
					":"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Example, { children: "author:Sindre tag:awesome" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4",
				children: "If a search term contains spaces, it should be bracketed by double quotes:"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Example, { children: "author:\"Sindre is a horse\" tag:awesome" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4",
				children: [
					"It is also possible to mix general search terms and attribute clauses. The following query will search for all packs whose ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "author" }),
					" contains the term ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, { children: "Sindre" }),
					", and which have a tag containing the term ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, { children: "awesome" }),
					", and which contain the term ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, { children: "unicorn" }),
					" in ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "any" }),
					" attribute:"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Example, { children: "author:Sindre tag:awesome unicorn" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4",
				children: [
					"Finally, you can filter by metadata. Supported metadata are ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "nsfw" }),
					", ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "original" }),
					" and ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Attr, { children: "animated" }),
					". For example, to search for all animated pack not-NSFW:"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Example, { children: "nsfw:false animated:true" })
		]
	})
});
var TermsOfService = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "row",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "col-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				id: "terms-of-service",
				className: "mb-4",
				children: "Terms of Service"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "signalstickers.org" }),
				" is provided \"as is\". We try the best we can to keep it up and running, but we are volunteers, and we rely on third-parties, so we can't guarantee that ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "signalstickers.org" }),
				" will be accessible at any time."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"The inclusion, in whole or in part, of the ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "signalstickers.org" }),
				" website in any other application, website, or software is strictly forbidden."
			] })
		]
	})
});
var PrivacyPolicy = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "row",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "col-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				id: "privacy-policy",
				className: "mb-4",
				children: "Privacy Policy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
				className: "my-4",
				children: "What do we collect?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"To provide statistics, we count the number of visitors on ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "signalstickers.org" }),
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExternalLink, {
					href: "https://gist.github.com/romainricard/7ac34b6ea34a58f6c98087ae9aadfbc0",
					children: [
						"in a way that does ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "not" }),
						" log your IP address"
					]
				}),
				", so our statistics are anonymous."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "signalstickers.org" }),
				" interface is hosted on ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
					href: "https://pages.github.com/",
					children: "GitHub Pages"
				}),
				", and we use third-party scripts, which might collect your IP address. Our API server is cached by Cloudflare, which might collect your IP address."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
				className: "my-4",
				children: "What don't we collect?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "All the rest. We don't use cookies, we don't use Google Analytics, and we don't track you as you visit any other site." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
				className: "my-4",
				children: "What data do we sell?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "None" }), ", as 1. we are an open-source project that values privacy, and 2. we don't collect any personal data about you in the first place."] })
		]
	})
});
var EditorsChoices = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "row",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "col-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
			id: "privacy-policy",
			className: "mb-4",
			children: [
				"Editor's Choice ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IoSparklesSharp, {}),
				" "
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The Editor's choice label highlights the packs we love, hand-picked by our moderation team. These are chosen at our discretion to help you discover cool packs without having to scroll through everything." })]
	})
});
var AIPolicy = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "row",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "col-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				id: "privacy-policy",
				className: "mb-4",
				children: "AI policy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["We use AI to help us with the following tasks:", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Moderation:" }),
					" we use AI to help us review submitted packs. ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Moderation is still done manually by humans" }),
					"; we only use AI to ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "help us understand context " }),
					"we might not be aware of (e.g. cultural references from a country we don't live in), and to ensure we don't miss sensitive content. ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Model currently used: Gemma 4" })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Tags improvement:" }),
					" we use AI to add tags to packs that are missing them (or have too few), so you can find them easily. This process is supervised by a moderator, so inadequate tags are removed. Do not hesitate to report a pack if you find that tags do not match the content. ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Model currently used: Gemma 4" })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Development:" }),
					" we use AI to help us develop signalstickers.org. ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Multiple models used." })
				] })
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("u", { children: "All" }),
				" the models we use are self-hosted, on infrastructure we have ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("u", { children: "full control over" }),
				", using free software. No data is being sent to AI giants (because we don't use them)."
			] })
		]
	})
});
var Links = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "mb-4",
		children: "Links"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "list-unstyled",
		children: [
			{
				name: "Learn more about Signal",
				href: "https://signal.org"
			},
			{
				name: "Sticker pack creation guide",
				href: "https://support.signal.org/hc/articles/360031836512-Stickers#h_c2a0a45b-862f-4d12-9ab1-d9a6844062ca"
			},
			{
				name: "Report an Issue",
				href: "https://github.com/signalstickers/signalstickers/issues/new"
			}
		].map(({ name, href }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExternalLink, {
			href,
			title: name,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsBoxArrowUpRight, { className: "mr-1" }), name]
		}) }, href))
	})] });
};
function AboutComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-4 p-lg-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							id: "about",
							className: "mb-4",
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Signal Stickers is a community-organized, unofficial directory of sticker packs for Signal, the secure messenger. All content on this website is copyrighted by their respective owners. This website is ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "not affiliated with Signal" }),
							" or Open Whisper Systems."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Signal Stickers is free and open-source. You can support us and help pay hosting fees by",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExternalLink, {
								href: "https://ko-fi.com/signalstickers",
								title: "Donate on Ko-Fi!",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiKofi, { className: "d-none d-md-inline" }), " donating on Ko-Fi."]
							})
						] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Links, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorsChoices, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchHelp, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TermsOfService, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyPolicy, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AIPolicy, {})
		]
	});
}
export { AboutComponent as default };

//# sourceMappingURL=About-BJ3oKaoG.js.map