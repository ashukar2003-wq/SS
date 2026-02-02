import { Outlet } from 'react-router-dom';
import { AnimatedGradientBackground } from '../components/ui';

/**
 * Public Layout
 * Simple layout for public pages (landing, about, contact, etc.)
 */
export const PublicLayout = () => {
    return (
        <AnimatedGradientBackground theme="ocean" intensity="medium" showBubbles={true} showGradientOverlays={true}>
            <main className="flex-1 flex flex-col justify-center items-center py-8 min-h-screen">
                <Outlet />
            </main>
        </AnimatedGradientBackground>
    );
};

export default PublicLayout;
