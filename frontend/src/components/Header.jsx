/**
 * Header Component
 * Healthcare-themed header with logo, title, and status indicator
 */

const Header = () => {
    return (
        <header className="w-full py-6 px-4">
            <div className="max-w-5xl mx-auto flex items-center justify-between">
                {/* Logo + Title */}
                <div className="flex items-center gap-4">
                    {/* Medical AI Icon */}
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg">
                        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                            Diabetes<span className="text-cyan-200">AI</span>
                        </h1>
                        <p className="text-xs md:text-sm text-white/70 font-medium tracking-wide">
                            Neural Network Prediction System
                        </p>
                    </div>
                </div>

                {/* Status Badge */}
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"></span>
                    <span className="text-sm text-white/90 font-medium">Model Active</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
