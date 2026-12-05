import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { A as require_jsx_runtime, At as require_react, Dt as useParams, _t as require_use_async_effect, d as Form, f as Formik, gt as require_classnames, l as ErrorMessage, u as Field, xt as Link } from "./vendor-DRZtk3Q_.js";
import { o as getSecurityQuestion, r as errorFieldPath, s as reportPack, t as ApiError } from "./api-CP8eX8pu.js";
import { o as getStickerPack } from "./index--gcv7l4U.js";
// src/components/report/Report.tsx
var import_classnames = /* @__PURE__ */ __toESM(require_classnames());
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_use_async_effect = /* @__PURE__ */ __toESM(require_use_async_effect());
var import_jsx_runtime = require_jsx_runtime();
/**
* Initial values for the form.
*/
var initialValues = {
	secAnswer: "",
	submitterComments: ""
};
/**
* Validators for each field in our form.
*/
var validators = {
	secAnswer: (secAnswer) => {
		if (secAnswer === "") return "This field is required.";
	},
	submitterComments: (submitterComments) => {
		if (submitterComments.length <= 30) return "Please give more details (min 30 chars).";
	}
};
function ReportPack() {
	const [hasBeenSubmitted, setHasBeenSubmitted] = import_react.useState(false);
	const [requestSent, setRequestSent] = import_react.useState(false);
	const [reportRequestToken, setReportRequestToken] = import_react.useState("");
	const [reportRequestQuestion, setReportRequestQuestion] = import_react.useState("");
	const { packId } = useParams();
	const [stickerPack, setStickerPack] = import_react.useState();
	/**
	* [Effect] Set `stickerPack` when the component mounts.
	*/
	(0, import_use_async_effect.default)(async () => {
		try {
			if (!packId) return;
			setStickerPack(await getStickerPack(packId));
		} catch {}
	}, [packId]);
	/**
	* Get a security question
	*/
	const fetchReportRequest = import_react.useCallback(async () => {
		try {
			const q = await getSecurityQuestion();
			setReportRequestQuestion(q.security_question);
			setReportRequestToken(q.security_id);
		} catch (err) {
			console.error("[Report] Unable to fetch security question", err);
		}
	}, []);
	/**
	* Get a security question at loading
	*/
	import_react.useEffect(() => {
		setTimeout(() => {
			fetchReportRequest();
		}, 3e3);
	}, [fetchReportRequest]);
	/**
	* Sets 'hasBeenSubmitted' when the Submit button is clicked. We need this
	* because Formik will not call our onSubmit function when the submit button
	* is clicked _but_ validation fails. This makes sense, but because we want to
	* change the way validation errors are presented to the user after the first
	* submit attempt, we need to track "attempts" separately.
	*/
	const onSubmitClick = import_react.useCallback(() => {
		setHasBeenSubmitted(true);
	}, [setHasBeenSubmitted]);
	/**
	* Called when the form is submitted and has passed validation.
	*/
	const onSubmit = import_react.useCallback(async (values, { setErrors }) => {
		if (!packId) return;
		const payload = {
			pack_id: packId,
			content: values.submitterComments,
			security_id: reportRequestToken,
			security_answer: values.secAnswer
		};
		try {
			await reportPack(payload);
			setRequestSent(true);
			window.scrollTo({
				top: document.body.scrollHeight,
				behavior: "smooth"
			});
		} catch (err) {
			if (err instanceof ApiError) switch (err.type) {
				case "wrong_answer":
					setErrors({ secAnswer: err.msg });
					break;
				case "security_verification_failed":
					setErrors({ secAnswer: err.msg });
					fetchReportRequest();
					break;
				case "unknown_pack":
					setErrors({ submitterComments: err.msg });
					break;
				default: switch (errorFieldPath(err)) {
					case "content":
						setErrors({ submitterComments: err.msg });
						break;
					case "security_answer":
						setErrors({ secAnswer: err.msg });
						break;
					default: setErrors({ secAnswer: err.msg || "Something went wrong. Please try again." });
				}
			}
			else setErrors({ secAnswer: "Something went wrong. Please try again." });
		}
	}, [
		fetchReportRequest,
		packId,
		reportRequestToken
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-4 p-lg-3 px-lg-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mb-4",
						children: "Report a pack"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-lg-3 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use this form to report a pack to Signalstickers' admins." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Please add context and explain why you are reporting this pack." })]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "pt-3 pb-2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-md-10 offset-md-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formik, {
						initialValues,
						onSubmit,
						validateOnChange: hasBeenSubmitted,
						validateOnBlur: hasBeenSubmitted,
						children: ({ errors, isValidating, isSubmitting }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Form, {
							noValidate: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "form-row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "col-12",
											htmlFor: "pack-title",
											children: ["Pack to report", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												type: "text",
												id: "pack-title",
												name: "pack-title",
												className: "form-control mt-2",
												disabled: true,
												value: stickerPack?.manifest.title
											})]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "form-row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: (0, import_classnames.default)("col-12", errors.submitterComments && "text-danger"),
											htmlFor: "submitterComments",
											children: [
												"Why are you reporting this pack?",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
													as: "textarea",
													type: "textarea",
													id: "submitterComments",
													name: "submitterComments",
													className: (0, import_classnames.default)("form-control mt-2", errors.submitterComments && "is-invalid"),
													disabled: requestSent,
													validate: validators.submitterComments,
													maxLength: "1999"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
													className: "form-text text-muted",
													children: "Describe the problem here. Do not enter personal information."
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "invalid-feedback",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "submitterComments" }), "\xA0"]
												})
											]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "form-row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: (0, import_classnames.default)("col-12", errors.secAnswer && "text-danger"),
											htmlFor: "secAnswer",
											children: [
												reportRequestQuestion,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
													type: "text",
													id: "secAnswer",
													name: "secAnswer",
													validate: validators.secAnswer,
													className: (0, import_classnames.default)("form-control", "mt-2", errors.secAnswer && "is-invalid"),
													disabled: requestSent
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
													className: "form-text text-muted",
													children: "This question helps us to make sure that you are not a robot. The answer is a single word or number, without quotes."
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "invalid-feedback",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "secAnswer" }), "\xA0"]
												})
											]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "form-row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "col-12",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "alert alert-warning",
													role: "alert",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
														"N.B. This is ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("u", { children: "not" }),
														" a communication tool for general feedback."
													] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use this form only to report content issues to the moderators. Reports are private and seen only by moderators." })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "submit",
													className: `btn btn-block btn-lg ${requestSent ? "btn-success" : "btn-primary "}`,
													disabled: isSubmitting || isValidating || requestSent,
													onClick: onSubmitClick,
													children: [requestSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Report sent, thanks!" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Report" }), isSubmitting]
												}),
												requestSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													type: "reset",
													className: "btn btn-block btn-lg btn-primary",
													to: "/",
													children: "Return to homepage"
												}) : ""
											]
										})
									})
								})
							]
						})
					})
				})
			})
		]
	});
}
export { ReportPack as default };

//# sourceMappingURL=Report-C3OGmBda.js.map