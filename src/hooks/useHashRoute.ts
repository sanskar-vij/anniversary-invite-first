import { useCallback, useEffect, useRef, useState } from "react";

function readIndex(ids: readonly string[]) {
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  const i = ids.indexOf(hash);
  return i < 0 ? 0 : i;
}

/** Keeps the current page in the URL hash (#/cover, #/invitation, …) so every design is a separate page. */
export function useHashRoute(ids: readonly string[]) {
  const [index, setIndex] = useState(() => readIndex(ids));
  const [direction, setDirection] = useState(1);
  const indexRef = useRef(index);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, "", `#/${ids[0]}`);
    }
    const onHash = () => {
      const i = readIndex(ids);
      setDirection(i >= indexRef.current ? 1 : -1);
      indexRef.current = i;
      setIndex(i);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [ids]);

  const go = useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(ids.length - 1, i));
      if (clamped === indexRef.current) return;
      window.location.hash = `/${ids[clamped]}`;
    },
    [ids],
  );

  return { index, direction, go };
}
