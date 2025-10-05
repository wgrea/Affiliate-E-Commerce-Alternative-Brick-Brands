// src/app/contact/page.tsx
'use client';

import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      let data;
      try {
        data = await res.json();
        console.log('Server response:', data);
      } catch (jsonErr) {
        console.error('Failed to parse JSON:', jsonErr);
      }

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-red-50 dark:from-slate-900 dark:to-red-950 py-16">
      <main className="max-w-2xl mx-auto px-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 md:p-12">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6 text-slate-800 dark:text-white">Get in Touch</h1>
            <div className="w-24 h-2 bg-gradient-to-r from-red-600 to-red-700 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              {"Questions about alternative brick sets? Want to suggest a theme? I'd love to hear from you."}
            </p>
          </div>

          {/* Contact Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block font-medium mb-2 text-slate-700 dark:text-slate-300">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-slate-300 dark:border-slate-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block font-medium mb-2 text-slate-700 dark:text-slate-300">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-slate-300 dark:border-slate-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200" 
                placeholder="your.email@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="subject" className="block font-medium mb-2 text-slate-700 dark:text-slate-300">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                value={formData.subject}
                onChange={handleChange}
                className="w-full border border-slate-300 dark:border-slate-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200" 
                placeholder="What is this regarding?"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block font-medium mb-2 text-slate-700 dark:text-slate-300">Message</label>
              <textarea 
                id="message" 
                name="message" 
                value={formData.message}
                onChange={handleChange}
                rows={5} 
                className="w-full border border-slate-300 dark:border-slate-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200" 
                placeholder="Type your message here..."
              />
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white font-medium rounded-lg py-3 px-6 hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg"
            >
              Send Message
            </button>
          </form>

          {/* Additional Info */}
          <section className="mt-12 p-6 bg-red-50 dark:bg-red-900/20 rounded-xl border-l-4 border-red-600">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-slate-600 dark:text-slate-300">
                <p className="mb-2">
                  I typically respond within 24 hours. Feel free to ask about:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Specific set recommendations</li>
                  <li>Brand comparisons and quality questions</li>
                  <li>Where to find certain themes</li>
                  <li>General alternative brick advice</li>
                </ul>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default Contact;