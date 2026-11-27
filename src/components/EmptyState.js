import { Sparkles } from "lucide-react";

export default function EmptyState() {
    return (
        <div className="rounded-3xl border-2 border-coy-ink bg-white p-8 text-center shadow-[4px_4px_0_0_#111]">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-coy-ink bg-coy-yellow">
                <Sparkles size={28} strokeWidth={2.5} />
            </div>
            <h2 className="text-2xl font-extrabold">You&apos;re all caught up</h2>
            <p className="mt-2 text-sm text-coy-ink/70">
                No more profiles right now. Check back later for new people.
            </p>
        </div>
    );
}