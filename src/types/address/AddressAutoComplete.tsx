import React, { forwardRef, useEffect, useRef } from "react";
import { Platform } from "react-native";

type Props = {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: (manualAddress?: string) => void;
};

export const AddressAutocomplete = forwardRef(({ address, setAddress, onSubmit }: Props, ref) => {
  if (Platform.OS === "web") {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onSubmitRef = useRef(onSubmit);
  const setAddressRef = useRef(setAddress);

  useEffect(() => {
    setAddressRef.current = setAddress;
  }, [setAddress]);

  useEffect(() => {
    onSubmitRef.current = onSubmit;
  }, [onSubmit]);

  useEffect(() => {
    if (!window.google?.maps?.places || !containerRef.current) return;

    // Clear container (HMR safety)
    containerRef.current.innerHTML = "";

    // Create element
    const element =
      new window.google.maps.places.PlaceAutocompleteElement({
        componentRestrictions: { country: "us" },
      });

    // Light mode
    element.style.colorScheme = "light";
    element.style.width = "100%";
    element.style.outline = "none";
    element.style.border = "none";
    element.style.boxShadow = "none";


    // Append FIRST
    containerRef.current.appendChild(element);

    // IMPORTANT: wait for custom element to be ready
    customElements.whenDefined("gmp-place-autocomplete").then(() => {
      // console.log("✅ gmp-place-autocomplete defined");
    
      element.addEventListener("gmp-select", async (event: any) => {
        const prediction = event.placePrediction;
        // console.log("Place selected:", prediction);

        if (!prediction) return;

        const place = prediction.toPlace();

        await place.fetchFields({
          fields: ["formattedAddress"],
        });
        const address = place.formattedAddress;

        // console.log("Formatted address:", address);

        if (!address) return;

        setAddressRef.current(address);
        onSubmitRef.current(address);
      });


    });
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        backgroundColor: "#fff",
        padding: "4px 8px",
      }}
    />
  );
}
  return null;
});