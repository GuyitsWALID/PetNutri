// ========== Type Definitions ==========

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
    createdAt: string;
    avatar?: string;
    preferences: {
        darkMode: boolean;
        notifications: boolean;
    };
}

export interface Pet {
    id: string;
    userId: string;
    name: string;
    species: 'dog' | 'cat';
    breed: string;
    age: number;
    weight: number;
    healthConditions: string[];
    activityLevel: 'low' | 'moderate' | 'high' | 'very-high';
    lifestyle: string;
    imageUrl?: string;
    createdAt: string;
}

export interface NutritionPlan {
    id: string;
    petId: string;
    petName: string;
    dailyCalories: number;
    protein: number; // percentage
    fat: number;
    carbs: number;
    fiber: number;
    meals: Meal[];
    recommendations: string[];
    warnings: string[];
    createdAt: string;
    status: 'active' | 'draft' | 'archived';
}

export interface Meal {
    name: string;
    time: string;
    foods: FoodItem[];
    totalCalories: number;
}

export interface FoodItem {
    name: string;
    portion: string;
    calories: number;
    notes?: string;
}

export interface FoodIngredient {
    id: string;
    name: string;
    category: 'protein' | 'grain' | 'vegetable' | 'fruit' | 'supplement' | 'additive' | 'fat';
    transparencyScore: number; // 0-100
    description: string;
    benefits: string[];
    concerns: string[];
    commonIn: string[];
    isNatural: boolean;
}

export interface QuestionnaireAnswer {
    petId: string;
    currentDiet: string;
    feedingFrequency: string;
    treats: string;
    allergies: string[];
    healthGoals: string[];
    exerciseMinutes: number;
    waterIntake: string;
    digestiveIssues: string[];
    supplements: string[];
}
