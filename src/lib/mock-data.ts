import { FoodIngredient } from './types';

// ========== Seed Data ==========

export const dogBreeds = [
    'Labrador Retriever', 'German Shepherd', 'Golden Retriever', 'French Bulldog',
    'Bulldog', 'Poodle', 'Beagle', 'Rottweiler', 'Dachshund', 'Yorkshire Terrier',
    'Boxer', 'Siberian Husky', 'Great Dane', 'Doberman Pinscher', 'Shih Tzu',
    'Border Collie', 'Chihuahua', 'Pug', 'Maltese', 'Cocker Spaniel',
    'Australian Shepherd', 'Bernese Mountain Dog', 'Cavalier King Charles Spaniel',
    'Corgi', 'Dalmatian', 'Mixed/Other',
];

export const catBreeds = [
    'Persian', 'Maine Coon', 'Siamese', 'British Shorthair', 'Ragdoll',
    'Bengal', 'Abyssinian', 'Sphynx', 'Russian Blue', 'Scottish Fold',
    'Norwegian Forest Cat', 'Birman', 'Burmese', 'Devon Rex', 'Tonkinese',
    'Savannah', 'Exotic Shorthair', 'American Shorthair', 'Mixed/Other',
];

export const healthConditions = [
    'None', 'Obesity', 'Diabetes', 'Allergies', 'Joint Issues', 'Kidney Disease',
    'Heart Disease', 'Digestive Issues', 'Dental Problems', 'Skin Conditions',
    'Thyroid Issues', 'Pancreatitis', 'Urinary Issues', 'Cancer', 'Arthritis',
    'Liver Disease', 'Anxiety',
];

export const sampleIngredients: FoodIngredient[] = [
    {
        id: '1', name: 'Chicken Meal', category: 'protein', transparencyScore: 78,
        description: 'Rendered chicken with moisture removed. A concentrated source of protein commonly used in pet foods.',
        benefits: ['High protein content', 'Good amino acid profile', 'Easily digestible'],
        concerns: ['Source quality varies', 'Rendering process reduces nutrients'],
        commonIn: ['Dry kibble', 'Premium brands'], isNatural: true,
    },
    {
        id: '2', name: 'Brown Rice', category: 'grain', transparencyScore: 92,
        description: 'Whole grain rice with bran layer intact, providing fiber and nutrients.',
        benefits: ['Good fiber source', 'Easily digestible', 'Provides energy', 'Contains B vitamins'],
        concerns: ['Not suitable for grain-free diets', 'High glycemic index'],
        commonIn: ['Standard kibble', 'Sensitive stomach formulas'], isNatural: true,
    },
    {
        id: '3', name: 'Sweet Potato', category: 'vegetable', transparencyScore: 95,
        description: 'Nutrient-rich root vegetable providing complex carbohydrates and beta-carotene.',
        benefits: ['Rich in beta-carotene', 'High fiber', 'Natural antioxidants', 'Low allergen risk'],
        concerns: ['High in carbohydrates', 'Can cause gas in sensitive pets'],
        commonIn: ['Grain-free formulas', 'Limited ingredient diets'], isNatural: true,
    },
    {
        id: '4', name: 'Salmon Oil', category: 'fat', transparencyScore: 88,
        description: 'Oil extracted from salmon, rich in omega-3 fatty acids EPA and DHA.',
        benefits: ['Supports skin & coat health', 'Anti-inflammatory', 'Brain development', 'Joint support'],
        concerns: ['Can go rancid quickly', 'Source sustainability varies'],
        commonIn: ['Premium formulas', 'Skin & coat formulas'], isNatural: true,
    },
    {
        id: '5', name: 'BHA (Butylated Hydroxyanisole)', category: 'additive', transparencyScore: 22,
        description: 'Synthetic antioxidant preservative used to prevent fat spoilage in pet foods.',
        benefits: ['Extends shelf life', 'Prevents rancidity'],
        concerns: ['Possible carcinogen', 'Banned in some countries', 'Synthetic chemical', 'Accumulates in body'],
        commonIn: ['Budget kibble', 'Treats'], isNatural: false,
    },
    {
        id: '6', name: 'Blueberries', category: 'fruit', transparencyScore: 97,
        description: 'Superfood berry packed with antioxidants, vitamins, and phytonutrients.',
        benefits: ['Rich in antioxidants', 'Supports brain health', 'Vitamin C & K', 'Low calorie'],
        concerns: ['Minor sugar content', 'Only effective in sufficient quantities'],
        commonIn: ['Premium formulas', 'Functional treats'], isNatural: true,
    },
    {
        id: '7', name: 'Corn Gluten Meal', category: 'grain', transparencyScore: 35,
        description: 'Byproduct of corn processing used as a protein supplement in pet foods.',
        benefits: ['Inexpensive protein source', 'Energy source'],
        concerns: ['Lower quality protein', 'Common allergen', 'Often a filler', 'Poor amino acid profile'],
        commonIn: ['Budget brands', 'Mass-market kibble'], isNatural: true,
    },
    {
        id: '8', name: 'Glucosamine', category: 'supplement', transparencyScore: 90,
        description: 'Natural compound that supports joint health and cartilage repair.',
        benefits: ['Supports joint health', 'Reduces inflammation', 'Aids mobility', 'Cartilage repair'],
        concerns: ['Effectiveness varies', 'May not be sufficient alone'],
        commonIn: ['Senior formulas', 'Large breed formulas', 'Joint support formulas'], isNatural: true,
    },
    {
        id: '9', name: 'Pea Protein', category: 'protein', transparencyScore: 72,
        description: 'Plant-based protein extracted from peas, used as a protein supplement.',
        benefits: ['Grain-free protein source', 'Hypoallergenic', 'Sustainable'],
        concerns: ['Incomplete amino acid profile', 'Can inflate protein percentages', 'DCM concerns'],
        commonIn: ['Grain-free formulas', 'Vegetarian pet foods'], isNatural: true,
    },
    {
        id: '10', name: 'Turmeric', category: 'supplement', transparencyScore: 94,
        description: 'Spice with powerful anti-inflammatory and antioxidant properties.',
        benefits: ['Anti-inflammatory', 'Antioxidant', 'Supports liver health', 'Natural colorant'],
        concerns: ['Low bioavailability', 'Can stain', 'Needs black pepper for absorption'],
        commonIn: ['Functional foods', 'Holistic brands'], isNatural: true,
    },
    {
        id: '11', name: 'Lamb', category: 'protein', transparencyScore: 85,
        description: 'High-quality red meat protein source rich in essential amino acids and B vitamins.',
        benefits: ['Novel protein', 'Rich in iron & zinc', 'Good for sensitive stomachs', 'High palatability'],
        concerns: ['Higher cost', 'Higher fat content', 'Environmental impact'],
        commonIn: ['Limited ingredient diets', 'Premium brands'], isNatural: true,
    },
    {
        id: '12', name: 'Artificial Colors (Red 40, Yellow 5)', category: 'additive', transparencyScore: 12,
        description: 'Synthetic dyes added to pet food purely for visual appeal to pet owners.',
        benefits: ['Makes food look more appealing'],
        concerns: ['No nutritional value', 'Linked to behavioral issues', 'Potential carcinogens', 'Banned in some countries'],
        commonIn: ['Budget treats', 'Mass-market brands'], isNatural: false,
    },
    {
        id: '13', name: 'Pumpkin', category: 'vegetable', transparencyScore: 96,
        description: 'Nutrient-dense squash excellent for digestive health and fiber supplementation.',
        benefits: ['Supports digestion', 'High in fiber', 'Rich in beta-carotene', 'Aids weight management'],
        concerns: ['High in carbohydrates when excessive'],
        commonIn: ['Digestive support formulas', 'Weight management foods'], isNatural: true,
    },
    {
        id: '14', name: 'Chicken Fat', category: 'fat', transparencyScore: 75,
        description: 'Rendered fat from chicken, used as an energy source and flavor enhancer.',
        benefits: ['High energy density', 'Contains omega-6', 'Enhances palatability'],
        concerns: ['Quality varies by source', 'Can contribute to obesity'],
        commonIn: ['Most commercial kibble', 'Dry food formulas'], isNatural: true,
    },
    {
        id: '15', name: 'Probiotics (Lactobacillus)', category: 'supplement', transparencyScore: 91,
        description: 'Beneficial bacteria that support gut health and immune function.',
        benefits: ['Supports digestive health', 'Boosts immune system', 'Reduces GI issues', 'Improves nutrient absorption'],
        concerns: ['Heat-sensitive', 'May not survive processing', 'Strain-specific benefits'],
        commonIn: ['Premium formulas', 'Digestive care products'], isNatural: true,
    },
];
