import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { A as require_jsx_runtime, At as require_react, Dt as useParams, E as getEmojiForSticker, Et as useNavigate, _t as require_use_async_effect, at as BsArrowLeftShort, c as require_pluralize, ct as BsExclamationTriangle, dt as BsPaletteFill, ft as BsPlus, gt as require_classnames, lt as BsFillCameraVideoFill, m as IoSparklesSharp, mt as BsTag, n as ImEye, ot as BsAt, t as require_dist, xt as Link } from "./vendor-DRZtk3Q_.js";
import { a as getConvertedStickerInPack, c as sendPackBeacon, i as Context, l as ExternalLink, o as getStickerPack } from "./index--gcv7l4U.js";
import { r as useQuery, t as PackCardLink } from "./PackCardLink-Bop6DYnR.js";
// src/components/pack/NsfwModal.css.ts.vanilla.css
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_use_async_effect = /* @__PURE__ */ __toESM(require_use_async_effect(), 1);
var import_classnames = /* @__PURE__ */ __toESM(require_classnames(), 1);
var import_pluralize = /* @__PURE__ */ __toESM(require_pluralize());
var import_dist = /* @__PURE__ */ __toESM(require_dist());
// src/components/pack/NsfwModal.css.ts
var __default__$3 = { nsfwModal: "_1btvtsr0" };
// src/components/pack/NsfwModal.tsx
var import_jsx_runtime = require_jsx_runtime();
function NsfwModal() {
	/**
	* Show the modal when the component is rendered for the first time.
	*/
	import_react.useEffect(() => {
		$("#nsfw-modal").modal({
			show: true,
			keyboard: false,
			backdrop: "static"
		});
		$("#nsfw-modal").addClass("fade");
		$(".modal-backdrop").css("display", "none");
	}, []);
	/**
	* Hides the modal when the 'Show pack' button is clicked.
	*/
	const onHideNsfwModalClick = import_react.useCallback(() => {
		$("#nsfw-modal").modal("hide");
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		id: "nsfw-modal",
		className: (0, import_classnames.default)(__default__$3.nsfwModal, "modal"),
		role: "dialog",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "modal-dialog modal-dialog-centered",
			role: "document",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "modal-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "modal-header",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "modal-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsExclamationTriangle, { className: "mr-1 text-primary" }), " Content Warning"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-body",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"This pack has been marked ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Not Safe For Work" }),
							" (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								href: "https://www.urbandictionary.com/define.php?term=NSFW",
								children: "NSFW"
							}),
							").",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"This means that it may contain nudity, sexual content, or other potentially disturbing subject matter."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "You should not view this pack at work, or with children around." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-footer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "btn btn-light",
							title: "Go back home",
							children: "Go back home"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-primary",
							onClick: onHideNsfwModalClick,
							children: "Show the pack"
						})]
					})
				]
			})
		})
	});
}
// src/components/pack/SeeAlso.css.ts
var __default__$2 = {
	seeAlso: "_1m10li30",
	sectionTitle: "_1m10li31"
};
// src/components/pack/SeeAlso.tsx
/**
* Maximum number of tag sections to display.
*/
var MAX_SECTIONS = 3;
/**
* Maximum number of packs to display in a single section.
*/
var MAX_PACKS_PER_SECTION = 4;
/**
* Size of the pool (top packs by views this month) the "More trending packs"
* section's packs are randomly chosen from.
*/
var TRENDING_POOL_SIZE = 50;
/**
* Tag marking packs that are suitable for children. Matches are
* case-insensitive.
*/
var FOR_CHILDREN_TAG = "for children";
/**
* Number of packs displayed in the "More packs for children" section (2 rows
* of MAX_PACKS_PER_SECTION packs).
*/
var CHILDREN_PACKS_PER_SECTION = 8;
/**
* Returns up to `k` packs from `bucket`, ordered by views last month
* (descending), skipping packs whose id is in `exclude` and, unless
* `showNsfw` is true, NSFW packs.
*
* This is a linear O(n) selection rather than a full O(n log n) sort: callers
* only ever need a handful of packs out of buckets that may contain thousands
* of them. Ties on views are broken by position in `bucket`, mirroring a
* stable sort.
*/
function topPacks(bucket, k, exclude, showNsfw) {
	const top = [];
	for (const pack of bucket) {
		if (exclude.has(pack.meta.id) || pack.meta.nsfw && !showNsfw) continue;
		let i = top.length;
		while (i > 0 && (top[i - 1].meta.hotviews ?? 0) < (pack.meta.hotviews ?? 0)) i--;
		top.splice(i, 0, pack);
		if (top.length > k) top.pop();
	}
	return top;
}
/**
* Randomly picks up to `k` packs from `pool`, without duplicates (partial
* Fisher-Yates shuffle). `pool` is consumed in place.
*
* The randomness is intentional: a fresh draw is made on every visit to a
* pack page, so each reload proposes a different set of packs.
*/
function randomPacks(pool, k) {
	const picked = [];
	while (picked.length < k && pool.length > 0) picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
	return picked;
}
function SeeAlso(props) {
	const { allStickerPacks, showNsfw } = import_react.useContext(Context);
	const { stickerPack } = props;
	/**
	* [Memo] Index of all packs by tag. `allStickerPacks` is set twice at
	* startup (first the limited set, then the full directory), so this index is
	* built once per app load and rebuilt when the full directory lands, keeping
	* per-visit section building O(directory size) at most, instead of
	* O(directory size) per tag of the current pack.
	*/
	const packsByTag = import_react.useMemo(() => {
		const index = /* @__PURE__ */ new Map();
		for (const pack of allStickerPacks ?? []) for (const tag of pack.meta.tags ?? []) {
			let bucket = index.get(tag);
			if (!bucket) {
				bucket = [];
				index.set(tag, bucket);
			}
			bucket.push(pack);
		}
		return index;
	}, [allStickerPacks]);
	/**
	* [Memo] Compute the list of sections to display.
	*
	* When one of the current pack's tags is "for children" (case insensitive),
	* a single "More packs for children" section is displayed with up to
	* CHILDREN_PACKS_PER_SECTION packs randomly chosen from all packs sharing
	* that tag. No tag-based or trending suggestions are made for such packs.
	*
	* Otherwise, for each tag of the current pack, collect the other packs
	* sharing that tag (respecting the NSFW filter). The top MAX_SECTIONS tags
	* by candidate count are kept and each yields up to MAX_PACKS_PER_SECTION
	* packs randomly chosen from the tag's top TRENDING_POOL_SIZE packs by
	* views last month, with packs already shown in a previous section
	* skipped.
	*
	* When fewer than MAX_SECTIONS tag sections are available, a "More
	* trending packs" section is added with up to MAX_PACKS_PER_SECTION packs
	* randomly chosen from the top TRENDING_POOL_SIZE packs by views this
	* month. The randomness is intentional: a fresh draw is made on every visit
	* to the pack page (this memo is recomputed whenever the pack changes).
	*/
	const sections = import_react.useMemo(() => {
		if (!allStickerPacks) return [];
		const currentPackId = stickerPack.meta.id;
		const tags = stickerPack.meta.tags;
		const excludedPackIds = /* @__PURE__ */ new Set([currentPackId]);
		const result = [];
		if ((tags ?? []).some((tag) => tag.toLowerCase() === FOR_CHILDREN_TAG)) {
			const packs = randomPacks(allStickerPacks.filter((pack) => {
				if (pack.meta.id === currentPackId || pack.meta.nsfw && !showNsfw) return false;
				return (pack.meta.tags ?? []).some((tag) => tag.toLowerCase() === FOR_CHILDREN_TAG);
			}), CHILDREN_PACKS_PER_SECTION);
			if (packs.length > 0) result.push({
				key: "for-children",
				title: "More packs for children",
				packs
			});
			return result;
		}
		if (tags && tags.length > 0) tags.map((tag) => {
			const bucket = packsByTag.get(tag);
			if (!bucket) return null;
			let count = 0;
			for (const pack of bucket) if (pack.meta.id !== currentPackId && (!pack.meta.nsfw || showNsfw)) count++;
			return count > 0 ? {
				tag,
				bucket,
				count
			} : null;
		}).filter((entry) => entry !== null).sort((a, b) => b.count - a.count).slice(0, MAX_SECTIONS).forEach(({ tag, bucket }) => {
			const packs = randomPacks(topPacks(bucket, TRENDING_POOL_SIZE, excludedPackIds, showNsfw), MAX_PACKS_PER_SECTION);
			packs.forEach((pack) => excludedPackIds.add(pack.meta.id));
			if (packs.length > 0) result.push({
				key: tag,
				title: `More packs with tag "${tag}"`,
				packs
			});
		});
		if (result.length < MAX_SECTIONS) {
			const trending = randomPacks(topPacks(allStickerPacks, TRENDING_POOL_SIZE, excludedPackIds, showNsfw), MAX_PACKS_PER_SECTION);
			if (trending.length > 0) result.push({
				key: "trending",
				title: "More trending packs",
				packs: trending
			});
		}
		return result;
	}, [
		allStickerPacks,
		packsByTag,
		showNsfw,
		stickerPack
	]);
	if (sections.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: __default__$2.seeAlso,
		children: sections.map(({ key, title, packs }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: __default__$2.sectionTitle,
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: packs.map((pack) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-6 col-md-3 mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackCardLink, { stickerPack: pack })
				}, pack.meta.id))
			})]
		}, key))
	});
}
// src/components/pack/Sticker.css.ts
var __default__$1 = {
	sticker: "qhla2s0",
	stickerImage: "qhla2s1",
	stickerEmoji: "qhla2s2"
};
// src/components/pack/Sticker.tsx
function Sticker({ packId, packKey, stickerId }) {
	const [emoji, setEmoji] = import_react.useState("");
	const [stickerSrc, setStickerSrc] = import_react.useState("");
	/**
	* [Effect] Load sticker data and emoji for the sticker indicated in our
	* props.
	*/
	(0, import_use_async_effect.default)(async (isMounted) => {
		const [emojiResult, stickerResult] = await Promise.all([getEmojiForSticker(packId, packKey, stickerId), getConvertedStickerInPack(packId, packKey, stickerId)]);
		if (isMounted()) {
			setEmoji(emojiResult);
			setStickerSrc(stickerResult);
		}
	}, [
		packId,
		packKey,
		stickerId
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: __default__$1.sticker,
		children: stickerSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [emoji && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: __default__$1.stickerEmoji,
			children: emoji
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: stickerSrc,
			alt: "Sticker",
			className: __default__$1.stickerImage
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "spinner-border text-light",
			role: "status",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Loading..."
			})
		})
	});
}
// src/components/pack/StickerPackDetail.css.ts
var __default__ = {
	stickerPackDetail: "q87qka0",
	stickerGridView: "q87qka1"
};
// src/components/pack/StickerPackError.tsx
function StickerPackError({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-4 my-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "row mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "col-10 offset-1 alert alert-danger",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "alert-heading mt-1 mb-3",
					children: "Error"
				}), children]
			})
		})
	});
}
// src/components/pack/Tag.tsx
function Tag({ className, label }) {
	const { searcher, setSearchQuery } = import_react.useContext(Context);
	const navigate = useNavigate();
	/**
	* [Event Handler] Search from packs with same tags.
	*/
	const onTagClick = import_react.useCallback((event) => {
		event.preventDefault();
		if (searcher) {
			setSearchQuery(searcher.buildQueryString({ attributeQueries: [{ tag: label }] }));
			navigate("/");
		}
	}, [searcher]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		title: `View more packs with tag "${label}"`,
		className: (0, import_classnames.default)("btn btn-primary btn-sm px-2 py-1 rounded-lg text-capitalize text-nowrap", className),
		role: "link",
		onClick: onTagClick,
		children: label
	});
}
// src/components/pack/StickerPackDetail.tsx
/**
* N.B. react-linkify is a CommonJS package compiled by Babel that exposes its
* component as `exports.default`. Vite 8's "consistent CommonJS interop"
* (which aligns with Node.js) makes the dev server's dependency optimizer
* resolve the default import of such a module to the whole `module.exports`
* object (`{__esModule, default}`), while production builds unwrap `.default`
* automatically. We normalize both shapes here so the component works in dev
* and prod. See:
* https://vite.dev/guide/migration#consistent-commonjs-interop
*/
var Linkify = import_dist.default.default ?? import_dist.default;
/**
* Custom component for Linkify links that adds "target" and "rel" attributes.
*/
var linkifyHrefDecorator = (decoratedHref, decoratedText, key) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
		href: decoratedHref,
		children: decoratedText
	}, key);
};
function StickerPackDetail() {
	const { setSearchQuery, searcher } = import_react.useContext(Context);
	const navigate = useNavigate();
	const query = useQuery();
	const { packId } = useParams();
	const key = typeof query.key === "string" ? query.key : void 0;
	const [stickerPack, setStickerPack] = import_react.useState();
	const [stickerPackError, setStickerPackError] = import_react.useState("");
	/**
	* [Effect] Set `stickerPack` when the component mounts or when navigating
	* from another pack's page (ex: via the "See also" section).
	*/
	(0, import_use_async_effect.default)(async (isMounted) => {
		try {
			if (!packId) return;
			setStickerPack(void 0);
			setStickerPackError("");
			window.scrollTo({ top: 0 });
			const stickerPackToSet = await getStickerPack(packId, key);
			if (!isMounted()) return;
			setStickerPack(stickerPackToSet);
			sendPackBeacon(packId);
		} catch (err) {
			if (err.code && isMounted()) setStickerPackError(err.code);
		}
	}, [key, packId]);
	/**
	* [Event Handler] Search for packs from the same author.
	*/
	const onAuthorClick = import_react.useCallback((event) => {
		event.preventDefault();
		if (searcher && event.currentTarget.textContent) {
			setSearchQuery(searcher.buildQueryString({ attributeQueries: [{ author: event.currentTarget.textContent }] }));
			navigate("/");
		}
	}, [
		navigate,
		searcher,
		setSearchQuery
	]);
	if (!packId || !stickerPack) {
		if (stickerPackError) switch (stickerPackError) {
			case "NO_KEY_PROVIDED": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StickerPackError, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"This sticker pack is not listed in the Signal Stickers directory. However, if you have the pack's ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "key" }),
				", you can still preview the sticker pack by supplying a ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "key" }),
				"parameter in the URL."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["For example: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `/pack/${packId}?key=sticker-pack-key` })] })] });
			case "MANIFEST_DECRYPT": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickerPackError, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The provided key is invalid." }) });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickerPackError, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"An unknown error occurred (",
				stickerPackError,
				")."
			] }) });
		}
		return null;
	}
	const author = stickerPack.manifest.author.trim() ? stickerPack.manifest.author : "Anonymous";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: (0, import_classnames.default)(__default__.stickerPackDetail, "px-1 px-sm-4 py-4 mt-0 my-sm-4"),
		children: [
			stickerPack.meta.nsfw && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NsfwModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row mb-4 flex-column-reverse flex-lg-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-12 col-lg-8 mt-2 mt-lg-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: stickerPack.manifest.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "link",
						title: `View more packs from ${author}`,
						className: "btn btn-link p-0 border-0 text-left",
						onClick: onAuthorClick,
						children: author
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-12 col-lg-4 d-flex d-lg-block justify-content-between text-md-right mb-3 mb-lg-0",
					children: [stickerPack.meta.unlisted ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "btn btn-light mr-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsArrowLeftShort, { className: "arrow-left-icon" }), " Back"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExternalLink, {
						href: `https://signal.art/addstickers/#pack_id=${packId}&pack_key=${stickerPack.meta.key}`,
						className: "btn btn-primary",
						title: "Add to Signal",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsPlus, { className: "plus-icon" }), " Add to Signal"]
					})]
				})]
			}),
			!stickerPack.meta.unlisted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row mb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-lg-9",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-group",
						children: [
							stickerPack.meta.original && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "list-group-item text-wrap text-break",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsPaletteFill, {
									title: "Original",
									className: "text-primary mr-4"
								}), "This pack has been created exclusively for Signal by the artist, from original artworks."]
							}),
							stickerPack.meta.animated && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "list-group-item text-wrap text-break",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsFillCameraVideoFill, {
									title: "Animated",
									className: "text-primary mr-4"
								}), "This pack contains animated stickers!"]
							}),
							stickerPack.meta.editorschoice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "list-group-item text-wrap text-break",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IoSparklesSharp, {
									title: "Editor's choice",
									className: "star-icon mr-4"
								}), "Editor's choice: we love this pack!"]
							}),
							stickerPack.meta.source && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "list-group-item text-wrap text-break",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsAt, {
									title: "Source",
									className: "mr-4 text-primary mention-icon"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkify, {
									componentDecorator: linkifyHrefDecorator,
									children: stickerPack.meta.source
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "list-group-item text-wrap text-break",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImEye, { className: "mr-4 text-primary" }),
									"  ",
									stickerPack.meta.hotviews ?? 0,
									" ",
									(0, import_pluralize.default)("view", stickerPack.meta.hotviews),
									" last month, ",
									stickerPack.meta.totalviews ?? 0,
									" total"
								]
							}),
							stickerPack.meta.tags && stickerPack.meta.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "list-group-item",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsTag, {
									title: "Tags",
									className: "mr-4 text-primary"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-wrap text-break mb-n1",
									children: stickerPack.meta.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
										className: "mb-1 mr-1",
										label: tag
									}, tag))
								})]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: __default__.stickerGridView,
						children: stickerPack.manifest.stickers.map((sticker) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sticker, {
							packId,
							packKey: stickerPack.meta.key,
							stickerId: sticker.id
						}, sticker.id))
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "nbStickers row justify-content-center align-items-center mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
					className: "mr-3",
					children: [
						stickerPack.manifest.stickers.length,
						" ",
						(0, import_pluralize.default)("sticker", stickerPack.manifest.stickers.length)
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: `/pack/${packId}/report`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "🚨 Report this pack" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeeAlso, { stickerPack })
		]
	});
}
export { StickerPackDetail as default };

//# sourceMappingURL=StickerPackDetail-CAU_uaox.js.map