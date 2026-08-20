"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [blown, setBlown] = useState(false);

  const blowCandle = () => {
    setBlown(true);
  };

  return (
    <main className="birthday-page">
      {/* =====================================================
          BACKGROUND ATMOSPHERE
      ===================================================== */}

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      {/* =====================================================
          FLOATING DECORATIONS
      ===================================================== */}

      <div className="decorations" aria-hidden="true">
        <motion.span
          className="decor decor-star decor-1"
          animate={{
            y: [0, -15, 0],
            rotate: [0, 8, 0],
            opacity: [0.4, 0.9, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✦
        </motion.span>

        <motion.span
          className="decor decor-star decor-2"
          animate={{
            y: [0, 12, 0],
            rotate: [0, -10, 0],
            opacity: [0.35, 0.8, 0.35],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✧
        </motion.span>

        <motion.span
          className="decor decor-star decor-3"
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✦
        </motion.span>

        <motion.span
          className="decor decor-star decor-4"
          animate={{
            y: [0, 14, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✧
        </motion.span>

        <span className="decor dot dot-1" />
        <span className="decor dot dot-2" />
        <span className="decor dot dot-3" />
        <span className="decor dot dot-4" />

        <span className="petal petal-1">♡</span>
        <span className="petal petal-2">♡</span>
        <span className="petal petal-3">♡</span>
      </div>

      {/* =====================================================
          MAIN CARD
      ===================================================== */}

      <motion.section
        className="birthday-card"
        initial={{
          opacity: 0,
          y: 40,
          scale: 0.94,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Card shine */}
        <div className="card-shine" aria-hidden="true" />

        {/* Inner border */}
        <div className="card-inner-border" aria-hidden="true" />

        {/* =================================================
            TOP LABEL
        ================================================= */}

        <motion.div
          className="eyebrow"
          initial={{
            opacity: 0,
            y: -8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.25,
            duration: 0.6,
          }}
        >
          <span className="eyebrow-line" />
          <span>A LITTLE CELEBRATION</span>
          <span className="eyebrow-line" />
        </motion.div>

        {/* =================================================
            TOP SPARKLE
        ================================================= */}

        <motion.div
          className="top-sparkle"
          animate={{
            scale: [1, 1.25, 1],
            rotate: [0, 8, 0],
            opacity: [0.45, 1, 0.45],
          }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          aria-hidden="true"
        >
          ✦
        </motion.div>

        {/* =================================================
            TITLE
        ================================================= */}

        <motion.div
          className="title"
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
        >
          <span className="title-small">Today is</span>

          <span className="title-main">
            All About
            <em>You</em>
          </span>
        </motion.div>

        {/* =================================================
            SUBTITLE
        ================================================= */}

        <motion.p
          className="subtitle"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.7,
            duration: 0.7,
          }}
        >
          A little reminder that today deserves
          <br />
          to be celebrated beautifully.
        </motion.p>

        {/* =================================================
            DECORATIVE DIVIDER
        ================================================= */}

        <motion.div
          className="mini-divider"
          initial={{
            opacity: 0,
            scaleX: 0,
          }}
          animate={{
            opacity: 1,
            scaleX: 1,
          }}
          transition={{
            delay: 0.85,
            duration: 0.7,
          }}
          aria-hidden="true"
        >
          <span />
          <i>✦</i>
          <span />
        </motion.div>

        {/* =================================================
            CAKE AREA
        ================================================= */}

        <motion.div
          className="cake-area"
          initial={{
            opacity: 0,
            y: 25,
            scale: 0.94,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            delay: 0.75,
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Glow behind cake */}
          <div className="cake-glow" aria-hidden="true" />

          {/* Floating cake sparkles */}
          <motion.span
            className="cake-sparkle sparkle-left"
            animate={{
              y: [0, -7, 0],
              opacity: [0.35, 1, 0.35],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            aria-hidden="true"
          >
            ✦
          </motion.span>

          <motion.span
            className="cake-sparkle sparkle-right"
            animate={{
              y: [0, 8, 0],
              opacity: [0.25, 0.9, 0.25],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            aria-hidden="true"
          >
            ✧
          </motion.span>

          {/* =================================================
              CANDLE
          ================================================= */}

          <div className="candle-wrapper">
            <div className="flame-anchor">
              <AnimatePresence>
                {!blown && (
                  <motion.div
                    className="flame"
                    initial={{
                      opacity: 0,
                      scale: 0.5,
                      y: 5,
                    }}
                    animate={{
                      opacity: 1,
                      scale: [1, 1.15, 0.92, 1],
                      y: [0, -2, 0, -1],
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.25,
                      y: -15,
                      filter: "blur(4px)",
                    }}
                    transition={{
                      opacity: {
                        duration: 0.25,
                      },
                      scale: {
                        duration: 0.7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      y: {
                        duration: 0.7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  >
                    <span className="flame-outer">🔥</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="candle">
              <div className="candle-shine" />
              <div className="candle-stripe" />
            </div>
          </div>

          {/* =================================================
              CAKE
          ================================================= */}

          <div className="cake-position">
            <motion.div
              className="cake"
              animate={
                blown
                  ? {
                      scale: [1, 1.06, 1],
                      rotate: [0, -1, 1, 0],
                    }
                  : {
                      y: [0, -4, 0],
                    }
              }
              transition={{
                duration: blown ? 0.8 : 2.2,
                repeat: blown ? 0 : Infinity,
                ease: "easeInOut",
              }}
              onClick={blowCandle}
              role="button"
              tabIndex={0}
              aria-label={
                blown
                  ? "Birthday candle blown out"
                  : "Click the cake to blow out the birthday candle"
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  blowCandle();
                }
              }}
            >
              {/* Top frosting */}
              <div className="cake-cream">
                <span />
                <span />
                <span />
                <span />
              </div>

              {/* Cake body */}
              <div className="cake-body">
                <div className="cake-highlight" />
                <div className="cake-side-shine" />

                {/* Cake decoration */}
                <div className="cake-decoration">
                  <span>•</span>
                  <span>•</span>
                  <span>•</span>
                </div>
              </div>

              {/* Cake base */}
              <div className="cake-base" />

              {/* Cake shadow */}
              <div className="cake-shadow" />
            </motion.div>
          </div>

          {/* Plate */}
          <div className="plate">
            <div className="plate-inner" />
          </div>
        </motion.div>

        {/* =================================================
            INSTRUCTION / SURPRISE
        ================================================= */}

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="before"
              className="bottom-content"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              transition={{
                duration: 0.4,
              }}
            >
              <motion.p
                className="wish-text"
                animate={{
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {blown
                  ? "Your wish is officially on its way ✨"
                  : "Make a wish & blow out the candle"}
              </motion.p>

              <motion.button
                className="open-button"
                whileHover={{
                  scale: 1.035,
                  y: -2,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                onClick={() => setOpened(true)}
              >
                <span className="button-icon">♡</span>
                <span>Open your birthday message</span>
                <span className="arrow">↗</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="after"
              className="surprise"
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 15,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                className="heart"
                animate={{
                  scale: [1, 1.13, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ♥
              </motion.div>

              <span className="message-label">A MESSAGE FOR YOU</span>

              <h2>Happy Birthday!</h2>

              <p>
                May this new chapter bring you beautiful
                moments, genuine laughter, peaceful days,
                and countless reasons to smile.
              </p>

              <div className="message-signature">
                <span>With love</span>
                <i>✦</i>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* =================================================
            CARD FOOTER
        ================================================= */}

        <div className="card-footer">
          <span>MAKE A WISH</span>
          <span className="footer-dot">•</span>
          <span>MAKE IT COUNT</span>
        </div>
      </motion.section>

      {/* =====================================================
          PAGE FOOTER DECORATION
      ===================================================== */}

      <motion.div
        className="bottom-sparkles"
        animate={{
          opacity: [0.35, 0.8, 0.35],
          y: [0, -4, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      >
        <span>✦</span>
        <i>·</i>
        <span>✧</span>
        <i>·</i>
        <span>✦</span>
      </motion.div>
    </main>
  );
}