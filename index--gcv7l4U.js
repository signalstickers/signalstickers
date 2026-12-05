const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["vendor-DRZtk3Q_.js","rolldown-runtime-DpEnGzO4.js","Home-DbH37DMw.js","PackCardLink-Bop6DYnR.js","assets/PackCardLink-Cay3Ea-Y.css","LoadingSpinner-BiQzlJlS.js","assets/Home-CIPv5vgp.css","StickerPackDetail-CAU_uaox.js","assets/StickerPackDetail-BP_exJah.css","Contribute-DgVXGKsB.js","api-CP8eX8pu.js","ContributionStatus-C_xvBE8y.js","About-BJ3oKaoG.js","Report-C3OGmBda.js"])))=>i.map(i=>d[i]);
import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { $ as SiKofi, A as require_jsx_runtime, At as require_react, B as mapObjIndexed, C as PQueue, Ct as Route, D as getStickerInPack, F as pathEq, G as forEachObjIndexed, I as path, K as forEach, L as omit, M as test, N as split, O as getStickerPackManifest, Ot as IconContext, P as prepend, Q as type, S as pWaitFor, St as NavLink, T as require_localforage, U as uniqBy, V as join, W as innerJoin, X as values, Y as identity, Z as map, _ as curriedDarken$1, _t as require_use_async_effect, b as require_bytes, bt as BrowserRouter, et as FiMoon, gt as require_classnames, it as FaRss, j as toPairs, k as entry_default, kt as render, nt as FaGithub, q as find, st as BsBoxArrowUpRight, tt as FiSun, ut as BsList, v as curriedLighten$1, vt as useScrollPercentage, w as fileTypeFromBuffer, wt as Routes, x as detectWebpSupport, xt as Link, y as curriedSaturate$1, yt as pThrottle, z as memoizeWith } from "./vendor-DRZtk3Q_.js";
import { a as getPacks, c as API_URL_ANALYTICS } from "./api-CP8eX8pu.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/assets/favicon.png
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_use_async_effect = /* @__PURE__ */ __toESM(require_use_async_effect());
var import_classnames = /* @__PURE__ */ __toESM(require_classnames());
var favicon_default = "/assets/favicon-DgO9o1NW.png";
// src/components/general/ExternalLink.tsx
var import_jsx_runtime = require_jsx_runtime();
/**
* Renders an anchor element with appropriate `target` and `rel` attributes
* pre-applied for external links.
*/
var ExternalLink = import_react.memo(import_react.forwardRef((props, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
	target: "_blank",
	rel: "noreferrer noopener",
	ref,
	...omit(["children", "ref"], props),
	children: props.children
})));
ExternalLink.displayName = "ExternalLink";
// src/contexts/AppStateContext.tsx
var initialState = { darkMode: false };
var Context$1 = import_react.createContext({});
function Provider$1(props) {
	/**
	* Initializes app state by iterating over each key in our initial state
	* object and fetching the corresponding value from Local Storage.
	*/
	const initializer = (initialState) => {
		return mapObjIndexed((initialValue, key) => {
			try {
				return JSON.parse(localStorage.getItem(key) ?? initialValue);
			} catch {
				return initialValue;
			}
		}, initialState);
	};
	/**
	* Handles state updates by setting values in Local Storage.
	*/
	const reducer = (state, action) => {
		try {
			localStorage.setItem(String(action.key), JSON.stringify(action.value));
		} catch {}
		return {
			...state,
			[action.key]: action.value
		};
	};
	const [state, dispatch] = import_react.useReducer(reducer, initialState, initializer);
	function useAppState(key) {
		const setState = (value) => {
			dispatch({
				key,
				value
			});
		};
		return [state[key], setState];
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context$1.Provider, {
		value: useAppState,
		children: props.children
	});
}
// src/lib/search/constants.ts
/**
* Base configuration object for Fuse.
*/
var BASE_CONFIG = {
	ignoreLocation: true,
	minMatchCharLength: 2,
	shouldSort: true,
	threshold: 0
};
/**
* Key used in our Map of searchers to reference the general-purpose Fuse
* instance.
*/
var GENERAL_SEARCHER = Symbol("GENERAL");
/**
* Matches a quoted attribute search expression. This format is used when the
* query contains whitespace.
*
* Ex: `author:"Frodo Baggins"`
*/
var QUOTED_EXPRESSION_PATTERN = /(?<attribute>[^\s":]+):"(?<query>[^":]+)"/g;
/**
* Matches an unquoted attribute search expression.
*
* Ex: `tag:cute`
*/
var UNQUOTED_EXPRESSION_PATTERN = /(?<attribute>[^\s":]+):(?<query>[^\s":]+)/g;
// src/lib/search/index.ts
/**
* ===== Search ================================================================
*
* This module provides a fuzzy searching facility that supports broad as well
* as targeted queries. It must be configured with a collection of
* uniformly-shaped objects. These objects should contain at least 1 key that
* may be used to uniquely identify them.
*
* Query Grammar
* -------------
*
* A simple query will perform a fuzzy search on all configured attributes in a
* collection. Users may also perform a query on a specific attribute using the
* following grammar:
*
* '<attribute>:<query>'
*
* If `query` contains whitespace, the <query> portion may be wrapped in double
* quotation marks:
*
* '<attribute>:"<query>"'
*
* Queries may include any combination of attribute selectors as well as general
* search terms:
*
* '<term> <term> <attribute>:<query> <attribute>:"<query>" <term>'
*
* -----------------------------------------------------------------------------
*
* See: https://fusejs.io/
*/
/**
* Provided a SearchFactoryOptions object, returns a Search object.
*/
function SearchFactory(options) {
	/**
	* @private
	*
	* Keep a cache of Fuse instances for each attribute that we search on. This
	* prevents unnecessary re-indexing.
	*/
	const searchers = /* @__PURE__ */ new Map();
	/**
	* @private
	*
	* Custom Fuse.js "getter" function that will be invoked when traversing paths
	* in collection members. The function is responsible for returning the value
	* at the indicated path which, per Fuse requirements, must be a string or an
	* array of strings. By using a custom function, we can type-cast non-string
	* values to strings for the purposes of matching search results. This will
	* allow the user to use attribute queries such as 'original:true' or
	* 'nsfw:false'.
	*/
	const customGetFn = (item, path$1) => {
		const value = path(Array.isArray(path$1) ? path$1 : split(".", path$1), item);
		const valueType = type(value);
		switch (valueType) {
			case "String": return String(value);
			case "Array": return value;
			case "Boolean":
			case "Number": return String(value);
			case "Null":
			case "Undefined": return "false";
			default: throw new Error(`[Search::getFn] Unable to parse value of type "${valueType}" at path "${String(path$1)}".`);
		}
	};
	/**
	* @private
	*
	* Provided a string, returns the number of words therein.
	*/
	const wordCount = (input) => input.split(/\s+/g).length;
	/**
	* @private
	*
	* De-dupes search results that are collected from multiple Fuse instances.
	*
	* Results must not be post-filtered by score: with `threshold` set to 0,
	* every result Fuse returns is already an exact match, and the score scale
	* has changed between Fuse.js major versions, making any cutoff arbitrary.
	*/
	const processResults = (results) => {
		return uniqBy((result) => options.identity(result.item), results);
	};
	/**
	* @private
	*
	* Create Fuse instances for each configured attribute as well as a general
	* instance that searches across all configured attributes.
	*/
	const createFuseInstances = (collection) => {
		forEach(([attribute, path]) => {
			searchers.set(attribute, new entry_default(collection, {
				...BASE_CONFIG,
				getFn: customGetFn,
				keys: [path]
			}));
		}, toPairs(options.keys ?? []));
		searchers.set(GENERAL_SEARCHER, new entry_default(collection, {
			...BASE_CONFIG,
			getFn: customGetFn,
			keys: values(options.keys)
		}));
	};
	const parseQueryString = (query) => {
		let remainingQuery = query;
		const attributeQueries = [];
		forEach((curPattern) => {
			if (remainingQuery.length === 0) return;
			forEach((match) => {
				if (!match.groups) return;
				const attribute = match.groups.attribute.trim();
				const query = match.groups.query.trim();
				if (!searchers.has(attribute)) return;
				remainingQuery = remainingQuery.replace(match[0], "").trim();
				attributeQueries.push({ [attribute]: query });
			}, [...remainingQuery.matchAll(curPattern)]);
		}, [UNQUOTED_EXPRESSION_PATTERN, QUOTED_EXPRESSION_PATTERN]);
		return {
			query: remainingQuery.trim(),
			attributeQueries
		};
	};
	const buildQueryString = (queryObject) => {
		const queryTerms = [];
		forEach(forEachObjIndexed((query, attribute) => {
			if (!searchers.has(attribute)) throw new Error(`[Search::buildQueryString] Unknown attribute: "${attribute}".`);
			const formattedQuery = wordCount(query) > 1 ? `"${query}"` : query;
			queryTerms.push(`${attribute}:${formattedQuery}`);
		}), queryObject.attributeQueries ?? []);
		return join(" ", prepend(queryObject.query, queryTerms)).trim();
	};
	const search = memoizeWith(identity, (queryString) => {
		let results = [];
		const { query, attributeQueries } = parseQueryString(queryString);
		forEach(forEachObjIndexed((attributeQuery, attribute) => {
			if (!attributeQuery) return;
			const searcherForAttribute = searchers.get(attribute);
			if (!searcherForAttribute) return;
			const resultsForAttribute = searcherForAttribute.search(attributeQuery);
			if (results.length === 0) results = resultsForAttribute;
			else results = innerJoin((a, b) => {
				return options.identity(a.item) === options.identity(b.item);
			}, results, resultsForAttribute);
		}), attributeQueries ?? []);
		if (query) {
			const querySearcher = searchers.get(GENERAL_SEARCHER);
			if (querySearcher) {
				const queryResults = querySearcher.search(query);
				results = results.length === 0 ? queryResults : innerJoin((a, b) => {
					return options.identity(a.item) === options.identity(b.item);
				}, results, queryResults);
			} else throw new Error("[Search] Unable to find the generic searcher.");
		}
		return processResults(results);
	});
	createFuseInstances(options.collection);
	return {
		search,
		parseQueryString,
		buildQueryString
	};
}
// \0vite/preload-helper.js
var import_localforage = /* @__PURE__ */ __toESM(require_localforage());
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		seen[href] = void 0;
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				if ((isCss ? preloadedHrefs.styles : preloadedHrefs.all).has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					link.addEventListener("load", res);
					link.addEventListener("error", () => rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`)));
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// src/lib/convert-image.ts
/**
* ===== Image Converter =======================================================
*
* This module is responsible for converting WebP images to PNG images on
* browsers that do not support WebP. Because we will be getting multiple
* simultaneous calls to this function when the site loads, we use an
* asynchronous task queue to limit concurrency of image conversion jobs.
*/
/**
* Caches our WebP converter instance so we only import/instantiate it once.
*/
var converter;
/**
* Dynamically imports web-hero, creates a converter instance, and returns a
* Promise that resolves with the instance. This allows us to load this module
* (which is rather large) only when we need to use it, and also ensures we only
* import/instantiate it once.
*/
async function importWebpHero() {
	if (!converter) converter = new Promise(async (resolve) => {
		const modules = await Promise.all([__vitePreload(() => import(
			/* webpackChunkName: "webp-hero" */
			"./vendor-DRZtk3Q_.js"
).then((n) => n.g), __vite__mapDeps([0,1])), __vitePreload(() => import(
			/* webpackChunkName: "webp-hero-machine" */
			"./vendor-DRZtk3Q_.js"
).then((n) => n.h), __vite__mapDeps([0,1]))]);
		const { Webp } = modules[0];
		const { WebpMachine, defaultDetectWebpImage } = modules[1];
		const webp = new Webp();
		webp.Module.doNotCaptureKeyboard = true;
		resolve(new WebpMachine({
			webp,
			webpSupport: detectWebpSupport(),
			detectWebpImage: defaultDetectWebpImage
		}));
	});
	return converter;
}
/**
* Ensures we check for WebP support only once.
*/
var hasWebpSupportPromise = detectWebpSupport();
/**
* Module-local asynchronous queue facility that will allow us to limit the
* number of concurrent image conversion operations.
*/
var imageConversionQueue = new PQueue({ concurrency: 1 });
/**
* Provided a UInt8Array or Buffer containing image data, returns the image's
* MIME type.
*/
async function getImageMimeType(rawImageData) {
	const typeInfo = await fileTypeFromBuffer(rawImageData);
	if (!typeInfo || !typeInfo.mime.startsWith("image/")) throw new Error("[getImageMimeType] Unable to determine MIME type of image.");
	if (typeInfo.ext === "apng") return "image/png";
	return typeInfo.mime;
}
/**
* Converts a Uint8Array to a base-64 encoded string.
*/
function uInt8ToBase64(data) {
	let strData = "";
	for (const byte of data) strData += String.fromCharCode(byte);
	return btoa(strData);
}
/**
* If the browser has WebP support, the image data is converted into a base-64
* encoded string and returned. Otherwise, the image is converted to PNG using
* webp-hero and returned as a base-64 encoded string. Both variants are
* suitable for using in the "src" attribute of an img tag.
*/
async function convertImage(rawImageData) {
	const mimeType = await getImageMimeType(rawImageData);
	const hasWebpSupport = await hasWebpSupportPromise;
	if (mimeType === "image/webp" && !hasWebpSupport) return imageConversionQueue.add(async () => {
		try {
			const converter = await importWebpHero();
			await pWaitFor(() => converter.busy === false);
			return await converter.decode(rawImageData);
		} catch (err) {
			console.error(`[convertImage] Image conversion failed: ${err.message}`);
			throw err;
		}
	});
	return `data:${mimeType};base64,${uInt8ToBase64(rawImageData)}`;
}
// src/lib/error.ts
var ErrorWithCode = class ErrorWithCode extends Error {
	code;
	constructor(code, message) {
		super(message);
		this.code = code ?? "UNKNOWN";
	}
	static from = (code, err) => {
		const errWithCode = new ErrorWithCode(code, err.message);
		errWithCode.stack = err.stack;
		return errWithCode;
	};
};
require_bytes();
/**
* Used for analytics.
*/
function sendPackBeacon(packId) {
	try {
		const beaconData = new Blob([`target=${packId}`], { type: "application/x-www-form-urlencoded" });
		navigator.sendBeacon(API_URL_ANALYTICS, beaconData);
	} catch (err) {
		console.log(`${err}. No worries, it's okay!`);
	}
}
/**
* Used for analytics.
*/
function sendHomeBeacon() {
	sendPackBeacon("home");
}
/**
* Returns true if the provided error was thrown because the browser is blocking
* use of local storage and/or other storage back-ends.
*/
function isStorageUnavailableError(err) {
	const patterns = [/the quota has been exceeded/gi];
	if (err?.message) return Boolean(find((curPattern) => test(curPattern, err.message), patterns));
	return false;
}
// src/lib/stickers.ts
/**
* This module contains several functions for loading, fetching, decrypting, and
* caching stickers. Most notably, we fall back to a WebP-toPNG conversion when
* on browsers that do not natively support WebP. It should be noted that this
* process is time/CPU intensive and can cause have a significant performance
* impact on the user's experience. Through queueing and max concurrency
* settings, Safari seems to be able to handle this load without issue (albeit
* far more slowly than Chrome).
*/
/**
* Promise that will resolve with the list of sticker packs enumerated in
* stickers.yaml. This collection will contain only those data from a
* StickerPack that we want to search on or that we need to display a sticker
* pack preview card. We use a promise here rather than the array itself to
* ensure that if multiple calls to getStickerPackDirectory are made before the
* initial request for partials.json resolves, we only make a single request
* and only populate the directory once.
*/
var stickerPackDirectoryPromise;
/**
* Promise that will resolve with the first page of sticker packs (the fast
* initial render set). Cached like the full directory so that repeat callers
* share a single request.
*/
var stickerPackDirectoryLimitedPromise;
/**
* The limited directory once it has resolved. Pack lookups (getStickerPack)
* use this to answer immediately for packs in the initial set, without
* waiting for the full directory to load.
*/
var stickerPackDirectoryLimited;
/**
* In-memory cache of StickerPack objects.
*/
var stickerPackCache = /* @__PURE__ */ new Map();
/**
* Module-local browser-storage-backed cache used for sticker image data.
*/
var stickerImageCache = import_localforage.default.createInstance({
	name: "Signal Stickers",
	storeName: "Image Cache"
});
/**
* Resolves with a list of StickerPackPartial objects.
*/
async function getStickerPackDirectory() {
	if (!stickerPackDirectoryPromise) stickerPackDirectoryPromise = getPacks();
	return stickerPackDirectoryPromise;
}
/**
* Resolves with the first `limit` packs. Used for the fast initial render; the full
* directory is fetched separately via getStickerPackDirectory().
*/
function getStickerPackDirectoryLimited(limit) {
	if (!stickerPackDirectoryLimitedPromise) stickerPackDirectoryLimitedPromise = getPacks(limit).then((packs) => {
		stickerPackDirectoryLimited = packs;
		return packs;
	});
	return stickerPackDirectoryLimitedPromise;
}
/**
* Resolves with the directory to use for a pack metadata lookup: the limited
* directory if it has already loaded and contains the pack (so opening one of
* the initial packs does not wait for the full directory), otherwise the full
* directory (which resolves immediately once it has loaded).
*/
async function getDirectoryForPack(id) {
	if (stickerPackDirectoryLimited && find(pathEq(id, ["meta", "id"]), stickerPackDirectoryLimited)) return stickerPackDirectoryLimited;
	return getStickerPackDirectory();
}
/**
* Provided a sticker pack ID and optional key, queries the Signal API and
* resolves with 'full' StickerPack object.
*/
async function getStickerPack(id, key) {
	const cacheKey = key ? `${id}-${key}` : id;
	try {
		if (!stickerPackCache.has(cacheKey)) {
			const directory = await getDirectoryForPack(id);
			const partial = find(pathEq(id, ["meta", "id"]), directory);
			const finalKey = partial?.meta.key ?? key;
			if (!finalKey) throw new ErrorWithCode("NO_KEY_PROVIDED", `No key provided for unlisted pack: ${id}.`);
			const stickerPack = {
				meta: partial ? {
					...partial.meta,
					unlisted: false
				} : {
					id,
					key: finalKey,
					unlisted: true
				},
				manifest: await getStickerPackManifest(id, finalKey)
			};
			stickerPackCache.set(cacheKey, stickerPack);
		}
		return stickerPackCache.get(cacheKey);
	} catch (err) {
		if (err.isAxiosError && err.response.status === 403) throw new ErrorWithCode("MANIFEST_DECRYPT", `[getStickerPack] ${err.stack}`);
		throw new ErrorWithCode(err.code, `[getStickerPack] ${err.stack}`);
	}
}
/**
* Provided a sticker pack ID, pack key, and sticker ID, and queries the Signal
* API and resolves with a base-64 encoded string containing either WebP or PNG
* data (based on client support for the former) for the indicated sticker.
*/
async function getConvertedStickerInPack(id, key, stickerId) {
	let convertedImage = "";
	try {
		const cacheKey = `${id}-${stickerId}`;
		if (!await stickerImageCache.getItem(cacheKey)) {
			convertedImage = await convertImage(await getStickerInPack(id, key, stickerId));
			await stickerImageCache.setItem(cacheKey, convertedImage);
			return convertedImage;
		}
		return await stickerImageCache.getItem(cacheKey);
	} catch (err) {
		if (!isStorageUnavailableError(err)) throw new Error(`[getConvertedStickerInPack] Error getting sticker: ${err.message}`);
	}
	return convertedImage;
}
// src/contexts/StickersContext.tsx
var Context = import_react.createContext({});
var Provider = (props) => {
	const [allStickerPacks, setAllStickerPacks] = import_react.useState();
	const [isDirectoryComplete, setIsDirectoryComplete] = import_react.useState(false);
	const [searchQuery, setSearchQuery] = import_react.useState("");
	const [sortOrder, setSortOrder] = import_react.useState("");
	const [searchResults, setSearchResults] = import_react.useState([]);
	const [showNsfw, setShowNsfw] = import_react.useState(false);
	const searcher = import_react.useMemo(() => SearchFactory({
		collection: allStickerPacks ?? [],
		identity: path(["meta", "id"]),
		keys: {
			title: ["manifest", "title"],
			author: ["manifest", "author"],
			tag: ["meta", "tags"],
			nsfw: ["meta", "nsfw"],
			original: ["meta", "original"],
			animated: ["meta", "animated"],
			editorschoice: ["meta", "editorschoice"]
		}
	}), [allStickerPacks]);
	/**
	* [Memo] True when the current search query includes an editorschoice:true
	* filter, regardless of other filters or text terms.
	*/
	const hasEditorsChoiceFilter = import_react.useMemo(() => {
		if (searchQuery.length === 0) return false;
		return searcher.parseQueryString(searchQuery).attributeQueries?.some((aq) => aq.editorschoice === "true") ?? false;
	}, [searcher, searchQuery]);
	/**
	* [Effect] Progressive directory load. Show the first page of packs as soon
	* as possible, then swap in the full directory when it lands.
	*/
	(0, import_use_async_effect.default)(async () => {
		const fullPromise = getStickerPackDirectory().catch((err) => {
			console.error("[StickersContext] Failed to load full sticker pack directory", err);
		});
		const limited = await getStickerPackDirectoryLimited(128);
		setAllStickerPacks(limited);
		const full = await fullPromise;
		if (full) setAllStickerPacks(full);
		setIsDirectoryComplete(true);
	}, []);
	/**
	* [Effect] Update `searchResults` when the query, sort, or pack set changes.
	* The default view (no query, no sort) shows all available packs in the
	* API's default order; any other view only computes once the full directory
	* has loaded.
	*/
	import_react.useEffect(() => {
		if (searchQuery.length === 0 && sortOrder === "") {
			setSearchResults(allStickerPacks ? map((stickerPack) => ({ item: stickerPack }), allStickerPacks) : []);
			return;
		}
		if (!isDirectoryComplete || !allStickerPacks) return;
		if (searchQuery.length > 0) {
			setSearchResults(searcher.search(searchQuery));
			return;
		}
		let orderedSearchResults = map((stickerPack) => ({ item: stickerPack }), allStickerPacks);
		let sortKey = "";
		switch (sortOrder) {
			case "trending":
				sortKey = "hotviews";
				break;
			case "mostViewed": sortKey = "totalviews";
		}
		if (sortKey) orderedSearchResults = orderedSearchResults.sort((a, b) => (a.item.meta[sortKey] ?? 0) > (b.item.meta[sortKey] ?? 0) ? -1 : 1);
		setSearchResults(orderedSearchResults);
	}, [
		allStickerPacks,
		searcher,
		searchQuery,
		sortOrder,
		showNsfw,
		isDirectoryComplete
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context.Provider, {
		value: {
			allStickerPacks,
			isDirectoryComplete,
			searcher,
			searchQuery,
			searchResults,
			setSearchQuery,
			sortOrder,
			setSortOrder,
			showNsfw,
			setShowNsfw,
			hasEditorsChoiceFilter
		},
		children: props.children
	});
};
// src/components/layout/Navbar.css.ts
var __default__$1 = { navbar: "myh45u0" };
// src/components/layout/Navbar.tsx
var navLinks = [
	{
		title: "Contribute",
		href: "/contribute"
	},
	{
		title: "About",
		href: "/about"
	},
	{
		title: "Help Signalstickers to stay alive!",
		href: "https://ko-fi.com/signalstickers",
		external: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiKofi, { className: "d-none d-md-inline" }),
			" Donate",
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "d-md-none",
				children: ["\xA0on Ko-Fi ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsBoxArrowUpRight, {})]
			})
		] })
	},
	{
		title: "RSS",
		href: "https://api.signalstickers.org/feed/rss/",
		external: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "d-md-none",
			children: ["RSS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsBoxArrowUpRight, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaRss, { className: "d-none d-md-inline" })] })
	},
	{
		title: "GitHub Repository",
		href: "https://github.com/signalstickers/signalstickers",
		external: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "d-md-none",
			children: ["GitHub ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsBoxArrowUpRight, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaGithub, { className: "d-none d-md-inline" })] })
	}
];
var NAVBAR_TOGGLE_ID = "navbar-toggle";
function NavbarComponent() {
	const [darkMode, setDarkMode] = import_react.useContext(Context$1)("darkMode");
	const { setSearchQuery } = import_react.useContext(Context);
	/**
	* Toggles dark mode.
	*/
	const toggleDarkMode = import_react.useCallback(() => {
		setDarkMode(!darkMode);
	}, [darkMode]);
	/**
	* Closes the navigation menu (on small devices) upon navigation.
	*/
	const collapseNavigation = import_react.useCallback(() => {
		$(`#${NAVBAR_TOGGLE_ID}`).collapse("hide");
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: (0, import_classnames.default)(__default__$1.navbar, "navbar navbar-expand-md navbar-dark"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "navbar-brand",
					onClick: () => {
						collapseNavigation();
						setSearchQuery("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: favicon_default,
						alt: "Signal Stickers Logo"
					}), " Signal Stickers"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "navbar-toggler",
					"data-toggle": "collapse",
					"data-target": `#${NAVBAR_TOGGLE_ID}`,
					"aria-controls": NAVBAR_TOGGLE_ID,
					"aria-expanded": "false",
					"aria-label": "Toggle Navigation",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BsList, { className: "menu-icon" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: NAVBAR_TOGGLE_ID,
					className: "collapse navbar-collapse",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "navbar-nav ml-auto mt-2 mt-md-0 pb-xs-0",
						children: [navLinks.map((navLink) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "nav-item",
							children: navLink.external ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								href: navLink.href,
								title: navLink.title,
								className: "nav-link py-3 py-md-2",
								children: navLink.children ?? navLink.title
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
								to: navLink.href,
								title: navLink.title,
								className: ({ isActive }) => (0, import_classnames.default)("nav-link py-3 py-md-2", isActive && "active"),
								onClick: collapseNavigation,
								children: navLink.children ?? navLink.title
							})
						}, navLink.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "nav-item",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-link nav-link py-3 py-md-2",
								title: "Dark Mode",
								onClick: toggleDarkMode,
								children: darkMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "d-inline-block d-md-none mr-1",
									children: "Light mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiSun, {})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "d-inline-block d-md-none mr-1",
									children: "Dark mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiMoon, {})] })
							})
						})]
					})
				})
			]
		})
	});
}
// src/components/layout/SuspenseFallback.tsx
function SuspenseFallback() {
	const [showSpinner, setShowSpinner] = import_react.useState(false);
	/**
	* Time in milliseconds to wait after the component mounts before showing the
	* loading spinner. Hiding the spinner on faster page transitions can improve
	* perceived performance.
	*/
	const SPINNER_DELAY = 2e3;
	import_react.useEffect(() => {
		const timeoutHandle = setTimeout(() => {
			setShowSpinner(true);
		}, SPINNER_DELAY);
		return () => {
			clearTimeout(timeoutHandle);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "d-flex align-items-center justify-content-center flex-grow-1",
		children: showSpinner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "spinner-border",
			role: "status",
			style: {
				borderWidth: "2px",
				color: "rgba(0, 0, 0, 0.5)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Loading..."
			})
		})
	});
}
curriedSaturate$1(.2, "#DC3545");
/**
* Gold color used for Editor's Choice sparkles (RGB components for rgba() usage).
*/
var SPARKLE_GOLD = "218, 165, 32";
curriedDarken$1(.1, "#6C757D");
curriedDarken$1(.255, "#6C757D");
curriedLighten$1(.18, "#6C757D");
/**
* Darker version of Bootstrap's --primary color.
*/
var PRIMARY_DARKER = curriedDarken$1(.15, "#007BFF");
/**
* Lighter version of Bootstrap's --primary color.
*/
var PRIMARY_LIGHTER = curriedLighten$1(.2, "#007BFF");
curriedDarken$1(.01, "#343A40");
// src/components/layout/AppLayout.css.ts
var __default__ = { container: "ll2jjc0" };
// src/components/layout/AppLayout.tsx
var Home = import_react.lazy(async () => __vitePreload(() => import("./Home-DbH37DMw.js"), __vite__mapDeps([2,1,0,3,4,5,6])));
var Pack = import_react.lazy(async () => __vitePreload(() => import("./StickerPackDetail-CAU_uaox.js"), __vite__mapDeps([7,1,0,3,4,8])));
var Contribute = import_react.lazy(async () => __vitePreload(() => import("./Contribute-DgVXGKsB.js"), __vite__mapDeps([9,1,0,5,10])));
var ContributionStatus = import_react.lazy(async () => __vitePreload(() => import("./ContributionStatus-C_xvBE8y.js"), __vite__mapDeps([11,1,0,10])));
var About = import_react.lazy(async () => __vitePreload(() => import("./About-BJ3oKaoG.js"), __vite__mapDeps([12,1,0])));
var Report = import_react.lazy(async () => __vitePreload(() => import("./Report-C3OGmBda.js"), __vite__mapDeps([13,1,0,10])));
function AppLayout() {
	const [darkMode] = import_react.useContext(Context$1)("darkMode");
	const [ref, percentage] = useScrollPercentage();
	/**
	* [Effect]
	*
	* Apply classes to <body> to indicate the current theme. We do this here
	* (even though we are a child of <body>) because this is the highest level
	* React component in our tree that renders actual HTML.
	*/
	import_react.useEffect(() => {
		const bodyEl = document.querySelector("body");
		if (!bodyEl) return;
		if (darkMode) {
			bodyEl.classList.add("theme-dark");
			bodyEl.classList.remove("theme-light");
		} else {
			bodyEl.classList.add("theme-light");
			bodyEl.classList.remove("theme-dark");
		}
	}, [darkMode]);
	/**
	* [Effect]
	*
	* Ensures that the background color shown during over-scroll matches adjacent
	* content. Unfortunately the only way this can be reliably done at the moment
	* is by changing the body's background color. To minimize performance impact,
	* we run this function asynchronously and throttle calls to a maximum of 10
	* times per second.
	*/
	(0, import_use_async_effect.default)(pThrottle({
		limit: 10,
		interval: 1e3
	})(() => {
		const bodyEl = document.querySelector("body");
		if (!bodyEl) return;
		if (darkMode) bodyEl.style.backgroundColor = percentage < .5 ? PRIMARY_DARKER : "var(--dark)";
		else bodyEl.style.backgroundColor = percentage < .5 ? "var(--primary)" : "var(--white)";
	}), [percentage, darkMode]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavbarComponent, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: __default__.container,
		ref,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container d-flex flex-column flex-grow-1",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SuspenseFallback, {}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Routes, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
						path: "/",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
						path: "/pack/:packId/report",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Report, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
						path: "/pack/:packId",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pack, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
						path: "/contribute",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contribute, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
						path: "/contribution-status",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContributionStatus, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
						path: "/about",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {})
					})
				] })
			})
		})
	})] });
}
// src/components/App.tsx
function App() {
	sendHomeBeacon();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconContext.Provider, {
		value: {
			className: "icon",
			style: {
				lineHeight: "1em",
				verticalAlign: "-0.125em",
				minHeight: "1em",
				minWidth: "1em"
			}
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Provider$1, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Provider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserRouter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLayout, {}) }) }) })
	}) });
}
// src/index.tsx
render("#root", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
export { getConvertedStickerInPack as a, sendPackBeacon as c, Context as i, ExternalLink as l, PRIMARY_LIGHTER as n, getStickerPack as o, SPARKLE_GOLD as r, getStickerPackDirectory as s, PRIMARY_DARKER as t };

//# sourceMappingURL=index--gcv7l4U.js.map