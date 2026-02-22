'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  PawPrint, Heart, Shield, Sparkles, ArrowRight, Star, Check,
  ChevronRight, Utensils, Brain, Search, ClipboardList, BarChart3,
  Dog, Cat, Zap, TrendingUp, Award, Users
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// ========== Reusable animated section wrapper ==========
function FadeInSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ========== Animated pet illustrations ==========
function FloatingPaw({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <motion.div
      className={`absolute opacity-10 ${className}`}
      animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <PawPrint className="w-8 h-8 text-white" />
    </motion.div>
  );
}

function AnimatedDog() {
  return (
    <motion.div
      className="relative"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="relative w-48 h-48 md:w-64 md:h-64">
        {/* Body */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 h-24 md:w-40 md:h-28 bg-amber-400 dark:bg-amber-500 rounded-[60%_60%_50%_50%]" />
        {/* Head */}
        <motion.div
          className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-24 md:w-32 md:h-28 bg-amber-300 dark:bg-amber-400 rounded-[50%_50%_45%_45%]"
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Eyes */}
          <div className="absolute top-8 left-6 md:left-7 w-3 h-3 bg-gray-800 rounded-full">
            <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white rounded-full" />
          </div>
          <div className="absolute top-8 right-6 md:right-7 w-3 h-3 bg-gray-800 rounded-full">
            <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white rounded-full" />
          </div>
          {/* Nose */}
          <div className="absolute top-14 md:top-16 left-1/2 -translate-x-1/2 w-4 h-3 bg-gray-800 rounded-[50%_50%_50%_50%/40%_40%_60%_60%]" />
          {/* Mouth */}
          <div className="absolute top-[68px] md:top-[76px] left-1/2 -translate-x-1/2 w-6 h-2 border-b-2 border-gray-700 rounded-b-full" />
        </motion.div>
        {/* Ears */}
        <motion.div
          className="absolute top-0 left-4 md:left-5 w-8 h-14 bg-amber-600 dark:bg-amber-700 rounded-t-full -rotate-12"
          animate={{ rotate: [-12, -8, -12] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-0 right-4 md:right-5 w-8 h-14 bg-amber-600 dark:bg-amber-700 rounded-t-full rotate-12"
          animate={{ rotate: [12, 8, 12] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
        />
        {/* Tail */}
        <motion.div
          className="absolute bottom-10 -right-2 w-4 h-16 bg-amber-500 dark:bg-amber-600 rounded-t-full origin-bottom"
          animate={{ rotate: [-20, 20, -20] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
        {/* Legs */}
        <div className="absolute bottom-0 left-8 md:left-12 w-5 h-8 bg-amber-400 dark:bg-amber-500 rounded-b-lg" />
        <div className="absolute bottom-0 right-8 md:right-12 w-5 h-8 bg-amber-400 dark:bg-amber-500 rounded-b-lg" />
        {/* Food bowl */}
        <motion.div
          className="absolute -bottom-2 -right-8 md:-right-10"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-14 h-7 bg-red-400 rounded-b-full border-t-4 border-red-500">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-10 h-3 bg-amber-700 rounded-full" />
          </div>
        </motion.div>
        {/* Heart above */}
        <motion.div
          className="absolute -top-4 right-4"
          animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6], scale: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Heart className="w-5 h-5 text-red-400 fill-red-400" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function AnimatedCat() {
  return (
    <motion.div
      className="relative"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
    >
      <div className="relative w-40 h-40 md:w-52 md:h-52">
        {/* Body */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-28 h-20 md:w-36 md:h-24 bg-gray-400 dark:bg-gray-500 rounded-[55%_55%_50%_50%]" />
        {/* Head */}
        <motion.div
          className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-20 md:w-28 md:h-24 bg-gray-300 dark:bg-gray-400 rounded-[50%]"
          animate={{ rotate: [0, 3, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {/* Eyes */}
          <motion.div
            className="absolute top-6 left-4 md:left-5 w-3.5 h-3 bg-green-400 rounded-full"
            animate={{ scaleY: [1, 0.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
          >
            <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-1 h-2 bg-gray-900 rounded-full" />
          </motion.div>
          <motion.div
            className="absolute top-6 right-4 md:right-5 w-3.5 h-3 bg-green-400 rounded-full"
            animate={{ scaleY: [1, 0.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
          >
            <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-1 h-2 bg-gray-900 rounded-full" />
          </motion.div>
          {/* Nose */}
          <div className="absolute top-11 md:top-13 left-1/2 -translate-x-1/2 w-2.5 h-2 bg-pink-400 rounded-full" style={{ borderRadius: '50% 50% 50% 50% / 30% 30% 70% 70%' }} />
          {/* Whiskers */}
          <div className="absolute top-12 md:top-14 left-1 w-5 h-px bg-gray-500 -rotate-6" />
          <div className="absolute top-13 md:top-15 left-0.5 w-5 h-px bg-gray-500 rotate-3" />
          <div className="absolute top-12 md:top-14 right-1 w-5 h-px bg-gray-500 rotate-6" />
          <div className="absolute top-13 md:top-15 right-0.5 w-5 h-px bg-gray-500 -rotate-3" />
        </motion.div>
        {/* Ears */}
        <div className="absolute top-2 left-5 md:left-6 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[16px] border-b-gray-400 dark:border-b-gray-500 -rotate-12" />
        <div className="absolute top-2 right-5 md:right-6 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[16px] border-b-gray-400 dark:border-b-gray-500 rotate-12" />
        {/* Tail */}
        <motion.div
          className="absolute bottom-8 -left-4 w-3 h-20 bg-gray-400 dark:bg-gray-500 rounded-full origin-bottom"
          animate={{ rotate: [30, -10, 30] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ borderRadius: '50% 50% 50% 50%' }}
        />
      </div>
    </motion.div>
  );
}

// ========== Stats Counter ==========
function StatCounter({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useState(() => {
    if (inView) {
      let start = 0;
      const step = value / 50;
      const timer = setInterval(() => {
        start += step;
        if (start >= value) { setCount(value); clearInterval(timer); }
        else setCount(Math.floor(start));
      }, 30);
    }
  });

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white">
        {inView ? value.toLocaleString() : 0}{suffix}
      </div>
      <div className="text-sm text-white/70 mt-1">{label}</div>
    </div>
  );
}

// ========== Main Landing Page ==========
export default function LandingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="hero-bg min-h-screen flex items-center pt-20 pb-16 relative">
        {/* Floating paw prints */}
        <FloatingPaw className="top-24 left-[10%]" delay={0} />
        <FloatingPaw className="top-40 right-[15%]" delay={1} />
        <FloatingPaw className="bottom-32 left-[20%]" delay={2} />
        <FloatingPaw className="top-60 left-[60%]" delay={0.5} />
        <FloatingPaw className="bottom-48 right-[25%]" delay={1.5} />
        <FloatingPaw className="top-32 left-[40%]" delay={3} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left - Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white text-sm mb-6 border border-white/20">
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span>Trusted by 50,000+ pet parents</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
              >
                Personalized Nutrition{' '}
                <span className="relative">
                  <span className="relative z-10">for a Healthier,</span>
                </span>{' '}
                <span className="text-yellow-300">Happier Pet</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-6 text-lg text-white/80 leading-relaxed max-w-xl"
              >
                Our vet-verified algorithms create customized diet plans based on your pet&apos;s
                unique breed, age, health conditions, and lifestyle — because every pet deserves
                nutrition as unique as they are.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  href="/signup"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-primary font-semibold text-base shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                >
                  Start Free Plan
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all"
                >
                  See How It Works
                </a>
              </motion.div>

              {/* Social proof */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="mt-10 flex items-center gap-4"
              >
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white/50 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-white/80">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(i => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm mt-0.5">4.9/5 from 2,000+ reviews</p>
                </div>
              </motion.div>
            </div>

            {/* Right - Animated Pets */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center items-center"
            >
              <div className="relative">
                {/* Glowing backdrop */}
                <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl scale-150" />

                {/* Pets */}
                <div className="relative flex items-end gap-4">
                  <AnimatedDog />
                  <AnimatedCat />
                </div>

                {/* Floating badges */}
                <motion.div
                  className="absolute -top-4 -right-4 glass-card rounded-2xl px-4 py-2.5 flex items-center gap-2"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                >
                  <Shield className="w-5 h-5 text-accent" />
                  <span className="text-sm font-semibold text-gray-800 dark:text-white">Vet Verified</span>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-8 glass-card rounded-2xl px-4 py-2.5 flex items-center gap-2"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                >
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-semibold text-gray-800 dark:text-white">98% satisfaction</span>
                </motion.div>

                <motion.div
                  className="absolute top-1/2 -left-12 glass-card rounded-2xl px-3 py-2 flex items-center gap-2"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
                >
                  <Heart className="w-4 h-4 text-red-400 fill-red-400" />
                  <span className="text-xs font-semibold text-gray-800 dark:text-white">Healthier pets</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path
              d="M0 60L48 55C96 50 192 40 288 45C384 50 480 70 576 75C672 80 768 70 864 60C960 50 1056 40 1152 45C1248 50 1344 70 1392 80L1440 90V120H0V60Z"
              className="fill-white dark:fill-slate-900"
            />
          </svg>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-primary dark:bg-primary-dark py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={50000} label="Happy Pets" suffix="+" />
          <StatCounter value={15000} label="Plans Created" suffix="+" />
          <StatCounter value={200} label="Vet Partners" suffix="+" />
          <StatCounter value={98} label="Satisfaction Rate" suffix="%" />
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section id="features" className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-300 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Why PetNutri
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Everything Your Pet&apos;s Diet Needs
            </h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              From personalized meal plans to ingredient transparency, we give you the tools to make informed decisions about your pet&apos;s nutrition.
            </p>
          </FadeInSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ClipboardList,
                title: 'Smart Pet Profiles',
                description: 'Create detailed profiles capturing breed, age, weight, health conditions, and activity level for precise nutrition planning.',
                color: 'from-blue-500 to-indigo-600',
                bgColor: 'bg-blue-50 dark:bg-blue-950/30',
              },
              {
                icon: Brain,
                title: 'AI-Powered Meal Plans',
                description: 'Our vet-verified algorithm generates customized nutrition plans with specific foods, portions, and feeding schedules.',
                color: 'from-purple-500 to-pink-600',
                bgColor: 'bg-purple-50 dark:bg-purple-950/30',
              },
              {
                icon: Search,
                title: 'Ingredient Transparency',
                description: 'Research pet food ingredients with our transparency scoring system. Know exactly what goes into your pet\'s food.',
                color: 'from-green-500 to-emerald-600',
                bgColor: 'bg-green-50 dark:bg-green-950/30',
              },
              {
                icon: Utensils,
                title: 'Tailored Portions',
                description: 'Precise portion sizes calculated based on your pet\'s weight, activity level, and health goals — no more guessing.',
                color: 'from-orange-500 to-red-500',
                bgColor: 'bg-orange-50 dark:bg-orange-950/30',
              },
              {
                icon: BarChart3,
                title: 'Health Tracking',
                description: 'Monitor your pet\'s nutrition journey with detailed dashboards showing progress, plan changes, and health insights.',
                color: 'from-cyan-500 to-blue-600',
                bgColor: 'bg-cyan-50 dark:bg-cyan-950/30',
              },
              {
                icon: Award,
                title: 'Vet-Verified Quality',
                description: 'Every recommendation is backed by veterinary science and updated with the latest research in pet nutrition.',
                color: 'from-yellow-500 to-orange-500',
                bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
              },
            ].map((feature, i) => (
              <FadeInSection key={feature.title} delay={i * 0.1}>
                <div className={`${feature.bgColor} rounded-2xl p-8 h-full card-hover border border-gray-100 dark:border-slate-700/50`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="py-24 bg-gray-50 dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 dark:bg-accent/20 text-green-700 dark:text-green-300 text-sm font-medium mb-4">
              <Zap className="w-4 h-4" />
              Simple Process
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              How PetNutri Works
            </h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Get your pet&apos;s personalized nutrition plan in just three simple steps.
            </p>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />

            {[
              {
                step: '01',
                icon: Dog,
                title: 'Create Pet Profile',
                description: 'Tell us about your pet — their breed, age, weight, health conditions, and activity level. The more we know, the better the plan.',
                color: 'bg-primary',
              },
              {
                step: '02',
                icon: ClipboardList,
                title: 'Complete Health Assessment',
                description: 'Answer a quick questionnaire about your pet\'s current diet, allergies, health goals, and lifestyle to fine-tune recommendations.',
                color: 'bg-accent',
              },
              {
                step: '03',
                icon: Sparkles,
                title: 'Get Your Custom Plan',
                description: 'Receive a detailed, vet-verified nutrition plan with meal schedules, portion sizes, food recommendations, and ingredient insights.',
                color: 'bg-primary',
              },
            ].map((item, i) => (
              <FadeInSection key={item.step} delay={i * 0.15}>
                <div className="text-center relative">
                  <motion.div
                    className={`w-20 h-20 mx-auto rounded-2xl ${item.color} flex items-center justify-center mb-6 shadow-xl`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <item.icon className="w-9 h-9 text-white" />
                  </motion.div>
                  <div className="text-sm font-bold text-primary dark:text-blue-400 mb-2">STEP {item.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PET TYPES SECTION ===== */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Plans for Every <span className="gradient-text">Furry Friend</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Whether you have a playful puppy or a senior cat, our algorithms adapt to each pet&apos;s unique needs.
            </p>
          </FadeInSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeInSection>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 p-8 border border-amber-200/50 dark:border-amber-800/30 card-hover">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <Dog className="w-7 h-7 text-amber-600" /> Dogs
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">26+ breeds supported with breed-specific nutrition profiles</p>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {['Puppy to Senior plans', 'Breed-specific portions', 'Activity-based calories', 'Allergy management'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Check className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <motion.div
                  className="absolute -bottom-6 -right-6 opacity-10"
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <PawPrint className="w-32 h-32 text-amber-600" />
                </motion.div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800/50 dark:to-blue-950/30 p-8 border border-slate-200/50 dark:border-slate-700/30 card-hover">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <Cat className="w-7 h-7 text-slate-600 dark:text-slate-400" /> Cats
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">19+ breeds with feline-specific nutritional science</p>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {['Kitten to Senior plans', 'Indoor vs Outdoor profiles', 'Urinary health focus', 'Hairball prevention'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Check className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <motion.div
                  className="absolute -bottom-6 -right-6 opacity-10"
                  animate={{ rotate: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  <PawPrint className="w-32 h-32 text-slate-500" />
                </motion.div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="py-24 bg-gray-50 dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-300 text-sm font-medium mb-4">
              <Award className="w-4 h-4" />
              Simple Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Choose Your Plan
            </h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Start free and upgrade as your pet family grows. All plans include vet-verified nutrition science.
            </p>

            {/* Billing toggle */}
            <div className="mt-8 inline-flex items-center gap-3 bg-white dark:bg-slate-800 rounded-2xl p-1.5 shadow-sm border border-gray-200 dark:border-slate-700">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${billingCycle === 'monthly' ? 'bg-primary text-white shadow-md' : 'text-gray-600 dark:text-gray-400'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${billingCycle === 'yearly' ? 'bg-primary text-white shadow-md' : 'text-gray-600 dark:text-gray-400'}`}
              >
                Yearly <span className="text-xs text-accent font-semibold ml-1">Save 20%</span>
              </button>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: billingCycle === 'monthly' ? 0 : 0,
                period: 'forever',
                description: 'Perfect for trying out PetNutri',
                features: ['1 pet profile', 'Basic nutrition plan', 'Ingredient search', 'Community support'],
                cta: 'Get Started Free',
                popular: false,
                color: 'border-gray-200 dark:border-slate-700',
              },
              {
                name: 'Pro',
                price: billingCycle === 'monthly' ? 14.99 : 11.99,
                period: billingCycle === 'monthly' ? '/month' : '/month',
                description: 'For dedicated pet parents',
                features: ['Up to 5 pets', 'Advanced meal plans', 'Full ingredient database', 'Health tracking dashboard', 'Email support', 'Plan refinement'],
                cta: 'Start Pro Trial',
                popular: true,
                color: 'border-primary',
              },
              {
                name: 'Premium',
                price: billingCycle === 'monthly' ? 29.99 : 23.99,
                period: billingCycle === 'monthly' ? '/month' : '/month',
                description: 'For multi-pet families & breeders',
                features: ['Unlimited pets', 'AI-powered refinement', 'Vet consultation access', 'Priority support', 'Custom food comparisons', 'Export & print plans', 'Admin dashboard'],
                cta: 'Start Premium Trial',
                popular: false,
                color: 'border-gray-200 dark:border-slate-700',
              },
            ].map((plan, i) => (
              <FadeInSection key={plan.name} delay={i * 0.1}>
                <div className={`relative rounded-3xl bg-white dark:bg-slate-800 p-8 border-2 ${plan.color} ${plan.popular ? 'shadow-xl scale-105' : 'shadow-md'} card-hover`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{plan.description}</p>
                  <div className="mt-6 mb-6">
                    <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                      ${plan.price === 0 ? 'Free' : plan.price}
                    </span>
                    {plan.price !== 0 && <span className="text-sm text-gray-500 dark:text-gray-400">{plan.period}</span>}
                  </div>
                  <Link
                    href="/signup"
                    className={`block w-full text-center py-3 rounded-xl font-semibold transition-all ${plan.popular
                        ? 'bg-primary hover:bg-primary-dark text-white shadow-lg hover:shadow-xl'
                        : 'bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-600'
                      }`}
                  >
                    {plan.cta}
                  </Link>
                  <ul className="mt-8 space-y-3">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                        <Check className="w-4 h-4 text-accent flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 text-sm font-medium mb-4">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              Loved by Pet Parents
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              What Our Users Say
            </h2>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah M.',
                pet: 'Golden Retriever owner',
                avatar: 'S',
                rating: 5,
                text: 'PetNutri completely changed how I feed Max. His coat is shinier, he has more energy, and the vet says his bloodwork has never looked better!',
              },
              {
                name: 'James K.',
                pet: 'Persian Cat owner',
                avatar: 'J',
                rating: 5,
                text: 'The ingredient transparency feature is a game-changer. I finally know exactly what\'s in my cat\'s food and can make informed choices.',
              },
              {
                name: 'Emily R.',
                pet: 'Multi-pet household',
                avatar: 'E',
                rating: 5,
                text: 'Managing nutrition for 3 dogs and 2 cats was overwhelming. PetNutri makes it effortless with customized plans for each one.',
              },
            ].map((review, i) => (
              <FadeInSection key={review.name} delay={i * 0.1}>
                <div className="rounded-2xl bg-gray-50 dark:bg-slate-800 p-8 border border-gray-100 dark:border-slate-700 card-hover h-full flex flex-col">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed flex-1">&ldquo;{review.text}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-slate-700">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                      {review.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm">{review.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{review.pet}</div>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 hero-bg relative overflow-hidden">
        <FloatingPaw className="top-10 left-[10%]" delay={0} />
        <FloatingPaw className="bottom-10 right-[15%]" delay={1.5} />
        <FloatingPaw className="top-20 right-[30%]" delay={0.8} />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <FadeInSection>
            <motion.div
              className="inline-block mb-6"
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <PawPrint className="w-12 h-12 text-white/80" />
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6">
              Ready to Transform Your Pet&apos;s Nutrition?
            </h2>
            <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
              Join 50,000+ pet parents who trust PetNutri for science-backed, personalized nutrition plans. Start your free plan today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-primary font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                Get Started Free
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <p className="mt-6 text-sm text-white/60">No credit card required • Free forever plan available</p>
          </FadeInSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
