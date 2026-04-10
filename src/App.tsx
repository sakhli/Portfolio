/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, 
  Briefcase, 
  Phone, 
  Leaf, 
  ChevronRight, 
  ExternalLink,
  MapPin,
  Mail,
  Instagram,
  Twitter,
  Github
} from 'lucide-react';
import { cn } from './lib/utils';

const Section = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={cn("py-20 px-6 max-w-6xl mx-auto", className)}>
    {children}
  </section>
);

const Card = ({ children, className }: { children: React.ReactNode; className?: string; key?: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={cn("glass p-6 md:p-10 rounded-3xl glass-hover", className)}
  >
    {children}
  </motion.div>
);

export default function App() {
  const education = [
    { level: "TK", school: "Taman Kanak-kanak" },
    { level: "SD", school: "Sekolah Dasar" },
    { level: "SMP", school: "Sekolah Menengah Pertama" },
    { level: "SMK", school: "Sekolah Menengah Kejuruan" },
  ];

  const experience = [
    {
      role: "Freelance Agriculture Specialist",
      company: "Self-employed",
      period: "2020 - Present",
      description: "Berfokus pada pengelolaan pakan ternak dan teknik pemanenan rumput berkualitas (Ngarit Professional)."
    },
    {
      role: "Agricultural Consultant",
      company: "Local Farmers Group",
      period: "2018 - 2020",
      description: "Membantu petani lokal dalam optimasi hasil tani dan manajemen sumber daya alam."
    }
  ];

  return (
    <div className="min-h-screen font-sans">
      <div className="aurora-bg" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center glass px-6 py-3 rounded-full">
          <span className="font-display font-bold text-xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            SAKHLI.
          </span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a 
            href="https://wa.me/6287731947499" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-slate-950 px-5 py-2 rounded-full text-sm font-bold hover:scale-105 transition-transform"
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="pt-40 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-bold tracking-widest uppercase text-cyan-400 mb-6">
            Available for Freelance
          </span>
          <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
            SAKHLI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">
              NGARIT EXPERT
            </span>
          </h1>
          <p className="max-w-xl mx-auto text-slate-400 text-lg md:text-xl leading-relaxed mb-10">
            Dedikasi tinggi dalam bidang pertanian dan peternakan. Menggabungkan tradisi dengan efisiensi modern dalam setiap helai rumput yang dipanen.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all">
              View Projects <ChevronRight size={20} />
            </button>
            <button className="glass px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all">
              Download CV
            </button>
          </div>
        </motion.div>
      </Section>

      {/* Stats/About */}
      <Section id="about" className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 flex flex-col justify-between">
          <div>
            <Leaf className="text-cyan-400 mb-6" size={32} />
            <h3 className="text-3xl font-display font-bold mb-4">Filosofi Ngarit</h3>
            <p className="text-slate-400 leading-relaxed">
              Ngarit bukan sekadar memotong rumput. Ini adalah seni memilih pakan terbaik untuk ternak, memahami siklus alam, dan menjaga keseimbangan ekosistem pertanian. Sebagai freelancer di bidang ini, saya membawa profesionalisme ke setiap ladang.
            </p>
          </div>
          <div className="mt-12 flex gap-12">
            <div>
              <div className="text-4xl font-display font-bold text-white">5+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-bold">Years Exp</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-white">100%</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-bold">Organic</div>
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-cyan-600/20 border-cyan-500/20">
          <h3 className="text-xl font-display font-bold mb-6">Specializations</h3>
          <ul className="space-y-4">
            {['Pakan Ternak', 'Manajemen Lahan', 'Teknik Sabit', 'Kualitas Rumput'].map((skill) => (
              <li key={skill} className="flex items-center gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                {skill}
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      {/* Education */}
      <Section id="education">
        <div className="flex items-center gap-4 mb-12">
          <GraduationCap className="text-purple-400" size={32} />
          <h2 className="text-4xl font-display font-bold tracking-tight">Riwayat Pendidikan</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {education.map((edu, index) => (
            <Card key={index} className="text-center group">
              <div className="text-5xl font-display font-black text-white/10 group-hover:text-cyan-400/20 transition-colors mb-2">
                {edu.level}
              </div>
              <h4 className="font-bold text-lg">{edu.school}</h4>
              <p className="text-slate-500 text-sm mt-2">Completed</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience">
        <div className="flex items-center gap-4 mb-12">
          <Briefcase className="text-blue-400" size={32} />
          <h2 className="text-4xl font-display font-bold tracking-tight">Pengalaman Kerja</h2>
        </div>
        <div className="space-y-6">
          {experience.map((exp, index) => (
            <Card key={index} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h4 className="text-2xl font-bold text-white mb-1">{exp.role}</h4>
                <p className="text-cyan-400 font-medium mb-4">{exp.company} • {exp.period}</p>
                <p className="text-slate-400 max-w-2xl">{exp.description}</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full glass text-xs font-bold text-slate-400">Freelance</span>
                <span className="px-3 py-1 rounded-full glass text-xs font-bold text-slate-400">Agri</span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="mb-20">
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] -mr-32 -mt-32" />
          <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ayo Berkolaborasi</h2>
              <p className="text-slate-400 mb-8 text-base md:text-lg">
                Butuh tenaga ahli untuk pengelolaan pakan atau konsultasi pertanian? Saya siap membantu mewujudkan hasil tani yang maksimal.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl glass flex items-center justify-center text-cyan-400 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs text-slate-500 font-bold uppercase">WhatsApp</p>
                    <p className="font-bold text-sm md:text-base">+62 877 3194 7499</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl glass flex items-center justify-center text-purple-400 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs text-slate-500 font-bold uppercase">Location</p>
                    <p className="font-bold text-sm md:text-base">Indonesia</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <a 
                href="https://wa.me/6287731947499"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 md:py-6 glass rounded-3xl flex items-center justify-center gap-3 text-lg md:text-xl font-bold hover:bg-white/10 transition-all border-cyan-500/30"
              >
                Chat on WhatsApp <ExternalLink size={20} />
              </a>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 md:p-6 glass rounded-3xl text-center group cursor-pointer">
                  <Instagram className="mx-auto mb-2 text-slate-400 group-hover:text-pink-500 transition-colors" />
                  <span className="text-[10px] md:text-xs font-bold text-slate-500 uppercase">Instagram</span>
                </div>
                <div className="p-4 md:p-6 glass rounded-3xl text-center group cursor-pointer">
                  <Twitter className="mx-auto mb-2 text-slate-400 group-hover:text-blue-400 transition-colors" />
                  <span className="text-[10px] md:text-xs font-bold text-slate-500 uppercase">Twitter</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2026 Sakhli Portfolio. Built with Aurora Modern Style.</p>
      </footer>
    </div>
  );
}

