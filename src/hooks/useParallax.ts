import { MotionValue, useTransform } from "framer-motion";

export function useParallax(value: MotionValue<number>, distance: number = 200) {
    return {
        TranslateY: useTransform(value, [0, 1000], [0, distance]),
    };
}
