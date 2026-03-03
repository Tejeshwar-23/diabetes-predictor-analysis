/**
 * ResultCard Component
 * Displays prediction result with probability bar and status indicator
 * Green = Not Diabetic, Red = Diabetic
 */

const ResultCard = ({ prediction, probability, onReset }) => {
    const isDiabetic = prediction === 'Diabetic';
    const confidencePercent = (probability * 100).toFixed(1);

    return (
        <div className="animate-slide-in">
            <div className={`glass-card p-8 ${isDiabetic ? 'ring-2 ring-red-400/50' : 'ring-2 ring-green-400/50'}`}>
                {/* Header */}
                <div className="text-center mb-6">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${isDiabetic
                            ? 'bg-red-50 text-red-500'
                            : 'bg-green-50 text-green-500'
                        }`}>
                        {isDiabetic ? (
                            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        ) : (
                            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        )}
                    </div>

                    <h3 className="text-2xl font-bold text-gray-800 mb-1">
                        Prediction Result
                    </h3>
                    <div className={`inline-block px-5 py-2 rounded-full text-lg font-bold ${isDiabetic
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                        {prediction}
                    </div>
                </div>

                {/* Probability Bar */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                            Diabetes Risk
                        </span>
                        <span className={`text-xl font-bold ${isDiabetic ? 'text-red-600' : 'text-green-600'}`}>
                            {confidencePercent}%
                        </span>
                    </div>
                    <div className="probability-bar-bg">
                        <div
                            className="probability-bar-fill"
                            style={{
                                width: `${confidencePercent}%`,
                                background: isDiabetic
                                    ? 'linear-gradient(90deg, #fca5a5, #ef4444)'
                                    : 'linear-gradient(90deg, #86efac, #22c55e)',
                            }}
                        ></div>
                    </div>
                    <p className="text-xs text-gray-400 mt-2 text-center">
                        {isDiabetic
                            ? 'High risk detected. Please consult a healthcare professional.'
                            : 'Low risk detected. Continue maintaining a healthy lifestyle.'}
                    </p>
                </div>

                {/* Confidence Breakdown */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <p className="text-xs text-gray-500 font-medium uppercase">Positive</p>
                        <p className={`text-lg font-bold ${isDiabetic ? 'text-red-600' : 'text-gray-600'}`}>
                            {confidencePercent}%
                        </p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <p className="text-xs text-gray-500 font-medium uppercase">Negative</p>
                        <p className={`text-lg font-bold ${!isDiabetic ? 'text-green-600' : 'text-gray-600'}`}>
                            {(100 - probability * 100).toFixed(1)}%
                        </p>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-6">
                    <p className="text-xs text-amber-700 text-center">
                        ⚠️ This is an AI-based prediction for educational purposes only.
                        Always consult a qualified medical professional for clinical decisions.
                    </p>
                </div>

                {/* New Prediction Button */}
                <button
                    onClick={onReset}
                    className="btn-primary"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    New Prediction
                </button>
            </div>
        </div>
    );
};

export default ResultCard;
