import { useCallback, useEffect, useRef, useState } from "react";

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const rand = (min: number, max: number) => Math.random() * (max - min) + min;

type Pos = {
    x: number;
    y: number
};
type Rect = {
    left: number,
    top: number,
    right: number,
    bottom: number
};

function intersects(a: Rect, b: Rect) {
    return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}


export function useEvasiveButton(options: {
    enabled: boolean;
    containerRef: React.RefObject<HTMLElement | null>;
    buttonRef: React.RefObject<HTMLElement | null>;
    threshold?: number;
    padding?: number;
    topSafe?: number;

    avoidRef?: React.RefObject<HTMLElement | null>;
    avoidPadding?: number;
}) {
    const { enabled, containerRef, buttonRef, avoidRef } = options;

    const threshold = options.threshold ?? 190;
    const padding = options.padding ?? 16;
    const topSafe = options.topSafe ?? 0;

    const avoidPadding = options.avoidPadding ?? 12;

    const [pos, setPos] = useState<Pos>({ x: 0, y: 0 });
    const lastMoveAt = useRef(0);

    const getSizes = useCallback(() => {
        const c = containerRef.current;
        const b = buttonRef.current;
        if (!c || !b) {
            return null;
        }

        const cr = c.getBoundingClientRect();
        const br = b.getBoundingClientRect();

        const bw = br.width || 96;
        const bh = br.height || 46;

        const maxX = Math.max(padding, cr.width - bw - padding);
        const maxY = Math.max(topSafe, cr.height - bh - padding);

        let avoidRect: Rect | null = null;
        const a = avoidRef?.current;
        if (a) {
            const ar = a.getBoundingClientRect();
            avoidRect = {
                left: ar.left - cr.left - avoidPadding,
                top: ar.top - cr.top - avoidPadding,
                right: ar.right - cr.left + avoidPadding,
                bottom: ar.bottom - cr.top + avoidPadding,
            };
        }

        return { cr, bw, bh, maxX, maxY, avoidRect };
    }, [containerRef, buttonRef, avoidRef, padding, topSafe, avoidPadding]);

    const pickSafeSpot = useCallback(
        (preferRight = false) => {
            const s = getSizes();
            if (!s) {
                return null;
            }

            for (let i = 0; i < 25; i++) {
                let nx = rand(padding, s.maxX);
                let ny = rand(topSafe, s.maxY);

                if (preferRight && s.avoidRect) {
                    const preferredX = s.avoidRect.right + 18;
                    if (preferredX <= s.maxX) {
                        nx = preferredX;
                        ny = clamp(s.avoidRect.top + rand(0, 60), topSafe, s.maxY);
                    }
                }

                const btnRect: Rect = {
                    left: nx,
                    top: ny,
                    right: nx + s.bw,
                    bottom: ny + s.bh,
                };
                if (!s.avoidRect || !intersects(btnRect, s.avoidRect)) {
                    return { x: nx, y: ny };
                }
            }
            const x = clamp((s.cr.width - s.bw) / 2, padding, s.maxX);
            const y = clamp(s.cr.height - s.bh - 22, topSafe, s.maxY);
            return { x, y };
        },
        [getSizes, padding, topSafe]
    );

    const placeInitial = useCallback(() => {
        const p = pickSafeSpot(true);
        if (p) {
            setPos(p);
        }
    }, [pickSafeSpot])

    const maybeEvade = useCallback(
        (clientX: number, clientY: number) => {
            if (!enabled) return;

            const s = getSizes();
            if (!s) return;

            const now = performance.now();
            if (now - lastMoveAt.current < 25) return;
            lastMoveAt.current = now;

            const cx = clientX - s.cr.left;
            const cy = clientY - s.cr.top;

            const bx = pos.x + s.bw / 2;
            const by = pos.y + s.bh / 2;

            const dx = cx - bx;
            const dy = cy - by;
            const dist = Math.hypot(dx, dy);

            if (dist > threshold) return;

            // tente un spot safe; push away du curseur
            for (let i = 0; i < 20; i++) {
                let nx = rand(padding, s.maxX);
                let ny = rand(topSafe, s.maxY);

                const push = 75;
                nx = clamp(nx + (dx > 0 ? -push : push), padding, s.maxX);
                ny = clamp(ny + (dy > 0 ? -push : push), topSafe, s.maxY);

                const btnRect: Rect = { left: nx, top: ny, right: nx + s.bw, bottom: ny + s.bh };
                if (!s.avoidRect || !intersects(btnRect, s.avoidRect)) {
                    setPos({ x: nx, y: ny });
                    return;
                }
            }

            // si vraiment coincé, on recase ailleurs safe
            const fallback = pickSafeSpot(false);
            if (fallback) {
                setPos(fallback);
            }
        },
        [enabled, getSizes, padding, pickSafeSpot, pos.x, pos.y, threshold, topSafe]
    );

    useEffect(() => {
        if (!enabled) return;
        const raf = requestAnimationFrame(() => placeInitial());
        const onResize = () => placeInitial();
        window.addEventListener("resize", onResize);
        return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        };
    }, [enabled, placeInitial]);

    return { pos, setPos, placeInitial, maybeEvade };

}