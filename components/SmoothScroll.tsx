"use client";

import { ReactLenis, useLenis } from "@studio-freight/react-lenis";
import { ReactNode, useEffect } from "react";

interface SmoothScrollProps {
    children: ReactNode;
}

// Expose lenis instance to window so other components (e.g. navbar) can call scrollTo
function LenisExposer() {
    const lenis = useLenis(() => { });
    useEffect(() => {
        if (lenis) {
            // @ts-ignore
            window.__lenis = lenis;
        }
        return () => {
            // @ts-ignore
            delete window.__lenis;
        };
    }, [lenis]);
    return null;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
    return (
        <ReactLenis root options={{
            lerp: 0.1,
            duration: 1.5,
            smoothWheel: true,
            syncTouch: true
        }}>
            <LenisExposer />
            {children as any}
        </ReactLenis>
    );
}
