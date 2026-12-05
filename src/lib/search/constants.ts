/**
 * Base configuration object for Fuse.
 */
export const BASE_CONFIG = {
  ignoreLocation: true,
  minMatchCharLength: 2,
  shouldSort: true,
  // `threshold` is the *only* relevance filter. Results must not be
  // post-filtered by score: at a threshold of 0 every result Fuse returns is
  // already an exact match, and the score scale has changed between Fuse.js
  // major versions, so any additional cutoff is arbitrary.
  threshold: 0
};


/**
 * Key used in our Map of searchers to reference the general-purpose Fuse
 * instance.
 */
export const GENERAL_SEARCHER = Symbol('GENERAL');


/**
 * Matches a quoted attribute search expression. This format is used when the
 * query contains whitespace.
 *
 * Ex: `author:"Frodo Baggins"`
 */
export const QUOTED_EXPRESSION_PATTERN = /(?<attribute>[^\s":]+):"(?<query>[^":]+)"/g;


/**
 * Matches an unquoted attribute search expression.
 *
 * Ex: `tag:cute`
 */
export const UNQUOTED_EXPRESSION_PATTERN = /(?<attribute>[^\s":]+):(?<query>[^\s":]+)/g;
