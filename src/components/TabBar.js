"use client";

import { Home, Flame } from "lucide-react";

const TABS = [
    { id: "home", label: "Home", Icon: Home },
    { id: "discover", label: "Discover", Icon: Flame },
];

export default function TabBar({ activeTab, onChange }) {
    return (
        <nav className="fixed bottom-0 left-1/2 w-full max-w-md -translate-x-1/2 border-t-2 border-coy-ink bg-white pb-[env(safe-area-inset-bottom)]">
            <ul className="flex">
                {TABS.map(({ id, label, Icon }) => {
                    const isActive = id === activeTab;
                    return (
                        <li key={id} className="flex-1">
                            <button
                                onClick={() => onChange(id)}
                                aria-current={isActive ? "page" : undefined}
                                className={`flex w-full flex-col items-center gap-1 py-3 text-xs font-bold transition-colors ${isActive ? "text-coy-pink" : "text-coy-ink/60"
                                    }`}
                            >
                                <Icon size={24} strokeWidth={2.5} />
                                {label}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}