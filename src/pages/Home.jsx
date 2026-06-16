import { Link } from 'react-router-dom';
import SphereAnimation from '../components/SphereAnimation';
import ResearchPillars from '../components/ResearchPillars';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <div className="bg-white text-slate-900">
      {/* Hero Section */}
      <header id="home" className="pt-40 pb-12 text-black overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 h-full flex flex-col justify-between">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-purple-600 text-xs font-bold mb-6 uppercase tracking-widest">
                Distributed Computing meets Machine Learning
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                Foundational Research in <span className="text-purple-600">Distributed AI.</span>
              </h1>
              <p className="text-slate-400 text-lg mb-8 max-w-lg leading-relaxed">
                The Distributed Computing & Learning Lab (DCLL) at IIIT-Delhi architects how machine learning scales
                with distributed and decentralized ecosystems. Our research focuses on scalable distributed algorithms
                for training large models, privacy-preserving federated learning, and high-concurrency learned data
                structures to drive the next generation of AI innovation.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/research"
                  className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl font-bold transition shadow-lg shadow-purple-600/20 text-white"
                >
                  Our Research
                </Link>
                <Link
                  to="/publications"
                  className="border border-slate-700 hover:bg-slate-800 px-8 py-4 rounded-xl font-bold transition hover:text-white"
                >
                  View Papers
                </Link>
              </div>
            </div>

            <div className="hidden md:block">
              <SphereAnimation />
            </div>
          </div>

          <div className="mb-10 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
            <div className="flex items-center justify-center md:justify-start gap-3 w-full md:w-auto text-center md:text-left">
              <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0"></span>
              <p className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-widest leading-relaxed">
                Proudly collaborating on India's First Sovereign AI Initiative
              </p>
            </div>

            <div className="flex items-center gap-4 group cursor-pointer">
              <span className="text-xs font-bold text-slate-400 group-hover:text-purple-600 transition">with</span>
              <a href="https://bharatgen.com/">
                <img
                  src="https://bharatgen.com/wp-content/uploads/2025/04/BharatGen-Logo-2-scaled.png"
                  alt="BharatGen Logo"
                  className="h-10 transition duration-300"
                />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 -mt-12">
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-slate-900">₹ 1 Cr+</p>
            <p className="text-slate-500 text-xs font-bold uppercase mt-1">Funding</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-900">5+</p>
            <p className="text-slate-500 text-xs font-bold uppercase mt-1">Active Projects</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-900">10+</p>
            <p className="text-slate-500 text-xs font-bold uppercase mt-1">Researchers</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-900">100%</p>
            <p className="text-slate-500 text-xs font-bold uppercase mt-1">Open Science</p>
          </div>
        </div>
      </section>

      {/* Research Pillars */}
      <ResearchPillars />

      {/* CTA Section */}
      <section className="py-24 bg-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <h2 className="text-3xl font-bold max-w-xl">
            Interested in Distributed ML? We're looking for motivated PhD students.
          </h2>
          <a
            href="#contact"
            className="bg-white text-purple-600 px-10 py-4 rounded-full font-bold hover:shadow-2xl transition"
          >
            Apply Now
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />
    </div>
  );
}
