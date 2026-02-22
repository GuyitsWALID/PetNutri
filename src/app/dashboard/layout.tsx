'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    PawPrint, LayoutDashboard, Dog, ClipboardList, Utensils, Search,
    Settings, LogOut, Menu, X, ChevronRight, Shield
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';
import { Sun, Moon } from 'lucide-react';

const navItems = [
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/pets/new', label: 'Add Pet', icon: Dog },
    { href: '/dashboard/questionnaire', label: 'Health Assessment', icon: ClipboardList },
    { href: '/dashboard/ingredients', label: 'Ingredients', icon: Search },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const { isDark, toggle } = useTheme();
    const router = useRouter();

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 p-6">
                <div className="text-center">
                    <PawPrint className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Please Log In</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">You need to be logged in to access the dashboard.</p>
                    <Link href="/login" className="px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all">
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:flex lg:flex-col w-72 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 fixed h-full z-30">
                {/* Logo */}
                <div className="h-20 flex items-center px-6 border-b border-gray-100 dark:border-slate-700">
                    <Link href="/" className="flex items-center gap-2">
                        <PawPrint className="w-7 h-7 text-primary" />
                        <span className="text-lg font-bold text-gray-900 dark:text-white">Pet<span className="text-accent">Nutri</span></span>
                    </Link>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    {navItems.map(item => {
                        const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                        return (
                            <Link key={item.href} href={item.href}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
                                        ? 'bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-300'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                                {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                            </Link>
                        );
                    })}

                    {user.role === 'admin' && (
                        <Link href="/admin"
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${pathname.startsWith('/admin')
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
                                }`}
                        >
                            <Shield className="w-5 h-5" />
                            Admin Panel
                        </Link>
                    )}
                </nav>

                {/* User section */}
                <div className="p-4 border-t border-gray-100 dark:border-slate-700">
                    <div className="flex items-center gap-3 px-2 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user.name}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</div>
                        </div>
                        <button onClick={toggle} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500">
                            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>
                    </div>
                    <button onClick={() => { logout(); router.push('/'); }}
                        className="flex items-center gap-2 w-full px-4 py-2 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-all">
                        <LogOut className="w-4 h-4" /> Log Out
                    </button>
                </div>
            </aside>

            {/* Mobile header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 h-16 flex items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <PawPrint className="w-6 h-6 text-primary" />
                    <span className="text-lg font-bold text-gray-900 dark:text-white">Pet<span className="text-accent">Nutri</span></span>
                </Link>
                <div className="flex items-center gap-2">
                    <button onClick={toggle} className="p-2 rounded-xl text-gray-500">
                        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-xl text-gray-700 dark:text-white">
                        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile sidebar overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="lg:hidden fixed inset-0 bg-black/40 z-40" onClick={() => setSidebarOpen(false)}
                        />
                        <motion.aside
                            initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }}
                            transition={{ type: 'spring', damping: 25 }}
                            className="lg:hidden fixed left-0 top-0 h-full w-72 bg-white dark:bg-slate-800 z-50 shadow-2xl"
                        >
                            <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100 dark:border-slate-700">
                                <span className="text-lg font-bold text-gray-900 dark:text-white">Pet<span className="text-accent">Nutri</span></span>
                                <button onClick={() => setSidebarOpen(false)} className="p-2"><X className="w-5 h-5 text-gray-500" /></button>
                            </div>
                            <nav className="px-4 py-6 space-y-1">
                                {navItems.map(item => (
                                    <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${pathname === item.href ? 'bg-primary/10 text-primary' : 'text-gray-600 dark:text-gray-400'
                                            }`}>
                                        <item.icon className="w-5 h-5" /> {item.label}
                                    </Link>
                                ))}
                            </nav>
                            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 dark:border-slate-700">
                                <button onClick={() => { logout(); router.push('/'); }}
                                    className="flex items-center gap-2 w-full px-4 py-2 rounded-xl text-sm text-red-600">
                                    <LogOut className="w-4 h-4" /> Log Out
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main content */}
            <main className="flex-1 lg:ml-72 pt-16 lg:pt-0">
                <div className="p-6 lg:p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
