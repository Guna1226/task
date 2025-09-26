import React, { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b">
        {/* Logo */}
        <div className="text-xl font-bold flex items-center space-x-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            fill="none"
            stroke="blue"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-layers"
          >
            <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
            <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
            <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
          </svg>
          <span>Innovatech</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-600">
            Home
          </a>
          <a href="#" className="hover:text-blue-600">
            Services
          </a>
          <a href="#" className="hover:text-blue-600">
            About
          </a>
          <a href="#" className="hover:text-blue-600">
            Contact
          </a>
        </nav>

        {/* Button */}
        <button className="hidden md:block bg-blue-600 text-white font-medium rounded px-4 py-2 hover:bg-blue-700 transition">
          Get Started
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded border text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 py-4 space-y-2 bg-gray-50 border-b">
          <a href="#" className="block hover:text-blue-600">
            Home
          </a>
          <a href="#" className="block hover:text-blue-600">
            Services
          </a>
          <a href="#" className="block hover:text-blue-600">
            About
          </a>
          <a href="#" className="block hover:text-blue-600">
            Contact
          </a>
          <button className="mt-2 w-full bg-blue-600 text-white font-medium rounded px-4 py-2 hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      )}

      {/* Hero Section */}
      <section
        className="relative h-[420px] sm:h-[480px] md:h-[540px] flex flex-col justify-center items-center px-4 text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=1470&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative max-w-3xl space-y-3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
            Empowering Businesses with Innovative Technology
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-light max-w-lg mx-auto drop-shadow-md">
            We deliver cutting-edge solutions tailored to your unique needs,
            driving growth and efficiency.
          </p>
          <button className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold transition">
            Explore Our Services
          </button>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gray-50 py-16 px-6 max-w-8xl mx-auto">
        <h2 className="text-2xl font-semibold text-center mb-10">
          Our Core Values
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Innovation */}
          <div className="bg-white rounded-xl shadow-lg">
            <div className="h-32 w-full rounded mb-4 overflow-hidden">
              <img
                src="/innovation.jpg"
                alt="Innovation"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-semibold mb-2 ml-4">Innovation</h3>
            <p className="text-gray-600 text-sm ml-4 mr-4 mb-4">
              We constantly explore new technologies and approaches to deliver
              groundbreaking solutions.
            </p>
          </div>

          {/* Client-Centric */}
          <div className="bg-white rounded-xl shadow-lg">
            <div className="h-32 w-full rounded mb-4 overflow-hidden">
              <img
                src="/cus.jpg"
                alt="Client-Centric"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-semibold mb-2 ml-4">Client-Centric</h3>
            <p className="text-gray-600 text-sm ml-4 mr-4 mb-4">
              Your success is our priority. We work closely with you to
              understand your goals and deliver tailored solutions.
            </p>
          </div>

          {/* Excellence */}
          <div className="bg-white rounded-xl shadow-lg">
            <div className="h-32 w-full rounded mb-4 overflow-hidden">
              <img
                src="/excellence.jpeg"
                alt="Excellence"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-semibold mb-2 ml-4">Excellence</h3>
            <p className="text-gray-600 text-sm ml-4 mr-4 mb-4">
              We are committed to delivering high-quality services and solutions
              that exceed expectations.
            </p>
          </div>
        </div>
      </section>

        {/* How It Works */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-center text-2xl font-semibold mb-10">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 text-center gap-8">
          <div>
            <div className="inline-flex items-center justify-center text-white rounded-full bg-blue-600 w-12 h-12 mb-3">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M13 16h-1v-4h-1"></path>
                <circle cx="12" cy="12" r="10"></circle>
              </svg>
            </div>
            <h3 className="font-semibold mb-1">1. Discovery</h3>
            <p className="text-sm text-gray-600">
              We start by understanding your vision, goals, and challenges.
            </p>
          </div>

          <div>
            <div className="inline-flex items-center justify-center text-white rounded-full bg-blue-600 w-12 h-12 mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-telescope-icon lucide-telescope"><path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/></svg>
            </div>
            <h3 className="font-semibold mb-1">2. Design & Develop</h3>
            <p className="text-sm text-gray-600">
              We craft a bespoke solution, focusing on user experience and robust
              architecture.
            </p>
          </div>

          <div>
            <div className="inline-flex items-center justify-center text-white rounded-full bg-blue-600 w-12 h-12 mb-3">
             <svg 
             xmlns="http://www.w3.org/2000/svg" 
             width="24" 
             height="24" 
             viewBox="0 0 24 24" 
             fill="none" 
             stroke="currentColor" 
             stroke-width="2" 
             stroke-linecap="round" 
             stroke-linejoin="round" 
             class="lucide lucide-rocket-icon lucide-rocket"
             >
              <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
              <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
              <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
            </svg>
            </div>
            <h3 className="font-semibold mb-1">3. Deploy & Scale</h3>
            <p className="text-sm text-gray-600">
              We launch your project and provide ongoing support for continuous
              growth.
            </p>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="bg-gray-50 py-16 px-6 max-w-8xl mx-auto">
        <h2 className="text-center text-2xl font-semibold mb-10">Latest Blog Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <article className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold mb-2">The Future of AI in Business</h3>
            <p className="text-gray-600 text-sm">
              Discover how artificial intelligence is reshaping industries and what
              it means for your business.
            </p>
          </article>

          <article className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold mb-2">10 Tips for a Secure Digital Transformation</h3>
            <p className="text-gray-600 text-sm">
              Navigate your digital journey with confidence by implementing these essential
              security practices.
            </p>
          </article>

          <article className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold mb-2">The Power of Cloud Computing for Small Businesses</h3>
            <p className="text-gray-600 text-sm">
              Learn how leveraging the cloud can provide small businesses with a competitive
              edge.
            </p>
          </article>
        </div>
      </section>

      {/* Footer */}
    <footer className="max-w-8xl mx-auto px-6 py-6 border-t flex flex-col md:flex-row items-center md:justify-between text-sm text-gray-500 space-y-2 md:space-y-0">
  <p>© 2024 Innovatech Solutions. All rights reserved.</p>
  <div className="flex flex-col md:flex-row md:space-x-6 space-y-1 md:space-y-0 items-center">
    <a href="#" className="hover:text-gray-700">
      Privacy Policy
    </a>
    <a href="#" className="hover:text-gray-700">
      Terms of Service
    </a>
  </div>
</footer>
    </div>
  );
}

export default App;
