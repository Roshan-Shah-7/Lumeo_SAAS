"use client";

import { useState } from "react";
import Link from "next/link";
import { PricingCheckIcon } from "./icons";

const getTiers = (annual: boolean) => [
    {
        name: "Starter",
        price: "0",
        period: "Free forever",
        description: "Perfect for solo founders validating ideas.",
        features: [
            "1 Admin user",
            "100 feedback entries / month",
            "Basic AI analysis",
            "Slack & Email integrations",
            "Community support",
        ],
        cta: "Get Started Free",
        popular: false,
    },
    {
        name: "Pro",
        price: annual ? "79" : "99",
        period: annual ? "per month, billed annually" : "per month",
        description: "For growing teams that need advanced insights.",
        features: [
            "Up to 10 users",
            "Unlimited feedback entries",
            "Advanced AI insights",
            "All integrations + API access",
            "Impact Matrix",
            "Public Roadmaps",
            "Close-the-Loop automation",
            "Priority support",
        ],
        cta: "Start 14-Day Trial",
        popular: true,
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "Tailored to your needs",
        description: "For organizations with custom requirements.",
        features: [
            "Unlimited users",
            "Unlimited feedback entries",
            "Custom AI models",
            "Dedicated integrations",
            "SSO & SAML",
            "Custom SLA",
            "Dedicated success manager",
            "On-premise option",
        ],
        cta: "Contact Sales",
        popular: false,
    },
];

export default function Pricing() {
    const [annual, setAnnual] = useState(true);
    const tiers = getTiers(annual);

    return (
        <section id="pricing" className="relative py-20 lg:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-4">
                        Pricing
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Simple, transparent{" "}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            pricing
                        </span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Start free, upgrade when you&apos;re ready. No hidden fees, no surprises.
                    </p>

                    {/* Toggle */}
                    <div className="mt-8 inline-flex items-center gap-3 bg-gray-100 p-1 rounded-xl">
                        <button
                            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${!annual ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
                                }`}
                            onClick={() => setAnnual(false)}
                        >
                            Monthly
                        </button>
                        <button
                            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${annual ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
                                }`}
                            onClick={() => setAnnual(true)}
                        >
                            Annual
                            <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full">
                                -20%
                            </span>
                        </button>
                    </div>
                </div>

                {/* Tier Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
                    {tiers.map((tier, i) => (
                        <div
                            key={i}
                            className={`relative rounded-2xl lg:rounded-3xl p-6 lg:p-8 transition-all duration-300 hover:-translate-y-1 ${tier.popular
                                    ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl shadow-indigo-500/30 ring-4 ring-indigo-600/20 scale-[1.02] lg:scale-105"
                                    : "bg-white border border-gray-200 hover:border-indigo-200 hover:shadow-xl"
                                }`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-400 to-orange-400 text-gray-900 text-xs font-bold rounded-full shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-6">
                                <h3
                                    className={`text-lg font-bold ${tier.popular ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    {tier.name}
                                </h3>
                                <p
                                    className={`mt-1 text-sm ${tier.popular ? "text-indigo-200" : "text-gray-500"
                                        }`}
                                >
                                    {tier.description}
                                </p>
                            </div>

                            <div className="mb-6">
                                <div className="flex items-baseline gap-1">
                                    {tier.price !== "Custom" && (
                                        <span
                                            className={`text-sm ${tier.popular ? "text-indigo-200" : "text-gray-500"
                                                }`}
                                        >
                                            $
                                        </span>
                                    )}
                                    <span
                                        className={`text-4xl lg:text-5xl font-extrabold ${tier.popular ? "text-white" : "text-gray-900"
                                            }`}
                                    >
                                        {tier.price}
                                    </span>
                                </div>
                                <p
                                    className={`mt-1 text-sm ${tier.popular ? "text-indigo-200" : "text-gray-500"
                                        }`}
                                >
                                    {tier.period}
                                </p>
                            </div>

                            <Link href="/signup"
                                className={`block text-center w-full py-3.5 text-sm font-semibold rounded-xl transition-all duration-300 ${tier.popular
                                        ? "bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg hover:shadow-xl"
                                        : "bg-gray-900 text-white hover:bg-gray-800 hover:shadow-lg"
                                    }`}
                            >
                                {tier.cta}
                            </Link>

                            <div className="mt-8 space-y-3">
                                {tier.features.map((feature, j) => (
                                    <div key={j} className="flex items-start gap-3">
                                        <PricingCheckIcon
                                            color={tier.popular ? "#c7d2fe" : "#6366f1"}
                                        />
                                        <span
                                            className={`text-sm ${tier.popular ? "text-indigo-100" : "text-gray-600"
                                                }`}
                                        >
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}