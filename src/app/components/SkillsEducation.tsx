import { Instagram, Phone } from 'lucide-react';

export function SkillsEducation() {
  return (
    <div id="about" className="relative py-20 px-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Background gradient continues */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1729] via-[#0a0a1a] to-black -z-10" />

      <div className="container mx-auto max-w-7xl">
        {/* Title and Subtitle */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">About me</h2>
          <p className="text-lg md:text-xl text-white/70 max-w-4xl mx-auto leading-relaxed">
            I am a Design Student and Junior Designer dedicated to crafting functional UI/UX solutions and immersive visual identities that bring digital products to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* LEFT SIDE - Skills & Tools */}
          <div className="space-y-6">
            
            {/* Design Tools */}
            <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-white">Design Tools</h3>
                <div className="flex items-center gap-4">
                  {/* Figma */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F24E1E]/20 via-[#A259FF]/20 to-[#0ACF83]/20 border border-white/20 flex items-center justify-center">
                    <svg width="20" height="28" viewBox="0 0 12 18" fill="none">
                      <path d="M3 18c1.657 0 3-1.343 3-3v-3H3c-1.657 0-3 1.343-3 3s1.343 3 3 3z" fill="#0ACF83"/>
                      <path d="M0 9c0-1.657 1.343-3 3-3h3v6H3c-1.657 0-3-1.343-3-3z" fill="#A259FF"/>
                      <path d="M0 3c0-1.657 1.343-3 3-3h3v6H3C1.343 6 0 4.657 0 3z" fill="#F24E1E"/>
                      <path d="M6 0h3c1.657 0 3 1.343 3 3s-1.343 3-3 3H6V0z" fill="#FF7262"/>
                      <path d="M12 9c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3z" fill="#1ABCFE"/>
                    </svg>
                  </div>
                  {/* Canva */}
                  <div className="w-12 h-12 rounded-xl bg-[#00C4CC]/20 border border-[#00C4CC]/30 flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.5 13c-.828 0-1.5-.672-1.5-1.5 0-.276.224-.5.5-.5s.5.224.5.5c0 .276.224.5.5.5s.5-.224.5-.5c0-.828-.672-1.5-1.5-1.5s-1.5.672-1.5 1.5.672 1.5 1.5 1.5c.828 0 1.5.672 1.5 1.5s-.672 1.5-1.5 1.5-1.5-.672-1.5-1.5c0-.276-.224-.5-.5-.5s-.5.224-.5.5c0 1.379 1.121 2.5 2.5 2.5s2.5-1.121 2.5-2.5-.672-2-1.5-2zm-7-3c-.828 0-1.5-.672-1.5-1.5S7.672 9 8.5 9s1.5.672 1.5 1.5S9.328 12 8.5 12z" fill="#00C4CC"/>
                    </svg>
                  </div>
                  {/* Blender */}
                  <div className="w-12 h-12 rounded-xl bg-[#E87D0D]/20 border border-[#E87D0D]/30 flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="#E87D0D"/>
                      <circle cx="12" cy="12" r="6" fill="#265787"/>
                      <circle cx="12" cy="12" r="3" fill="#fff"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Editing Tools */}
            <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-white">Editing Tools</h3>
                <div className="flex items-center gap-4">
                  {/* After Effects */}
                  <div className="w-12 h-12 rounded-xl bg-[#9999FF]/20 border border-[#9999FF]/30 flex items-center justify-center">
                    <span className="text-[#9999FF] font-bold text-lg">Ae</span>
                  </div>
                  {/* Figma */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F24E1E]/20 via-[#A259FF]/20 to-[#0ACF83]/20 border border-white/20 flex items-center justify-center">
                    <svg width="20" height="28" viewBox="0 0 12 18" fill="none">
                      <path d="M3 18c1.657 0 3-1.343 3-3v-3H3c-1.657 0-3 1.343-3 3s1.343 3 3 3z" fill="#0ACF83"/>
                      <path d="M0 9c0-1.657 1.343-3 3-3h3v6H3c-1.657 0-3-1.343-3-3z" fill="#A259FF"/>
                      <path d="M0 3c0-1.657 1.343-3 3-3h3v6H3C1.343 6 0 4.657 0 3z" fill="#F24E1E"/>
                      <path d="M6 0h3c1.657 0 3 1.343 3 3s-1.343 3-3 3H6V0z" fill="#FF7262"/>
                      <path d="M12 9c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3z" fill="#1ABCFE"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Languages */}
            <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-white">Languages</h3>
                <div className="flex items-center gap-4">
                  {/* Indonesian Flag */}
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/20">
                    <div className="w-full h-full flex flex-col">
                      <div className="h-1/2 bg-[#FF0000]"></div>
                      <div className="h-1/2 bg-white"></div>
                    </div>
                  </div>
                  {/* UK/English Flag */}
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/20">
                    <div className="w-full h-full relative bg-[#012169]">
                      <svg viewBox="0 0 60 30" className="w-full h-full">
                        <clipPath id="s"><path d="M0,0 v30 h60 v-30 z"/></clipPath>
                        <clipPath id="t"><path d="M30,15 h30 v15 z v-30 h-30 z h-30 v15 z v-30 h30 z"/></clipPath>
                        <g clipPath="url(#s)">
                          <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
                          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
                          <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4"/>
                          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
                          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
                        </g>
                      </svg>
                    </div>
                  </div>
                  {/* Saudi Arabia/Arabic Flag */}
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/20 bg-[#165B33] flex items-center justify-center">
                    <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                      <text x="16" y="14" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Arial">ع</text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE - Education */}
          <div className="space-y-6">
            
            {/* High School */}
            <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-3xl font-semibold text-white">High School</h3>
                <span className="px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm">2019 - 2024</span>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-white/90 text-lg">Pesantren Islam Al Irsyad</p>
              </div>
            </div>

            {/* Undergraduate */}
            <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-3xl font-semibold text-white">Undergraduate</h3>
                <span className="px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm">2025 - Now</span>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-white/90 text-lg">IDN Polytechnic</p>
                <p className="text-white/50">Bachelor of Graphic Design</p>
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM - Details Card */}
        <div className="mt-8 p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
          <div className="flex flex-wrap items-center gap-4">
            <h3 className="text-2xl font-semibold text-white mr-4">Details</h3>
            
            {/* Instagram */}
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-pink-500/20 border border-pink-400/40">
              <Instagram className="w-5 h-5 text-pink-400" />
              <span className="text-white font-medium">@elyph.phaw</span>
            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500/20 border border-green-400/40">
              <Phone className="w-5 h-5 text-green-400" />
              <span className="text-white font-medium">+62 813-9112-7176</span>
            </div>

            {/* Behance */}
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500/20 border border-blue-400/40">
              <svg className="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
              </svg>
              <span className="text-white font-medium">Muhammad Alif Fauzan Risnandar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}