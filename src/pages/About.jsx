import React from 'react';
import BackButton from '../components/BackButton';

function About() {
  return (
    <div className="container-page py-20 animate-fade-in">
      <div className="mb-12 max-w-4xl mx-auto">
        <BackButton />
      </div>
      <div className="max-w-4xl mx-auto">
        <header className="mb-20 text-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            The Digital <span className="text-gradient">Transparency</span> Platform
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Revolutionizing civil governance through accessible public records and digital accountability.
          </p>
        </header>

        <section className="grid gap-12">
          <div className="card-premium !p-12 !rounded-[3rem] bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px]"></div>
            <h2 className="text-3xl font-bold mb-8">Platform Vision</h2>
            <div className="grid md:grid-cols-2 gap-12 font-medium text-slate-300 leading-relaxed">
              <p>
                Traditionally, marriage notices have been confined to physical boards in registrar offices.
                Our system digitizes these records, ensuring that every citizen has the right to view and
                verify civil intentions regardless of their location.
              </p>
              <p>
                This project serves as a blueprint for next-generation civic platforms, combining high
                security, AI-driven fraud detection, and modern UX to create a more transparent society.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            <div className="card-premium group">
              <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Legal Compliance</h3>
              <p className="text-slate-500 leading-relaxed">
                Built to mirror actual statutory requirements, maintaining the 30-day notice period as mandated by governing bodies.
              </p>
            </div>

            <div className="card-premium group">
              <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Public Information</h3>
              <p className="text-slate-500 leading-relaxed">
                Transparency avoids legal loopholes and protects parties from fraudulent intentions through communal visibility.
              </p>
            </div>
          </div>

          <footer className="text-center pt-12 border-t border-slate-100">
            <p className="text-sm text-slate-400 font-medium">© 2026 CivicTech Foundation • Demo Environment v1.4.2</p>
          </footer>
        </section>
      </div>
    </div>
  );

}

export default About;

