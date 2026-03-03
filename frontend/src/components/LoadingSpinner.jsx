/**
 * LoadingSpinner Component
 * Animated loading indicator shown during prediction
 */

const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center py-10 animate-fade-in">
            {/* Spinner */}
            <div className="relative w-16 h-16 mb-5">
                <div
                    className="absolute inset-0 rounded-full border-4 border-cyan-100"
                ></div>
                <div
                    className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-500 border-r-cyan-500"
                    style={{ animation: 'spin 0.8s linear infinite' }}
                ></div>
                {/* Inner pulse */}
                <div className="absolute inset-3 rounded-full bg-cyan-500/10 animate-pulse"></div>
            </div>

            {/* Text */}
            <p className="text-base font-semibold text-gray-700">Analyzing Patient Data…</p>
            <p className="text-sm text-gray-400 mt-1">Neural network processing</p>
        </div>
    );
};

export default LoadingSpinner;
