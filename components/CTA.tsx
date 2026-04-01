import Link from "next/link";
import { ArrowRight } from "./icons";

export default function CTA() {
    return (
        <section className="relative py-20 lg:py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    Ready to turn feedback
                    <br />
                    into your superpower?
                </h2>
                <p className="mt-4 text-lg text-indigo-200 max-w-2xl mx-auto">
                    Join 12,000+ product teams who use Lumeo to build features their
                    customers actually want. Start free, no credit card required.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/signup" className="group w-full sm:w-auto px-8 py-4 text-base font-semibold text-indigo-600 bg-white rounded-2xl hover:shadow-xl hover:shadow-white/20 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                        Start Free Today
                        <span className="group-hover:translate-x-1 transition-transform">
                            <ArrowRight />
                        </span>
                    </Link>
                    <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white border-2 border-white/30 rounded-2xl hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:-translate-y-0.5">
                        Book a Demo
                    </button>
                </div>

                <p className="mt-6 text-sm text-indigo-300">
                    Free plan includes 100 feedback entries/month • No credit card needed
                </p>
            </div>
        </section>
    );
}