// src/app/about/page.tsx
import React from 'react';
import Link from 'next/link';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-rose-50 dark:from-slate-900 dark:to-rose-950/30 py-16">
      <main className="max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 md:p-12">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6 text-slate-800 dark:text-white">About Alternative Brick Brand</h1>
            <div className="w-24 h-2 bg-gradient-to-r from-rose-500 to-rose-600 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Building dreams, one brick at a time — without the premium price tag.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Story Section */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-rose-100 dark:bg-rose-900/30 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">My Story</h2>
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                {"I've always loved building sets — the satisfaction of watching something take shape piece by piece, the creativity of bringing worlds to life on my shelf. But as LEGO prices continued to climb, I found myself priced out of the hobby I loved."}
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                {"That's when I discovered alternative brick brands. Same quality, same compatibility, and massive sets for under $200 that would have cost $500+ elsewhere. I was hooked."}
              </p>
            </section>

            {/* Mission Section */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-rose-100 dark:bg-rose-900/30 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">Why This Site Exists</h2>
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                {"I created this site to help fellow builders discover the world of alternative bricks. Not everyone knows these brands exist, and many assume LEGO is their only option."}
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                {"Building should be accessible. Whether it's a massive space station or your favorite movie scene, you shouldn't have to choose between your passion and your budget."}
              </p>
            </section>
          </div>

          {/* Why Alternative Bricks Section */}
          <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-semibold mb-6 text-slate-800 dark:text-white">Why I Prefer Alternative Bricks</h2>
            <div className="bg-gradient-to-r from-rose-50 to-orange-50 dark:from-slate-700/50 dark:to-rose-900/20 rounded-xl p-8 mb-8">
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                {"Don't get me wrong — LEGO makes incredible sets. But as prices continue rising year after year, "}
                {"alternative brick brands have become my go-to choice. Here's why:"}
              </p>
              <ul className="space-y-4 text-lg text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-rose-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span><strong>Value:</strong> Build 3,000+ piece sets for under $200 — sets that would cost $500+ from LEGO</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-rose-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span><strong>Unique themes:</strong> {"Find sets based on shows, movies, and themes LEGO doesn't produce"}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-rose-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span><strong>Quality:</strong> Modern alternative brick brands use high-quality plastic with excellent clutch power</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-rose-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span><strong>Compatibility:</strong> All pieces work perfectly with your existing LEGO collection</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Values Section */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold text-center mb-12 text-slate-800 dark:text-white">What I Look For</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2 text-slate-800 dark:text-white">Brick Quality</h3>
                <p className="text-slate-600 dark:text-slate-400">Sets with tight clutch, vibrant colors, and pieces that hold together</p>
              </div>
              
              <div className="text-center p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2 text-slate-800 dark:text-white">Value for Money</h3>
                <p className="text-slate-600 dark:text-slate-400">{"Impressive piece counts at prices that don't break the bank"}</p>
              </div>
              
              <div className="text-center p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2 text-slate-800 dark:text-white">Cool Designs</h3>
                <p className="text-slate-600 dark:text-slate-400">Sets that look amazing on display and are fun to build</p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-16 text-center">
            <h2 className="text-2xl font-semibold mb-6 text-slate-800 dark:text-white">Ready to Build More for Less?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
              Browse my curated collection of alternative brick sets and start building the worlds you love.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-medium rounded-full px-8 py-3 transition-all shadow-md hover:shadow-lg"
            >
              Explore the Shop
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
};

export default About;