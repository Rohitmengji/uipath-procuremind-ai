"use client";

import { useCallback, useRef, useState } from "react";

interface UseKeyboardNavigationOptions {
  itemCount: number;
  onSelect?: (index: number) => void;
  orientation?: "horizontal" | "vertical";
}

export function useKeyboardNavigation({
  itemCount,
  onSelect,
  orientation = "vertical",
}: UseKeyboardNavigationOptions) {
  const [activeIndex, setActiveIndex] = useState(-1);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
      const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";

      switch (event.key) {
        case nextKey:
          event.preventDefault();
          setActiveIndex((prev) => (prev + 1) % itemCount);
          break;
        case prevKey:
          event.preventDefault();
          setActiveIndex((prev) => (prev - 1 + itemCount) % itemCount);
          break;
        case "Enter":
        case " ":
          event.preventDefault();
          if (activeIndex >= 0) onSelect?.(activeIndex);
          break;
        case "Home":
          event.preventDefault();
          setActiveIndex(0);
          break;
        case "End":
          event.preventDefault();
          setActiveIndex(itemCount - 1);
          break;
      }
    },
    [itemCount, activeIndex, onSelect, orientation]
  );

  return { activeIndex, setActiveIndex, handleKeyDown };
}
