/**
 * TEMPORARY HACK – REMOVE WHEN GOOGLE EXPOSES STYLING API
 *
 * Google PlaceAutocompleteElement uses a closed shadow root and injects
 * a focus-ring overlay that cannot be styled or disabled via CSS.
 *
 * This override forces the shadow root to open ONLY for
 * <gmp-place-autocomplete> so we can inject styles.
 *
 * This is intentional technical debt for v1 launch.
 */

let installed = false;

export function installGoogleAutocompleteHack() {
  // console.log("Installing Google Autocomplete Hack");

  if (installed) return;
  installed = true;

  const originalAttachShadow = Element.prototype.attachShadow;

  Element.prototype.attachShadow = function (init: ShadowRootInit) {
    // Only intercept Google Places Autocomplete
    if (this.localName === "gmp-place-autocomplete") {
      const shadow = originalAttachShadow.call(this, {
        ...init,
        mode: "open", // force open
      });

      const style = document.createElement("style");
      style.textContent = `
        /* Ensure the host participates in stacking contexts */
        :host {
          position: relative !important;
          z-index: 999999 !important;
        }

        /* Remove Google focus ring */
        .focus-ring {
          display: none !important;
          opacity: 0 !important;
          border: none !important;
        }

        /* Normalize input spacing */
        .input-container {
          padding: 0 !important;
        }

        /* Remove widget chrome */
        .widget-container {
          border: none !important;
          box-shadow: none !important;
          position: relative !important;
          z-index: 999999 !important;
        }

        /* Dropdown MUST be positioned for z-index to apply */
        ul {
          position: relative !important;
          z-index: 9999999 !important;
        }

        /* Input text */
        input {
          background: transparent !important;
          outline: none !important;
          box-shadow: none !important;
        }
      `;

      shadow.appendChild(style);
      return shadow;
    }

    // All other elements behave normally
    return originalAttachShadow.call(this, init);
  };
}
