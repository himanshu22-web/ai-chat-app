import { useState, useEffect, useRef } from "react";

/**
 * Reveals `fullText` a few characters at a time, so assistant replies
 * animate in like they're being typed. Returns the currently-visible
 * slice and whether it's still animating.
 */
export function useTypewriter(fullText, { active, speed = 18 } = {}) {
  const [visibleLength, setVisibleLength] = useState(active ? 0 : fullText.length);
  const frame = useRef(null);

  useEffect(() => {
    if (!active) {
      setVisibleLength(fullText.length);
      return;
    }

    setVisibleLength(0);
    let i = 0;
    const charsPerTick = 2;

    function tick() {
      i += charsPerTick;
      setVisibleLength(Math.min(i, fullText.length));
      if (i < fullText.length) {
        frame.current = setTimeout(tick, speed);
      }
    }

    frame.current = setTimeout(tick, speed);
    return () => clearTimeout(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullText, active]);

  return {
    text: fullText.slice(0, visibleLength),
    isTyping: active && visibleLength < fullText.length,
  };
}
