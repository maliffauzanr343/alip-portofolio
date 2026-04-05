import { MessageCircle, Mail, Instagram, Send } from 'lucide-react';

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  buttonText: string;
  buttonLink: string;
}

function ContactCard({ icon, title, value, buttonText, buttonLink }: ContactCardProps) {
  return (
    <div className="group relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 hover:border-yellow-500/30 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_40px_rgba(234,179,8,0.15)]">
      {/* Glowing effect on hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative space-y-6">
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 group-hover:bg-yellow-500/20 group-hover:border-yellow-500/40 transition-all duration-300">
          {icon}
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider">
            {title}
          </h3>
          <p className="text-lg font-semibold text-white">
            {value}
          </p>
        </div>

        {/* Button */}
        <a 
          href={buttonLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
        >
          {buttonText}
        </a>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <div id="contact" className="relative py-24 px-6 min-h-screen flex items-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Background gradient continues */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1729] via-[#0a0a1a] to-black -z-10">
        {/* Floating glow elements */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-yellow-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-xs text-blue-400 font-medium tracking-[0.3em] uppercase mb-3">CONTACT</p>
          <h2 className="text-5xl md:text-6xl font-bold text-white">Let's Work Together</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or just want to connect? Feel free to reach out through any platform below.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12 max-w-5xl mx-auto">
          <ContactCard
            icon={<MessageCircle className="w-7 h-7" />}
            title="WhatsApp"
            value="+62 856-5944-8047"
            buttonText="Chat Now"
            buttonLink="https://wa.me/6285659448047"
          />
          
          <ContactCard
            icon={<Mail className="w-7 h-7" />}
            title="Email"
            value="maliffauzanr343@gmail.com"
            buttonText="Send Email"
            buttonLink="mailto:maliffauzanr343@gmail.com"
          />
          
          <ContactCard
            icon={<Instagram className="w-7 h-7" />}
            title="Instagram"
            value="@elyph.phaw"
            buttonText="Visit Profile"
            buttonLink="https://instagram.com/elyph.phaw"
          />
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <a
            href="https://wa.me/6285659448047"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-12 py-5 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-lg tracking-wide overflow-hidden transition-all duration-300 hover:shadow-[0_0_50px_rgba(234,179,8,0.6)]"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative flex items-center gap-3 justify-center">
              <Send className="w-6 h-6" />
              Start a Project
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}