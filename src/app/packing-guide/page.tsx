// src/app/packing-guide/page.tsx
import Link from 'next/link';

export default function PackingGuide() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">
            Tired of Lugging a Heavy Suitcase?
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            {"Here's How to Pack Light and Travel Smarter."}
          </p>
        </div>

        {/* Essential Gear Checklist */}
        <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
            <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3">1</span>
            Essential Gear Checklist
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-4">The Basics</h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Backpack (35-45L): The sweet spot for carry-on size</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Lightweight clothing (2–3 outfits)</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Travel-sized toiletries</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Universal adapter</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Compact tech (phone, charger, earbuds)</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Reusable water bottle</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Travel documents (passport, insurance, cards)</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-4">Digital Nomad Essentials</h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Laptop or tablet</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>VPN subscription</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Cloud storage access</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Noise-canceling headphones</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Portable hotspot or SIM card</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Power bank</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Minimalist workspace setup tips</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Destination-Specific Tips */}
        <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
            <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3">2</span>
            Destination-Specific Packing Tips
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2">Europe</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">Layers for changing weather</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2">Southeast Asia</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">Lightweight, breathable fabrics</p>
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2">South America</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">Hiking gear and bug spray</p>
            </div>
          </div>
        </section>

        {/* Jumpsuits Section */}
        <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">
            {"The Ultimate Minimalist Outfit: Why Jumpsuits Are a One-Bag Traveler's Secret Weapon"}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👚</span>
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2">More Than One Outfit</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Jumpsuits are the ultimate chameleon, giving you more options without adding bulk.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2">Streamline Your Packing</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Lightweight, wrinkle-resistant fabrics mean you can roll and go.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2">All-In-One Solution</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                A simple, single item that makes getting ready effortless anywhere.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
            <p className="text-slate-800 dark:text-white">
              <strong>Affiliate Gear Picks:</strong> {"We've tested dozens of products—these are our top picks for minimalist travelers. Each item is vetted for quality, weight, and versatility."}
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Ready to Travel Smarter?</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
            Explore Our Gear Picks and Travel Guides
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Shop Travel Gear
            </Link>
            <Link
              href="/blog"
              className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Read Travel Guides
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}