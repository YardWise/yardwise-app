import React, { forwardRef, useEffect, useRef } from "react";
import { Platform } from "react-native";

type Props = {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: (manualAddress?: string) => void;
  onDropdownOpen?: (open: boolean) => void;
};

export const AddressAutocomplete = forwardRef<
  { getValue?: () => string },
  Props
>(({ address, setAddress, onSubmit, onDropdownOpen }, ref) => {
  if (Platform.OS !== "web") return null;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const setAddressRef = useRef(setAddress);
  const onSubmitRef = useRef(onSubmit);

  useEffect(() => {
    setAddressRef.current = setAddress;
    onSubmitRef.current = onSubmit;
  }, [setAddress, onSubmit]);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (!containerRef.current) return;

      // 1️⃣ Wait for Google Maps to exist
      if (!window.google?.maps?.places) {
        setTimeout(init, 50);
        return;
      }

      // 2️⃣ CRITICAL: wait for the custom element definition
      await customElements.whenDefined("gmp-place-autocomplete");

      if (cancelled || !containerRef.current) return;

      containerRef.current.innerHTML = "";

      const element =
        new window.google.maps.places.PlaceAutocompleteElement({
          componentRestrictions: { country: "us" },
        });

      element.style.width = "100%";
      element.style.border = "none";
      element.style.outline = "none";
      element.style.boxShadow = "none";
      element.style.colorScheme = "light";

      containerRef.current.appendChild(element);

      element.addEventListener("gmp-select", async (event: any) => {
        const prediction = event.placePrediction;
        if (!prediction) return;

        const place = prediction.toPlace();
        await place.fetchFields({ fields: ["formattedAddress"] });

        if (!place.formattedAddress) return;

        setAddressRef.current(place.formattedAddress);
        onSubmitRef.current(place.formattedAddress);
      });

      // Dropdown open / close detection
      const observer = new MutationObserver(() => {
        const dropdown = containerRef.current?.querySelector("ul");
        onDropdownOpen?.(!!dropdown);
      });

      observer.observe(containerRef.current, {
        childList: true,
        subtree: true,
      });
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
        width: "100%",
        backgroundColor: "#fff",
        padding: "4px 8px",
        position: "relative",
        zIndex: 9999,
        borderRadius: 10,
        boxShadow: "0 0 0 1px rgba(0,0,0,0.06)",
      }}
    />
  );
});
