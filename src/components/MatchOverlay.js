"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function MatchOverlay({ profile, onClose }) {
    return (
        <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="It's a match"
            className="fixed inset-0 z-50 flex items-center justify-center bg-coy-pink p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <motion.div
                className="w-full max-w-sm text-center"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
                <div className="flex items-center justify-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-coy-ink bg-coy-yellow text-xl font-extrabold">
                        You
                    </div>
                    <div className="z-10 -mx-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-coy-ink bg-white">
                        <Heart size={20} className="fill-coy-pink text-coy-pink" />
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={profile.photo}
                        alt={`${profile.name}'s photo`}
                        className="h-24 w-24 rounded-full border-2 border-coy-ink object-cover"
                    />
                </div>

                <h2 className="mt-6 text-4xl font-extrabold">It&apos;s a match!</h2>
                <p className="mt-2 text-base font-semibold">
                    You and {profile.name} liked each other.
                </p>

                <button
                    type="button"
                    onClick={onClose}
                    className="mt-8 rounded-full border-2 border-coy-ink bg-white px-8 py-3 text-lg font-extrabold shadow-[4px_4px_0_0_#111] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                    Keep swiping
                </button>
            </motion.div>
        </motion.div>
    );
}