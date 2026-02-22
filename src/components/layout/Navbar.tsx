'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, PawPrint } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { user, logout } = useAuth();
    const { isDark, toggle } = useTheme();
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isLanding = pathname === '/';
    const navBg = scrolled || !isLanding
        ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm border-b border-gray-200/50 dark:border-slate-700/50'
        : 'bg-transparent';

    const textColor = scrolled || !isLanding
        ? 'text-gray-800 dark:text-white'
        : 'text-white';

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <motion.div
                            whileHover={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 0.5 }}
                            className="relative"
                        >
                            <PawPrint className={`w-8 h-8 ${textColor} transition-colors`} strokeWidth={2.5} />
                        </motion.div>
                        <span className={`text-xl font-bold ${textColor} transition-colors tracking-tight`}>
                            Pet<span className="text-accent dark:text-green-400">Nutri</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {isLanding && (
                            <>
                                <NavLink href="#features" label="Features" textColor={textColor} />
                                <NavLink href="#how-it-works" label="How It Works" textColor={textColor} />
                                <NavLink href="#pricing" label="Pricing" textColor={textColor} />
                                <NavLink href="#testimonials" label="Reviews" textColor={textColor} />
                            </>
                        )}
                    </div>

                    {/* Right side */}
                    <div className="hidden md:flex items-center gap-3">
                        <button
                            onClick={toggle}
                            className={`p-2 rounded-xl hover:bg-white/10 dark:hover:bg-white/10 transition-colors ${textColor}`}
                            aria-label="Toggle dark mode"
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {user ? (
                            <>
                                <Link
                                    href="/dashboard"
                                    className="px-4 py-2 rounded-xl text-sm font-medium bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all text-primary dark:text-white border border-primary/20 dark:border-white/20"
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={logout}
                                    className={`px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/10 transition-all ${textColor}`}
                                >
                                    Log Out
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className={`px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/10 transition-all ${textColor}`}
                                >
                                    Log In
                                </Link>
                                <Link
                                    href="/signup"
                                    className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-accent hover:bg-accent-dark text-white transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <div className="md:hidden flex items-center gap-2">
                        <button onClick={toggle} className={`p-2 rounded-xl ${textColor}`}>
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <button onClick={() => setIsOpen(!isOpen)} className={`p-2 rounded-xl ${textColor}`}>
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-gray-200 dark:border-slate-700"
                    >
                        <div className="px-4 py-4 space-y-2">
                            {isLanding && (
                                <>
                                    <MobileNavLink href="#features" label="Features" onClick={() => setIsOpen(false)} />
                                    <MobileNavLink href="#how-it-works" label="How It Works" onClick={() => setIsOpen(false)} />
                                    <MobileNavLink href="#pricing" label="Pricing" onClick={() => setIsOpen(false)} />
                                    <MobileNavLink href="#testimonials" label="Reviews" onClick={() => setIsOpen(false)} />
                                </>
                            )}
                            <div className="pt-3 border-t border-gray-200 dark:border-slate-700 space-y-2">
                                {user ? (
                                    <>
                                        <Link href="/dashboard" className="block py-2.5 px-4 rounded-xl text-sm font-medium text-primary dark:text-blue-400 bg-primary/5 dark:bg-blue-900/20" onClick={() => setIsOpen(false)}>
                                            Dashboard
                                        </Link>
                                        <button onClick={() => { logout(); setIsOpen(false); }} className="block w-full text-left py-2.5 px-4 rounded-xl text-sm text-gray-600 dark:text-gray-400">
                                            Log Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" className="block py-2.5 px-4 rounded-xl text-sm text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>
                                            Log In
                                        </Link>
                                        <Link href="/signup" className="block py-2.5 px-4 rounded-xl text-sm font-semibold bg-accent text-white text-center" onClick={() => setIsOpen(false)}>
                                            Get Started Free
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

function NavLink({ href, label, textColor }: { href: string; label: string; textColor: string }) {
    return (
        <a
            href={href}
            className={`px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/10 transition-all ${textColor}`}
        >
            {label}
        </a>
    );
}

function MobileNavLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
    return (
        <a href={href} className="block py-2.5 px-4 rounded-xl text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800" onClick={onClick}>
            {label}
        </a>
    );
}
