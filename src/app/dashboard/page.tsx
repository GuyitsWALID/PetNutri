'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PawPrint, Plus, Utensils, ClipboardList, ArrowRight, Dog, Cat } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useData } from '@/lib/data-context';

export default function DashboardPage() {
    const { user } = useAuth();
    const { pets, plans } = useData();

    return (
        <div className="space-y-8">
            {/* Welcome Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary-dark p-8 text-white"
            >
                <div className="relative z-10">
                    <h1 className="text-2xl md:text-3xl font-bold mb-2">
                        Welcome back, {user?.name?.split(' ')[0] || 'there'}! 👋
                    </h1>
                    <p className="text-white/70 text-lg">
                        {pets.length > 0
                            ? `You have ${pets.length} pet${pets.length > 1 ? 's' : ''} and ${plans.length} nutrition plan${plans.length !== 1 ? 's' : ''}.`
                            : "Let's get started by adding your first pet!"}
                    </p>
                    {pets.length === 0 && (
                        <Link href="/dashboard/pets/new"
                            className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-xl bg-white text-primary font-semibold hover:shadow-lg transition-all">
                            <Plus className="w-4 h-4" /> Add Your First Pet
                        </Link>
                    )}
                </div>
                {/* Decorative */}
                <motion.div className="absolute top-4 right-8 opacity-20"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}>
                    <PawPrint className="w-24 h-24" />
                </motion.div>
                <motion.div className="absolute bottom-4 right-32 opacity-10"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}>
                    <PawPrint className="w-16 h-16" />
                </motion.div>
            </motion.div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                    { href: '/dashboard/pets/new', icon: Plus, label: 'Add Pet', desc: 'Create a new profile', color: 'from-blue-500 to-indigo-600' },
                    { href: '/dashboard/questionnaire', icon: ClipboardList, label: 'Health Assessment', desc: 'Start a questionnaire', color: 'from-green-500 to-emerald-600' },
                    { href: '/dashboard/ingredients', icon: Utensils, label: 'Ingredients', desc: 'Search food database', color: 'from-orange-500 to-red-500' },
                ].map((action, i) => (
                    <motion.div
                        key={action.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.1 }}
                    >
                        <Link href={action.href}
                            className="group block p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 card-hover">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 shadow-lg`}>
                                <action.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-1">{action.label}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{action.desc}</p>
                            <ArrowRight className="w-4 h-4 text-gray-400 mt-3 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Pet Cards */}
            {pets.length > 0 && (
                <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Pets</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {pets.map((pet, i) => {
                            const petPlans = plans.filter(p => p.petId === pet.id);
                            return (
                                <motion.div
                                    key={pet.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                >
                                    <Link href={`/dashboard/pets/${pet.id}`}
                                        className="block p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 card-hover">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${pet.species === 'dog'
                                                    ? 'bg-amber-100 dark:bg-amber-900/30'
                                                    : 'bg-slate-100 dark:bg-slate-700'
                                                }`}>
                                                {pet.species === 'dog'
                                                    ? <Dog className="w-7 h-7 text-amber-600 dark:text-amber-400" />
                                                    : <Cat className="w-7 h-7 text-slate-600 dark:text-slate-300" />
                                                }
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 dark:text-white">{pet.name}</h3>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{pet.breed} • {pet.age} yr{pet.age !== 1 ? 's' : ''}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4 text-sm">
                                            <div>
                                                <span className="text-gray-400">Weight</span>
                                                <div className="font-semibold text-gray-900 dark:text-white">{pet.weight} kg</div>
                                            </div>
                                            <div>
                                                <span className="text-gray-400">Activity</span>
                                                <div className="font-semibold text-gray-900 dark:text-white capitalize">{pet.activityLevel}</div>
                                            </div>
                                            <div>
                                                <span className="text-gray-400">Plans</span>
                                                <div className="font-semibold text-gray-900 dark:text-white">{petPlans.length}</div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Plans */}
            {plans.length > 0 && (
                <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Active Nutrition Plans</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {plans.filter(p => p.status === 'active').slice(0, 4).map((plan, i) => (
                            <motion.div
                                key={plan.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                            >
                                <Link href={`/dashboard/plans/${plan.id}`}
                                    className="block p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 card-hover">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white">{plan.petName}&apos;s Plan</h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{plan.meals.length} meals/day</p>
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-semibold">
                                            Active
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-4 gap-2 text-center">
                                        <div className="p-2 rounded-xl bg-gray-50 dark:bg-slate-700/50">
                                            <div className="text-lg font-bold text-gray-900 dark:text-white">{plan.dailyCalories}</div>
                                            <div className="text-xs text-gray-400">kcal</div>
                                        </div>
                                        <div className="p-2 rounded-xl bg-gray-50 dark:bg-slate-700/50">
                                            <div className="text-lg font-bold text-blue-600">{plan.protein}%</div>
                                            <div className="text-xs text-gray-400">Protein</div>
                                        </div>
                                        <div className="p-2 rounded-xl bg-gray-50 dark:bg-slate-700/50">
                                            <div className="text-lg font-bold text-orange-600">{plan.fat}%</div>
                                            <div className="text-xs text-gray-400">Fat</div>
                                        </div>
                                        <div className="p-2 rounded-xl bg-gray-50 dark:bg-slate-700/50">
                                            <div className="text-lg font-bold text-green-600">{plan.fiber}%</div>
                                            <div className="text-xs text-gray-400">Fiber</div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {/* Empty state */}
            {pets.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center py-16"
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <PawPrint className="w-16 h-16 text-gray-300 dark:text-slate-600 mx-auto" />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400 mt-4">No pets yet</h3>
                    <p className="text-gray-400 dark:text-gray-500 mt-2 mb-6">Add your first pet to start creating personalized nutrition plans.</p>
                    <Link href="/dashboard/pets/new"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold transition-all">
                        <Plus className="w-5 h-5" /> Add Your First Pet
                    </Link>
                </motion.div>
            )}
        </div>
    );
}
