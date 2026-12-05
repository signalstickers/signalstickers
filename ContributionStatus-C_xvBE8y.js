import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { A as require_jsx_runtime, At as require_react, d as Form, f as Formik, gt as require_classnames, l as ErrorMessage, u as Field, xt as Link } from "./vendor-DRZtk3Q_.js";
import { i as getPackStatus, l as SIGNAL_ART_URL_PATTERN, t as ApiError } from "./api-CP8eX8pu.js";
// src/components/contributionstatus/ContributionStatus.tsx
var import_classnames = /* @__PURE__ */ __toESM(require_classnames());
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Initial values for the form.
*/
var initialValues = { signalArtUrl: "" };
/**
* Validators for each field in our form.
*/
var validators = { signalArtUrl: (signalArtUrl) => {
	if (!signalArtUrl) return "This field is required.";
	if (!new RegExp(SIGNAL_ART_URL_PATTERN).exec(signalArtUrl)) return "Invalid signal.art URL.";
} };
function ContributionStatus() {
	const [packInfo, setPackInfo] = import_react.useState({
		error: "",
		pack_id: "",
		pack_title: "",
		status: "",
		status_comments: ""
	});
	/**
	* Called when the form is submitted and has passed validation.
	*/
	const onSubmit = import_react.useCallback(async (values) => {
		const matches = new RegExp(SIGNAL_ART_URL_PATTERN).exec(values.signalArtUrl);
		if (!matches) throw new Error("Unable to extract pack ID and pack key from signal.art URL.");
		const [, packId, packKey] = matches;
		try {
			const status = await getPackStatus(packId, packKey);
			setPackInfo({
				error: "",
				pack_id: status.pack_id,
				pack_title: status.pack_title,
				status: status.status,
				status_comments: status.status_comments ?? ""
			});
		} catch (err) {
			if (err instanceof ApiError && err.type === "unknown_pack") setPackInfo({
				error: err.msg,
				pack_id: "",
				pack_title: "",
				status: "",
				status_comments: ""
			});
			else setPackInfo({
				error: "Something went wrong. Please try again.",
				pack_id: "",
				pack_title: "",
				status: "",
				status_comments: ""
			});
		} finally {
			window.scrollTo({
				top: document.body.scrollHeight,
				behavior: "smooth"
			});
		}
	}, [packInfo]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-4 p-lg-3 px-lg-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mb-4",
						children: "Contribution status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-lg-3 mb-4",
						children: "If you proposed a pack via the Contribute page, you can use this form to check the status of your contribution!"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "pt-3 pb-2" }),
			packInfo.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-lg-3 mb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Oops!" }),
							" ",
							packInfo.error
						]
					})
				})
			}),
			packInfo.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-lg-3 mb-4",
						children: [
							"Your pack ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: packInfo.pack_title }),
							packInfo.status === "ONLINE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								" is ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "published" }),
								"! ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: `/pack/${packInfo.pack_id}`,
									children: "Check it here."
								})
							] }),
							packInfo.status === "IN_REVIEW" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								" is ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "still in review" }),
								"! Real humans will soon check it."
							] }),
							packInfo.status === "REFUSED" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								" has ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "not been published" }),
								"."
							] }),
							packInfo.status_comments && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" Moderators left a comment: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: packInfo.status_comments })] })
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-md-10 offset-md-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formik, {
						initialValues,
						onSubmit,
						children: ({ errors, isValidating, isSubmitting }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Form, {
							noValidate: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "form-group",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-row",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: (0, import_classnames.default)("col-12", errors.signalArtUrl && "text-danger"),
										htmlFor: "signal-art-url",
										children: [
											"Signal.art URL:",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												type: "text",
												id: "signal-art-url",
												name: "signalArtUrl",
												validate: validators.signalArtUrl,
												className: (0, import_classnames.default)("form-control", "mt-2", errors.signalArtUrl && "is-invalid"),
												placeholder: "https://signal.art/addstickers/#pack_id=<your pack id>&pack_key=<your pack key>"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "signalArtUrl" }), "\xA0"] })
										]
									})
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "form-group",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-row",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "col-12",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											className: "btn btn-block btn-lg btn-primary",
											disabled: isSubmitting || isValidating,
											children: [isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Checking..." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Check status" }), isSubmitting]
										})
									})
								})
							})]
						})
					})
				})
			})
		]
	});
}
export { ContributionStatus as default };

//# sourceMappingURL=ContributionStatus-C_xvBE8y.js.map