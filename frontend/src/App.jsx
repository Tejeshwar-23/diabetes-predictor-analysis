/**
 * App Component — Diabetes AI Prediction System
 * Main application shell: Header, PredictionForm, LoadingSpinner, ResultCard
 */

import { useState } from 'react';
import Header from './components/Header';
import PredictionForm from './components/PredictionForm';
import ResultCard from './components/ResultCard';
import LoadingSpinner from './components/LoadingSpinner';
import { predictDiabetes } from './api';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);       // { prediction, probability }
  const [error, setError] = useState(null);

  /**
   * Handle form submission — call the FastAPI backend /predict endpoint
   */
  const handlePredict = async (formData) => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const data = await predictDiabetes(formData);
      setResult(data);
    } catch (err) {
      console.error('Prediction failed:', err);
      setError(
        err.response?.data?.detail ||
        'Failed to connect to the prediction API. Make sure the backend is running.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Reset to form view
   */
  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 flex items-start justify-center px-4 py-6 md:py-10">
        <div className="w-full max-w-xl">
          {/* Error Alert */}
          {error && (
            <div className="mb-6 glass-card p-5 ring-2 ring-red-400/50 animate-fade-in">
              <div className="flex items-start gap-3">
                <span className="text-red-500 text-xl flex-shrink-0">⚠️</span>
                <div>
                  <h4 className="font-semibold text-red-700 mb-1">Prediction Error</h4>
                  <p className="text-sm text-red-600">{error}</p>
                </div>
                <button
                  onClick={() => setError(null)}
                  className="ml-auto text-gray-400 hover:text-gray-600 text-lg flex-shrink-0"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {/* Show loading spinner during prediction */}
          {isLoading && (
            <div className="glass-card p-8">
              <LoadingSpinner />
            </div>
          )}

          {/* Show result card after prediction */}
          {!isLoading && result && (
            <ResultCard
              prediction={result.prediction}
              probability={result.probability}
              onReset={handleReset}
            />
          )}

          {/* Show form when not loading and no result */}
          {!isLoading && !result && (
            <PredictionForm onSubmit={handlePredict} isLoading={isLoading} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 text-center">
        <p className="text-xs text-white/50">
          © 2026 DiabetesAI — Powered by TensorFlow Neural Network | Mini Project
        </p>
      </footer>
    </div>
  );
}

export default App;
