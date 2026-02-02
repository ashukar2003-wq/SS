
import { useMemo, useState } from 'react';

/**
 * Enhanced Animated Gradient Background Component with advanced animations, floating bubbles, particles, and waves
 * Optimized for performance with customizable themes and effects
 * Features: Dynamic wave animations, morphing shapes, interactive effects, and more
 */
function AnimatedGradientBackground({
    children,
    className = "",
    theme = "ocean", // ocean, sunset, forest, cosmos, aurora, neon, galaxy
    intensity = "medium", // low, medium, high, extreme
    showBubbles = true,
    showGradientOverlays = true,
    showParticles = false,
    showWaves = false, // New wave animation feature
    showMorphingShapes = false, // New morphing shapes feature
    bubbleCount = "auto", // auto, low, medium, high, or number
    customGradient = null, // { from, via, to } for custom colors
    animationSpeed = "normal", // slow, normal, fast, ultra
    particleCount = 50, // Number of particles
    particleColors = ["white", "cyan", "blue", "purple", "pink"], // Customizable particle colors
    waveCount = 3, // Number of wave layers
    enableGlow = true, // Enable glow effects
    enablePerspective = false, // Enable 3D perspective effects
    interactiveMode = false // Enable mouse interaction effects
}) {
    // Theme configurations with enhanced themes
    const themes = {
        ocean: {
            primary: "from-blue-600 via-indigo-700 to-purple-800",
            overlay: "from-cyan-500/20 via-transparent to-purple-500/20",
            accent1: "from-white/10 to-transparent",
            accent2: "from-cyan-400/15 to-transparent",
            accent3: "from-blue-300/20 to-purple-300/10",
            glow: "shadow-cyan-500/50"
        },
        sunset: {
            primary: "from-orange-500 via-red-600 to-pink-700",
            overlay: "from-yellow-400/20 via-transparent to-rose-500/20",
            accent1: "from-white/10 to-transparent",
            accent2: "from-orange-400/15 to-transparent",
            accent3: "from-yellow-300/20 to-pink-300/10",
            glow: "shadow-orange-500/50"
        },
        forest: {
            primary: "from-green-600 via-emerald-700 to-teal-800",
            overlay: "from-lime-400/20 via-transparent to-cyan-500/20",
            accent1: "from-white/10 to-transparent",
            accent2: "from-green-400/15 to-transparent",
            accent3: "from-emerald-300/20 to-teal-300/10",
            glow: "shadow-green-500/50"
        },
        roseCream: {
  // Main background gradient
  primary: "from-[#9C6B63] via-[#C89B94] to-[#F6EFE6]",

  // Soft light overlay (used on cards / glass)
  overlay: "from-[#E6C9C1]/40 via-transparent to-[#F6EFE6]/60",

  // Card sheen / subtle highlight
  accent1: "from-white/50 to-transparent",

  // Rose depth accent (buttons, active states)
  accent2: "from-[#C89B94]/40 to-transparent",

  // Warm glow accent (charts, highlights)
  accent3: "from-[#E6C9C1]/50 to-[#F6EFE6]/30",

  // Shadow glow (very subtle – enterprise safe)
  glow: "shadow-[#C89B94]/30"
},

        aurora: {
            primary: "from-emerald-400 via-cyan-500 to-blue-600",
            overlay: "from-green-300/20 via-transparent to-purple-400/20",
            accent1: "from-white/10 to-transparent",
            accent2: "from-cyan-300/15 to-transparent",
            accent3: "from-emerald-200/20 to-blue-200/10",
            glow: "shadow-emerald-500/50"
        },
        neon: {
            primary: "from-pink-500 via-purple-600 to-indigo-700",
            overlay: "from-fuchsia-400/30 via-transparent to-violet-500/30",
            accent1: "from-white/15 to-transparent",
            accent2: "from-pink-400/20 to-transparent",
            accent3: "from-purple-300/25 to-indigo-300/15",
            glow: "shadow-pink-500/70"
        },
        galaxy: {
            primary: "from-slate-900 via-purple-900 to-slate-900",
            overlay: "from-indigo-500/15 via-transparent to-purple-500/15",
            accent1: "from-white/8 to-transparent",
            accent2: "from-indigo-400/12 to-transparent",
            accent3: "from-purple-300/18 to-slate-300/8",
            glow: "shadow-indigo-500/60"
        }
    };

    // Animation speed configurations with ultra speed
    const speedMultipliers = {
        slow: 2,
        normal: 1,
        fast: 0.5,
        ultra: 0.3
    };

    // Enhanced intensity configurations
    const intensityConfigs = {
        low: { opacity: 0.5, blurIntensity: "blur-xl", pulseSpeed: "10s", glowIntensity: "drop-shadow-sm" },
        medium: { opacity: 0.8, blurIntensity: "blur-2xl", pulseSpeed: "7s", glowIntensity: "drop-shadow-md" },
        high: { opacity: 1, blurIntensity: "blur-3xl", pulseSpeed: "5s", glowIntensity: "drop-shadow-lg" },
        extreme: { opacity: 1, blurIntensity: "blur-3xl", pulseSpeed: "3s", glowIntensity: "drop-shadow-2xl" }
    };

    // Mouse interaction state
    const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });


    // Generate bubble configurations based on count setting
    const bubbleConfigs = useMemo(() => {
        const counts = {
            auto: 20,
            low: 12,
            medium: 20,
            high: 30
        };

        const totalBubbles = typeof bubbleCount === 'number' ? bubbleCount : counts[bubbleCount] || counts.auto;
        const speedMult = speedMultipliers[animationSpeed];

        return Array.from({ length: totalBubbles }, (_, i) => ({
            id: i,
            size: Math.random() * 16 + 4, // 4px to 20px
            left: Math.random() * 95 + 2.5, // 2.5% to 97.5%
            duration: (Math.random() * 15 + 8) * speedMult, // 8s to 23s
            delay: Math.random() * 6, // 0s to 6s
            opacity: Math.random() * 0.15 + 0.05, // 0.05 to 0.2
            color: ['white', 'cyan-300', 'blue-200', 'purple-300', 'indigo-200'][Math.floor(Math.random() * 5)],
            animation: ['animate-bubble-float', 'animate-bubble-float-slow', 'animate-bubble-float-medium'][Math.floor(Math.random() * 3)]
        }));
    }, [bubbleCount, animationSpeed]);

    // Generate wave configurations
    const waveConfigs = useMemo(() => {
        const speedMult = speedMultipliers[animationSpeed];

        return Array.from({ length: waveCount }, (_, i) => ({
            id: i,
            height: Math.random() * 20 + 10, // 10% to 30% height
            duration: (15 + i * 5) * speedMult, // Staggered durations
            delay: i * 2, // Staggered delays
            opacity: 0.1 + (i * 0.05), // Increasing opacity
            direction: i % 2 === 0 ? 'animate-wave-left' : 'animate-wave-right'
        }));
    }, [waveCount, animationSpeed]);

    // Generate morphing shape configurations
    const morphingShapeConfigs = useMemo(() => {
        const speedMult = speedMultipliers[animationSpeed];

        return Array.from({ length: 5 }, (_, i) => ({
            id: i,
            size: Math.random() * 100 + 50, // 50px to 150px
            left: Math.random() * 80 + 10, // 10% to 90%
            top: Math.random() * 80 + 10, // 10% to 90%
            duration: (8 + Math.random() * 8) * speedMult, // 8s to 16s
            delay: Math.random() * 4, // 0s to 4s
            morphType: ['animate-morph-blob', 'animate-morph-diamond', 'animate-morph-star'][Math.floor(Math.random() * 3)]
        }));
    }, [animationSpeed]);

    // Generate particle configurations
    const particleConfigs = useMemo(() => {
        const speedMult = speedMultipliers[animationSpeed];

        return Array.from({ length: particleCount }, (_, i) => ({
            id: i,
            size: Math.random() * 4 + 1, // 1px to 5px
            left: Math.random() * 100, // 0% to 100%
            top: Math.random() * 100, // 0% to 100%
            duration: (Math.random() * 6 + 3) * speedMult, // 3s to 9s
            delay: Math.random() * 5, // 0s to 5s
            color: particleColors[Math.floor(Math.random() * particleColors.length)],
            twinkle: Math.random() > 0.5, // Random twinkling effect
            trail: Math.random() > 0.7 // Random trail effect
        }));
    }, [particleCount, particleColors, animationSpeed]);

    // Get current theme or use custom gradient
    const currentTheme = customGradient ? {
        primary: `from-${customGradient.from} via-${customGradient.via} to-${customGradient.to}`,
        overlay: themes.ocean.overlay,
        accent1: themes.ocean.accent1,
        accent2: themes.ocean.accent2,
        accent3: themes.ocean.accent3,
        glow: themes.ocean.glow
    } : themes[theme] || themes.ocean;

    const config = intensityConfigs[intensity] || intensityConfigs.medium;
    const speedMult = speedMultipliers[animationSpeed];

    // Interactive transform based on mouse position
    const interactiveTransform = interactiveMode ?
        `perspective(1000px) rotateX(${(mousePosition.y - 50) * 0.1}deg) rotateY(${(mousePosition.x - 50) * 0.1}deg)` :
        'none';

    return (
        <div
            className={`min-h-screen max-h-screen overflow-hidden flex bg-gradient-to-br ${currentTheme.primary} relative ${className} ${enablePerspective ? 'transform-gpu' : ''}`}
            style={{
                transform: interactiveTransform,
                transition: interactiveMode ? 'transform 0.1s ease-out' : 'none'
            }}
        >
            {/* Background Effects Layer */}
            <div className="absolute inset-0">
                {/* Full-screen gradient background */}
                <div
                    className={`absolute inset-0 bg-gradient-to-br ${currentTheme.primary}`}
                    style={{ opacity: config.opacity }}
                ></div>

                {/* Wave animations */}
                {showWaves && (
                    <div className="absolute inset-0 overflow-hidden">
                        {waveConfigs.map(wave => (
                            <div
                                key={wave.id}
                                className={`absolute bottom-0 left-0 w-full bg-gradient-to-r ${currentTheme.accent1} ab-animate-wave-left ab-animate-wave-right`.replace(wave.direction, `ab-${wave.direction}`)}
                                style={{
                                    height: `${wave.height}%`,
                                    opacity: wave.opacity,
                                    animationDuration: `${wave.duration}s`,
                                    animationDelay: `${wave.delay}s`,
                                    clipPath: 'polygon(0 100%, 100% 100%, 100% 0%, 0 50%)'
                                }}
                            ></div>
                        ))}
                    </div>
                )}

                {showGradientOverlays && (
                    <>
                        <div className={`absolute inset-0 bg-gradient-to-tr ${currentTheme.overlay} ${enableGlow ? currentTheme.glow : ''}`}></div>

                        {/* Enhanced animated background elements */}
                        <div
                            className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl ${currentTheme.accent1} rounded-full ${config.blurIntensity} animate-pulse ${enableGlow ? config.glowIntensity : ''}`}
                            style={{
                                animationDuration: `${4 * speedMult}s`,
                                filter: enableGlow ? `drop-shadow(0 0 20px ${currentTheme.glow.split('/')[0]})` : 'none'
                            }}
                        ></div>
                        <div
                            className={`absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr ${currentTheme.accent2} rounded-full ${config.blurIntensity} animate-pulse ${enableGlow ? config.glowIntensity : ''}`}
                            style={{
                                animationDuration: `${6 * speedMult}s`,
                                animationDelay: '2s',
                                filter: enableGlow ? `drop-shadow(0 0 25px ${currentTheme.glow.split('/')[0]})` : 'none'
                            }}
                        ></div>
                        <div
                            className={`absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-r ${currentTheme.accent3} rounded-full blur-2xl animate-pulse`}
                            style={{
                                animationDuration: `${8 * speedMult}s`,
                                animationDelay: '1s',
                                filter: enableGlow ? `drop-shadow(0 0 15px ${currentTheme.glow.split('/')[0]})` : 'none'
                            }}
                        ></div>

                        {/* Enhanced floating orbs */}
                        {(intensity === "high" || intensity === "extreme") && (
                            <>
                                <div
                                    className="absolute top-1/4 right-1/3 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-xl animate-pulse"
                                    style={{ animationDuration: `${10 * speedMult}s`, animationDelay: '3s' }}
                                ></div>
                                <div
                                    className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-gradient-to-tl from-cyan-300/8 to-transparent rounded-full blur-2xl animate-pulse"
                                    style={{ animationDuration: `${12 * speedMult}s`, animationDelay: '1.5s' }}
                                ></div>
                                {intensity === "extreme" && (
                                    <>
                                        <div
                                            className="absolute top-3/4 left-1/2 w-24 h-24 bg-gradient-to-tr from-purple-300/10 to-transparent rounded-full blur-lg animate-ping"
                                            style={{ animationDuration: `${14 * speedMult}s`, animationDelay: '4s' }}
                                        ></div>
                                        <div
                                            className="absolute top-1/6 left-3/4 w-36 h-36 bg-gradient-to-bl from-pink-300/12 to-transparent rounded-full blur-xl animate-pulse"
                                            style={{ animationDuration: `${16 * speedMult}s`, animationDelay: '2.5s' }}
                                        ></div>
                                    </>
                                )}
                            </>
                        )}
                    </>
                )}

                {/* Morphing shapes */}
                {showMorphingShapes && (
                    <div className="absolute inset-0 pointer-events-none">
                        {morphingShapeConfigs.map(shape => (
                            <div
                                key={shape.id}
                                className={`absolute bg-gradient-to-br ${currentTheme.accent1} rounded-full blur-2xl ab-animate-morph-blob ab-animate-morph-diamond ab-animate-morph-star`.replace(shape.morphType, `ab-${shape.morphType}`)}
                                style={{
                                    width: `${shape.size}px`,
                                    height: `${shape.size}px`,
                                    left: `${shape.left}%`,
                                    top: `${shape.top}%`,
                                    animationDuration: `${shape.duration}s`,
                                    animationDelay: `${shape.delay}s`,
                                    opacity: 0.1
                                }}
                            ></div>
                        ))}
                    </div>
                )}

                {showBubbles && (
                    <div className="absolute inset-0 pointer-events-none">
                        {bubbleConfigs.map(bubble => (
                            <div
                                key={bubble.id}
                                className={`absolute rounded-full bg-${bubble.color}/${Math.round(bubble.opacity * 100)} ab-animate-bubble-float ab-animate-bubble-float-slow ab-animate-bubble-float-medium`.replace(bubble.animation, `ab-${bubble.animation}`) + (enableGlow ? ' drop-shadow-sm' : '')}
                                style={{
                                    width: `${bubble.size}px`,
                                    height: `${bubble.size}px`,
                                    left: `${bubble.left}%`,
                                    animationDuration: `${bubble.duration}s`,
                                    animationDelay: `${bubble.delay}s`,
                                    boxShadow: enableGlow ? `0 0 ${bubble.size / 2}px rgba(255,255,255,0.2)` : 'none'
                                }}
                            ></div>
                        ))}
                    </div>
                )}

                {showParticles && (
                    <div className="absolute inset-0 pointer-events-none">
                        {particleConfigs.map(particle => (
                            <div
                                key={particle.id}
                                className={`absolute rounded-full ${particle.twinkle ? 'animate-ping' : 'animate-pulse'}${particle.trail ? ' after:absolute after:w-full after:h-full after:bg-current after:rounded-full after:blur-sm after:opacity-50' : ''}`}
                                style={{
                                    width: `${particle.size}px`,
                                    height: `${particle.size}px`,
                                    left: `${particle.left}%`,
                                    top: `${particle.top}%`,
                                    backgroundColor: particle.color,
                                    animationDuration: `${particle.duration}s`,
                                    animationDelay: `${particle.delay}s`,
                                    boxShadow: enableGlow && particle.twinkle ? `0 0 ${particle.size * 2}px ${particle.color}` : 'none'
                                }}
                            ></div>
                        ))}
                    </div>
                )}

                {/* Interactive light effect */}
                {interactiveMode && (
                    <div
                        className="absolute w-96 h-96 ab-bg-gradient-radial from-white/10 via-white/5 to-transparent rounded-full blur-3xl pointer-events-none transition-all duration-300 ease-out"
                        style={{
                            left: `${mousePosition.x - 12}%`,
                            top: `${mousePosition.y - 12}%`,
                            transform: 'translate(-50%, -50%)'
                        }}
                    ></div>
                )}
            </div>

            {/* Children content with relative positioning to appear above background */}
            {children}
        </div>
    );
}

export default AnimatedGradientBackground;
