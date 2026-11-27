"use client";

import { useState } from "react";
import TabBar from "@/components/TabBar";
import SwipeCard from "@/components/SwipeCard";
import EmptyState from "@/components/EmptyState";
import MatchOverlay from "@/components/MatchOverlay";
import { mockProfiles } from "@/data/mockProfiles";

// TEMPORARY: pretends the server said "it's a match" for these profiles so we
// can see the overlay. Phase 6/7 replaces this with the real POST /api/swipe response.
const TEMP_MATCH_IDS = [1, 3];

export default function Page() {
  const [activeTab, setActiveTab] = useState("discover");
  const [index, setIndex] = useState(0);
  const [match, setMatch] = useState(null);

  const currentProfile = mockProfiles[index];

  function handleSwipe(direction, profile) {
    console.log(`${direction === "right" ? "liked" : "passed"}: ${profile.name}`);

    if (direction === "right" && TEMP_MATCH_IDS.includes(profile.id)) {
      setMatch(profile);
    }
    setIndex((i) => i + 1);
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-md overflow-x-clip border-x-2 border-coy-ink/10 bg-white pb-20">
      <main>
        {/* Home tab is intentionally blank, as the assignment asks */}
        {activeTab === "discover" && (
          <div className="space-y-4 p-4">
            <h1 className="text-2xl font-extrabold">
              <span className="bg-coy-yellow px-1">Discover</span>
            </h1>

            {currentProfile ? (
              <SwipeCard
                key={currentProfile.id}
                profile={currentProfile}
                onSwipe={handleSwipe}
              />
            ) : (
              <EmptyState />
            )}
          </div>
        )}
      </main>

      <TabBar activeTab={activeTab} onChange={setActiveTab} />

      {match && <MatchOverlay profile={match} onClose={() => setMatch(null)} />}
    </div>
  );
}