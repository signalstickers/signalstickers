import {darken, lighten, saturate} from 'polished';


/**
 * Saturated version of Bootstrap's --danger color.
 */
export const DANGER_SATURATED = saturate(0.2, '#DC3545');


/**
 * Gold color used for Editor's Choice sparkles (RGB components for rgba() usage).
 */
export const SPARKLE_GOLD = '218, 165, 32';


/**
 * Darker version of Bootstrap's --gray color.
 */
export const GRAY_DARKER = darken(0.1, '#6C757D');


/**
 * (Even) darker version of Bootstrap's --gray color.
 */
export const GRAY_DARKER_2 = darken(0.255, '#6C757D');


/**
 * Lighter version of Bootstrap's --gray color.
 */
export const GRAY_LIGHTER = lighten(0.18, '#6C757D');


/**
 * Bootstrap's --primary color, as RGB components for rgba() usage.
 *
 * `rgba()` cannot consume a hex custom property, so `rgba(var(--primary), …)`
 * is invalid at computed-value time and the whole declaration is dropped. Use
 * this constant whenever the primary color needs an alpha channel; keep
 * `var(--primary)` everywhere else so the value stays tied to the theme.
 */
export const PRIMARY_RGB = '0, 123, 255';


/**
 * Darker version of Bootstrap's --primary color.
 */
export const PRIMARY_DARKER = darken(0.15, '#007BFF');


/**
 * Lighter version of Bootstrap's --primary color.
 */
export const PRIMARY_LIGHTER = lighten(0.2, '#007BFF');


/**
 * Darker version of Bootstrap's --gray-dark color.
 *
 * Used as the background color for primary content containers in dark mode.
 */
export const DARK_THEME_BACKGROUND = darken(0.01, '#343A40');
