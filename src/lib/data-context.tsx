'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Pet, NutritionPlan, QuestionnaireAnswer } from './types';

interface DataContextType {
    pets: Pet[];
    plans: NutritionPlan[];
    addPet: (pet: Omit<Pet, 'id' | 'createdAt'>) => Pet;
    updatePet: (id: string, updates: Partial<Pet>) => void;
    deletePet: (id: string) => void;
    getPet: (id: string) => Pet | undefined;
    generatePlan: (petId: string, answers: QuestionnaireAnswer) => NutritionPlan;
    getPlan: (id: string) => NutritionPlan | undefined;
    getPlansForPet: (petId: string) => NutritionPlan[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
    const [pets, setPets] = useState<Pet[]>([]);
    const [plans, setPlans] = useState<NutritionPlan[]>([]);

    useEffect(() => {
        try {
            const storedPets = localStorage.getItem('petnutri_pets');
            const storedPlans = localStorage.getItem('petnutri_plans');
            if (storedPets) setPets(JSON.parse(storedPets));
            if (storedPlans) setPlans(JSON.parse(storedPlans));
        } catch { /* ignore */ }
    }, []);

    const persistPets = useCallback((p: Pet[]) => { setPets(p); localStorage.setItem('petnutri_pets', JSON.stringify(p)); }, []);
    const persistPlans = useCallback((p: NutritionPlan[]) => { setPlans(p); localStorage.setItem('petnutri_plans', JSON.stringify(p)); }, []);

    const addPet = useCallback((petData: Omit<Pet, 'id' | 'createdAt'>): Pet => {
        const pet: Pet = { ...petData, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
        const updated = [...pets, pet];
        persistPets(updated);
        return pet;
    }, [pets, persistPets]);

    const updatePet = useCallback((id: string, updates: Partial<Pet>) => {
        const updated = pets.map(p => p.id === id ? { ...p, ...updates } : p);
        persistPets(updated);
    }, [pets, persistPets]);

    const deletePet = useCallback((id: string) => {
        persistPets(pets.filter(p => p.id !== id));
        persistPlans(plans.filter(p => p.petId !== id));
    }, [pets, plans, persistPets, persistPlans]);

    const getPet = useCallback((id: string) => pets.find(p => p.id === id), [pets]);

    const generatePlan = useCallback((petId: string, answers: QuestionnaireAnswer): NutritionPlan => {
        const pet = pets.find(p => p.id === petId);
        if (!pet) throw new Error('Pet not found');

        // Basic algorithm based on pet profile
        let baseCalories = pet.species === 'dog'
            ? 30 * pet.weight + 70
            : 40 * pet.weight;

        const activityMultiplier = { low: 1.2, moderate: 1.4, high: 1.6, 'very-high': 1.8 };
        baseCalories *= activityMultiplier[pet.activityLevel] || 1.4;

        if (pet.age < 1) baseCalories *= 1.5;
        else if (pet.age > 8) baseCalories *= 0.9;

        if (answers.healthGoals.includes('Weight Loss')) baseCalories *= 0.85;
        if (answers.healthGoals.includes('Weight Gain')) baseCalories *= 1.15;

        const dailyCalories = Math.round(baseCalories);
        const protein = pet.activityLevel === 'high' || pet.activityLevel === 'very-high' ? 35 : 28;
        const fat = pet.age > 8 ? 12 : 18;
        const fiber = answers.digestiveIssues.length > 0 ? 6 : 4;
        const carbs = 100 - protein - fat - fiber;

        const morningCal = Math.round(dailyCalories * 0.4);
        const afternoonCal = Math.round(dailyCalories * 0.35);
        const eveningCal = dailyCalories - morningCal - afternoonCal;

        const plan: NutritionPlan = {
            id: crypto.randomUUID(),
            petId,
            petName: pet.name,
            dailyCalories,
            protein,
            fat,
            carbs,
            fiber,
            meals: [
                {
                    name: 'Morning Meal',
                    time: '7:00 AM',
                    foods: [
                        { name: pet.species === 'dog' ? 'Premium Chicken & Rice Blend' : 'Tuna & Sweet Potato Mix', portion: `${Math.round(morningCal / 3.5)}g`, calories: Math.round(morningCal * 0.7) },
                        { name: 'Mixed Vegetables', portion: `${Math.round(morningCal / 10)}g`, calories: Math.round(morningCal * 0.2) },
                        { name: 'Fish Oil Supplement', portion: '1 tsp', calories: Math.round(morningCal * 0.1), notes: 'For omega-3 fatty acids' },
                    ],
                    totalCalories: morningCal,
                },
                {
                    name: 'Afternoon Snack',
                    time: '1:00 PM',
                    foods: [
                        { name: pet.species === 'dog' ? 'Dental Chew Treat' : 'Freeze-Dried Chicken', portion: '1 piece', calories: Math.round(afternoonCal * 0.4) },
                        { name: 'Blueberry & Pumpkin Bites', portion: `${Math.round(afternoonCal / 8)}g`, calories: Math.round(afternoonCal * 0.6), notes: 'Antioxidant-rich snack' },
                    ],
                    totalCalories: afternoonCal,
                },
                {
                    name: 'Evening Meal',
                    time: '6:00 PM',
                    foods: [
                        { name: pet.species === 'dog' ? 'Lamb & Quinoa Formula' : 'Salmon & Brown Rice', portion: `${Math.round(eveningCal / 3.5)}g`, calories: Math.round(eveningCal * 0.75) },
                        { name: 'Steamed Carrots & Peas', portion: `${Math.round(eveningCal / 12)}g`, calories: Math.round(eveningCal * 0.15) },
                        { name: 'Probiotic Powder', portion: '1/2 tsp', calories: Math.round(eveningCal * 0.1), notes: 'Supports gut health' },
                    ],
                    totalCalories: eveningCal,
                },
            ],
            recommendations: [
                `Maintain consistent feeding schedule at recommended times`,
                `Ensure fresh water is available at all times (${Math.round(pet.weight * 50)}ml daily minimum)`,
                `${pet.activityLevel === 'high' || pet.activityLevel === 'very-high' ? 'Consider adding an extra mid-morning snack on high-activity days' : 'Monitor treat intake - keep within 10% of daily calories'}`,
                `Transition to new foods gradually over 7-10 days`,
                answers.allergies.length > 0 ? `Avoid known allergens: ${answers.allergies.join(', ')}` : 'No known food allergies - still monitor for any reactions',
                `Schedule a check-up in 4-6 weeks to assess progress`,
            ],
            warnings: [
                ...pet.healthConditions.filter(h => h !== 'None').map(h => `Special consideration needed for ${h} - consult your vet about dietary adjustments`),
                ...(pet.age > 10 ? ['Senior pet - monitor kidney function and adjust protein as needed'] : []),
                ...(answers.digestiveIssues.length > 0 ? ['Increased fiber included to address digestive concerns'] : []),
            ],
            createdAt: new Date().toISOString(),
            status: 'active',
        };

        const updated = [...plans, plan];
        persistPlans(updated);
        return plan;
    }, [pets, plans, persistPlans]);

    const getPlan = useCallback((id: string) => plans.find(p => p.id === id), [plans]);
    const getPlansForPet = useCallback((petId: string) => plans.filter(p => p.petId === petId), [plans]);

    return (
        <DataContext.Provider value={{ pets, plans, addPet, updatePet, deletePet, getPet, generatePlan, getPlan, getPlansForPet }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const ctx = useContext(DataContext);
    if (!ctx) throw new Error('useData must be inside DataProvider');
    return ctx;
}
