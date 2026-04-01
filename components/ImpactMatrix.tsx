"use client";

import { useState } from "react";
import { CheckIcon, ArrowRight } from "./icons";

const dots = [
    { x: 75, y: 20, size: 40, label: "Jira Integration", revenue: "$420K", effort: "Low", color: "#22c55e" },
    { x: 25, y: 25, size: 32, label: "Dark Mode", revenue: "$180K", effort: "Low", color: "#6366f1" },
    { x: 60, y: 55, size: 36, label: "API v2", revenue: "$340K", effort: "Medium", color: "#a855f7" },
    { x: 85, y: 70, size: 28, label: "SSO Login", revenue: "$520K", effort: "High", color: "#f59e0b" },
    { x: 40, y: 75, size: 24, label: "Mobile App", revenue: "$290K", effort: "High", color: "#ef4444" },
    { x: 55, y: 35, size: 34, label: "Slack Bot v2", revenue: "$380K", effort: "Low", color: "#06b6d4" },
];

const benefits = [
    "AI-calculated revenue potential per feature",
    "Effort estimates from your engineering team",
    "Automatic prioritization scoring",
    "Export to Jira, Linear, or Asana",
];

export default function ImpactMatrix() {
    const [hoveredDot, setHoveredDot] = useState<number | null>(null);

    return (
        <section
            id="matrix"
            className="relative py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
        >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Content */}
                    <div>
                        <span className="inline-block text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-4">
                            Impact Matrix
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                            Build what{" "}
                            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                actually matters
                            </span>
                        </h2>
                        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                            Stop guessing which features to build next. The Impact Matrix
                            visualizes every request by revenue potential vs development
                            effort, so you invest in the right bets.
                        </p>

                        <div className="mt-8 space-y-4">
                            {benefits.map((item, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className="mt-0.5 flex-shrink-0">
                                        <CheckIcon />
                                    </div>
                                    <span className="text-gray-700">{item}</span>
                                </div>
                            ))}
                        </div>

                        <button className="mt-8 group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5">
                            Try the Matrix
                            <span className="group-hover:translate-x-1 transition-transform">
                                <ArrowRight />
                            </span>
                        </button>
                    </div>

                    {/* Right Chart */}
                    <div className="relative">
                        <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-6 lg:p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-sm font-semibold text-gray-700">
                                    Impact Matrix
                                </h3>
                                <div className="flex items-center gap-3 text-xs text-gray-400">
                                    <span className="flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-green-500" />
                                        Quick Wins
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                                        Big Bets
                                    </span>
                                </div>
                            </div>

                            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-indigo-50/30 rounded-xl border border-gray-100 overflow-hidden">
                                {/* Grid Lines */}
                                {[25, 50, 75].map((p) => (
                                    <div key={`grid-${p}`}>
                                        <div
                                            className="absolute left-0 right-0 border-t border-dashed border-gray-200"
                                            style={{ top: `${p}%` }}
                                        />
                                        <div
                                            className="absolute top-0 bottom-0 border-l border-dashed border-gray-200"
                                            style={{ left: `${p}%` }}
                                        />
                                    </div>
                                ))}

                                {/* Quadrant Labels */}
                                <div className="absolute top-3 right-3 text-[10px] font-semibold text-green-600/60 uppercase tracking-wider">
                                    Quick Wins ★
                                </div>
                                <div className="absolute bottom-3 left-3 text-[10px] font-semibold text-red-400/60 uppercase tracking-wider">
                                    Avoid
                                </div>
                                <div className="absolute bottom-3 right-3 text-[10px] font-semibold text-amber-500/60 uppercase tracking-wider">
                                    Big Bets
                                </div>

                                {/* Dots */}
                                {dots.map((dot, i) => (
                                    <div
                                        key={i}
                                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300"
                                        style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
                                        onMouseEnter={() => setHoveredDot(i)}
                                        onMouseLeave={() => setHoveredDot(null)}
                                    >
                                        <div
                                            className="rounded-full transition-all duration-300 flex items-center justify-center"
                                            style={{
                                                width: `${dot.size}px`,
                                                height: `${dot.size}px`,
                                                backgroundColor: dot.color + "33",
                                                border: `2px solid ${dot.color}`,
                                                transform: hoveredDot === i ? "scale(1.3)" : "scale(1)",
                                                boxShadow:
                                                    hoveredDot === i ? `0 0 20px ${dot.color}44` : "none",
                                            }}
                                        >
                                            <div
                                                className="w-2 h-2 rounded-full"
                                                style={{ backgroundColor: dot.color }}
                                            />
                                        </div>

                                        {/* Tooltip */}
                                        {hoveredDot === i && (
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 bg-gray-900 text-white rounded-xl p-3 text-xs shadow-xl z-10">
                                                <p className="font-semibold text-sm">{dot.label}</p>
                                                <div className="flex justify-between mt-1.5">
                                                    <span className="text-gray-400">Revenue:</span>
                                                    <span className="text-green-400 font-medium">
                                                        {dot.revenue}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between mt-0.5">
                                                    <span className="text-gray-400">Effort:</span>
                                                    <span className="text-amber-400 font-medium">
                                                        {dot.effort}
                                                    </span>
                                                </div>
                                                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-gray-900 rotate-45" />
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {/* Axis Labels */}
                                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                                    Revenue Potential →
                                </div>
                                <div className="absolute left-1 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider -rotate-90 origin-center">
                                    Dev Effort →
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}