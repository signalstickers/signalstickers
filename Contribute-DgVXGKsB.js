import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { A as require_jsx_runtime, At as require_react, F as pathEq, H as uniq, O as getStickerPackManifest, c as require_pluralize, d as Form, f as Formik, gt as require_classnames, l as ErrorMessage, p as useFormikContext, q as find, u as Field, xt as Link } from "./vendor-DRZtk3Q_.js";
import { a as getConvertedStickerInPack, l as ExternalLink, o as getStickerPack, s as getStickerPackDirectory } from "./index--gcv7l4U.js";
import { t as LoadingSpinner } from "./LoadingSpinner-BiQzlJlS.js";
import { l as SIGNAL_ART_URL_PATTERN, n as contributePack, o as getSecurityQuestion, r as errorFieldPath, t as ApiError } from "./api-CP8eX8pu.js";
// src/components/contribute/PackPreviewCard.tsx
var import_classnames = /* @__PURE__ */ __toESM(require_classnames());
var import_pluralize = /* @__PURE__ */ __toESM(require_pluralize());
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Error shown when a well-formed signal.art URL points to an invalid pack.
* Must stay in sync with the signalArtUrl validator in Contribute.tsx.
*/
var INVALID_PACK_ERROR = "Invalid sticker pack. Please check the pack ID and key.";
function PackPreviewCard(props) {
	const { url } = props;
	const { setFieldError } = useFormikContext();
	const [manifest, setManifest] = import_react.useState(null);
	const [coverImage, setCoverImage] = import_react.useState();
	const [isLoading, setIsLoading] = import_react.useState(false);
	/**
	* [Effect] Fetches the pack manifest (and cover image) for the current URL so
	* that the submitter gets a live preview of the pack they are contributing. A
	* well-formed URL pointing to an invalid pack sets the field error
	* immediately, without waiting for the first submit attempt.
	*
	* The 'cancelled' flag guards every setState and setFieldError call so that a
	* stale response cannot clear/set the error (or the preview) for a newer URL.
	*/
	import_react.useEffect(() => {
		const matches = new RegExp(SIGNAL_ART_URL_PATTERN).exec(url);
		if (!matches) {
			setManifest(null);
			setCoverImage(void 0);
			setIsLoading(false);
			return;
		}
		const [, packId, packKey] = matches;
		setIsLoading(true);
		(async () => {
			let packManifest;
			try {
				packManifest = await getStickerPackManifest(packId, packKey);
			} catch {
				setManifest(null);
				setCoverImage(void 0);
				setIsLoading(false);
				setFieldError("signalArtUrl", INVALID_PACK_ERROR);
				return;
			}
			setFieldError("signalArtUrl", void 0);
			setManifest(packManifest);
			setIsLoading(false);
			try {
				const image = await getConvertedStickerInPack(packId, packKey, packManifest.cover.id);
				setCoverImage(image);
			} catch (err) {
				console.error(`[PackPreviewCard::Effect::GetCover] ${err.message}`);
			}
		})();
	}, [url, setFieldError]);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSpinner, {});
	if (!manifest) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "d-flex align-items-center mt-2",
		children: [coverImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			className: "mr-3",
			style: {
				height: "72px",
				objectFit: "contain",
				width: "72px"
			},
			src: coverImage,
			alt: "Cover"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mr-3",
			style: {
				height: "72px",
				width: "72px"
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: manifest.title }) }),
			manifest.author && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["by ", manifest.author] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				manifest.stickers.length,
				" ",
				(0, import_pluralize.default)("sticker", manifest.stickers.length)
			] })
		] })]
	});
}
// src/components/contribute/TagInput.tsx
function TagInput({ name, tags, onTagsChange, maxTags, disabled, error }) {
	const inputRef = import_react.useRef(null);
	const [currentText, setCurrentText] = import_react.useState("");
	const addTag = import_react.useCallback((text) => {
		const trimmed = text.trim();
		const isBelowMaxTags = maxTags === void 0 || tags.length < maxTags;
		if (trimmed && !tags.includes(trimmed) && isBelowMaxTags) onTagsChange([...tags, trimmed]);
		setCurrentText("");
	}, [
		tags,
		onTagsChange,
		maxTags
	]);
	const handleKeyDown = import_react.useCallback((e) => {
		if (disabled) return;
		if (e.key === "," || e.key === "Enter") {
			e.preventDefault();
			addTag(currentText);
		} else if (e.key === "Backspace" && currentText === "") {
			e.preventDefault();
			if (tags.length > 0) {
				const lastTag = tags[tags.length - 1];
				onTagsChange(tags.slice(0, -1));
				setCurrentText(lastTag);
				if (inputRef.current) inputRef.current.focus();
			}
		}
	}, [
		disabled,
		currentText,
		tags,
		onTagsChange,
		addTag
	]);
	const handleInputChange = import_react.useCallback((e) => {
		setCurrentText(e.target.value);
	}, []);
	const removeTag = import_react.useCallback((index) => {
		onTagsChange(tags.filter((_, i) => i !== index));
	}, [tags, onTagsChange]);
	const handleTagClick = import_react.useCallback((index) => {
		if (disabled) return;
		removeTag(index);
	}, [disabled, removeTag]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: (0, import_classnames.default)("border rounded px-2 py-1 d-flex flex-wrap align-items-center", "min-h-tag-input", error && "is-invalid"),
		children: [tags.map((tag, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: (0, import_classnames.default)("btn btn-primary btn-sm px-2 py-1 rounded-lg text-capitalize text-nowrap mr-1 mb-1", disabled && "opacity-50 cursor-not-allowed"),
			disabled,
			onClick: () => handleTagClick(index),
			title: disabled ? "" : `Remove tag "${tag}"`,
			children: tag
		}, tag)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			ref: inputRef,
			type: "text",
			name,
			className: "border-0 shadow-none flex-grow-1",
			style: {
				minWidth: "8rem",
				display: "inline-block"
			},
			value: currentText,
			onChange: handleInputChange,
			onKeyDown: handleKeyDown,
			disabled,
			placeholder: disabled ? "" : "Type a tag + Enter"
		})]
	});
}
// src/components/contribute/Contribute.tsx
/**
* Minimum number of tags required to submit a pack.
*/
var MIN_TAGS = 2;
/**
* Maximum number of tags accepted by the API.
*/
var MAX_TAGS = 40;
/**
* Initial values for the form.
*/
var initialValues = {
	signalArtUrl: "",
	source: "",
	tags: "",
	isNsfw: null,
	isOriginal: null,
	isAiGenerated: null,
	secAnswer: "",
	submitterComments: ""
};
/**
* Validators for each field in our form.
*/
var validators = {
	signalArtUrl: async (signalArtUrl) => {
		if (!signalArtUrl) return "This field is required.";
		const matches = new RegExp(SIGNAL_ART_URL_PATTERN).exec(signalArtUrl);
		if (!matches) return "Invalid signal.art URL.";
		const [, packId, packKey] = matches;
		if (find(pathEq(["meta", "id"], packId), await getStickerPackDirectory())) return "A sticker pack with that ID already exists in the directory.";
		try {
			await getStickerPack(packId, packKey);
		} catch {
			return "Invalid sticker pack. Please check the pack ID and key.";
		}
	},
	source: (source) => {
		if (source && source.length > 256) return "This field must be no longer than 256 characters.";
	},
	tags: (tags) => {
		if (tags.split(",").map((tag) => tag.trim()).filter((tag) => tag.length).length < MIN_TAGS) return `Please add at least ${MIN_TAGS} tags to help other users find your pack.`;
	},
	isNsfw: (isNsfw) => {
		if (isNsfw === null) return "This field is required.";
	},
	isOriginal: (isOriginal) => {
		if (isOriginal === null) return "This field is required.";
	},
	isAiGenerated: (isAiGenerated) => {
		if (isAiGenerated === null) return "This field is required.";
	},
	secAnswer: (secAnswer) => {
		if (secAnswer === "") return "This field is required.";
	}
};
function ContributePack() {
	const [hasBeenSubmitted, setHasBeenSubmitted] = import_react.useState(false);
	const [requestSent, setRequestSent] = import_react.useState(false);
	const [securityId, setSecurityId] = import_react.useState("");
	const [securityQuestion, setSecurityQuestion] = import_react.useState("");
	const [tagArray, setTagArray] = import_react.useState([]);
	/**
	* Get a security question
	*/
	const fetchSecurityQuestion = import_react.useCallback(async () => {
		try {
			const q = await getSecurityQuestion();
			setSecurityQuestion(q.security_question);
			setSecurityId(q.security_id);
		} catch (err) {
			console.error("[Contribute] Unable to fetch security question", err);
		}
	}, []);
	/**
	* Get a security question at loading
	*/
	import_react.useEffect(() => {
		setTimeout(() => {
			fetchSecurityQuestion();
		}, 3e3);
	}, [fetchSecurityQuestion]);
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
	* Reset the form to its original state
	*/
	const handleReset = import_react.useCallback(({ resetForm }) => {
		fetchSecurityQuestion();
		resetForm();
		setRequestSent(false);
		setTagArray([]);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, [fetchSecurityQuestion, requestSent]);
	/**
	* Called when the form is submitted and has passed validation.
	*/
	const onSubmit = import_react.useCallback(async (values, { setErrors }) => {
		const matches = new RegExp(SIGNAL_ART_URL_PATTERN).exec(values.signalArtUrl);
		if (!matches) throw new Error("Unable to extract pack ID and pack key from signal.art URL.");
		const [, packId, packKey] = matches;
		const tags = uniq(tagArray.map((tag) => tag.trim()).filter((tag) => tag.length));
		const payload = {
			pack: {
				id: packId,
				key: packKey,
				source: values.source,
				tags,
				nsfw: values.isNsfw === "true",
				original: values.isOriginal === "true"
			},
			submitter_comments: values.submitterComments,
			security_id: securityId,
			security_answer: values.secAnswer
		};
		try {
			await contributePack(payload);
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
					fetchSecurityQuestion();
					break;
				case "duplicate_pack":
					setErrors({ signalArtUrl: err.msg });
					break;
				case "pack_invalid":
					setErrors({ signalArtUrl: err.msg });
					break;
				default: switch (errorFieldPath(err)) {
					case "pack.id":
					case "pack.key":
						setErrors({ signalArtUrl: err.msg });
						break;
					case "pack.source":
						setErrors({ source: err.msg });
						break;
					case "pack.tags":
						setErrors({ tags: err.msg });
						break;
					case "pack.nsfw":
						setErrors({ isNsfw: err.msg });
						break;
					case "pack.original":
						setErrors({ isOriginal: err.msg });
						break;
					case "security_answer":
						setErrors({ secAnswer: err.msg });
						break;
					case "submitter_comments":
						setErrors({ submitterComments: err.msg });
						break;
					default: setErrors({ secAnswer: err.msg || "Something went wrong. Please try again." });
				}
			}
			else setErrors({ secAnswer: "Something went wrong. Please try again." });
		}
	}, [
		fetchSecurityQuestion,
		securityId,
		tagArray
	]);
	const stickerPackGuideLink = import_react.useMemo(() => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
		href: "https://support.signal.org/hc/articles/360031836512-Stickers#h_c2a0a45b-862f-4d12-9ab1-d9a6844062ca",
		title: "Sticker Creator Guidelines",
		children: "Sticker Creator Guidelines"
	}), []);
	const hasFurryTag = import_react.useMemo(() => tagArray.some((tag) => tag.toLowerCase().includes("furry")), [tagArray]);
	const contributionGuidelines = import_react.useMemo(() => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
		href: "https://github.com/signalstickers/signalstickers#contribution-guidelines",
		title: "Signalstickers' Contribution Guidelines",
		children: "Signalstickers' Contribution Guidelines"
	}), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-4 p-lg-3 px-lg-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mb-4",
							children: "Contribute"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-lg-3 mb-4",
							children: "To get your sticker pack listed in the Signal Stickers directory:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "mb-2",
								children: [
									"Create a sticker pack using the Signal desktop app. For help, see Signal's ",
									stickerPackGuideLink,
									". Be sure to save the ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "signal.art" }),
									" URL for your pack. If you are creating a sticker pack derived from an existing one on another platform or from someone else's artwork, please consider using the original author's name in the ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Author" }),
									" field when creating your pack in Signal, and consider adding their website, Twitter handle, or other online presence to the ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Source" }),
									" field below."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "mb-2",
								children: "Fill this form. Please check that your pack is not already listed on the website. Take the time to add at least two tags, to help other users find your pack!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "mb-2",
								children: [
									"We will review the pack, and if it meets the ",
									contributionGuidelines,
									", it will be publicly available on ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "signalstickers.org" }),
									" !"
								]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["To check the status of your contribution, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contribution-status",
							children: "click here."
						})] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "pt-3 pb-2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-md-10 offset-md-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formik, {
						initialValues,
						onSubmit: (values, { setErrors }) => onSubmit(values, { setErrors }),
						validateOnChange: hasBeenSubmitted,
						validateOnBlur: hasBeenSubmitted,
						children: ({ errors, isValidating, isSubmitting, resetForm, values, setFieldValue }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Form, {
							noValidate: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
													disabled: requestSent,
													placeholder: "https://signal.art/addstickers/#pack_id=<your pack id>&pack_key=<your pack key>"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "signalArtUrl" }), "\xA0"] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackPreviewCard, { url: values.signalArtUrl })
											]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "form-row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: (0, import_classnames.default)("col-12", errors.source && "text-danger"),
											htmlFor: "source",
											children: [
												"(Optional) Source:",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
													type: "text",
													id: "source",
													name: "source",
													validate: validators.source,
													className: (0, import_classnames.default)("form-control", "mt-2", errors.source && "is-invalid"),
													disabled: requestSent
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
													className: "form-text text-muted",
													children: "Original author, website, company, etc."
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "source" }), "\xA0"] })
											]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-group mb-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "form-row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: (0, import_classnames.default)("col-12", errors.tags && "text-danger"),
											htmlFor: "tags",
											children: [
												"Tags:",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
													type: "hidden",
													name: "tags",
													validate: validators.tags
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TagInput, {
													name: "tags",
													tags: tagArray,
													onTagsChange: (nextTags) => {
														setTagArray(nextTags);
														setFieldValue("tags", nextTags.join(", "));
													},
													maxTags: MAX_TAGS,
													disabled: requestSent,
													error: !!errors.tags
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
													className: "form-text text-muted",
													children: "Type and press Enter to add a tag. Backspace to edit last tag. Click a tag to remove it."
												}),
												tagArray.length >= MAX_TAGS && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
													className: "form-text text-danger",
													children: [
														"Maximum of ",
														MAX_TAGS,
														" tags reached."
													]
												}),
												hasFurryTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "form-text text-danger",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-weight-bold",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("u", { children: "IMPORTANT" })
														}),
														": our furry review guidelines have changed. ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-weight-bold",
															children: [
																"We will now ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("u", { children: "reject" }),
																" furry packs."
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
														"Moreover, ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-weight-bold",
															children: "we will remove the already submitted packs that contin graphic/sexual content in a few weeks/months."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
														"If you are the person who contributes to a lot of these packs, please include a way to contact you (",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "signal.me" }),
														" link, email address, Telegram, ...) in the Comments field, so we can discuss how you can archive the content before we remove it."
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "tags" }), "\xA0"] })
											]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "form-row",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
												className: (0, import_classnames.default)("col-12", "mb-2", "fs-1", errors.isNsfw && "text-danger"),
												children: [
													"Is your sticker pack ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
														href: "https://www.urbandictionary.com/define.php?term=NSFW",
														title: "NSFW",
														children: "NSFW"
													}),
													"?"
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "form-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "col-auto mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "custom-control custom-radio",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
														type: "radio",
														id: "is-nsfw-true",
														name: "isNsfw",
														validate: validators.isNsfw,
														className: (0, import_classnames.default)("custom-control-input", errors.isNsfw && "is-invalid"),
														value: "true",
														disabled: requestSent
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "custom-control-label",
														htmlFor: "is-nsfw-true",
														children: "Yes"
													})]
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "col-auto mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "custom-control custom-radio",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
														type: "radio",
														id: "is-nsfw-false",
														name: "isNsfw",
														validate: validators.isNsfw,
														className: (0, import_classnames.default)("custom-control-input", errors.isNsfw && "is-invalid"),
														value: "false",
														disabled: requestSent
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "custom-control-label",
														htmlFor: "is-nsfw-false",
														children: "No"
													})]
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "isNsfw" }), "\xA0"] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "form-row",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
												className: (0, import_classnames.default)("col-12", "mb-2", "fs-6", errors.isOriginal && "text-danger"),
												children: "Is your pack original? Did the author of the pack draw it exclusively for Signal, from original artworks?"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "form-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "col-auto mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "custom-control custom-radio",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
														type: "radio",
														id: "is-original-true",
														name: "isOriginal",
														validate: validators.isOriginal,
														className: (0, import_classnames.default)("custom-control-input", errors.isOriginal && "is-invalid"),
														value: "true",
														disabled: requestSent
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "custom-control-label",
														htmlFor: "is-original-true",
														children: "Yes"
													})]
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "col-auto mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "custom-control custom-radio",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
														type: "radio",
														id: "is-original-false",
														name: "isOriginal",
														validate: validators.isOriginal,
														className: (0, import_classnames.default)("custom-control-input", errors.isOriginal && "is-invalid"),
														value: "false",
														disabled: requestSent
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "custom-control-label",
														htmlFor: "is-original-false",
														children: "No"
													})]
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "isOriginal" }), "\xA0"] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "form-row",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
												className: (0, import_classnames.default)("col-12", "mb-2", "fs-6", errors.isAiGenerated && "text-danger"),
												children: "Was this pack created with generative AI?"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "form-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "col-auto mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "custom-control custom-radio",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
														type: "radio",
														id: "is-ai-generated-true",
														name: "isAiGenerated",
														validate: validators.isAiGenerated,
														className: (0, import_classnames.default)("custom-control-input", errors.isAiGenerated && "is-invalid"),
														value: "true",
														disabled: requestSent
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "custom-control-label",
														htmlFor: "is-ai-generated-true",
														children: "Yes"
													})]
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "col-auto mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "custom-control custom-radio",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
														type: "radio",
														id: "is-ai-generated-false",
														name: "isAiGenerated",
														validate: validators.isAiGenerated,
														className: (0, import_classnames.default)("custom-control-input", errors.isAiGenerated && "is-invalid"),
														value: "false",
														disabled: requestSent
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "custom-control-label",
														htmlFor: "is-ai-generated-false",
														children: "No"
													})]
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "isAiGenerated" }), "\xA0"] }),
										values.isAiGenerated === "true" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "form-text text-danger",
											children: "We currently don't accept packs generated with AI, in order to guarantee quality. Please don't try to contribute this pack anyway 🙏"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "form-row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: (0, import_classnames.default)("col-12", errors.secAnswer && "text-danger"),
											htmlFor: "secAnswer",
											children: [
												securityQuestion,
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
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { name: "secAnswer" }), "\xA0"] })
											]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "form-group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "form-row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "col-12",
											htmlFor: "submitterComments",
											children: [
												"(Optional) Any comments?",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
													as: "textarea",
													type: "textarea",
													id: "submitterComments",
													name: "submitterComments",
													className: "form-control mt-2",
													disabled: requestSent,
													maxLength: "400"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
													className: "form-text text-muted",
													children: "This will only be visible to moderators. Do not enter personal information. Or just say hello, we love it :-)"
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
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												className: `btn btn-block btn-lg ${requestSent ? "btn-success" : "btn-primary "}`,
												disabled: isSubmitting || isValidating || requestSent || hasFurryTag || values.isAiGenerated === "true",
												onClick: onSubmitClick,
												children: [requestSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Request sent, thanks!" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Propose to signalstickers.org" }), isSubmitting]
											}), requestSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "reset",
												className: "btn btn-block btn-lg btn-primary",
												onClick: () => handleReset({ resetForm }),
												children: "Propose another pack"
											}) : ""]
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
export { ContributePack as default };

//# sourceMappingURL=Contribute-DgVXGKsB.js.map