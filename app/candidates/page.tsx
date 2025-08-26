"use client";
import { useState } from "react";   // ✅ Only from React
import CandidateCard from "@/components/CandidateCard";  // ✅ Only CandidateCard

export default function CandidatesPage() {
  const [filter, setFilter] = useState<string>("all");

  const candidates = [
    { name: "Mitesh Suthar", role: "Frontend Developer", score: 85 },
    { name: "Sanjay Vanol", role: "Backend Developer", score: 90 },
    { name: "Somkalyan", role: "Fullstack Developer", score: 95 },
    { name: "Milan", role: "UI/UX Designer", score: 80 },
  ];

  const filteredCandidates =
    filter === "all"
      ? candidates
      : candidates.filter((candidate) => candidate.role === filter);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Candidate List</h1>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {["all", "Frontend Developer", "Backend Developer", "Fullstack Developer", "UI/UX Designer"].map((role) => (
          <button
            key={role}
            onClick={() => setFilter(role)}
            className={`px-4 py-2 rounded ${
              filter === role ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {role === "all" ? "All" : role.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Candidate Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCandidates.map((candidate, index) => (
          <CandidateCard
            key={index}
            name={candidate.name}
            role={candidate.role}
            score={candidate.score}
          />
        ))}
      </div>
    </div>
  );
}
