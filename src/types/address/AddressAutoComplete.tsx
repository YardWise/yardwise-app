import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { Platform } from "react-native";
import { trackEvent } from "../../services/analytics";
import { trackMetaEvent } from "../../services/analytics/meta";

type Props = {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: (manualAddress?: string) => void;
  onDropdownOpen?: (open: boolean) => void;
};

export const AddressAutoComplete = forwardRef<
  { getValue?: () => string },
  Props
>(({ address, setAddress, onSubmit, onDropdownOpen }, ref) => {
  if (Platform.OS !== "web") return null;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const setAddressRef = useRef(setAddress);
  const onSubmitRef = useRef(onSubmit);
  const dropdownOpenRef = useRef(false);

  useImperativeHandle(ref, () => ({
    getValue: () => inputRef.current?.value || "",
  }));

  useEffect(() => {
    setAddressRef.current = setAddress;
    onSubmitRef.current = onSubmit;
  }, [setAddress, onSubmit]);

  useEffect(() => {
    let cancelled = false;
    const observers: MutationObserver[] = [];

    async function init() {
      if (!containerRef.current) return;

      // Wait for Google Maps
      if (!window.google?.maps?.places) {
        setTimeout(init, 50);
        return;
      }

      if (cancelled) return;

      containerRef.current.innerHTML = "";

      // Create input manually (classic API requirement)
      const input = document.createElement("input");
      inputRef.current = input;

      input.type = "text";
      input.placeholder = "Enter your address";
      input.autocomplete = "off";
      input.autocorrect = "off";
      input.spellcheck = false;
      input.inputMode = "text";
      input.enterKeyHint = "done";
      input.name = "address";
      input.value = address;

      // ~20% larger than original (14px/16px → 17px/20px, 16px → 18px)
      input.style.width = "100%";
      input.style.boxSizing = "border-box"; // prevents padding from adding to width
      input.style.padding = "17px 20px";
      input.style.fontSize = "18px";
      input.style.borderRadius = "12px";
      input.style.border = "1px solid rgba(0,0,0,0.08)";
      input.style.outline = "none";
      input.style.backgroundColor = "#fff";

      input.addEventListener("input", (e) => {
        setAddressRef.current((e.target as HTMLInputElement).value);
      });

      containerRef.current.appendChild(input);

      // Init classic autocomplete
      autocompleteRef.current = new google.maps.places.Autocomplete(input, {
        types: ["address"],
        fields: ["formatted_address", "geometry", "address_components"],
      });

      autocompleteRef.current.addListener("place_changed", () => {
        const place = autocompleteRef.current?.getPlace();
        if (!place?.formatted_address) return;

        setAddressRef.current(place.formatted_address);

        trackEvent("recommendation_started", {
          entry_point: "autocomplete",
          device: "desktop",
          method: "google_places",
        });

        trackMetaEvent("Search", {
          content_category: "Soil Recommendation",
          entry_point: "autocomplete",
          method: "google_places",
        });

        onSubmitRef.current(place.formatted_address);
      });

      // Dropdown open / close detection.
      // Google Places hides .pac-container via display:none instead of removing
      // it from the DOM, so a childList observer alone never fires "closed".
      // We use two observers: one to detect insertion, one to watch the
      // container's style attribute for the display toggle.
      const checkOpen = () => {
        const pacEl = document.querySelector<HTMLElement>(".pac-container");
        const open = !!(pacEl && getComputedStyle(pacEl).display !== "none");
        if (dropdownOpenRef.current !== open) {
          dropdownOpenRef.current = open;
          onDropdownOpen?.(open);
        }
      };

      const styleObserver = new MutationObserver(checkOpen);

      const observer = new MutationObserver(() => {
        const pacEl = document.querySelector<HTMLElement>(".pac-container");
        if (pacEl) {
          styleObserver.observe(pacEl, {
            attributes: true,
            attributeFilter: ["style"],
          });
        }
        checkOpen();
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      observers.push(observer, styleObserver);
    }

    init();

    return () => {
      cancelled = true;
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return <div ref={containerRef} style={{ width: "100%" }} />;
});
