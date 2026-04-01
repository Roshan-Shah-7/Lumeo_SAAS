import {
    InboxIcon,
    SentimentIcon,
    MatrixIcon,
    RoadmapIcon,
    CloseLoopIcon,
} from "./icons";

const features = [
    {
        icon: <InboxIcon />,
        title: "Unified Feedback Inbox",
        description:
            "A central hub that pulls in messages from Intercom, Zendesk, Slack, email, and more. Never lose a piece of feedback again.",
        bg: "bg-blue-50",
    },
    {
        icon: <SentimentIcon />,
        title: "AI Sentiment Tagging",
        description:
            'Automatically tags feedback as "Bug", "Feature Request", or "Question" and assigns a sentiment score in real-time.',
        bg: "bg-purple-50",
    },
    {
        icon: <MatrixIcon />,
        title: "The Impact Matrix",
        description:
            'A visual chart that plots feature requests based on "Revenue Potential" vs "Development Effort" so you build what matters.',
        bg: "bg-indigo-50",
    },
    {
        icon: <RoadmapIcon />,
        title: "Public Roadmaps",
        description:
            "A front-facing page where users upvote their favourite features, creating a transparent community feedback loop.",
        bg: "bg-emerald-50",
    },
    {
        icon: <CloseLoopIcon />,
        title: "Automated Close-the-Loop",
        description:
            'Sends automated updates to users when a feature they requested moves from "In Progress" to "Shipped".',
        bg: "bg-amber-50",
    },
];

export default function Features() {
    return (
        <section id="features" className="relative py-20 lg:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
                    <span className="inline-block text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-4">
                        Features
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Everything you need to{" "}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            listen smarter
                        </span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                        From collection to action — Lumeo handles the entire feedback
                        lifecycle so your team can focus on building great products.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feature, i) => (
                        <div
                            key={i}
                            className={`group relative p-6 lg:p-8 rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-500 bg-white hover:-translate-y-1 ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""
                                }`}
                        >
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-50/0 to-purple-50/0 group-hover:from-indigo-50/50 group-hover:to-purple-50/50 transition-all duration-500" />
                            <div className="relative">
                                <div
                                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.bg} text-indigo-600 mb-5`}
                                >
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}