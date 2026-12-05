import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { A as require_jsx_runtime, At as require_react, Tt as useLocation, _t as require_use_async_effect, gt as require_classnames, s as query_string_default, xt as Link } from "./vendor-DRZtk3Q_.js";
import { a as getConvertedStickerInPack, i as Context, r as SPARKLE_GOLD } from "./index--gcv7l4U.js";
// src/hooks/use-query.ts
/**
* Custom hook for introspecting URL query parameters.
*
* Example usage:
*
* const query = useQuery();
* query.get('foo');
*/
function useQuery() {
	return query_string_default.parse(useLocation().search);
}
// src/lib/sparkles.ts
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_use_async_effect = /* @__PURE__ */ __toESM(require_use_async_effect());
var import_classnames = /* @__PURE__ */ __toESM(require_classnames());
/**
* Deterministic hash from string to number in [0, 1).
* Seeded with packId so each card gets a unique, stable sparkle layout.
*/
function hash(str, seed) {
	let h = seed;
	for (let i = 0; i < str.length; i++) h = Math.imul(31, h) + str.charCodeAt(i) | 0;
	return (h % 1e4 / 1e4 + 1e4) % 1;
}
/**
* Generate a set of sparkle configs, unique per ID.
*
* Each sparkle gets a negative delay that is evenly distributed across its
* cycle duration so they fire one at a time rather than in groups.
*
* @param id unique identifier for deterministic positioning
* @param count number of sparkles (density)
*/
function generateSparkles(id, count = 16) {
	/** Spread delays evenly: sparkle i fires at phase i/count of the cycle. */
	const phase = (i) => i / count;
	return Array.from({ length: count }, (_, i) => {
		const h1 = hash(id, i * 7919);
		const h2 = hash(id, i * 10472 + 1);
		const h3 = hash(id, i * 13003 + 2);
		const h4 = hash(id, i * 16007 + 3);
		const duration = 3 + hash(id, i * 19531 + 4) * 2;
		return {
			top: `${h1 * 100}%`,
			left: `${h2 * 100}%`,
			fontSize: `${8 + h3 * 12}px`,
			opacity: .5 + h4 * .45,
			duration: `${duration}s`,
			/**
			* Negative delay offset by a regular phase so sparkles are evenly
			* staggered. A small jitter (±10% of one slot) keeps it organic.
			*/
			delay: `-${(phase(i) + hash(id, i * 23003 + 5) * .2) * duration}s`
		};
	});
}
// src/components/home/StickerPackPreviewCard.css.ts
var __default__$1 = {
	stickerPackPreviewCard: "n06ofj1",
	cardImageTop: "n06ofj2",
	cardHeader: "n06ofj3",
	originalAnnotation: "n06ofj4",
	animatedAnnotation: "n06ofj5",
	sparkleCardHeader: "n06ofj6",
	sparkle: "n06ofj7"
};
// src/components/home/StickerPackPreviewCard.tsx
var import_jsx_runtime = require_jsx_runtime();
function StickerPackPreviewCard(props) {
	const { hasEditorsChoiceFilter } = import_react.useContext(Context);
	const [cover, setCover] = import_react.useState();
	const { meta, manifest } = props.stickerPack;
	/**
	* [Effect] Loads a sticker pack's cover image when the component mounts.
	*/
	(0, import_use_async_effect.default)(async () => {
		try {
			const coverId = manifest.cover_id ?? 0;
			if (meta.id !== void 0) {
				const coverImage = await getConvertedStickerInPack(meta.id, meta.key, coverId);
				setCover(coverImage);
			}
		} catch (err) {
			console.error(`[StickerPackPreviewCard::Effect::GetCover] ${err.message}`);
		}
	}, [
		meta.id,
		meta.key,
		manifest
	]);
	const originalAnnotation = import_react.useMemo(() => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		className: (0, import_classnames.default)(__default__$1.originalAnnotation, "shadow-sm"),
		children: "Original"
	}), []);
	const animatedAnnotation = import_react.useMemo(() => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		className: (0, import_classnames.default)(__default__$1.animatedAnnotation, "shadow-sm"),
		children: "Animated"
	}), []);
	const title = `${manifest.title}${meta.nsfw ? " (NSFW)" : ""}`;
	const sparkles = import_react.useMemo(() => {
		if (!meta.editorschoice || hasEditorsChoiceFilter) return [];
		return generateSparkles(meta.id, 11);
	}, [
		meta.editorschoice,
		meta.id,
		hasEditorsChoiceFilter
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: (0, import_classnames.default)(__default__$1.stickerPackPreviewCard, "card"),
		"aria-label": title,
		children: [
			meta.original && originalAnnotation,
			meta.animated && animatedAnnotation,
			cover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				className: __default__$1.cardImageTop,
				style: { filter: meta.nsfw ? "blur(4px)" : "none" },
				src: cover,
				alt: "Cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: __default__$1.cardImageTop,
				style: { filter: meta.nsfw ? "blur(4px)" : "none" },
				children: " "
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: (0, import_classnames.default)(__default__$1.cardHeader, "card-header", { [__default__$1.sparkleCardHeader]: meta.editorschoice }),
				children: [sparkles.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: __default__$1.sparkle,
					"aria-hidden": "true",
					style: {
						top: s.top,
						left: s.left,
						fontSize: s.fontSize,
						color: `rgba(${SPARKLE_GOLD}, ${s.opacity})`,
						animationDuration: s.duration,
						animationDelay: s.delay
					},
					children: "✦"
				}, i)), title]
			})
		]
	});
}
// src/components/general/PackCardLink.css.ts
var __default__ = { stickerPackLink: "_11l26wq0" };
// src/components/general/PackCardLink.tsx
/**
* A sticker pack preview card wrapped in a link to the pack's page.
*/
function PackCardLink(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: `/pack/${props.stickerPack.meta.id}`,
		className: __default__.stickerPackLink,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickerPackPreviewCard, { stickerPack: props.stickerPack })
	});
}
export { generateSparkles as n, useQuery as r, PackCardLink as t };

//# sourceMappingURL=PackCardLink-Bop6DYnR.js.map