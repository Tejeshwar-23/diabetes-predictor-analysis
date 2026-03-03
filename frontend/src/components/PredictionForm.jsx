/**
 * PredictionForm Component
 * 8-field medical data input form with dropdowns for categorical inputs,
 * numeric validation, and submit functionality.
 */

import { useState } from 'react';

// Dropdown options matching backend hardcoded mappings
const GENDER_OPTIONS = [
    { label: 'Female', value: 0 },
    { label: 'Male', value: 1 },
    { label: 'Other', value: 2 },
];

const SMOKING_OPTIONS = [
    { label: 'No Info', value: 0 },
    { label: 'Current', value: 1 },
    { label: 'Ever', value: 2 },
    { label: 'Former', value: 3 },
    { label: 'Never', value: 4 },
    { label: 'Not Current', value: 5 },
];

const BINARY_OPTIONS = [
    { label: 'No', value: 0 },
    { label: 'Yes', value: 1 },
];

// Initial form state
const INITIAL_FORM = {
    gender: '',
    age: '',
    hypertension: '',
    heart_disease: '',
    smoking_history: '',
    bmi: '',
    HbA1c_level: '',
    blood_glucose_level: '',
};

const PredictionForm = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});

    // Handle input change
    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error on change
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    // Validate form
    const validate = () => {
        const newErrors = {};

        if (formData.gender === '') newErrors.gender = 'Required';
        if (formData.age === '' || formData.age < 0 || formData.age > 120)
            newErrors.age = 'Enter valid age (0-120)';
        if (formData.hypertension === '') newErrors.hypertension = 'Required';
        if (formData.heart_disease === '') newErrors.heart_disease = 'Required';
        if (formData.smoking_history === '') newErrors.smoking_history = 'Required';
        if (formData.bmi === '' || formData.bmi < 0 || formData.bmi > 100)
            newErrors.bmi = 'Enter valid BMI (0-100)';
        if (formData.HbA1c_level === '' || formData.HbA1c_level < 0 || formData.HbA1c_level > 20)
            newErrors.HbA1c_level = 'Enter valid level (0-20)';
        if (formData.blood_glucose_level === '' || formData.blood_glucose_level < 0 || formData.blood_glucose_level > 500)
            newErrors.blood_glucose_level = 'Enter valid level (0-500)';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        // Convert string values to numbers before sending
        const payload = {
            gender: Number(formData.gender),
            age: Number(formData.age),
            hypertension: Number(formData.hypertension),
            heart_disease: Number(formData.heart_disease),
            smoking_history: Number(formData.smoking_history),
            bmi: Number(formData.bmi),
            HbA1c_level: Number(formData.HbA1c_level),
            blood_glucose_level: Number(formData.blood_glucose_level),
        };

        onSubmit(payload);
    };

    // Render a select dropdown
    const renderSelect = (field, label, options, icon) => (
        <div className="space-y-1">
            <label className="form-label flex items-center gap-1.5">
                <span>{icon}</span> {label}
            </label>
            <select
                id={`field-${field}`}
                className={`form-input ${errors[field] ? 'border-red-400 bg-red-50' : ''}`}
                value={formData[field]}
                onChange={(e) => handleChange(field, e.target.value)}
                disabled={isLoading}
            >
                <option value="">Select…</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {errors[field] && <p className="text-xs text-red-500 mt-1">{errors[field]}</p>}
        </div>
    );

    // Render a numeric input
    const renderInput = (field, label, icon, placeholder, step = '1') => (
        <div className="space-y-1">
            <label className="form-label flex items-center gap-1.5">
                <span>{icon}</span> {label}
            </label>
            <input
                id={`field-${field}`}
                type="number"
                className={`form-input ${errors[field] ? 'border-red-400 bg-red-50' : ''}`}
                placeholder={placeholder}
                value={formData[field]}
                onChange={(e) => handleChange(field, e.target.value)}
                step={step}
                disabled={isLoading}
            />
            {errors[field] && <p className="text-xs text-red-500 mt-1">{errors[field]}</p>}
        </div>
    );

    return (
        <form onSubmit={handleSubmit} className="animate-fade-in-up">
            <div className="glass-card p-8">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <h2 className="text-xl font-bold text-gray-800 mb-1">Patient Information</h2>
                    <p className="text-sm text-gray-500">Enter medical details for AI-powered diabetes risk assessment</p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                    {renderSelect('gender', 'Gender', GENDER_OPTIONS, '👤')}
                    {renderInput('age', 'Age (years)', '🎂', 'e.g. 45', '1')}
                    {renderSelect('hypertension', 'Hypertension', BINARY_OPTIONS, '💓')}
                    {renderSelect('heart_disease', 'Heart Disease', BINARY_OPTIONS, '❤️')}
                    {renderSelect('smoking_history', 'Smoking History', SMOKING_OPTIONS, '🚬')}
                    {renderInput('bmi', 'BMI', '⚖️', 'e.g. 27.5', '0.01')}
                    {renderInput('HbA1c_level', 'HbA1c Level (%)', '🔬', 'e.g. 6.5', '0.1')}
                    {renderInput('blood_glucose_level', 'Blood Glucose (mg/dL)', '🩸', 'e.g. 140', '1')}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="btn-primary"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <svg className="w-5 h-5" style={{ animation: 'spin 0.8s linear infinite' }} fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                            </svg>
                            Processing…
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                            </svg>
                            Predict Diabetes Risk
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};

export default PredictionForm;
