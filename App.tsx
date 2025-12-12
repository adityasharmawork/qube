import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DisasterVsSolution from './components/DisasterVsSolution';
import FeaturesGrid from './components/FeaturesGrid';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import Dashboard from './components/Dashboard';
import RedirectHandler from './components/RedirectHandler';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key")
}

const LandingPage = () => (
  <>
    <Navbar />
    <main className="flex flex-col gap-24 md:gap-32 pb-20 relative z-10">
      <Hero />
      <DisasterVsSolution />
      <FeaturesGrid />
      <HowItWorks />
    </main>
    <Footer />
  </>
);

const DashboardPage = () => (
  <>
    <Navbar />
    <main className="relative z-10 pb-20">
      <Dashboard />
    </main>
    <Footer />
  </>
);

const App: React.FC = () => {
  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
      <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20 overflow-x-hidden relative">
        {/* Noise Texture Overlay */}
        <div
          className="fixed inset-0 pointer-events-none z-[60] opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        <BrowserRouter>
          <Routes>
            <Route path="/" element={
              <>
                <SignedIn>
                  <Navigate to="/dashboard" replace />
                </SignedIn>
                <SignedOut>
                  <LandingPage />
                </SignedOut>
              </>
            } />

            <Route path="/dashboard" element={
              <>
                <SignedIn>
                  <DashboardPage />
                </SignedIn>
                <SignedOut>
                  <RedirectToSignIn />
                </SignedOut>
              </>
            } />

            <Route path="/r/:shortId" element={<RedirectHandler />} />
          </Routes>
        </BrowserRouter>
      </div>
    </ClerkProvider>
  );
};

export default App;