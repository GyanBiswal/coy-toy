"use client";

import { useState } from "react";
import TabBar from "@/components/TabBar";
import ProfileCard from "@/components/ProfileCard";
import { mockProfiles } from "@/data/mockProfiles";

export default function Page() {
  const [activeTab, setActiveTab] = useState("discover");

  return (
    <div className="mx-auto min-h-dvh w-full max-w-md border-x-2 border-coy-ink/10 bg-white pb-20">
      <main>
        {/* Home tab is intentionally blank, as the assignment asks */}
        {activeTab === "discover" && (
          <div className="space-y-4 p-4">
            <h1 className="text-2xl font-extrabold">
              <span className="bg-coy-yellow px-1">Discover</span>
            </h1>
            <ProfileCard profile={mockProfiles[1]} />
          </div>
        )}
      </main>

      <TabBar activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}