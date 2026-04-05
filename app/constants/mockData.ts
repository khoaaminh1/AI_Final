import { DiseaseInfo, PredictionResult } from '@/app/types';

export const DISEASE_DATABASE: Record<string, DiseaseInfo> = {
  mel: {
    code: 'mel',
    name: 'Melanoma',
    shortDescription: 'Most serious type of skin cancer requiring urgent medical attention.',
    riskLevel: 'Very High',
    advice:
      'Immediate consultation with a dermatologist is crucial. Early detection and treatment significantly improve prognosis. Monitor for changes using the ABCDE rule.',
    fullDescription:
      'Melanoma is the most dangerous form of skin cancer. It develops from melanocytes and can spread to other parts of the body if not treated early.',
  },
  bcc: {
    code: 'bcc',
    name: 'Basal Cell Carcinoma',
    shortDescription: 'Most common type of skin cancer, rarely metastasizes.',
    riskLevel: 'High',
    advice:
      'Requires professional medical diagnosis and treatment, usually surgical removal. Regular skin checks are recommended. Avoid excessive sun exposure.',
    fullDescription:
      'Basal cell carcinoma originates in the basal cells at the base of the epidermis. It is the most common type of skin cancer but rarely spreads to other areas.',
  },
  bkl: {
    code: 'bkl',
    name: 'Benign Keratosis-like Lesions',
    shortDescription: 'Common non-cancerous skin growths.',
    riskLevel: 'Low',
    advice:
      'Generally harmless and require no treatment. Monitor for any changes in appearance. Consult a doctor if the lesion becomes irritated or changes significantly.',
    fullDescription:
      'These are common, benign skin growths that increase with age. They are not cancerous but may be cosmetically concerning.',
  },
  akiec: {
    code: 'akiec',
    name: 'Actinic Keratoses / Intraepithelial Carcinoma',
    shortDescription: 'Pre-cancerous skin lesion caused by sun exposure.',
    riskLevel: 'High',
    advice:
      'Consult a dermatologist for evaluation and treatment. Avoid further sun exposure and use broad-spectrum sunscreen (SPF 30+) daily.',
    fullDescription:
      'These pre-cancerous lesions develop from prolonged sun exposure and have the potential to become squamous cell carcinoma.',
  },
  df: {
    code: 'df',
    name: 'Dermatofibroma',
    shortDescription: 'Benign skin nodule, often on the lower legs.',
    riskLevel: 'Low',
    advice:
      'Usually no treatment is necessary. See a doctor if it causes discomfort, itching, or cosmetic concerns. Removal is typically simple if desired.',
    fullDescription:
      'Dermatofibromas are benign, common skin growths that are typically harmless and do not require treatment.',
  },
  nv: {
    code: 'nv',
    name: 'Melanocytic Nevi (Moles)',
    shortDescription: 'Common benign skin growths.',
    riskLevel: 'Low',
    advice:
      'Monitor regularly for changes using the ABCDE rule (Asymmetry, Border irregularity, Color variation, Diameter >6mm, Evolving/changing). Consult a dermatologist for suspicious changes.',
    fullDescription:
      'Moles are common, benign collections of melanocytes. Most people have several moles that are completely harmless.',
  },
  vasc: {
    code: 'vasc',
    name: 'Vascular Lesions',
    shortDescription: 'Skin lesions composed of blood vessels.',
    riskLevel: 'Medium',
    advice:
      'Most vascular lesions are benign. Consult a dermatologist to determine if treatment is needed. Some types may benefit from laser therapy or other treatments.',
    fullDescription:
      'Vascular lesions include angiomas, hemangiomas, and port-wine stains. Most are benign but some may require cosmetic or medical treatment.',
  },
};

export const MOCK_PREDICTION_RESULT: PredictionResult = {
  id: 'mock-001',
  imageUrl: '/skin-image-placeholder.jpg',
  gradCamUrl: '/grad-cam-placeholder.jpg',
  predictions: [
    {
      code: 'mel',
      confidence: 0.72,
      name: 'Melanoma',
    },
    {
      code: 'bcc',
      confidence: 0.15,
      name: 'Basal Cell Carcinoma',
    },
    {
      code: 'bkl',
      confidence: 0.08,
      name: 'Benign Keratosis-like Lesions',
    },
  ],
  createdAt: new Date(),
};

export const MOCK_HISTORY: PredictionResult[] = [
  {
    id: 'mock-001',
    imageUrl: '/skin-image-placeholder.jpg',
    gradCamUrl: '/grad-cam-placeholder.jpg',
    predictions: [
      { code: 'mel', confidence: 0.72, name: 'Melanoma' },
      { code: 'bcc', confidence: 0.15, name: 'Basal Cell Carcinoma' },
      { code: 'bkl', confidence: 0.08, name: 'Benign Keratosis-like Lesions' },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: 'mock-002',
    imageUrl: '/skin-image-placeholder.jpg',
    gradCamUrl: '/grad-cam-placeholder.jpg',
    predictions: [
      { code: 'nv', confidence: 0.85, name: 'Melanocytic Nevi' },
      { code: 'bkl', confidence: 0.1, name: 'Benign Keratosis-like Lesions' },
      { code: 'df', confidence: 0.05, name: 'Dermatofibroma' },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: 'mock-003',
    imageUrl: '/skin-image-placeholder.jpg',
    gradCamUrl: '/grad-cam-placeholder.jpg',
    predictions: [
      { code: 'bcc', confidence: 0.68, name: 'Basal Cell Carcinoma' },
      { code: 'akiec', confidence: 0.2, name: 'Actinic Keratoses' },
      { code: 'mel', confidence: 0.12, name: 'Melanoma' },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
];
