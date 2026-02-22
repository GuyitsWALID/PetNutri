'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { PawPrint, Mail, Lock, User, Eye, EyeOff, ArrowRight, Loader2, Check } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const router = useRouter();

    const passwordChecks = [
        { label: '8+ characters', valid: password.length >= 8 },
        { label: 'Uppercase letter', valid: /[A-Z]/.test(password) },
        { label: 'Number', valid: /\d/.test(password) },
        { label: 'Special character', valid: /[^A-Za-z0-9]/.test(password) },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!name || !email || !password) { setError('Please fill in all fields'); return; }
        if (password.length < 8) { setError('Password must be at least 8 characters'); return; }
        setLoading(true);
        const success = await signup(name, email, password);
        setLoading(false);
        if (success) router.push('/dashboard');
        else setError('An account with this email already exists.');
    };

    return (
        <div className="min-h-screen flex">
            {/* Left - Brand Panel */}
            <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12 bg-gradient-to-br from-accent/90 to-green-700/90">
                <div className="relative z-10 text-center">
                    <motion.div
                        animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="mb-8"
                    >
                        <PawPrint className="w-20 h-20 text-white/80 mx-auto" />
                    </motion.div>
                    <h1 className="text-4xl font-extrabold text-white mb-4">Join PetNutri</h1>
                    <p className="text-xl text-white/70 max-w-md mx-auto mb-8">
                        Start your pet&apos;s journey to better health with a personalized nutrition plan.
                    </p>
                    <ul className="space-y-3 text-left max-w-xs mx-auto">
                        {['Free forever starter plan', 'Vet-verified recommendations', 'Personalized for your pet', 'Ingredient transparency'].map(item => (
                            <li key={item} className="flex items-center gap-2 text-white/80">
                                <Check className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute opacity-10"
                            style={{ top: `${15 + i * 15}%`, right: `${10 + i * 12}%` }}
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, delay: i * 0.4 }}
                        >
                            <PawPrint className="w-6 h-6 text-white" />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Right - Form */}
            <div className="flex-1 flex items-center justify-center p-6 bg-white dark:bg-slate-900">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md"
                >
                    <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
                        <PawPrint className="w-8 h-8 text-primary" />
                        <span className="text-xl font-bold text-gray-900 dark:text-white">Pet<span className="text-accent">Nutri</span></span>
                    </Link>

                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Account</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-8">Start your pet&apos;s nutrition journey today</p>

                    {error && (
                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                            className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input type="text" value={name} onChange={e => setName(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                                    placeholder="John Doe" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                                    placeholder="you@example.com" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                                    className="w-full pl-11 pr-12 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                                    placeholder="••••••••" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {password && (
                                <div className="mt-3 grid grid-cols-2 gap-2">
                                    {passwordChecks.map(c => (
                                        <div key={c.label} className={`flex items-center gap-1.5 text-xs ${c.valid ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                                            <Check className={`w-3.5 h-3.5 ${c.valid ? 'text-green-500' : 'text-gray-300'}`} />
                                            {c.label}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-accent hover:bg-accent-dark text-white font-semibold transition-all shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed">
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Create Account <ArrowRight className="w-4 h-4" /></>}
                        </button>
                    </form>

                    <p className="mt-6 text-xs text-gray-400 dark:text-gray-500 text-center">
                        By creating an account, you agree to our Terms of Service and Privacy Policy.
                    </p>

                    <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                        Already have an account?{' '}
                        <Link href="/login" className="text-primary hover:text-primary-dark font-semibold">Log in</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
