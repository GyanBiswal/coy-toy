"use client";

import { useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import ProfileCard from "./ProfileCard";

const SWIPE_THRESHOLD = 100; // px the card must be dragged to count as a swipe
const EXIT_DISTANCE = 600; // how far off-screen the card flies

export default function SwipeCard({ profile, onSwipe }) {
    // x tracks the card's horizontal position. Motion values update the DOM
    // directly, so dragging stays smooth without re-rendering React.
    const x = useMotionValue(0);

    // Derived values: tilt the card and fade the stamps based on x.
    const rotate = useTransform(x, [-200, 200], [-12, 12]);
    const likeOpacity = useTransform(x, [20, 100], [0, 1]);
    const nopeOpacity = useTransform(x, [-100, -20], [1, 0]);

    // A ref doesn't trigger re-renders; it just stops double swipes mid-animation.
    const isLeaving = useRef(false);

    function swipe(direction) {
        if (isLeaving.current) return;
        isLeaving.current = true;

        animate(x, direction === "right" ? EXIT_DISTANCE : -EXIT_DISTANCE, {
            duration: 0.25,
            onComplete: () => onSwipe(direction, profile),
        });
    }

    function handleDragEnd(_event, info) {
        if (info.offset.x > SWIPE_THRESHOLD) {
            swipe("right");
        } else if (info.offset.x < -SWIPE_THRESHOLD) {
            swipe("left");
        } else {
            // Not dragged far enough: spring back to the center.
            animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
        }
    }

    return (
        <motion.div
            className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing"
            style={{ x, rotate }}
            drag="x"
            dragMomentum={false}
            onDragEnd={handleDragEnd}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
        >
            <ProfileCard profile={profile} />

            {/* LIKE stamp */}
            <motion.div
                style={{ opacity: likeOpacity }}
                className="pointer-events-none absolute left-4 top-4 -rotate-12 rounded-lg border-4 border-coy-pink bg-white/80 px-3 py-1 text-2xl font-extrabold text-coy-pink"
            >
                LIKE
            </motion.div>

            {/* NOPE stamp */}
            <motion.div
                style={{ opacity: nopeOpacity }}
                className="pointer-events-none absolute right-4 top-4 rotate-12 rounded-lg border-4 border-coy-ink bg-white/80 px-3 py-1 text-2xl font-extrabold text-coy-ink"
            >
                NOPE
            </motion.div>
        </motion.div>
    );
}