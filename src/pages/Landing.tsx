import React from 'react';
import { Link } from 'react-router-dom';
import { LogIn, UserPlus } from 'lucide-react';
import heroBackground from '../../hero-background.jpg';

const Landing: React.FC = () => {
  return (
    <main className="relative min-h-screen">
      {/* Hero background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
        aria-hidden="true"
      />
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-blue-900/20 to-blue-900/40" aria-hidden="true" />

      {/* Content */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white drop-shadow">
            Navigate Your Career
            <span className="block text-emerald-300">With AI Precision</span>
          </h1>
          <p className="mt-6 text-lg md:text-2xl text-white/90 max-w-3xl mx-auto">
            The application analyzes your skills, predicts future opportunities, and provides personalized guidance to help you build the career of tomorrow.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-white/90 text-blue-700 font-semibold shadow-lg shadow-blue-900/20 ring-1 ring-white/50 hover:bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-300 transition-transform duration-200 hover:-translate-y-0.5"
              aria-label="Log in to your account"
            >
              <LogIn className="h-5 w-5" />
              <span>Log In</span>
            </Link>
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-900/30 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-300 transition-transform duration-200 hover:-translate-y-0.5"
              aria-label="Create a new account"
            >
              <UserPlus className="h-5 w-5" />
              <span>Sign Up</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
