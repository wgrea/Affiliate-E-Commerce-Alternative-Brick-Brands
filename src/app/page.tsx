// src/app/page.tsx
// Do not use 'use client';

import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: "Shop | Alternative Brick Brand",
  description: "Discover quality alternative brick building sets at accessible prices. Build your favorite themes without breaking the bank.",
  icons: {
    icon: '/favicon.ico',
  },
  manifest: '/manifest.json',
};

const Home: React.FC = () => {
  return (
    <div className="font-sans min-h-screen bg-gradient-to-br from-gray-50 to-rose-50 dark:from-slate-900 dark:to-rose-950/30">
      <main className="container mx-auto px-4 py-12">
        {/* Logo/Brand Section */}
        <div className="flex justify-center mb-16">
          <div className="w-[220px] h-[48px] bg-gradient-to-r from-rose-500 to-rose-600 rounded-lg flex items-center justify-center text-xl font-bold text-white shadow-lg">
            {"Alternative Brick Brand"}
          </div>
        </div>

        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6 text-slate-800 dark:text-white">
            Build More for <span className="text-rose-600">Less</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10">
            Quality alternative brick sets that let you build the worlds you love without the premium price tag.
          </p>
          
          <div className="flex gap-4 items-center justify-center flex-col sm:flex-row">
            <Link
              className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-rose-500 text-white gap-2 hover:bg-rose-600 font-medium text-lg h-12 px-6 sm:w-auto shadow-md hover:shadow-lg"
              href="/shop"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              Browse Sets
            </Link>
            <a
              className="rounded-full border border-solid border-slate-300 dark:border-slate-600 transition-colors flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-lg h-12 px-6 w-full sm:w-auto"
              href="/about"
            >
              Why Alternative Bricks?
            </a>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="mb-20">
          <h2 className="text-3xl font-semibold mb-12 text-center text-slate-800 dark:text-white">Popular Themes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-rose-500">
              <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slate-800 dark:text-white">Space & Sci-Fi</h3>
              <p className="text-slate-600 dark:text-slate-400">Epic space stations, starships, and futuristic builds at fraction of the cost.</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-rose-500">
              <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slate-800 dark:text-white">Architecture & Cityscapes</h3>
              <p className="text-slate-600 dark:text-slate-400">{"Detailed buildings and modular city sets that won't empty your wallet."}</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-rose-500">
              <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slate-800 dark:text-white">Action & Adventure</h3>
              <p className="text-slate-600 dark:text-slate-400">Heroes, vehicles, and battle scenes from your favorite universes.</p>
            </div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="bg-white dark:bg-slate-800 rounded-2xl p-10 shadow-lg mb-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-6 text-slate-800 dark:text-white">Why Alternative Brick Brands?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
              Building sets should be fun and accessible. Alternative brick brands offer 
              exceptional quality and compatibility at prices that let you build more of what 
              you love. Get large, impressive sets for under $200 instead of $500+.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4">
                <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-medium mb-2 text-slate-800 dark:text-white">Better Value</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">Build more for significantly less money</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-medium mb-2 text-slate-800 dark:text-white">Quality Pieces</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">Compatible bricks that fit perfectly</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="font-medium mb-2 text-slate-800 dark:text-white">Unique Designs</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{"Sets you won't find anywhere else"}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Price Comparison Section */}
        <section className="bg-gradient-to-r from-rose-50 to-orange-50 dark:from-slate-800 dark:to-rose-900/20 rounded-2xl p-10 shadow-lg mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-6 text-slate-800 dark:text-white">
              Build Your Dreams Without the Premium Price
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
              Love building massive, detailed sets? Alternative brick brands deliver the same 
              satisfaction and quality without the eye-watering price tags. {"We're talking 3,000+ piece sets for under $200."}
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              As prices keep climbing, alternative bricks are becoming the smart choice for 
              builders who want more bang for their buck. Same fun, same quality, better value.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <h2 className="text-3xl font-semibold mb-6 text-slate-800 dark:text-white">Ready to Start Building?</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Explore our curated collection of alternative brick sets and discover quality builds at prices that make sense.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-medium rounded-full px-8 py-4 transition-all shadow-md hover:shadow-lg"
          >
            Browse All Sets
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </section>

      </main>
    </div>
  );
};

export default Home;