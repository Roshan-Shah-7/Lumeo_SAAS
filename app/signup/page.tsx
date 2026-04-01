import Link from "next/link";
import { LumeoLogo, StarIcon } from "../../components/icons";

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-white flex relative overflow-hidden">
            {/* Left Side: Form */}
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 z-10 w-full lg:w-1/2">
                <div className="mx-auto w-full max-w-sm lg:max-w-md">
                    <div className="flex items-center gap-2 mb-8 group">
                        <Link href="/" className="flex items-center gap-2 group">
                            <LumeoLogo />
                            <span className="text-2xl font-bold text-gray-900 group-hover:opacity-80 transition-opacity">
                                Lumeo
                            </span>
                        </Link>
                    </div>

                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                            Start your free trial
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Already have an account?{" "}
                            <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors">
                                Log in
                            </Link>
                        </p>
                    </div>

                    <div className="mt-8">
                        <form action="#" method="POST" className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                    Full Name
                                </label>
                                <div className="mt-1">
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        required
                                        className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm bg-gray-50/50 focus:bg-white focus:shadow-md"
                                        placeholder="Roshan Shah"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Work Email
                                </label>
                                <div className="mt-1">
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm bg-gray-50/50 focus:bg-white focus:shadow-md"
                                        placeholder="roshan@company.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                    Password
                                </label>
                                <div className="mt-1">
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="new-password"
                                        required
                                        className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm bg-gray-50/50 focus:bg-white focus:shadow-md"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <p className="mt-2 text-xs text-gray-500">Must be at least 8 characters long.</p>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-md text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-xl hover:shadow-indigo-500/25 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    Create Account
                                </button>
                            </div>
                        </form>

                        <div className="mt-6">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200" />
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">Or continue with</span>
                                </div>
                            </div>

                            <div className="mt-6">
                                <button className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-xl shadow-sm bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all">
                                    <svg className="w-5 h-5" aria-hidden="true" viewBox="0 0 24 24">
                                        <path
                                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                            fill="#4285F4"
                                        />
                                        <path
                                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                            fill="#34A853"
                                        />
                                        <path
                                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                            fill="#FBBC05"
                                        />
                                        <path
                                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                            fill="#EA4335"
                                        />
                                        <path d="M1 1h22v22H1z" fill="none" />
                                    </svg>
                                    Sign up with Google
                                </button>
                            </div>
                        </div>

                        <p className="mt-8 text-center text-xs text-gray-500">
                            By signing up, you agree to our{" "}
                            <a href="#" className="font-medium text-gray-700 hover:text-indigo-600">Terms of Service</a>{" "}
                            and{" "}
                            <a href="#" className="font-medium text-gray-700 hover:text-indigo-600">Privacy Policy</a>.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Showcase */}
            <div className="hidden lg:block relative w-1/2 overflow-hidden bg-gray-900">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900 opacity-90" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-30" />
                
                <div className="absolute inset-0 flex items-center justify-center p-16">
                    <div className="max-w-md">
                        <div className="mb-8 flex gap-1">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} />
                            ))}
                        </div>
                        <blockquote className="text-3xl font-medium text-white leading-tight mb-6">
                            "Lumeo fundamentally changed how we build our product. It removed all the guesswork from our roadmaps."
                        </blockquote>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-indigo-200 border-2 border-white flex items-center justify-center text-indigo-700 font-bold text-lg">
                                SC
                            </div>
                            <div>
                                <p className="text-lg font-bold text-white">Sarah Chen</p>
                                <p className="text-sm text-indigo-200">VP of Product, Acme Corp</p>
                            </div>
                        </div>

                        {/* Stats floating card */}
                        <div className="mt-12 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl animate-[fade-in-up_1s_ease-out]">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <p className="text-sm font-medium text-indigo-200 mb-1">Time Saved</p>
                                    <p className="text-3xl font-bold text-white">15<span className="text-xl">hrs/wk</span></p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-indigo-200 mb-1">Active Users</p>
                                    <p className="text-3xl font-bold text-white">12,000+</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
