import { Outlet } from 'react-router-dom';
import { AnimatedGradientBackground } from "../components";

/**
 * Authentication Layout
 * Layout for login, signup, forgot password, etc.
 * Enhanced with new animated background features
 */
export const AuthLayout = () => {
    return (
        <div className="min-h-screen flex">
            <AnimatedGradientBackground
                theme="roseCream"
                intensity="high"
                showBubbles={true}
                showGradientOverlays={true}
                showParticles={true}
                showWaves={true}
                showMorphingShapes={true}
                bubbleCount="medium"
                animationSpeed="normal"
                particleCount={75}
                particleColors={["white", "purple", "bl"]}
                waveCount={4}
                enableGlow={true}
                enablePerspective={false}
                interactiveMode={true}
                className="w-full"
            >
                <Outlet />
            </AnimatedGradientBackground>
        </div>
    );
};

export default AuthLayout;
