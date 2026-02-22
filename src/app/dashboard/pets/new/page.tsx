'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Dog, Cat, ArrowRight, ArrowLeft, Check, Weight, Calendar, Activity, Loader2 } from 'lucide-react';
import { useData } from '@/lib/data-context';
import { useAuth } from '@/lib/auth-context';
import { DOG_BREEDS, CAT_BREEDS, HEALTH_CONDITIONS } from '@/lib/mock-data';

export default function AddPetPage() {
    const router = useRouter();
    const { user } = useAuth();
    const { addPet } = useData();

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        species: '' as 'dog' | 'cat',
        breed: '',
        age: '',
        weight: '',
        gender: 'male' as 'male' | 'female',
        activityLevel: 'moderate' as 'low' | 'moderate' | 'high' | 'working',
        healthConditions: [] as string[],
    });

    const nextStep = () => setStep(s => Math.min(s + 1, 4));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const handleConditionToggle = (condition: string) => {
        setFormData(prev => ({
            ...prev,
            healthConditions: prev.healthConditions.includes(condition)
                ? prev.healthConditions.filter(c => c !== condition)
                : [...prev.healthConditions, condition]
        }));
    };

    const handleSubmit = async () => {
        if (!user) return;
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        addPet({
            userId: user.id,
            name: formData.name,
            species: formData.species,
            breed: formData.breed,
            age: Number(formData.age),
            weight: Number(formData.weight),
            gender: formData.gender,
            activityLevel: formData.activityLevel,
            healthConditions: formData.healthConditions,
        });

        setLoading(false);
        // After creating pet, go to questionnaire to generate first plan
        router.push('/dashboard/questionnaire');
    };

    // Step 1: Basics
    const renderStep1 = () => (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <button type="button" onClick={() => setFormData({ ...formData, species: 'dog', breed: '' })}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${formData.species === 'dog' ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400' : 'border-gray-200 dark:border-slate-700 text-gray-500 hover:border-amber-300'
                        }`}>
                    <Dog className={`w-12 h-12 ${formData.species === 'dog' ? 'text-amber-500' : ''}`} />
                    <span className="font-bold">Dog</span>
                </button>
                <button type="button" onClick={() => setFormData({ ...formData, species: 'cat', breed: '' })}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${formData.species === 'cat' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' : 'border-gray-200 dark:border-slate-700 text-gray-500 hover:border-blue-300'
                        }`}>
                    <Cat className={`w-12 h-12 ${formData.species === 'cat' ? 'text-blue-500' : ''}`} />
                    <span className="font-bold">Cat</span>
                </button>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Pet&apos;s Name</label>
                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                    placeholder="e.g. Max, Bella..." />
            </div>

            <button onClick={nextStep} disabled={!formData.species || !formData.name}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-white font-semibold disabled:opacity-50 mt-8">
                Continue <ArrowRight className="w-4 h-4" />
            </button>
        </motion.div>
    );

    // Step 2: Details
    const renderStep2 = () => (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Breed</label>
                <select value={formData.breed} onChange={e => setFormData({ ...formData, breed: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all">
                    <option value="">Select a breed...</option>
                    <option value="Mixed Breed">Mixed Breed</option>
                    {(formData.species === 'dog' ? DOG_BREEDS : CAT_BREEDS).map(b => (
                        <option key={b.name} value={b.name}>{b.name}</option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2"><Calendar className="w-4 h-4" /> Age (years)</label>
                    <input type="number" min="0" step="0.5" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2"><Weight className="w-4 h-4" /> Weight (kg)</label>
                    <input type="number" min="0" step="0.1" value={formData.weight} onChange={e => setFormData({ ...formData, weight: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all" />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Gender</label>
                <div className="flex gap-4">
                    <button type="button" onClick={() => setFormData({ ...formData, gender: 'male' })}
                        className={`flex-1 py-2.5 rounded-xl border font-medium ${formData.gender === 'male' ? 'border-primary bg-primary/10 text-primary' : 'border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400'}`}>Male</button>
                    <button type="button" onClick={() => setFormData({ ...formData, gender: 'female' })}
                        className={`flex-1 py-2.5 rounded-xl border font-medium ${formData.gender === 'female' ? 'border-primary bg-primary/10 text-primary' : 'border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400'}`}>Female</button>
                </div>
            </div>

            <div className="flex gap-3 pt-4">
                <button onClick={prevStep} className="px-6 py-3.5 rounded-xl border border-gray-300 dark:border-slate-600 font-semibold text-gray-700 dark:text-gray-300">Back</button>
                <button onClick={nextStep} disabled={!formData.breed || !formData.age || !formData.weight}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-white font-semibold disabled:opacity-50">
                    Continue <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </motion.div>
    );

    // Step 3: Lifestyle
    const renderStep3 = () => (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2"><Activity className="w-4 h-4" /> Activity Level</label>
                <div className="space-y-3">
                    {[
                        { id: 'low', label: 'Low', desc: 'Mostly resting, short walks (under 30 min)' },
                        { id: 'moderate', label: 'Moderate', desc: 'Average activity, daily walks (1-2 hours)' },
                        { id: 'high', label: 'High', desc: 'Very active, runs, extensive play (2+ hours)' },
                        { id: 'working', label: 'Working / Athletic', desc: 'Intense training or working dog' },
                    ].map(level => (
                        <label key={level.id} className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.activityLevel === level.id ? 'border-accent bg-accent/5 dark:bg-accent/10' : 'border-gray-200 dark:border-slate-700 block-hover'}`}>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${formData.activityLevel === level.id ? 'border-accent bg-accent' : 'border-gray-300 dark:border-slate-600'}`}>
                                {formData.activityLevel === level.id && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                            <div>
                                <div className={`font-semibold ${formData.activityLevel === level.id ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>{level.label}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{level.desc}</div>
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex gap-3 pt-4">
                <button onClick={prevStep} className="px-6 py-3.5 rounded-xl border border-gray-300 dark:border-slate-600 font-semibold text-gray-700 dark:text-gray-300">Back</button>
                <button onClick={nextStep}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-white font-semibold flex-shrink-0">
                    Continue <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </motion.div>
    );

    // Step 4: Health
    const renderStep4 = () => (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div>
                <div className="flex justify-between items-end mb-3">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Health Conditions</label>
                    <span className="text-xs text-gray-400">Optional</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Select any known health issues so we can tailor the nutrition plan to support them.</p>

                <div className="flex flex-wrap gap-2">
                    {HEALTH_CONDITIONS.map(condition => {
                        const isSelected = formData.healthConditions.includes(condition);
                        return (
                            <button key={condition} type="button" onClick={() => handleConditionToggle(condition)}
                                className={`px-4 py-2 rounded-full border text-sm font-medium transition-all flex items-center gap-1.5 ${isSelected ? 'bg-red-50 dark:bg-red-900/40 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400' : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:border-red-300'
                                    }`}>
                                {isSelected && <Check className="w-3.5 h-3.5" />} {condition}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800/50 mt-8">
                <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">Almost done!</h4>
                <p className="text-sm text-blue-700 dark:text-blue-400/80">
                    After saving {formData.name || 'your pet'}&apos;s profile, you&apos;ll complete a short health assessment to generate their first custom nutrition plan.
                </p>
            </div>

            <div className="flex gap-3 pt-4">
                <button onClick={prevStep} className="px-6 py-3.5 rounded-xl border border-gray-300 dark:border-slate-600 font-semibold text-gray-700 dark:text-gray-300">Back</button>
                <button onClick={handleSubmit} disabled={loading}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold disabled:opacity-50">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Save Profile & Continue <ArrowRight className="w-4 h-4" /></>}
                </button>
            </div>
        </motion.div>
    );

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <button onClick={() => router.push('/dashboard')} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors mb-4">
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </button>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add a New Pet</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Tell us about your furry friend so we can personalize their nutrition.</p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden relative">
                {/* Progress bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gray-100 dark:bg-slate-700">
                    <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent"
                        initial={{ width: '25%' }}
                        animate={{ width: `${(step / 4) * 100}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>

                <div className="flex items-center justify-between mb-8 mt-2">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        {step === 1 && 'Basic Info'}
                        {step === 2 && 'Details'}
                        {step === 3 && 'Lifestyle'}
                        {step === 4 && 'Health'}
                    </h2>
                    <span className="text-sm font-semibold text-gray-400 dark:text-gray-500">Step {step} of 4</span>
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}
                    {step === 4 && renderStep4()}
                </AnimatePresence>
            </div>
        </div>
    );
}
