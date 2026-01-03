'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-blue-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Dr. Muddu Surendra Nehru
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-4">
              Metabolic Remission Program
            </p>
          </div>
          <span className="inline-block bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6">
            Remission in 90 Days!
          </span>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 to-blue-700 bg-clip-text text-transparent mb-8 leading-tight">
            Achieve Metabolic Remission in 90 Days — Not Just Manage It
          </h1>
          <div className="max-w-2xl mx-auto mb-16">
            <p className="text-xl text-gray-700 mb-12 leading-relaxed">
              Free Metabolic Self-Analyzer • WhatsApp Support • Gachibowli, Hyderabad
            </p>
            <Link
              href="/google-assessment"
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-6 px-12 rounded-2xl text-xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1"
            >
              Start Free Assessment
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <ul className="space-y-4 text-lg">
              <li className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Personalized Nutrition Plans
              </li>
              <li className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Daily Step & Workout Goals
              </li>
              <li className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Real-time Feedback & Tracking
              </li>
            </ul>
            <ul className="space-y-4 text-lg">
              <li className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Dedicated Health Coaching
              </li>
              <li className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Mental Wellness Support
              </li>
              <li className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Doctor-Led Treatment (MD, 32+ Years)
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="bg-gradient-to-r from-blue-50 to-emerald-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Metabolic Dashboard</h2>
          <p className="text-xl text-gray-600 mb-20 max-w-2xl mx-auto">
            Track your progress in real-time with our intuitive dashboard
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">🏃</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Workout</h3>
              <p className="text-emerald-600 font-semibold text-xl">8,450 steps</p>
            </div>
            <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">🍎</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Nutrition</h3>
              <p className="text-emerald-600 font-semibold text-xl">1,850 kcal</p>
            </div>
            <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">📈</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Progress</h3>
              <p className="text-emerald-600 font-semibold text-xl">Week 3/12</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-t from-emerald-600 to-blue-600">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 opacity-90">Join hundreds achieving metabolic remission</p>
          <Link
            href="/google-assessment"
            className="inline-block bg-white text-emerald-600 font-bold py-6 px-12 rounded-2xl text-xl shadow-2xl hover:shadow-white/50 transition-all duration-300 transform hover:scale-105"
          >
            Begin Free Assessment Now
          </Link>
        </div>
      </section>
    </div>
  );
}
