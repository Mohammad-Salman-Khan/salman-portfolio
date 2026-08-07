import { useState, useEffect } from "react";

export function useTypingEffect(
  texts: string[],
  speed = 90,
  pause = 2200,
) {
  const [display, setDisplay] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (charIdx < current.length) {
        timer = setTimeout(
          () => setCharIdx((c) => c + 1),
          speed,
        );
      } else {
        timer = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (charIdx > 0) {
        timer = setTimeout(
          () => setCharIdx((c) => c - 1),
          speed / 2,
        );
      } else {
        setDeleting(false);
        setTextIdx((t) => (t + 1) % texts.length);
      }
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timer);
  }, [charIdx, deleting, textIdx, texts, speed, pause]);

  return display;
}
