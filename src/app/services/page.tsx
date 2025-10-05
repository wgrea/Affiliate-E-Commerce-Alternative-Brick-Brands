// src/app/services/page.tsx
import Link from 'next/link';

export default function Services() {
  const services = [
    {
      title: "Explore Our Exclusive Fashion Collections",
      description: "Curated styles just for you.",
      icon: "🎨",
      link: "/shop",
      linkText: "Shop Now"
    },
    {
      title: "Professional Web Design Services Tailored for You",
      description: "Make your mark online effortlessly.",
      icon: "💻",
      link: "/contact",
      linkText: "Get Quote"
    },
    {
      title: "Comprehensive E-Commerce Solutions for Your Needs",
      description: "Launch your store with ease.",
      icon: "🛒",
      link: "/contact",
      linkText: "Learn More"
    },
    {
      title: "Expert UI/UX Consulting Services",
      description: "Elevate user experience today.",
      icon: "🎯",
      link: "/contact",
      linkText: "Consult Now"
    },
    {
      title: "Boost Your Income with Affiliate Marketing",
      description: "Turn clicks into cash!",
      icon: "💰",
      link: "/affiliate",
      linkText: "Join Program"
    },
    {
      title: "Optimize Your Website for Maximum Performance",
      description: "Speed is key!",
      icon: "⚡",
      link: "/contact",
      linkText: "Optimize Now"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Fashion Meets Technology
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Innovative Fashion Solutions
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>
              <Link 
                href={service.link}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
              >
                {service.linkText}
              </Link>
            </div>
          ))}
        </div>

        {/* Image Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <span className="text-gray-500 text-center">
                  Woman in casual beige outfit and black hat<br />
                  leaning against sunlit wall outdoors
                </span>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Style Meets Substance
              </h2>
              <p className="text-gray-600 mb-6">
                Discover the perfect blend of fashion innovation and technical excellence. 
                {"Whether you're looking for curated fashion collections or professional web "}
                services, we bring together style and technology to create exceptional experiences.
              </p>
              <div className="flex space-x-4">
                <Link 
                  href="/shop"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Browse Fashion
                </Link>
                <Link 
                  href="/contact"
                  className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            {"Whether you're looking for stylish apparel or professional web services,"} 
            {"we're here to help you succeed."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/shop"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Shop Our Collection
            </Link>
            <Link 
              href="/contact"
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}