// src/etc/constants.ts
/**
* Regular expression used to validate signal.art URLs for sticker packs, with
* groups [_, pack_id, pack_key]
*/
var SIGNAL_ART_URL_PATTERN = /^https:\/\/signal.art\/addstickers\/#pack_id=([\dA-Za-z]{32})&pack_key=([\dA-Za-z]{64})$/g;
/**
* API urls
*/
var API_BASE_URL = "https://api.signalstickers.org/v2";
var API_URL_PACKS = `${API_BASE_URL}/packs`;
var API_URL_SECURITY_QUESTION = `${API_BASE_URL}/security-question`;
var API_URL_STATUS = `${API_BASE_URL}/packs/status`;
var API_URL_REPORT = `${API_BASE_URL}/packs/report`;
var API_URL_ANALYTICS = `${API_BASE_URL}/analytics`;
// src/lib/api.ts
/**
* Error thrown for any non-2xx v2 response. `type` is the first detail's stable
* code (e.g. 'wrong_answer'); branch on it, not on `msg`.
*/
var ApiError = class extends Error {
	status;
	details;
	type;
	msg;
	constructor(status, details) {
		super(details[0]?.msg ?? `Request failed with status ${status}`);
		this.name = "ApiError";
		this.status = status;
		this.details = details;
		this.type = details[0]?.type ?? "";
		this.msg = details[0]?.msg ?? "";
	}
};
/**
* Field path of the first error detail, relative to the request body's
* `data` parameter: ["body", "data", "pack", "source"] → "pack.source".
* Undefined when the error is not tied to a specific body field (e.g. a 500
* or a query-parameter error).
*/
function errorFieldPath(err) {
	const loc = err.details[0]?.loc;
	if (!loc) return;
	const dataIdx = loc.findIndex((part) => part === "data");
	if (dataIdx === -1 || dataIdx === loc.length - 1) return;
	return loc.slice(dataIdx + 1).join(".");
}
/**
* Low-level v2 request helper. Throws ApiError on non-2xx; resolves to
* `undefined` on 204 (empty body).
*/
async function request(path, init = {}) {
	const headers = new Headers({ Accept: "application/json" });
	new Headers(init.headers).forEach((value, key) => {
		headers.set(key, value);
	});
	const response = await fetch(path, {
		...init,
		headers
	});
	if (response.status === 204) return;
	const body = await response.json().catch(() => void 0);
	if (!response.ok) throw new ApiError(response.status, body?.detail ?? []);
	return body;
}
function getPacks(limit) {
	return request(`${API_URL_PACKS}${limit != null ? `?limit=${limit}` : ""}`);
}
function getSecurityQuestion() {
	return request(API_URL_SECURITY_QUESTION, { method: "POST" });
}
function contributePack(payload) {
	return request(API_URL_PACKS, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload)
	});
}
function getPackStatus(id, key) {
	return request(`${API_URL_STATUS}?${new URLSearchParams({
		id,
		key
	}).toString()}`);
}
function reportPack(payload) {
	return request(API_URL_REPORT, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload)
	});
}
export { getPacks as a, API_URL_ANALYTICS as c, getPackStatus as i, SIGNAL_ART_URL_PATTERN as l, contributePack as n, getSecurityQuestion as o, errorFieldPath as r, reportPack as s, ApiError as t };

//# sourceMappingURL=api-CP8eX8pu.js.map