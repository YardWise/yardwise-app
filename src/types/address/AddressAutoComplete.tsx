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

      input.style.width = "100%";
      input.style.padding = "14px 16px";
      input.style.fontSize = "16px";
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

      // Dropdown open / close detection
      const observer = new MutationObserver(() => {
        const open = !!document.querySelector(".pac-container");

        if (dropdownOpenRef.current !== open) {
          dropdownOpenRef.current = open;
          onDropdownOpen?.(open);
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      return () => observer.disconnect();
    }

    init();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "90%",
        // backgroundColor: "#fff",
        // padding: "4px 8px",
        // position: "relative",
        // zIndex: 1,
        // borderRadius: 10,
        // boxShadow: "0 0 0 1px rgba(0,0,0,0.06)",
      }}
    />
  );
});
