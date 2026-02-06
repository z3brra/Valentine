import { useEffect, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import LetterCard from "./LetterCard";

type Stage = "closed" | "opening" | "letter" | "mission";

export default function EnvelopeScene() {
    const prefersReduced = useReducedMotion();
    const [stage, setStage] = useState<Stage>("closed");

    useEffect(() => {
        if (stage !== "opening") {
            return;
        }
        const t1 = window.setTimeout(() => setStage("letter"), prefersReduced ? 0 : 650);
        return () => window.clearTimeout(t1);
    }, [stage, prefersReduced]);

    const missionDate = "14 février";

    return (
        <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-rose-500/15 border border-rose-500/25 flex items-center justify-center">
                        <Heart className="h-5 w-5 text-rose-300" />
                    </div>
                    <div>
                        <p className="text-sm text-white/70">Lettre scellée</p>
                        <h1 className="text-lg sm:text-xl font-semibold tracking-tight">Saint-Valentin</h1>
                    </div>
                </div>

                <div className="hidden sm:flex items-center gap-2 text-xs text-white/60">
                    <Mail className="h-4 w-4"/>
                    <span>A ouvrir avec amour</span>
                </div>
            </div>

            {/* Stage fixe = pas de layout shift */}
            <div className="relative mt-10 sm:mt-12 mx-auto w-full max-w-[560px] overflow-hidden" style={{ height: 420 }}>
                {/* Letter */}
                <AnimatePresence>
                    {stage === "letter" && (
                        <motion.div
                            key="letter"
                            className="absolute inset-x-0 top-8"
                            initial={{ y:prefersReduced ? 0 : 140, opacity: 0 }}
                            animate={{ y:0, opacity: 1 }}
                            exit={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
                            transition={{ type: "spring", stiffness: 180, damping: 18 }}
                        >
                            <LetterCard
                                active
                                onAccept={() => setStage("mission")}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Mission overlay */}
                <AnimatePresence>
                    {stage === "mission" && (
                        <motion.div
                            key="mission"
                            className="absolute inset-0"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: prefersReduced ? 0 : 0.5 }}
                        >
                            <div className="relative mx-auto w-full rounded-3xl border border-rose-500/25 bg-gradient-to-b from-[#1b0a1f]/90 to-[#0b0b11]/90 backdrop-blur-xl shadow-[0_40px_90px_-45px_rgba(244,63,94,0.65)] p-8 sm:p-10">
                                <div className="flex items-center gap-3">
                                    <div className="h-11 w-11 rounded-2xl bg-rose-500/15 border border-rose-500/25 flex items-center justify-center">
                                        <Heart className="h-5 w-5 text-rose-300" />
                                    </div>
                                    <div>
                                        <p className="text-xs tracking-wide text-rose-200/80">Mission</p>
                                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">Opération Colis 💌</h3>
                                    </div>
                                </div>

                                <p className="mt-6 text-sm sm:text-base leading-relaxed text-white/80">
                                    Le {missionDate}, tu dois être prête et disponible pour recevoir ton colis.
                                </p>

                                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <p className="text-sm text-white/75">Fenêtre de livraison :</p>
                                    <p className="mt-1 text-2xl font-semibold tracking-tight">
                                        9h <span className="text-white/40">-</span> 20h
                                    </p>
                                </div>

                                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                    <Button
                                        size="lg"
                                        className="rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white shadow-lg shadow-rose-500/30 hover:from-rose-400 hover:to-fuchsia-400"
                                        onClick={() => setStage("closed")}
                                    >
                                        Rejouer
                                    </Button>
                                </div>
                                <p className="mt-6 text-xs text-white/55">PS : Je t'aime très très fort fort</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Enveloppe */}
                <AnimatePresence>
                    {(stage === "closed" || stage === "opening") && (
                        <motion.div
                            key="envelope"
                            className="absolute inset-x-0 bottom-0 mx-auto"
                            style={{ width: "100%", maxWidth: 560 }}
                            initial={{ y: 0, opacity: 1 }}
                            animate={{
                                y: stage === "opening" ? (prefersReduced ? 0 : 220) : 0,
                                opacity: stage === "opening" ? 0 : 1,
                            }}
                            transition={{
                                duration: prefersReduced ? 0 : 0.85,
                                ease: "easeInOut",
                                delay: stage === "opening" ? 0.15 : 0,
                            }}
                        >
                            <div className="relative mx-auto w-full">
                                <div className="mx-auto w-full rounded-[34px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 shadow-[0_40px_90px_-55px_rgba(244,63,94,0.55)]">
                                    {/* SVG Envelope (perfect flap placement) */}
                                    <div className="relative w-full" style={{ height: 320 }}>
                                        {/* <EnvelopeSVG opening={stage === "opening"} reduced={prefersReduced} /> */}
                                        <div className="absolute inset-0 overflow-hidden rounded-[28px]">
                                            <div className="absolute inset-0" style={{ perspective: 900 }}>
                                                <EnvelopeBodySVG />

                                                <motion.div
                                                    className="absolute left-[40px] top-[70px] w-[480px] h-[142px]"
                                                    style={{
                                                        transformOrigin: "50% 0%",
                                                        transformStyle: "preserve-3d",
                                                        willChange: "transform, filter",
                                                    }}
                                                    initial={false}
                                                    animate={{
                                                        rotateX: stage === "opening" ? (prefersReduced ? 0 : 155) : 0,
                                                    }}
                                                    transition={{ duration: prefersReduced ? 0 : 0.65, ease: "easeInOut" }}
                                                >
                                                    <div
                                                        className="absolute inset-0 rounded-[28px]"
                                                        style={{
                                                            overflow: "hidden",
                                                        }}
                                                    >
                                                        <div
                                                            className="absolute inset-0"
                                                            style={{
                                                                clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
                                                                background: stage === "opening" ? "rgba(255, 255, 255, 0.07)" : "rgba(255, 255, 255, 0.10)",
                                                                border: "1px solid rgba(255, 255, 255, 0.12)",
                                                                borderBottom: "none",
                                                            }}
                                                        />
                                                        <motion.div
                                                            className="absolute inset-6"
                                                            style={{
                                                                background: "rgba(0, 0, 0, 0.85)",
                                                                filter: "blur(22px)",
                                                                transform: "translateY(10px) translateZ(-1px)",
                                                                opacity: 0,
                                                            }}
                                                            initial={false}
                                                            animate={{ opacity: stage === "opening" ? 0.55 : 0 }}
                                                            transition={{ duration: prefersReduced ? 0 : 0.35, ease: "easeOut" }}
                                                        />
                                                    </div>
                                                </motion.div>
                                                <div className="absolute left-[40px] top-[70px] w-[480px] h-px bg-white/10"/>
                                            </div>
                                        </div>

                                        {/* Seal */}
                                        <button
                                            type="button"
                                            onClick={() => setStage("opening")}
                                            className="absolute left-1/2 top-[182px] -translate-x-1/2 -translate-y-1/2 h-[92px] w-[92px] select-none"

                                            aria-label="Ouvrir le sceau"
                                            disabled={stage !== "closed"}
                                            style={{ transformOrigin: "center" }}
                                        >
                                            <motion.div
                                                className="relative h-full w-full"
                                                style={{ transformOrigin: "center" }}
                                                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                                                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                                            >
                                                <div className="h-full w-full rounded-full bg-gradient-to-br from-rose-500 to-fuchsia-500 shadow-xl shadow-rose-500/35" />
                                                <div className="absolute inset-[10px] rounded-full bg-black/20 border border-white/10" />
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                <Heart className="h-8 w-8 text-white" />
                                                </div>
                                                <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_45%)]" />
                                            </motion.div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function EnvelopeBodySVG() {
  return (
    <svg
        viewBox="0 0 560 320"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
    >
        <rect
            x={40}
            y={70}
            width={480}
            height={210}
            rx={28}
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.12)"
        />
    </svg>
  );
}
