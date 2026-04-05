export const DISEASE_CLASSES = {
  akiec: 'Actinic keratoses and intraepithelial carcinoma / Bowen\'s disease',
  bcc: 'Basal cell carcinoma',
  bkl: 'Benign keratosis-like lesions (solar lentigines / seborrheic keratoses)',
  df: 'Dermatofibroma',
  mel: 'Melanoma',
  nv: 'Melanocytic nevi (Moles)',
  vasc: 'Vascular lesions (angiomas, angiokeratomas, pyogenic granulomas)',
};

export const DISEASE_DETAILS: Record<string, {
  fullName: string;
  description: string;
  riskLevel: string;
  advice: string;
}> = {
  akiec: {
    fullName: 'Actinic Keratoses and Intraepithelial Carcinoma / Bowen\'s Disease',
    description: 'Pre-cancerous skin lesion caused by sun exposure. Often appears as a rough, scaly patch.',
    riskLevel: 'High',
    advice: 'Consult a dermatologist for evaluation and treatment. Avoid further sun exposure and use SPF 30+ sunscreen daily.',
  },
  bcc: {
    fullName: 'Basal Cell Carcinoma',
    description: 'Most common type of skin cancer. Rarely metastasizes but requires treatment.',
    riskLevel: 'High',
    advice: 'Requires medical diagnosis and treatment, usually surgical removal. Regular skin checks are recommended.',
  },
  bkl: {
    fullName: 'Benign Keratosis-like Lesions',
    description: 'Common non-cancerous skin growths that typically appear with age.',
    riskLevel: 'Low',
    advice: 'Generally harmless, but consult a doctor if they change in appearance or become irritated.',
  },
  df: {
    fullName: 'Dermatofibroma',
    description: 'Benign skin nodule, often on the lower legs. Harmless but may be cosmetically concerning.',
    riskLevel: 'Low',
    advice: 'Usually requires no treatment. See a doctor if it causes discomfort or changes in appearance.',
  },
  mel: {
    fullName: 'Melanoma',
    description: 'Most serious type of skin cancer. Early detection is crucial for better outcomes.',
    riskLevel: 'Very High',
    advice: 'Immediate medical attention is essential. Early detection and treatment significantly improve prognosis. Monitor regularly for any changes.',
  },
  nv: {
    fullName: 'Melanocytic Nevi (Moles)',
    description: 'Common benign skin growths. Most people have multiple moles.',
    riskLevel: 'Low',
    advice: 'Monitor for changes using the ABCDE rule (Asymmetry, Border, Color, Diameter, Evolving). Consult a dermatologist for suspicious changes.',
  },
  vasc: {
    fullName: 'Vascular Lesions',
    description: 'Skin lesions composed of blood vessels. Includes angiomas and hemangiomas.',
    riskLevel: 'Low to Medium',
    advice: 'Most are benign, but some types may require treatment. Consult a doctor for diagnosis and management options.',
  },
};

export const MOCK_RESULT = {
  id: 'mock-001',
  uploadedImage: '/skin-image-placeholder.jpg',
  gradCamImage: '/grad-cam-placeholder.jpg',
  predictions: [
    { code: 'mel', confidence: 0.72 },
    { code: 'bcc', confidence: 0.15 },
    { code: 'bkl', confidence: 0.08 },
  ],
  timestamp: new Date().toISOString(),
};

export const MOCK_HISTORY = [
  {
    id: 'history-001',
    uploadedImage: '/skin-image-placeholder.jpg',
    topPrediction: 'mel',
    confidence: 0.72,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'history-002',
    uploadedImage: '/skin-image-placeholder.jpg',
    topPrediction: 'bcc',
    confidence: 0.65,
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'history-003',
    uploadedImage: '/skin-image-placeholder.jpg',
    topPrediction: 'nv',
    confidence: 0.88,
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'history-004',
    uploadedImage: '/skin-image-placeholder.jpg',
    topPrediction: 'vasc',
    confidence: 0.71,
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
