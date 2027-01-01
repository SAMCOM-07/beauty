"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Flower2 } from "lucide-react";
import { brand } from "@/data/brand";

const MIN_DISPLAY_MS = 500;
const MAX_WAIT_MS = 2200;

export function InitialLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const startTime = Date.now();
    let cancelled = false;
    let hideTimer: number | undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const hideWithMinDelay = () => {
      if (cancelled) return;
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      hideTimer = window.setTimeout(() => {
        if (!cancelled) {
          setVisible(false);
          document.body.style.overflow = previousOverflow;
        }
      }, remaining);
    };

    const waitForImages = () => {
      const images = Array.from(document.querySelectorAll("img"));
      const pending = images.filter((img) => !img.complete);

      if (pending.length === 0) {
        hideWithMinDelay();
        return;
      }

      let settled = 0;
      const onDone = () => {
        settled += 1;
        if (settled >= pending.length) {
          hideWithMinDelay();
        }
      };

      pending.forEach((img) => {
        img.addEventListener("load", onDone, { once: true });
        img.addEventListener("error", onDone, { once: true });
      });
    };

    if (document.readyState === "complete") {
      waitForImages();
    } else {
      window.addEventListener("load", waitForImages, { once: true });
    }

    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled) {
        setVisible(false);
        document.body.style.overflow = previousOverflow;
      }
    }, MAX_WAIT_MS);

    return () => {
      cancelled = true;
      window.removeEventListener("load", waitForImages);
      if (hideTimer) window.clearTimeout(hideTimer);
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="initial-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Beauty"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream"
        >
          <div className="relative flex size-20 items-center justify-center">
            <span
              className="absolute inset-0 animate-spin rounded-full border-2 border-sand-dark border-t-terracotta"
              aria-hidden="true"
            />
            <Flower2 className="size-8 text-terracotta" aria-hidden="true" />
          </div>

          <p className="mt-5 font-heading text-3xl font-semibold tracking-[0.18em] text-espresso uppercase">
            {brand.name}
          </p>
          <p className="mt-1 text-xs font-medium tracking-wide text-muted-foreground">
            {brand.tagline}
          </p>

          <div className="mt-6 h-0.5 w-32 overflow-hidden rounded-full bg-sand-dark">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-full w-1/2 rounded-full bg-terracotta"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
