
import React from 'react';
import { RecruitmentForm } from './components/RecruitmentForm';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-amber-500 selection:text-black">
      <main className="relative z-10 container mx-auto px-6 py-20 md:py-32 flex flex-col items-center">
        
        {/* Header Section */}
        <header className="text-center mb-24 max-w-4xl">
          <div className="mb-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-zinc-800"></div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-amber-500 font-bold">Established 2024</span>
            <div className="h-[1px] w-12 bg-zinc-800"></div>
          </div>
          
          <h1 className="text-5xl md:text-8xl serif mb-6 tracking-tight leading-tight font-medium">
            Photographer <br />
            <span className="italic gold-text">Recruitment 2026</span>
          </h1>

          <div className="mb-10 flex flex-col items-center gap-2">
             <span className="text-[10px] md:text-xs uppercase tracking-[0.7em] text-zinc-500 font-semibold">SNAP.SHARE.INSPIRE</span>
          </div>
          
          <p className="text-zinc-400 text-base md:text-lg uppercase tracking-[0.25em] font-light mb-16 max-w-lg mx-auto leading-relaxed">
            Join the University Laboratory Photography Club
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mt-20 border-t border-zinc-900 pt-16">
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-widest text-zinc-100 font-bold">Eligibility</h3>
              <p className="text-zinc-500 leading-relaxed text-sm tracking-wide">
                We are looking for dedicated visual storytellers from: <br />
                <span className="text-zinc-200 font-medium">Class VIII, IX (SSC 2028), X (SSC 2027), XI (HSC 2027).</span>
              </p>
            </section>
            
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-widest text-zinc-100 font-bold">Desired Skills</h3>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-zinc-500 text-sm tracking-wide">
                <span className="hover:text-amber-500 transition-colors duration-300 cursor-default">• Photography (DSLR)</span>
                <span className="hover:text-amber-500 transition-colors duration-300 cursor-default">• Videography</span>
                <span className="hover:text-amber-500 transition-colors duration-300 cursor-default">• Photo Editing</span>
                <span className="hover:text-amber-500 transition-colors duration-300 cursor-default">• Graphics Designing</span>
              </div>
            </section>
          </div>
        </header>

        {/* Form Section */}
        <section className="w-full mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl serif mb-4 italic font-normal">The Application</h2>
            <div className="w-12 h-[1px] bg-amber-500/30 mx-auto"></div>
          </div>
          <RecruitmentForm />
        </section>

        {/* Footer */}
        <footer className="text-center w-full border-t border-zinc-900 pt-24 pb-16">
          <div className="mb-16 flex flex-col md:flex-row justify-center items-center gap-8 md:gap-20">
            <a href="https://sites.google.com/view/ulpc/home" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 hover:text-amber-500 transition-all duration-500">Website</a>
            <a href="https://www.instagram.com/ulpc.ig/" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 hover:text-amber-500 transition-all duration-500">Instagram</a>
            <a href="https://www.facebook.com/universitylaboratoryphotographyclub/" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 hover:text-amber-500 transition-all duration-500">Facebook</a>
          </div>
          <div className="opacity-60">
            <h4 className="serif text-3xl mb-4 tracking-[0.4em] font-light">ULPC</h4>
            <p className="text-[9px] uppercase tracking-[0.5em] text-zinc-600">
              University Laboratory Photography Club &copy; 2026
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
