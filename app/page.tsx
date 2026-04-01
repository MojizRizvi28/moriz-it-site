"use client";

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

// 1. Logo Component
const Logo = () => (
  <div className="flex items-center gap-2 group cursor-pointer text-left">
    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-black text-white text-xl transform group-hover:rotate-12 transition-transform">
      M
    </div>
    <div className="flex flex-col leading-none">
      <span className="text-xl font-black tracking-tighter text-white">
        MORIZ<span className="text-blue-500">IT</span>
      </span>
      <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
        Solutions
      </span>
    </div>
  </div>
);

interface ServiceCardProps {
  title: string;
  desc: string;
  icon: string;
}

const ServiceCard = ({ title, desc, icon }: ServiceCardProps) => (
  <div className="p-8 bg-slate-900 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all group">
    <div className="text-4xl mb-4">{icon}</div>
    <h4 className="text-xl font-bold mb-3 group-hover:text-blue-400">{title}</h4>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

// 3. Audit Form Component with EmailJS Integration
const AuditForm = () => {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState('');

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Sending...');

    // Your provided credentials
    const SERVICE_ID = 'service_4t1exah';
    const TEMPLATE_ID = 'template_5q8zclf';
    const PUBLIC_KEY = '_waYap4ZW5_hqUzNP';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current!, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          setStatus('SUCCESS! We will contact you soon.');
          form.current!.reset();
          setTimeout(() => setStatus(''), 5000); // Clear message after 5s
      }, (error) => {
          console.log(error.text);
          setStatus('FAILED... Please try again later.');
      });
  };

  return (
    <section id="contact" className="py-20 bg-slate-900">
      <div className="max-w-4xl mx-auto px-6 bg-blue-600 rounded-3xl p-10 md:p-16 shadow-2xl">
        <div className="text-center mb-10 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get a Free Digital Audit
          </h2>
          <p className="text-blue-100">
            Enter your details below. We’ll analyze your current website and Meta Ads 
            strategy and send you a custom growth plan within 24 hours.
          </p>
        </div>

        <form ref={form} onSubmit={sendEmail} className="grid md:grid-cols-2 gap-6">
          <input 
            name="from_name" // Variable in your EmailJS template
            type="text" 
            placeholder="Your Name" 
            className="p-4 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required 
          />
          <input 
            name="reply_to" // Variable in your EmailJS template
            type="email" 
            placeholder="Work Email" 
            className="p-4 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required 
          />
          <input 
            name="website_url" // Variable in your EmailJS template
            type="text" 
            placeholder="Website URL (e.g. www.yourbrand.com)" 
            className="p-4 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-300 md:col-span-2"
          />
          <textarea 
            name="message" // Variable in your EmailJS template
            placeholder="Tell us about your goals..." 
            className="p-4 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-300 md:col-span-2 h-32"
          ></textarea>
          
          <button 
            type="submit" 
            className="md:col-span-2 bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all uppercase tracking-wider disabled:opacity-50"
            disabled={status === 'Sending...'}
          >
            {status || 'Send My Free Audit'}
          </button>
          
          {status && (
            <p className="md:col-span-2 text-center text-white font-medium mt-4">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

// 4. Main Homepage Component
const Homepage = () => {
  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans scroll-smooth">
      {/* Navbar with Glassmorphism */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Logo />
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#services" className="text-slate-300 hover:text-white transition">Services</a>
            <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full transition shadow-lg shadow-blue-500/20">
              Start a Project
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center text-center pt-24 pb-32 px-4">
        <span className="text-blue-400 font-semibold tracking-widest uppercase text-xs mb-4 border border-blue-400/30 px-3 py-1 rounded-full">
          Digital Growth Agency
        </span>
        <h2 className="text-5xl md:text-7xl font-extrabold max-w-4xl leading-[1.1] tracking-tight">
          We Build Websites <br/> That <span className="text-blue-500">Scale Brands.</span>
        </h2>
        <p className="mt-8 text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
          At Moriz IT Solutions, we blend high-performance Web Development with 
          data-driven Meta Ads to scale your business to the next level.
        </p>
        <div className="mt-10 flex flex-col md:flex-row gap-4">
          <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-xl shadow-blue-600/20">
            Get My Free Audit
          </a>
          <a href="#services" className="border border-slate-700 hover:bg-slate-800 text-white px-8 py-4 rounded-full text-lg font-bold transition">
            View Our Services
          </a>
        </div>
      </header>

      {/* Services Preview */}
      <section id="services" className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">How We Help You Grow</h3>
            <p className="text-slate-400">Tailored solutions for modern digital problems.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              title="Web Development" 
              desc="Custom, lightning-fast sites built with Next.js & Tailwind to ensure maximum conversion."
              icon="🌐"
            />
            <ServiceCard 
              title="Meta Ads" 
              desc="Targeted Facebook & Instagram campaigns that focus on ROI, not just 'likes'."
              icon="📈"
            />
            <ServiceCard 
              title="Digital Strategy" 
              desc="Full-funnel marketing strategies designed to position your brand as a market leader."
              icon="🚀"
            />
          </div>
        </div>
      </section>

      {/* Audit Form Section */}
      <AuditForm />

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Moriz IT Solutions. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Homepage;