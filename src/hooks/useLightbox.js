import { useState } from "react";
export function useLightbox() {
  const [photo, setPhoto] = useState(null);
  const [displayName, setDisplayName] = useState("");
  const open = (p, d) => {
    setPhoto(p);
    setDisplayName(d || "");
  };
  const close = () => {
    setPhoto(null);
    setDisplayName("");
  };
  return { photo, displayName, open, close };
}
