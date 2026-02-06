import { useRef } from "react";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles } from "lucide-react";

import { useEvasiveButton } from "@/hooks/useEvasiveButton";

export default function LetterCard(props: {
    onAccept: () => void;
    active: boolean;
}) {
    const { onAccept, active } = props;

    const containerRef = useRef<HTMLDivElement | null>(null);
    const yesBtnRef = useRef<HTMLDivElement | null>(null);
    const noBtnRef = useRef<HTMLButtonElement | null>(null);
    const arenaRef = useRef<HTMLDivElement | null>(null);

    const { pos, maybeEvade } = useEvasiveButton({
        enabled: active,
        containerRef: arenaRef,
        buttonRef: noBtnRef,
        threshold: 190,
        topSafe: 0,
        avoidRef: yesBtnRef,
        avoidPadding: 14,
    });

    return (
        <motion.div
            ref={containerRef}
            className="relative w-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 shadow-[0_35px_80px_-45px_rgba(244,63,94,0.55)] overflow-hidden"
            style={{ height: 360 }}
        >
            <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.14),transparent_55%)]" />

            <div className="relative p-7 sm:p-8 z-10">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-xs tracking-wide text-rose-200/80">Pour le Pioupiours ✨🐻</p>
                        <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">
                            Veux-tu être ma valentine ?
                        </h2>
                    </div>
                    {/* <div className="mt-1 h-10 w-10 rounded-2xl bg-rose-500/15 border border-rose-500/25 flex items-center justify-center">
                        <Sparkles className="h-5 w-5 text-rose-300" />
                    </div> */}
                    <div className="mt-1 h-10 w-10 rounded-2xl bg-rose-500/15 border border-rose-500/25 flex items-center justify-center relative overflow-hidden">
                    {/* glow pulse */}
                    <motion.div
                        className="absolute inset-0"
                        animate={{ opacity: [0.25, 0.55, 0.25] }}
                        transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
                        style={{
                        background:
                            "radial-gradient(circle at 30% 20%, rgba(244,63,94,0.35), transparent 55%)",
                        filter: "blur(10px)",
                        }}
                    />

                    {/* icon shine + micro-rotation */}
                    <motion.div
                        className="relative"
                        animate={{
                            rotate: [-10, 12, -10],
                            scale: [1, 1.08, 1],
                        }}
                        transition={{
                            duration: 2.2,
                            ease: "easeInOut",
                            repeat: Infinity,
                            repeatDelay: 0.2,
                        }}
                    >
                        <motion.div
                            animate={{
                                filter: [
                                    "drop-shadow(0 0 0px rgba(244,63,94,0.0))",
                                    "drop-shadow(0 0 10px rgba(255,215,128,0.65))",
                                    "drop-shadow(0 0 0px rgba(244,63,94,0.0))",
                                ],
                            }}
                            transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 }}
                        >
                        <Sparkles className="h-5 w-5" />

                        {/* overlay pour la transition rose -> doré */}
                        <motion.div
                            className="absolute inset-0"
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 }}
                            style={{
                                WebkitMask:
                                    "radial-gradient(circle at 40% 30%, black 0 55%, transparent 70%)",
                                mask: "radial-gradient(circle at 40% 30%, black 0 55%, transparent 70%)",
                                // background:
                                //     "radial-gradient(circle at 40% 30%, rgba(255,215,128,0.95), transparent 70%)",
                                pointerEvents: "none",
                            }}
                        />
                        </motion.div>

                        {/* couleur de base animée (rose -> gold -> rose) */}
                        <motion.div
                            className="absolute inset-0"
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 }}
                            style={{
                                pointerEvents: "none",
                            }}
                        />
                    </motion.div>

                    {/* Couleur principale via currentColor */}
                    <motion.div
                        className="absolute inset-0"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 }}
                        style={{
                            pointerEvents: "none",
                        }}
                    />

                    {/* Set color on icon container */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{ color: ["#fda4af", "#fbbf24", "#fda4af"] }} // rose-300 -> amber-400 -> rose-300
                        transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 }}
                        style={{ pointerEvents: "none" }}
                    >
                        <Sparkles className="h-5 w-5" />
                    </motion.div>
                    </div>

                </div>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/80">
                    J'ai un petit colis qui arrive rien que pour toi...
                    <br />
                    Promis, ça vaut le coup d'ouvrir cette lettre ❤️
                </p>

                <div
                    ref={arenaRef}
                    className="mt-8 relative"
                    style={{ height: 140 }}
                    onPointerMove={(e) => maybeEvade(e.clientX, e.clientY)}
                >
                    {/* YES */}
                    <div ref={yesBtnRef} className="absolute left-0 bottom-0">
                        {/* <Button
                            size="lg"
                            className="rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white shadow-lg shadow-rose-500/30 hover:from-rose-400 hover:to-fuchsia-400"
                            onClick={onAccept}
                        >
                            Oui 💘
                        </Button> */}
                        <motion.div
                            animate={{
                                scale: [1, 1.08, 0.90, 1],
                            }}
                            transition={{
                                duration: 1.4,
                                ease: "easeInOut",
                                repeat: Infinity,
                                repeatDelay: 0.6,
                            }}
                        >
                            <Button
                                size="lg"
                                className="rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white shadow-lg shadow-rose-500/30 hover:from-rose-400 hover:to-fuchsia-400"
                                onClick={onAccept}
                            >
                                Oui 💘
                            </Button>
                        </motion.div>
                    </div>

                    {/* NO (trap) */}
                    <motion.button
                        ref={noBtnRef}
                        type="button"
                        // className="absolute rounded-2xl px-5 py-3 text-sm font-medium border border-white/15 bg-white/5 text-white/85 pointer-events-none select-none"
                        className="absolute z-20 rounded-2xl px-5 py-3 text-sm font-medium border border-white/15 bg-white/5 text-white/85 pointer-events-none select-none"
                        style={{ left: pos.x, top: pos.y }}
                        animate={{ left: pos.x, top: pos.y }}
                        // transition={{ type: "spring", stiffness: 520, damping: 22 }}
                        transition={{ duration: 0.12, ease: "easeOut" }}
                        aria-hidden
                        tabIndex={-1}
                    >
                        Non 🙃
                    </motion.button>
                </div>

                <p className="mt-2 text-xs text-white/55">(Le "non" est un peu timide...)</p>

                <div className="mt-4 flex items-center gap-2 text-xs text-white/55">
                    <Heart className="h-4 w-4 text-rose-300"/>
                    <span>PS : Tu peux me dire non si tu ne peux pas être ma valentine cette année 😊</span>
                </div>
            </div>
        </motion.div>
    )
}