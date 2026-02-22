'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PawPrint, Mail, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';

export default function ResetPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        setLoading(true);
        await new Promise(r => setTimeout(r, 1000));
        setLoading(false);
        setSent(true);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <Link href="/" className="flex items-center gap-2 mb-8 justify-center">
                    <PawPrint className="w-8 h-8 text-primary" />
                    <span className="text-xl font-bold text-gray-900 dark:text-white">Pet<span className="text-accent">Nutri</span></span>
                </Link>

                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-slate-700">
                    {sent ? (
                        <div className="text-center">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                                <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                            </motion.div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Check Your Email</h2>
                            <p className="text-gray-500 dark:text-gray-400 mb-6">
                                We&apos;ve sent a password reset link to <strong className="text-gray-800 dark:text-gray-200">{email}</strong>
                            </p>
                            <Link href="/login" className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium">
                                <ArrowLeft className="w-4 h-4" /> Back to login
                            </Link>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Reset Password</h2>
                            <p className="text-gray-500 dark:text-gray-400 mb-6">Enter your email and we&apos;ll send you a reset link</p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                                            placeholder="you@example.com" />
                                    </div>
                                </div>

                                <button type="submit" disabled={loading || !email}
                                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold transition-all shadow-lg hover:shadow-xl disabled:opacity-60">
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Reset Link'}
                                </button>
                            </form>

                            <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                <Link href="/login" className="inline-flex items-center gap-1 text-primary hover:text-primary-dark font-medium">
                                    <ArrowLeft className="w-3.5 h-3.5" /> Back to login
                                </Link>
                            </p>
                        </>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
