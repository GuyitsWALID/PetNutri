import Link from 'next/link';
import { PawPrint, Heart, Mail, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 dark:bg-slate-950 text-gray-300 relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Top section */}
                <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <PawPrint className="w-7 h-7 text-accent" />
                            <span className="text-xl font-bold text-white tracking-tight">
                                Pet<span className="text-accent">Nutri</span>
                            </span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed mb-6">
                            Personalized pet nutrition plans backed by veterinary science. Give your furry friend the diet they deserve.
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <Heart className="w-4 h-4 text-red-400" />
                            <span>Made with love for pets</span>
                        </div>
                    </div>

                    {/* Product */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Product</h4>
                        <ul className="space-y-3">
                            <FooterLink href="#features" label="Features" />
                            <FooterLink href="#pricing" label="Pricing" />
                            <FooterLink href="#how-it-works" label="How It Works" />
                            <FooterLink href="/dashboard" label="Dashboard" />
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
                        <ul className="space-y-3">
                            <FooterLink href="#" label="About Us" />
                            <FooterLink href="#" label="Blog" />
                            <FooterLink href="#" label="Careers" />
                            <FooterLink href="#" label="Press" />
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm text-gray-400">
                                <Mail className="w-4 h-4" />
                                hello@petnutri.com
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-400">
                                <MapPin className="w-4 h-4" />
                                San Francisco, CA
                            </li>
                        </ul>
                        <div className="mt-6">
                            <h5 className="text-white font-medium text-sm mb-3">Newsletter</h5>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent/50"
                                />
                                <button className="px-4 py-2 rounded-lg bg-accent hover:bg-accent-dark text-white text-sm font-medium transition-colors">
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-gray-800 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} PetNutri. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Privacy</Link>
                        <Link href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Terms</Link>
                        <Link href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, label }: { href: string; label: string }) {
    return (
        <li>
            <Link href={href} className="text-sm text-gray-400 hover:text-white transition-colors">
                {label}
            </Link>
        </li>
    );
}
