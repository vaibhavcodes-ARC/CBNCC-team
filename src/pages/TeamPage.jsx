import React, { useEffect, useState } from 'react';
import CircularGallery from '../components/CircularGallery';
import TeamDirectory from '../components/TeamDirectory';
import MemberModal from '../components/MemberModal';
import { coreCouncil } from '../data/coreCouncil';

const TeamPage = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    // Parallax for main hero text
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const heroH1 = document.querySelector('h1');
      if (heroH1) {
        heroH1.style.transform = `translateY(${scrolled * 0.2}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/20">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-6 w-full max-w-container-max mx-auto">
          <div className="font-headline-lg-mobile md:font-headline-lg text-white tracking-tighter uppercase font-black">CBNCC</div>
          <div className="hidden md:flex gap-10 items-center">
            <a className="text-white/60 hover:text-white transition-colors font-label-caps text-label-caps uppercase" href="#">Projects</a>
            <a className="text-white/60 hover:text-white transition-colors font-label-caps text-label-caps uppercase" href="#">Events</a>
            <a className="text-white font-bold border-b-2 border-white pb-1 font-label-caps text-label-caps uppercase" href="#">Team</a>
            <a className="text-white/60 hover:text-white transition-colors font-label-caps text-label-caps uppercase" href="#">About</a>
            <button className="bg-white text-black px-8 py-3 font-label-caps text-label-caps uppercase font-bold hover:bg-white/90 transition-all">Join Us</button>
          </div>
          <div className="md:hidden">
            <span className="material-symbols-outlined text-white">menu</span>
          </div>
        </div>
      </nav>

      <main className="pt-32">
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col items-center justify-center px-margin-mobile text-center overflow-hidden">
          <p className="font-label-caps text-label-caps text-white/50 uppercase tracking-[0.5em] mb-6 opacity-0 animate-[fadeIn_1s_ease-out_forwards]">Backbone of This Club</p>
          <h1 className="font-headline-xl text-headline-xl text-white mb-12 max-w-5xl leading-none opacity-0 animate-[fadeInUp_1.2s_ease-out_forwards] transition-transform duration-75">MEET OUR TEAM</h1>
          
          {/* ReactBits Circular Gallery */}
          <div className="w-full h-[600px] mt-8 relative opacity-0 animate-[fadeIn_1.5s_ease-out_forwards]">
            <CircularGallery
              items={coreCouncil.map(m => ({ image: m.image, text: m.name, subText: m.role, id: m.id }))}
              bend={2.5}
              textColor="#ffffff"
              borderRadius={0.04}
              scrollEase={0.03}
              scrollSpeed={1.5}
              font="700 48px 'Cormorant Garamond', serif"
              onItemClick={(id) => setSelectedMember(coreCouncil.find(m => m.id === id))}
            />
          </div>
          
          <div className="mt-12 animate-bounce">
            <span className="material-symbols-outlined text-white">south</span>
          </div>
        </section>

        {/* Member Details Modal */}
        <MemberModal 
          member={selectedMember} 
          onClose={() => setSelectedMember(null)} 
        />

        {/* Team Directory Sections */}
        <TeamDirectory onMemberClick={(member) => setSelectedMember(member)} />
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/20 w-full py-24">
        <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto gap-12">
          <div className="font-headline-lg text-headline-lg text-white font-black tracking-tighter">CBNCC</div>
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-10">
              <a className="text-white/50 hover:text-white transition-colors font-body-md text-body-md" href="#">Privacy</a>
              <a className="text-white/50 hover:text-white transition-colors font-body-md text-body-md" href="#">Terms</a>
              <a className="text-white/50 hover:text-white transition-colors font-body-md text-body-md" href="#">Contact</a>
              <a className="text-white/50 hover:text-white transition-colors font-body-md text-body-md" href="#">Archive</a>
            </div>
            <p className="font-body-md text-[12px] text-white/30 uppercase tracking-[0.3em]">© 2024 CBNCC. ARCHITECTING THE FUTURE.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TeamPage;
