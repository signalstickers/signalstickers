import { globalStyle, keyframes, style } from '@vanilla-extract/css';

import { DANGER_SATURATED, PRIMARY_RGB, SPARKLE_GOLD } from 'etc/colors';
import type { SuggestedEventId } from 'etc/events';


const sparkleFlash = keyframes({
  '0%, 100%': {
    opacity: 0,
    transform: 'scale(0) rotate(0deg)'
  },
  '5%': {
    transform: 'scale(1) rotate(45deg)'
  },
  '15%': {
    opacity: 1,
    transform: 'scale(1.1) rotate(90deg)'
  },
  '25%': {
    opacity: 0.7,
    transform: 'scale(0.9) rotate(135deg)'
  },
  '40%': {
    opacity: 0,
    transform: 'scale(0) rotate(180deg)'
  }
});


const classes: Record<string, string> = {
  searchInputWrapper: style({
    position: 'relative'
  }),
  searchInput: style({
    paddingLeft: '42px',
    ':focus': {
      boxShadow: 'none',
      outline: 'none'
    },
    ':active': {
      boxShadow: 'none',
      outline: 'none'
    }
  }),
  searchInputField: style({
    overflow: 'hidden'
  }),
  searchInputLabel: style({
    cursor: 'pointer'
  }),
  searchPrepend: style({
    alignItems: 'center',
    display: 'flex',
    fontSize: '18px',
    height: '100%',
    left: 0,
    paddingLeft: '14px',
    position: 'absolute',
    top: 0,
    transition: 'color 0.2s ease-in-out',
    zIndex: 3
  }),
  searchHelp: style({
    alignItems: 'center',
    display: 'flex',
    height: '100%',
    opacity: 0,
    padding: '3px 4px 0px 4px',
    pointerEvents: 'none',
    position: 'absolute',
    right: '50px',
    top: '-2px',
    transition: 'opacity 0.2s ease-in-out',
    transform: 'translateY(2px)',
    zIndex: 3
  }),
  searchHelpLink: style({
    opacity: 0.3,
    transition: 'opacity 0.15s ease-in-out',
    ':hover': {
      opacity: 0.5
    }
  }),
  searchHelpIcon: style({
    fontSize: '18px'
  }),
  searchClear: style({
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    right: 0,
    top: 0,
    paddingRight: '4px',
    zIndex: 3
  }),
  searchClearButton: style({
    fontSize: '20px',
    ':focus': {
      boxShadow: 'none',
      outline: 'none'
    },
    ':active': {
      boxShadow: 'none',
      outline: 'none'
    }
  }),
  searchClearIcon: style({
    opacity: 0.8,
    color: DANGER_SATURATED,
    transition: 'opacity 0.2s ease-in-out, transform 0.1s ease',
    transform: 'scale(1.5)'
  }),
  miniTag: style({
    backgroundColor: 'transparent',
    border: '1px solid var(--primary)',
    color: 'var(--primary)',
    fontSize: '12px',
    fontWeight: 700,
    padding: '0px 5px',
    ':hover': {
      color: 'var(--primary)'
    },
    ':active': {
      borderColor: 'var(--primary) !important'
    },
    // `rgba()` cannot consume a hex custom property, so `var(--primary)` would
    // make this declaration invalid at computed-value time and drop the focus
    // ring entirely — hence the RGB-component constant.
    ':focus': {
      boxShadow: `0 0 0 0.12rem rgba(${PRIMARY_RGB}, 0.25)`
    }
  })
};

classes.miniTagAnimated = style([classes.miniTag, {
  border: '1px solid var(--orange)',
  color: 'var(--orange)',
  ':hover': {
    color: 'var(--orange)'
  }
}]);

classes.miniTagEditorsChoice = style([classes.miniTag, {
  border: `1px solid rgb(${SPARKLE_GOLD})`,
  color: `rgb(${SPARKLE_GOLD})`,
  ':hover': {
    color: `rgb(${SPARKLE_GOLD})`
  }
}]);

/**
 * Base class for the per-event suggested tags. Carries only the non-colour
 * properties shared by the tag classes.
 *
 * Deliberately does not extend `miniTag`: its `:active`
 * `borderColor: … !important` would win over any per-event override which is
 * not itself `!important`. Each event class below therefore sets its own
 * `:active` border colour.
 *
 * Every event class below declares its pseudo-class states in the same order —
 * `:focus`, then `:hover`, then `:active`. All three carry the same
 * specificity, so source order alone decides which wins when several states
 * apply at once, and a click triggers `:active`, `:focus` and `:hover`
 * together. Putting `:focus` first lets the hover/active glow win during a
 * click, while the focus ring still shows for keyboard users who are not
 * hovering. Keep new event classes in this order.
 */
classes.miniTagEvent = style({
  backgroundColor: 'transparent',
  fontSize: '12px',
  fontWeight: 700,
  padding: '0px 5px'
});

classes.eventHalloween = style([classes.miniTagEvent, {
  color: '#fb6101',
  backgroundColor: 'black',
  ':focus': {
    boxShadow: '0 0 0 0.12rem rgba(217, 72, 15, 0.25)'
  },
  ':hover': {
    // Pin the text colour: Bootstrap's `.btn:hover { color: #212529 }` would
    // otherwise override the base colour on hover.
    color: '#fb6101',
    boxShadow: '0 0 0.5rem 0.1rem #fb6101'
  },
  ':active': {
    borderColor: '#fb6101 !important'
  }
}]);

/**
 * Filled tag: white text on a darkened green (#146C43 rather than #198754,
 * which would only reach 4.53:1 against white — too tight for 12px text).
 */
classes.eventChristmas = style([classes.miniTagEvent, {
  backgroundColor: '#146C43',
  color: '#FFFFFF',
  ':focus': {
    boxShadow: '0 0 0 0.12rem rgba(20, 108, 67, 0.25)'
  },
  ':hover': {
    backgroundColor: '#146C43',
    // Pin the text colour: Bootstrap's `.btn:hover { color: #212529 }` would
    // otherwise override the base colour on hover.
    color: '#FFFFFF',
    // Red halo (Bootstrap's $danger). An *outer* box-shadow is never painted
    // inside the border-box (per CSS spec), so the glow sits strictly around
    // the button and cannot tint its background.
    boxShadow: '0 0 0.5rem 0.1rem rgba(220, 53, 69, 0.75)'
  },
  ':active': {
    borderColor: '#0F5132 !important',
    boxShadow: '0 0 0.6rem 0.15rem rgba(220, 53, 69, 0.9)'
  }
}]);

/**
 * Filled tag: white text on the event purple (6.51:1 against white).
 */
classes.eventNewYear = style([classes.miniTagEvent, {
  backgroundColor: '#6F42C1',
  color: '#FFFFFF',
  ':focus': {
    boxShadow: '0 0 0 0.12rem rgba(111, 66, 193, 0.25)'
  },
  ':hover': {
    backgroundColor: '#59359A',
    // Pin the text colour: Bootstrap's `.btn:hover { color: #212529 }` would
    // otherwise override the base colour on hover.
    color: '#FFFFFF'
  },
  ':active': {
    borderColor: '#59359A !important'
  }
}]);

/**
 * Maps event ids (see `SUGGESTED_EVENTS` in `etc/events.ts`) to their
 * per-event CSS class. Adding an event means adding one entry here plus one
 * `style()` block above.
 *
 * Keyed by `SuggestedEventId` rather than `string` so that the mapping is
 * exhaustive: forgetting an entry for a new event is a compile error instead of
 * a silent fallback to an unstyled tag.
 */
export const EVENT_CLASSES: Record<SuggestedEventId, string> = {
  halloween: classes.eventHalloween,
  christmas: classes.eventChristmas,
  newyear: classes.eventNewYear
};

classes.sparkle = style({
  position: 'absolute',
  pointerEvents: 'none',
  zIndex: 4,
  userSelect: 'none',
  lineHeight: 1,
  animationName: sparkleFlash,
  animationTimingFunction: 'ease-in-out',
  animationIterationCount: 'infinite'
});

globalStyle(classes.sparkle, {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none'
    }
  }
});

export default classes;
