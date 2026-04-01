import { LumeoLogo } from "./icons";

const columns = [
    {
        title: "Product",
        links: ["Features", "Pricing", "Integrations", "Changelog", "Roadmap", "API Docs"],
    },
    {
        title: "Company",
        links: ["About", "Blog", "Careers", "Press", "Partners"],
    },
    {
        title: "Resources",
        links: ["Documentation", "Community", "Templates", "Guides", "Webinars"],
    },
    {
        title: "Legal",
        links: ["Privacy", "Terms", "Security", "GDPR", "DPA"],
    },
];

const socials = ["X", "Li", "GH", "YT"];

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="col-span-2">
                        <div className="flex items-center gap-2.5 mb-4">
                            <LumeoLogo />
                            <span className="text-xl font-bold text-white">Lumeo</span>
                        </div>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                            Turning customer whispers into product roadmaps. The AI-powered
                            feedback intelligence platform.
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                            {socials.map((s) => (
                                <a
                                    key={s}
                                    href="#"
                                    className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors"
                                >
                                    {s}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {columns.map((col) => (
                        <div key={col.title}>
                            <h4 className="text-sm font-semibold text-white mb-4">
                                {col.title}
                            </h4>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-gray-500 hover:text-white transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-600">
                        © 2025 Lumeo, Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                        </span>
                        <span className="text-sm text-gray-500">All systems operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}