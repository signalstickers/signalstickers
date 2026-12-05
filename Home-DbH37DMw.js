import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { A as require_jsx_runtime, At as require_react, Et as useNavigate, J as take, R as mergeDeepRight, Tt as useLocation, a as HashLink, gt as require_classnames, ht as BsX, i as a, m as IoSparklesSharp, o as debounceFunction, pt as BsSearch, r as Waypoint, rt as FaInfoCircle, s as query_string_default } from "./vendor-DRZtk3Q_.js";
import { i as Context, l as ExternalLink, n as PRIMARY_LIGHTER, r as SPARKLE_GOLD, t as PRIMARY_DARKER } from "./index--gcv7l4U.js";
import { n as generateSparkles, r as useQuery, t as PackCardLink } from "./PackCardLink-Bop6DYnR.js";
import { t as LoadingSpinner } from "./LoadingSpinner-BiQzlJlS.js";
// src/hooks/use-update-url.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* Provided an object representing a parsed URL, updates the URL with the
* provided values. Will not trigger a page reload.
*
* @example
*
* const updateUrl = useUpdateUrl();
*
* // Add/update the 'foo' query parameter in the URL:
* updateUrl({query: {foo: 'bar'}});
*/
function useUpdateUrl() {
	const navigate = useNavigate();
	const location = useLocation();
	return (newValues) => {
		const currentUrl = query_string_default.parseUrl(location.pathname);
		const newUrl = query_string_default.stringifyUrl(mergeDeepRight(currentUrl, newValues), { skipEmptyString: true });
		navigate(newUrl, { replace: true });
	};
}
// src/etc/events.ts
var import_classnames = /* @__PURE__ */ __toESM(require_classnames(), 1);
/**
* Seasonal events which may display a suggested tag, in display order.
*
* `as const` pins every `id` to a literal type so {@link SuggestedEventId} can
* be derived from it; `satisfies` checks the shape against `SuggestedEvent`
* without widening those literals away.
*/
var SUGGESTED_EVENTS = [
	{
		id: "halloween",
		name: "Halloween",
		emojis: [
			"🎃",
			"👻",
			"🦇",
			"🕷️",
			"🕸️",
			"💀"
		],
		start: {
			month: 10,
			day: 15
		},
		end: {
			month: 11,
			day: 2
		},
		query: "halloween"
	},
	{
		id: "christmas",
		name: "Christmas",
		emojis: [
			"🎄",
			"🎅",
			"🎁",
			"🤶",
			"⛄",
			"❄️"
		],
		start: {
			month: 12,
			day: 1
		},
		end: {
			month: 12,
			day: 27
		},
		query: "christmas"
	},
	{
		id: "newyear",
		name: "New Year",
		emojis: [
			"🎆",
			"🎇",
			"🥂",
			"🍾",
			"🎉",
			"🕛"
		],
		start: {
			month: 12,
			day: 27
		},
		end: {
			month: 1,
			day: 10
		},
		query: "new year"
	}
];
// src/lib/events.ts
/**
* Convert a recurring `EventDate` into a comparable ordinal
* (`month * 100 + day`), so windows can be compared with integer arithmetic
* only.
*
* This avoids `new Date('2026-12-25')`, which parses as UTC midnight and
* shifts a day backwards in negative-offset timezones.
*/
function toOrdinal(eventDate) {
	return eventDate.month * 100 + eventDate.day;
}
/**
* Whether `event` is active on the given date.
*
* `start` is inclusive and `end` is exclusive. When `end` precedes `start`,
* the window wraps across the year boundary (e.g. Dec 26 → Jan 5).
*/
function isEventActive(event, now = /* @__PURE__ */ new Date()) {
	const monthDay = toOrdinal({
		month: now.getMonth() + 1,
		day: now.getDate()
	});
	const start = toOrdinal(event.start);
	const end = toOrdinal(event.end);
	return start <= end ? monthDay >= start && monthDay < end : monthDay >= start || monthDay < end;
}
/**
* Returns the events of `SUGGESTED_EVENTS` which are currently active,
* preserving definition order. Overlapping events are all returned.
*
* Returns the literal-typed entries rather than `SuggestedEvent` so each
* event's `id` stays a union of literals all the way to the call site — that
* is what makes the `EVENT_CLASSES` lookup in `SearchInput.tsx` total.
*/
function getActiveEvents(now = /* @__PURE__ */ new Date()) {
	return SUGGESTED_EVENTS.filter((event) => isEventActive(event, now));
}
/**
* Pick a random emoji from the list.
*
* The list must not be empty — see the `emojis` contract on `SuggestedEvent`.
*/
function pickEmoji(emojis) {
	return emojis[Math.floor(Math.random() * emojis.length)];
}
/**
* Pick a random emoji from the list which differs from `current`, so the tag
* visibly changes on every rotation.
*
* Falls back to `current` when no alternative exists — a single-emoji list has
* nothing to switch to, and returning `undefined` there would blank the tag.
*/
function pickDifferentEmoji(emojis, current) {
	const candidates = emojis.filter((emoji) => emoji !== current);
	return candidates.length > 0 ? candidates[Math.floor(Math.random() * candidates.length)] : current;
}
/**
* Build the emoji map rendered on the event tags, keyed by event id.
*
* Events keep their *first* emoji when the visitor prefers reduced motion —
* the tags then stay static instead of rotating — and pick a random one
* otherwise.
*/
function getEventEmojis(events, reducedMotion) {
	return Object.fromEntries(events.map((event) => [event.id, reducedMotion ? event.emojis[0] : pickEmoji(event.emojis)]));
}
// src/components/home/SearchInput.css.ts
var EVENT_CLASSES = {
	halloween: "mnjsqkg mnjsqkf",
	christmas: "mnjsqkh mnjsqkf",
	newyear: "mnjsqki mnjsqkf"
};
var __default__ = {
	searchInputWrapper: "mnjsqk1",
	searchInput: "mnjsqk2",
	searchInputField: "mnjsqk3",
	searchInputLabel: "mnjsqk4",
	searchPrepend: "mnjsqk5",
	searchHelp: "mnjsqk6",
	searchHelpLink: "mnjsqk7",
	searchHelpIcon: "mnjsqk8",
	searchClear: "mnjsqk9",
	searchClearButton: "mnjsqka",
	searchClearIcon: "mnjsqkb",
	miniTag: "mnjsqkc",
	miniTagAnimated: "mnjsqkd mnjsqkc",
	miniTagEditorsChoice: "mnjsqke mnjsqkc",
	miniTagEvent: "mnjsqkf",
	eventHalloween: "mnjsqkg mnjsqkf",
	eventChristmas: "mnjsqkh mnjsqkf",
	eventNewYear: "mnjsqki mnjsqkf",
	sparkle: "mnjsqkj"
};
// src/components/home/ToggleSwitch.tsx
var import_jsx_runtime = require_jsx_runtime();
function ToggleSwitch({ id, onToggle }) {
	const [checked, setChecked] = import_react.useState(false);
	const handleChange = import_react.useCallback(() => {
		setChecked((state) => !state);
	}, [setChecked]);
	import_react.useEffect(() => {
		onToggle(checked);
	}, [checked]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(a, {
		checked,
		onChange: handleChange,
		onColor: PRIMARY_LIGHTER,
		onHandleColor: PRIMARY_DARKER,
		handleDiameter: 12,
		uncheckedIcon: false,
		checkedIcon: false,
		boxShadow: "0px 1px 5px rgba(0, 0, 0, 0.6)",
		activeBoxShadow: "0px 0px 1px 10px rgba(0, 0, 0, 0.2)",
		height: 10,
		width: 24,
		className: "react-switch",
		id
	});
}
// src/components/home/SearchInput.tsx
function SearchInputComponent() {
	const { searcher, searchQuery, searchResults, setSearchQuery, sortOrder, setSortOrder, setShowNsfw, hasEditorsChoiceFilter, isDirectoryComplete } = import_react.useContext(Context);
	const [searchQueryInputValue, setSearchQueryInputValue] = import_react.useState("");
	const searchHelpRef = import_react.useRef(null);
	const suggestedTags = [
		"cute",
		"privacy",
		"meme",
		"for children"
	];
	/**
	* Whether the visitor has asked for reduced motion. Mirrors the
	* `prefers-reduced-motion` rule applied to the sparkles in
	* `SearchInput.css.ts`.
	*/
	const [prefersReducedMotion, setPrefersReducedMotion] = import_react.useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	/**
	* Seasonal events which are currently active, computed once per mount.
	*/
	const activeEvents = import_react.useMemo(() => getActiveEvents(), []);
	/**
	* Emoji currently shown in each active event tag, keyed by event id. Events
	* keep their first emoji under reduced motion, and rotate otherwise.
	*/
	const [eventEmojis, setEventEmojis] = import_react.useState(() => getEventEmojis(activeEvents, prefersReducedMotion));
	/**
	* [Effect] Follow `prefers-reduced-motion` so the event tags react live to a
	* change in the visitor's system setting, the same way the sparkle animation
	* does.
	*/
	import_react.useEffect(() => {
		const mediaQueryList = window.matchMedia("(prefers-reduced-motion: reduce)");
		const onChange = (event) => {
			setPrefersReducedMotion(event.matches);
		};
		mediaQueryList.addEventListener("change", onChange);
		return () => {
			mediaQueryList.removeEventListener("change", onChange);
		};
	}, []);
	/**
	* Allows us to de-bounce calls to setSearchQuery to avoid making excessive
	* re-renders when the input value is updated.
	*/
	const debouncedSetSearchQuery = debounceFunction(setSearchQuery, { wait: 250 });
	/**
	* [Effect] Context state -> local/input state.
	*/
	import_react.useEffect(() => {
		setSearchQueryInputValue(searchQuery);
	}, [searchQuery]);
	/**
	* [Effect] Rotates the emojis shown in the seasonal event tags every
	* 5 seconds. All active events rotate in lockstep.
	*
	* Skipped under reduced motion, where the tags stay on the static emoji set
	* by `getEventEmojis`. Re-seeding on every run also means flipping the
	* setting mid-session takes effect immediately.
	*/
	import_react.useEffect(() => {
		if (prefersReducedMotion) {
			setEventEmojis(getEventEmojis(activeEvents, true));
			return;
		}
		const interval = setInterval(() => {
			setEventEmojis((current) => Object.fromEntries(activeEvents.map((event) => [event.id, pickDifferentEmoji(event.emojis, current[event.id])])));
		}, 5e3);
		return () => clearInterval(interval);
	}, [activeEvents, prefersReducedMotion]);
	/**
	* [Event Handler] Input state -> local state.
	*/
	const onSearchQueryInputChange = import_react.useCallback((event) => {
		const { value } = event.target;
		setSearchQueryInputValue(value);
	}, [setSearchQueryInputValue]);
	/**
	* [Event Handler] Input order state -> local state.
	*/
	const onSortOrderChange = import_react.useCallback((event) => {
		const { value } = event.target;
		setSortOrder(value);
	}, [setSortOrder]);
	/**
	* [Effect] Local state -> context state (debounced).
	*/
	import_react.useEffect(() => {
		debouncedSetSearchQuery.cancel();
		debouncedSetSearchQuery(searchQueryInputValue);
		return () => {
			debouncedSetSearchQuery.cancel();
		};
	}, [debouncedSetSearchQuery, searchQueryInputValue]);
	/**
	* [Event Handler] Sets the search query when a tag or the 'animated'
	* suggestion is clicked.
	*/
	const onSuggestionClick = import_react.useCallback((event) => {
		if (searcher && event.currentTarget.textContent) switch (event.currentTarget.dataset.suggestionType) {
			case "tag":
				setSearchQuery(searcher.buildQueryString({ attributeQueries: [{ tag: event.currentTarget.textContent }] }));
				break;
			case "query": {
				const { query } = event.currentTarget.dataset;
				if (query) setSearchQuery(searcher.buildQueryString({ query }));
				break;
			}
			case "animated":
				setSearchQuery(searcher.buildQueryString({ attributeQueries: [{ animated: "true" }] }));
				break;
			case "editorschoice": setSearchQuery(searcher.buildQueryString({ attributeQueries: [{ editorschoice: "true" }] }));
		}
	}, [searcher, setSearchQuery]);
	/**
	* [Event Handler] Show the search help icon when the input element is
	* focused.
	*/
	const handleInputFocus = import_react.useCallback(() => {
		if (!searchHelpRef.current) return;
		searchHelpRef.current.style.opacity = "1";
		searchHelpRef.current.style.pointerEvents = "initial";
	}, [searchHelpRef]);
	/**
	* [Event Handler] Hide the search help icon when the input element is
	* blurred. We also disable pointer events to prevent clicking on the element
	* when it is not visible.
	*/
	const handleInputBlur = import_react.useCallback(() => {
		if (!searchHelpRef.current) return;
		searchHelpRef.current.style.opacity = "0";
		setTimeout(() => {
			if (!searchHelpRef.current) return;
			searchHelpRef.current.style.pointerEvents = "none";
		}, 250);
	}, [searchHelpRef]);
	/**
	* [Event Handler] Clears our context's search query state.
	*/
	const clearSearchResults = import_react.useCallback((event) => {
		event.preventDefault();
		setSearchQuery("");
	}, [setSearchQuery]);
	/**
	* [Event Handler] Change either to show NSFW
	*/
	const onNsfwToggle = (state) => {
		setShowNsfw(state);
	};
	const searchSparkles = import_react.useMemo(() => {
		if (!hasEditorsChoiceFilter) return [];
		return generateSparkles("searchbar-editorschoice-sparkles-6e7a24f542", 15);
	}, [hasEditorsChoiceFilter]);
	/**
	* [Memo] JSX fragment containing the set of suggested tags.
	*/
	const tagsFragment = import_react.useMemo(() => suggestedTags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: (0, import_classnames.default)(__default__.miniTag, "btn", "mr-1"),
		onClick: onSuggestionClick,
		"data-suggestion-type": "tag",
		children: tag
	}, tag)), [suggestedTags]);
	/**
	* [Memo] JSX fragment containing the currently active seasonal event tags.
	*/
	const eventTagsFragment = import_react.useMemo(() => activeEvents.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: (0, import_classnames.default)(EVENT_CLASSES[event.id], "btn", "mr-1"),
		onClick: onSuggestionClick,
		"data-suggestion-type": "query",
		"data-query": event.query,
		children: [
			event.name,
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: eventEmojis[event.id] })
		]
	}, event.id)), [
		activeEvents,
		eventEmojis,
		onSuggestionClick
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: (0, import_classnames.default)(__default__.searchInputWrapper, "form-group", "mb-4"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: (0, import_classnames.default)("mb-1", "position-relative", __default__.searchInputField),
				children: [
					searchSparkles.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: __default__.sparkle,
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
					}, i)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: __default__.searchPrepend,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsSearch, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						className: (0, import_classnames.default)(__default__.searchInput, "form-control", "form-control-lg"),
						onBlur: handleInputBlur,
						onChange: onSearchQueryInputChange,
						onFocus: handleInputFocus,
						value: searchQueryInputValue,
						title: "Search",
						"aria-label": "search",
						autoComplete: "off",
						autoCapitalize: "off",
						autoCorrect: "off",
						spellCheck: "false"
					}, "search"),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: __default__.searchHelp,
						ref: searchHelpRef,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HashLink, {
							to: "/about#searching",
							title: "Search Help",
							className: __default__.searchHelpLink,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaInfoCircle, { className: (0, import_classnames.default)(__default__.searchHelpIcon, "text-muted") })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: __default__.searchClear,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: (0, import_classnames.default)(__default__.searchClearButton, "btn", "btn-link", "border-0"),
							title: "Clear Search Results",
							onClick: clearSearchResults,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsX, { className: __default__.searchClearIcon })
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "d-flex justify-content-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["Suggested: ", " "] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "d-inline d-md-none" }),
					eventTagsFragment,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: (0, import_classnames.default)(__default__.miniTagAnimated, "btn", "mr-1"),
						onClick: onSuggestionClick,
						"data-suggestion-type": "animated",
						children: "Animated"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: (0, import_classnames.default)(__default__.miniTagEditorsChoice, "btn", "mr-1"),
						onClick: onSuggestionClick,
						"data-suggestion-type": "editorschoice",
						children: ["Editor's Choice ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IoSparklesSharp, {})]
					}),
					tagsFragment
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: isDirectoryComplete ? `${searchResults.length} ${searchResults.length === 1 ? "result" : "results"}` : "…" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 d-flex flex-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mr-3",
					children: ["Sort by", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "d-inline-block form-control form-control-sm w-auto ml-2",
						value: searchQuery ? "relevance" : sortOrder,
						onChange: onSortOrderChange,
						disabled: searchQuery !== "",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Latest"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "trending",
								children: "Trending"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "mostViewed",
								children: "Most viewed (all times)"
							}),
							searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "relevance",
								children: "Relevance"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: __default__.searchInputLabel,
					htmlFor: "nsfwToggle",
					children: ["Show NSFW ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleSwitch, {
						id: "nsfwToggle",
						onToggle: onNsfwToggle
					})]
				}) })]
			})
		]
	});
}
// src/components/home/SearchResults.tsx
/**
* How many items we will load each time loadMore() is called.
*/
var PAGE_SIZE = 64;
function StickerPackListComponent() {
	const { searchResults, showNsfw, allStickerPacks, searchQuery, sortOrder, isDirectoryComplete } = import_react.useContext(Context);
	const [cursor, setCursor] = import_react.useState(0);
	const [renderedSearchResults, setRenderedSearchResults] = import_react.useState([]);
	/**
	* Adds PAGE_SIZE items from searchResults to renderedSearchResults and
	* updates the cursor.
	*/
	const loadMore = import_react.useCallback(() => {
		if (renderedSearchResults.length >= searchResults.length) return;
		const newCursor = cursor + PAGE_SIZE;
		setCursor(newCursor);
		setRenderedSearchResults(take(newCursor, searchResults));
	}, [
		cursor,
		searchResults,
		renderedSearchResults
	]);
	/**
	* [Effect] When the list of search results is updated, re-set our rendered
	* search results and cursor.
	*/
	import_react.useLayoutEffect(() => {
		setCursor(0);
		setRenderedSearchResults([]);
		loadMore();
	}, [searchResults]);
	const isDefaultView = searchQuery.length === 0 && sortOrder === "";
	if (allStickerPacks === void 0 || !isDefaultView && !isDirectoryComplete) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "row",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "col-12 d-flex align-items-center justify-content-center py-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSpinner, {})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "row",
		children: [
			renderedSearchResults.map((result) => {
				if (!result.item.meta.nsfw || result.item.meta.nsfw && showNsfw) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-6 col-md-4 col-lg-3 mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackCardLink, { stickerPack: result.item })
				}, result.item.meta.id);
				return null;
			}),
			!isDirectoryComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "col-12 d-flex justify-content-center py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSpinner, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waypoint, {
				onEnter: loadMore,
				bottomOffset: "-500px"
			}, cursor)
		]
	});
}
// src/components/home/Home.tsx
function Home() {
	const { searchQuery, setSearchQuery } = import_react.useContext(Context);
	const query = useQuery();
	const updateUrl = useUpdateUrl();
	/**
	* Perform a one-time URL-to-state sync when the component mounts.
	*/
	import_react.useEffect(() => {
		const searchQueryFromUrl = query["s"] ?? null;
		if (typeof searchQueryFromUrl === "string") setSearchQuery(searchQueryFromUrl);
	}, []);
	/**
	* Perform a state-to-URL sync when the search query changes.
	*/
	import_react.useEffect(() => {
		updateUrl({ query: { ["s"]: searchQuery } });
	}, [searchQuery]);
	const stickerPackLink = import_react.useMemo(() => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
		href: "https://support.signal.org/hc/en-us/articles/360031836512-Stickers",
		title: "Stickers - Signal Support",
		children: "sticker packs"
	}), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "row",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "col-12 mt-4 mb-1 mb-md-3 pt-lg-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "intro",
					children: [
						"Welcome to SignalStickers, the unofficial directory for Signal ",
						stickerPackLink,
						". You can filter packs by title, author, or tags. No account needed!"
					]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "row",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "col-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInputComponent, {})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickerPackListComponent, {})
	] });
}
export { Home as default };

//# sourceMappingURL=Home-DbH37DMw.js.map