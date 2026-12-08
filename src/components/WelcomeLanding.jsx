import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function WelcomeLanding({ onEnter }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2750;
    const startTime = performance.now();
    let frameId;
    let finishTimer;

    function tick(now) {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        finishTimer = setTimeout(() => {
          onEnter();
        }, 250);
      }
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onEnter]);

  const statusText =
    progress < 35
      ? "Welcome to AK Cleaners..."
      : progress < 75
        ? "Preparing fresh home-care essentials..."
        : progress < 100
          ? "Opening storefront..."
          : "Ready! Entering store...";

  return (
    <motion.section
      className="welcome-landing"
      aria-label="Welcome to AK Cleaners"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, y: -20 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="welcome-window"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="welcome-card">
          <motion.div
            className="welcome-emblem"
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.08 }}
          >
            AK<small>✦</small>
          </motion.div>

          <p className="welcome-eyebrow">WELCOME TO</p>

          <h1 className="welcome-title">
            AK <em>CLEANERS</em>
          </h1>

          <p className="welcome-subtitle">
            Freshness you can trust — everyday cleaning essentials for your
            kitchen, bathroom, and floors.
          </p>

          <div className="welcome-loader-wrap">
            <div className="welcome-loader-meta">
              <span>{statusText}</span>
              <strong>{progress}%</strong>
            </div>
            <div
              className="welcome-progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <div
                className="welcome-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="welcome-tags">
            <span>Dishwash</span>
            <b>✳</b>
            <span>Restroom Cleaner</span>
            <b>✳</b>
            <span>Mop Cleaner</span>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
