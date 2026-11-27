"use client";

import { useState } from "react";
import TabBar from "@/components/TabBar";
import SwipeCard from "@/components/SwipeCard";
import { mockProfiles } from "@/data/mockProfiles";

export default function Page() {
  const [activeTab, setActiveTab] = useState("discover");
  const [index, setIndex] = useState(0);

  const currentProfile = mockProfiles[index];

  function handleSwipe(direction, profile) {
    // Temporary: later this will call POST /api/swipe
    console.log(`${direction === "right" ? "liked" : "passed"}: ${profile.name}`);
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
              <p className="font-bold">No more profiles (temporary message)</p>
            )}
          </div>
        )}
      </main>

      <TabBar activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}