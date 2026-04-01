"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, StarIcon } from "./icons";
import { SiSlack, SiIntercom, SiZendesk, SiGmail, SiDiscord } from "react-icons/si";
import { FaTwitter } from "react-icons/fa";

const stats = [
    { label: "Total Feedback", value: "2,847", change: "+12.5%", color: "indigo" },
    { label: "Feature Requests", value: "1,234", change: "+8.2%", color: "purple" },
    { label: "Revenue Impact", value: "$2.4M", change: "+24.1%", color: "emerald" },
];

const feedbackItems = [
    {
        tag: "Feature Request",
        tagColor: "bg-purple-100 text-purple-700",
        text: "Would love a Jira integration for syncing tickets",
        sentiment: "Positive",
        sentColor: "text-emerald-600",
        source: "Slack",
        time: "2m ago",
    },
    {
        tag: "Bug",
        tagColor: "bg-red-100 text-red-700",
        text: "Dashboard charts don't load on Safari browser",
        sentiment: "Negative",
        sentColor: "text-red-500",
        source: "Intercom",
        time: "5m ago",
    },
    {
        tag: "Question",
        tagColor: "bg-blue-100 text-blue-700",
        text: "How do I export feedback reports to CSV format?",
        sentiment: "Neutral",
        sentColor: "text-gray-500",
        source: "Email",
        time: "12m ago",
    },
];

const integrations = [
    { name: "Slack", icon: SiSlack, hoverColor: "group-hover:text-[#E01E5A]", bgHover: "group-hover:bg-[#E01E5A]/10" },
    { name: "Intercom", icon: SiIntercom, hoverColor: "group-hover:text-[#286EFA]", bgHover: "group-hover:bg-[#286EFA]/10" },
    { name: "Zendesk", icon: SiZendesk, hoverColor: "group-hover:text-[#03363D]", bgHover: "group-hover:bg-[#03363D]/10" },
    { name: "Gmail", icon: SiGmail, hoverColor: "group-hover:text-[#EA4335]", bgHover: "group-hover:bg-[#EA4335]/10" },
    { name: "Discord", icon: SiDiscord, hoverColor: "group-hover:text-[#5865F2]", bgHover: "group-hover:bg-[#5865F2]/10" },
    { name: "Twitter", icon: FaTwitter, hoverColor: "group-hover:text-[#1DA1F2]", bgHover: "group-hover:bg-[#1DA1F2]/10" }
];
const avatarColors = ["bg-indigo-400", "bg-purple-400", "bg-pink-400", "bg-amber-400"];
const avatarLetters = ["J", "S", "A", "M"];

export default function Hero() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const target = 12847;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/80" />
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-100/20 to-purple-100/20 rounded-full blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Headline */}
                <div className="text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
                        </span>
                        <span className="text-sm font-medium text-indigo-700">
                            Now with Gemini 3.1 powered analysis
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight">
                        <span className="text-gray-900">Turning customer </span>
                        <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]">
                            whispers
                        </span>
                        <br />
                        <span className="text-gray-900">into product </span>
                        <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                            roadmaps
                        </span>
                    </h1>

                    <p className="mt-6 lg:mt-8 text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Lumeo aggregates feedback from Slack, email, and social media — using
                        AI to categorise requests and calculate which features will have the
                        highest impact on revenue.
                    </p>

                    {/* Buttons */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/signup" className="group w-full sm:w-auto px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl hover:shadow-xl hover:shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                            Start Free — No Card Needed
                            <span className="group-hover:translate-x-1 transition-transform">
                                <ArrowRight />
                            </span>
                        </Link>
                        <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-gray-700 bg-white border border-gray-200 rounded-2xl hover:border-indigo-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                            Watch Demo
                        </button>
                    </div>

                    {/* Social Proof */}
                    <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                                {avatarColors.map((c, i) => (
                                    <div
                                        key={i}
                                        className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}
                                    >
                                        {avatarLetters[i]}
                                    </div>
                                ))}
                            </div>
                            <span className="font-medium text-gray-700">
                                {count.toLocaleString()}+ teams
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} />
                            ))}
                            <span className="ml-1 font-medium text-gray-700">4.9/5</span>
                            <span className="text-gray-400">on G2</span>
                        </div>
                    </div>
                </div>

                {/* Dashboard Preview */}
                <div className="mt-16 lg:mt-20 max-w-5xl mx-auto">
                    <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/10 border border-gray-200/50 bg-white">
                        {/* Browser Bar */}
                        <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                            </div>
                            <div className="flex-1 flex justify-center">
                                <div className="px-4 py-1 bg-white rounded-lg border border-gray-200 text-xs text-gray-400 font-mono">
                                    app.lumeo.io/dashboard
                                </div>
                            </div>
                        </div>

                        {/* Dashboard Content */}
                        <div className="p-4 lg:p-8 bg-gradient-to-br from-gray-50 to-white">
                            {/* Stat Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                {stats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="bg-white rounded-xl border border-gray-100 p-4 lg:p-5 hover:shadow-md transition-shadow"
                                    >
                                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            {stat.label}
                                        </p>
                                        <div className="flex items-end gap-2 mt-2">
                                            <span className="text-2xl lg:text-3xl font-bold text-gray-900">
                                                {stat.value}
                                            </span>
                                            <span
                                                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${stat.color === "emerald"
                                                        ? "bg-emerald-50 text-emerald-600"
                                                        : stat.color === "purple"
                                                            ? "bg-purple-50 text-purple-600"
                                                            : "bg-indigo-50 text-indigo-600"
                                                    }`}
                                            >
                                                {stat.change}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Feedback List */}
                            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                                <div className="px-4 lg:px-5 py-3 border-b border-gray-100 flex items-center justify-between">
                                    <span className="text-sm font-semibold text-gray-700">
                                        Recent Feedback
                                    </span>
                                    <span className="text-xs text-indigo-600 font-medium cursor-pointer hover:underline">
                                        View all
                                    </span>
                                </div>
                                {feedbackItems.map((item, i) => (
                                    <div
                                        key={i}
                                        className="px-4 lg:px-5 py-3.5 border-b border-gray-50 hover:bg-gray-50/50 transition-colors flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
                                    >
                                        <span
                                            className={`inline-flex w-fit text-[11px] font-semibold px-2.5 py-1 rounded-full ${item.tagColor}`}
                                        >
                                            {item.tag}
                                        </span>
                                        <span className="flex-1 text-sm text-gray-700 truncate">
                                            {item.text}
                                        </span>
                                        <div className="flex items-center gap-3 text-xs text-gray-400">
                                            <span className={`font-medium ${item.sentColor}`}>
                                                {item.sentiment}
                                            </span>
                                            <span>{item.source}</span>
                                            <span>{item.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Integration Logos */}
                <div className="mt-16 text-center">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
                        Integrates with your stack
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
                        {integrations.map(({ name, icon: Icon, hoverColor, bgHover }) => (
                            <div
                                key={name}
                                className="group flex items-center gap-2 text-gray-500 transition-colors cursor-pointer"
                            >
                                <div className={`w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center transition-colors duration-300 ${bgHover}`}>
                                    <Icon className={`w-4 h-4 transition-colors duration-300 ${hoverColor}`} />
                                </div>
                                <span className={`text-sm font-medium transition-colors duration-300 ${hoverColor}`}>{name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}