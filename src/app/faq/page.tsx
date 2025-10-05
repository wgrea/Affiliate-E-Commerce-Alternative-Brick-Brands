// src/app/faq/page.tsx
import Link from 'next/link';

export default function FAQ() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">
            Learn more about how Pack Light helps you travel smarter and dress better.
          </p>
        </div>

        {/* FAQ Content */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="space-y-8">
            {/* Shipping Policy */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                What is your shipping policy?
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  We offer fast and reliable shipping options to get your orders to you as quickly as possible:
                </p>
                <ul className="list-disc list-inside mt-3 space-y-1 text-gray-600">
                  <li>Standard Shipping: 3-5 business days - $4.99</li>
                  <li>Express Shipping: 2-3 business days - $9.99</li>
                  <li>Free shipping on orders over $50</li>
                  <li>All orders processed within 24 hours during business days</li>
                  <li>International shipping available with varying rates and times</li>
                </ul>
                <p className="text-gray-600 mt-3">
                  {"You'll receive tracking information as soon as your order ships."}
                </p>
              </div>
            </div>

            {/* Return Policy */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                What is your return policy?
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  We want you to be completely satisfied with your purchase:
                </p>
                <ul className="list-disc list-inside mt-3 space-y-1 text-gray-600">
                  <li>30-day return policy from delivery date</li>
                  <li>Items must be unworn, unwashed, and with original tags</li>
                  <li>Initiate returns through our <Link href="/my-account" className="text-blue-600 hover:underline">customer portal</Link></li>
                  <li>Refunds processed within 5-7 business days after we receive your return</li>
                  <li>Sale items are final sale unless defective</li>
                </ul>
              </div>
            </div>

            {/* Care Instructions */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                How do I care for my jumpsuit?
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  Our jumpsuits are designed for easy care while traveling:
                </p>
                <ul className="list-disc list-inside mt-3 space-y-1 text-gray-600">
                  <li>Machine wash cold with similar colors</li>
                  <li>Tumble dry low or hang to dry</li>
                  <li>Low iron if needed (most wrinkles fall out naturally)</li>
                  <li>For travel, roll instead of folding to minimize wrinkles</li>
                  <li>Store folded or on a hanger to maintain shape</li>
                </ul>
              </div>
            </div>

            {/* Sizing */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                What is your sizing like?
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  Our jumpsuits run true to size for most customers. For the perfect fit:
                </p>
                <ul className="list-disc list-inside mt-3 space-y-1 text-gray-600">
                  <li>Refer to our detailed <Link href="/sizing-guide" className="text-blue-600 hover:underline">sizing chart</Link></li>
                  <li>{"Measure your bust, waist, and hips while wearing undergarments similar to what you'll wear with the jumpsuit"}</li>
                  <li>If between sizes, we recommend sizing up for comfort</li>
                  <li>Our customer service team is happy to help with sizing questions</li>
                </ul>
              </div>
            </div>

            {/* Selling Designs */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Can I sell my designs through Pack Light?
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  {"We're working on a creator marketplace—stay tuned! For now, you can apply to be featured in our gear picks."}
                </p>
                <p className="text-gray-600 mt-3">
                  {"If you're a designer interested in collaboration, please email us at "}
                  <a href="mailto:designers@packlight.com" className="text-blue-600 hover:underline ml-1">
                    designers@packlight.com
                  </a> 
                  with your portfolio and concept ideas.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Support */}
        <div className="bg-blue-50 rounded-lg p-6 mt-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-4">
            Our customer service team is here to help you with any other questions you might have.
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}