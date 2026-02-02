/**
 * Feature Showcase Component for Login Screen
 * Enhanced UI component with modern design patterns
 * Part of the MVVM architecture - reusable auth UI component
 */
export const FeatureShowcase = ({ animate }) => {
    return (
        
        <div className="flex justify-center items-center relative z-10 p-[9.5rem] w-[700px]">
           
            <div style={{ width: '40rem' }} className="text-white z-10 relative">

                {/* Compact Logo section */}
                {/* <div className="mb-6 text-center">
                    <div className="relative group inline-block">
                        <div className="rounded-xl bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-4 shadow-xl ring-2 ring-white/20 group-hover:ring-white/30 transition-all duration-300 transform rotate-3 group-hover:rotate-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <div className="absolute -inset-2 bg-gradient-to-r from-white/20 via-blue-200/15 to-indigo-200/15 rounded-xl blur-lg -z-10 group-hover:from-white/30 group-hover:via-blue-200/25 group-hover:to-indigo-200/25 transition-all duration-300"></div>
                    </div>
                    <h1 className="text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-indigo-100 mt-4 mb-2">StatusGear</h1>
                    <p className="text-base text-white/90 font-medium">Enterprise Resource Planning</p>
                    <div className="h-1 w-8 bg-gradient-to-r from-transparent via-white/60 to-transparent rounded-full mx-auto mt-2"></div>
                </div> */}

                {/* Compact main title */}
                {/* <div className={`transform ${animate ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'} transition-all duration-1000 ease-out text-center mb-6`}>
                    <h2 className="text-2xl font-bold mb-2 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                        Complete Business Solution
                    </h2>
                    <p className="text-base text-white/90 leading-relaxed font-light">
                        Streamline operations across all departments with intelligent automation.
                    </p>
                </div> */}

                {/* Compact feature list */}
                <div className="space-y-3">
                    {/* Feature 1 - Compact */}
                    {/* <div className={`flex items-center group transform ${animate ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'} transition-all duration-1000 ease-out delay-200`}>
                        <div className="rounded-lg bg-gradient-to-br from-white/15 to-white/5 p-2 mr-3 shadow-lg group-hover:shadow-xl group-hover:from-white/20 group-hover:to-white/10 transition-all duration-500 border border-white/20 backdrop-blur-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div className="group-hover:translate-x-2 transition-all duration-500">
                            <h3 className="font-semibold text-base text-white mb-0.5">Unified Workforce</h3>
                            <p className="text-white/85 text-xs">Integrated HR, payroll, and employee management</p>
                        </div>
                    </div> */}

                    {/* Feature 2 - Compact */}
                    {/* <div className={`flex items-center group transform ${animate ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'} transition-all duration-1000 ease-out delay-400`}>
                        <div className="rounded-lg bg-gradient-to-br from-white/15 to-white/5 p-2 mr-3 shadow-lg group-hover:shadow-xl group-hover:from-white/20 group-hover:to-white/10 transition-all duration-500 border border-white/20 backdrop-blur-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <div className="group-hover:translate-x-2 transition-all duration-500">
                            <h3 className="font-semibold text-base text-white mb-0.5">Smart Analytics</h3>
                            <p className="text-white/85 text-xs">Real-time insights across all business operations</p>
                        </div>
                    </div> */}

                    {/* Feature 3 - Compact */}
                    {/* <div className={`flex items-center group transform ${animate ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'} transition-all duration-1000 ease-out delay-600`}>
                        <div className="rounded-lg bg-gradient-to-br from-white/15 to-white/5 p-2 mr-3 shadow-lg group-hover:shadow-xl group-hover:from-white/20 group-hover:to-white/10 transition-all duration-500 border border-white/20 backdrop-blur-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <div className="group-hover:translate-x-2 transition-all duration-500">
                            <h3 className="font-semibold text-base text-white mb-0.5">Enterprise Security</h3>
                            <p className="text-white/85 text-xs">Bank-level security with compliance automation</p>
                        </div>
                    </div> */}
                </div>

                {/* Compact trust badge */}
                {/* <div className={`mt-6 transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} transition-all duration-1000 delay-800`}>
                    <div className="flex items-center">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
                        <div className="mx-3 py-1 px-3 rounded-full bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm border border-white/20 shadow-lg">
                            <p className="text-white/95 text-xs font-semibold tracking-wider uppercase flex items-center gap-1">
                                <svg className="w-3 h-3 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Trusted Enterprise Solution
                            </p>
                        </div>
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default FeatureShowcase;
