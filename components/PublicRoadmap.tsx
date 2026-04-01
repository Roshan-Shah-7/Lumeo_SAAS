"use client";

import { useState } from "react";
import { ThumbsUpIcon } from "./icons";

const roadmapItems = [
    {
        title: "Jira Integration",
        description: "Sync feedback directly to Jira tickets",
        status: "In Progress",
        statusColor: "bg-blue-100 text-blue-700",
    },
    {
        title: "Custom AI Models",
        description: "Train models on your specific product language",
        status: "Planned",
        statusColor: "bg-amber-100 text-amber-700",
    },
    {
        title: "Mobile App",
        description: "Review and triage feedback on the go",
        status: "Planned",
        statusColor: "bg-amber-100 text-amber-700",
    },
    {
        title: "Salesforce Connector",
        description: "Map feedback to CRM accounts and revenue",
        status: "Under Review",
        statusColor: "bg-purple-100 text-purple-700",
    },
    {
        title: "Real-time Alerts",
        description: "Get notified for critical sentiment spikes",
        status: "Shipped",
        statusColor: "bg-green-100 text-green-700",
    },
];

const initialVotes: Record<number, number> = {
    0: 847,
    1: 623,
    2: 512,
    3: 389,
    4: 284,
};

export default function PublicRoadmap() {
    const [votes, setVotes] = useState<Record<number, number>>(initialVotes);
    const [voted, setVoted] = useState<Record<number, boolean>>({});

    const handleVote = (id: number) => {
        setVoted((prev) => ({ ...prev, [id]: !prev[id] }));
        setVotes((prev) => ({
            ...prev,
            [id]: prev[id] + (voted[id] ? -1 : 1),
        }));
    };

    return (
        <section
            id="roadmap"
            className="relative py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Left Sticky Content */}
                    <div className="lg:sticky lg:top-32">
                        <span className="inline-block text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-4">
                            Public Roadmap
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                            Built by your{" "}
                            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                community
                            </span>
                        </h2>
                        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                            Let your users vote on what gets built next. Lumeo&apos;s public
                            roadmaps create transparency and turn customers into co-creators.
                        </p>

                        {/* Close-the-Loop Preview */}
                        <div className="mt-8 p-5 rounded-xl bg-indigo-50 border border-indigo-100">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                                    ✓
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">
                                        Close-the-Loop
                                    </p>
                                    <p className="text-xs text-gray-500">Automated updates</p>
                                </div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border border-indigo-100 text-sm text-gray-600">
                                <p className="font-medium text-gray-900 mb-1">
                                    📬 Auto-notification
                                </p>
                                <p>
                                    &ldquo;Hey Sarah! The{" "}
                                    <span className="font-semibold text-indigo-600">
                                        Real-time Alerts
                                    </span>{" "}
                                    feature you requested just shipped! Check it out →&rdquo;
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Roadmap Cards */}
                    <div className="space-y-4">
                        {roadmapItems.map((item, i) => (
                            <div
                                key={i}
                                className="group bg-white rounded-xl border border-gray-200 p-5 hover:border-indigo-200 hover:shadow-lg transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <button
                                        onClick={() => handleVote(i)}
                                        className={`flex-shrink-0 flex flex-col items-center gap-1 px-3 py-2 rounded-xl border-2 transition-all duration-300 ${voted[i]
                                                ? "border-indigo-500 bg-indigo-50 text-indigo-600"
                                                : "border-gray-200 bg-gray-50 text-gray-400 hover:border-indigo-300 hover:text-indigo-500"
                                            }`}
                                    >
                                        <ThumbsUpIcon filled={voted[i]} />
                                        <span className="text-sm font-bold">{votes[i]}</span>
                                    </button>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <h3 className="text-base font-semibold text-gray-900">
                                                {item.title}
                                            </h3>
                                            <span
                                                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${item.statusColor}`}
                                            >
                                                {item.status}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-sm text-gray-500">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}