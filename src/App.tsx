/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Layout, 
  Brain, 
  BarChart3, 
  Zap, 
  Code2, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  ExternalLink, 
  Moon, 
  Sun, 
  Menu, 
  X,
  Award,
  CheckCircle2,
  ArrowUpRight,
  ChevronUp
} from 'lucide-react';
import { PROJECTS, SERVICES, SKILLS } from './constants';

const IconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Code2: <Code2 className="w-6 h-6" />
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-center mb-16"
  >
    <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight">{title}</h2>
    {subtitle && <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">{subtitle}</p>}
    <div className="w-20 h-1.5 bg-blue-500 mx-auto mt-6 rounded-full" />
  </motion.div>
);

const BackgroundBlobs = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    <motion.div 
      animate={{ 
        x: [0, 100, 0], 
        y: [0, 50, 0],
        scale: [1, 1.2, 1]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 dark:bg-blue-600/5 rounded-full blur-[120px]" 
    />
    <motion.div 
      animate={{ 
        x: [0, -100, 0], 
        y: [0, -50, 0],
        scale: [1, 1.3, 1]
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-[120px]" 
    />
    <div className="absolute inset-0 bg-grid opacity-20" />
  </div>
);

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [typingText, setTypingText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const roles = ["Full Stack Developer", "AI Engineer", "Data Analyst"];
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }, [isDarkMode]);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setTypingText(currentRole.substring(0, typingText.length + 1));
        if (typingText.length === currentRole.length) setTimeout(() => setIsDeleting(true), 2000);
      } else {
        setTypingText(currentRole.substring(0, typingText.length - 1));
        if (typingText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [typingText, isDeleting, roleIndex]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      <BackgroundBlobs />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl font-black tracking-tighter text-gradient"
            >
              RM.
            </motion.div>

            <div className="hidden md:flex items-center space-x-10">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-sm font-bold uppercase tracking-widest hover:text-blue-500 transition-all relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full" />
                </motion.a>
              ))}
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-3 rounded-2xl glass hover:bg-blue-500/10 transition-colors"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
            </div>

            <div className="md:hidden flex items-center space-x-4">
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-xl glass">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-blue-500">
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-slate-900 glass border-t border-slate-200 dark:border-slate-700"
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-sm font-bold uppercase tracking-widest hover:text-blue-500 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section id="home" className="relative pt-40 pb-24 lg:pt-64 lg:pb-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-2 rounded-full bg-blue-500/10 text-blue-500 text-sm font-bold uppercase tracking-widest mb-8 border border-blue-500/20"
            >
              Available for Freelance
            </motion.span>
            <h1 className="text-6xl lg:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
              Hi, I'm <br /><span className="text-gradient">Ritesh Mishra</span>
            </h1>
            <div className="text-2xl lg:text-4xl font-bold mb-10 h-12 text-slate-700 dark:text-slate-300">
              <span className="typing-cursor">{typingText}</span>
            </div>
            <p className="max-w-3xl mx-auto text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed font-medium">
              I build AI-powered applications, smart automation systems, and data-driven solutions that solve real-world problems.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <motion.a 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="#projects" 
                className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg transition-all shadow-2xl shadow-blue-500/40 flex items-center justify-center gap-2"
              >
                View Projects <ArrowUpRight size={20} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="#contact" 
                className="px-10 py-5 glass rounded-2xl font-black text-lg transition-all hover:border-blue-500/50 flex items-center justify-center"
              >
                Let's Talk
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-[40px] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative aspect-square rounded-[32px] overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl">
                <img src="src/assets/ri.jpeg" alt="Ritesh" className="w-full h-full object-cover" />
              </div>
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl shadow-2xl hidden lg:block"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-blue-500 rounded-2xl text-white shadow-lg shadow-blue-500/30"><Award size={32} /></div>
                    <div>
                      <p className="text-2xl font-black">20+</p>
                      <p className="text-sm font-bold opacity-60 uppercase tracking-wider">Projects</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-cyan-500 rounded-2xl text-white shadow-lg shadow-cyan-500/30"><Zap size={32} /></div>
                    <div>
                      <p className="text-2xl font-black">1 Year</p>
                      <p className="text-sm font-bold opacity-60 uppercase tracking-wider">Experience</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-black mb-8 tracking-tight">Crafting Intelligence <br /><span className="text-blue-500">Through Code</span></h2>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                I am a passionate developer with 1 year of experience working at the intersection of AI, Data Science, and Web Development. My journey is driven by a deep-seated curiosity for how technology can be used to solve complex problems and improve lives.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {['Problem Solver', 'AI Specialist', 'Full Stack Expert', 'Data Driven'].map((item, i) => (
                  <div key={item} className="flex items-center gap-3 font-bold text-lg">
                    <CheckCircle2 className="text-blue-500" /> {item}
                  </div>
                ))}
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black transition-all"
              >
                Download Resume
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 bg-slate-50/50 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="My Expertise" subtitle="I provide high-end solutions across multiple domains of technology." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[32px] glass hover:border-blue-500/50 transition-all group"
              >
                <div className="w-16 h-16 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                  {IconMap[service.icon]}
                </div>
                <h3 className="text-2xl font-black mb-4">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Tech Stack" subtitle="The tools and technologies I use to bring ideas to life." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILLS.map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[32px] glass"
              >
                <h3 className="text-xl font-black mb-8 text-blue-500 uppercase tracking-widest">{group.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map(skill => (
                    <motion.span 
                      key={skill}
                      whileHover={{ scale: 1.1, color: '#3b82f6' }}
                      className="px-4 py-2 text-sm font-bold bg-slate-100 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 bg-slate-50/50 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-10">
            <SectionHeader title="Featured Work" subtitle="A collection of my most impactful projects." />
            <div className="flex flex-wrap gap-3 mb-16">
              {['All', 'AI', 'Web', 'Data', 'Automation'].map(filter => (
                <motion.button
                  key={filter}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-3 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
                    activeFilter === filter ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30' : 'glass hover:bg-blue-500/10'
                  }`}
                >
                  {filter}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.a
                  layout
                  key={project.id}
                  href="https://github.com/Ritesh-mis"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -15 }}
                  className="group rounded-[40px] overflow-hidden glass border-none shadow-2xl block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8">
                      <div className="flex flex-col items-center gap-2">
                        <div className="p-4 bg-white text-slate-900 rounded-full shadow-2xl"><Github size={32} /></div>
                        <span className="text-white font-black uppercase tracking-widest text-sm">View on GitHub</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-10">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-500 mb-3 block">{project.category}</span>
                    <h3 className="text-2xl font-black mb-4 group-hover:text-blue-500 transition-colors">{project.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed font-medium">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-[48px] p-12 lg:p-20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] -z-10" />
            <div className="grid lg:grid-cols-2 gap-20">
              <div>
                <h2 className="text-5xl font-black mb-8 tracking-tight">Let's Build <br /><span className="text-blue-500">Something Great</span></h2>
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
                  Ready to take your project to the next level? I'm available for freelance work and collaborations.
                </p>
                <div className="space-y-8">
                  {[
                    { icon: <Mail />, label: 'Email', val: 'riteshmishra7552@gmail.com', link: 'mailto:riteshmishra7552@gmail.com' },
                    { icon: <Phone />, label: 'Phone', val: '7559418856', link: 'tel:7559418856' },
                    { icon: <Linkedin />, label: 'LinkedIn', val: 'Ritesh Mishra', link: 'https://linkedin.com/in/ritesh-mishra-308581317' }
                  ].map(item => (
                    <div key={item.label} className="flex items-center gap-6 group">
                      <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs font-black uppercase tracking-widest opacity-50 mb-1">{item.label}</p>
                        <a href={item.link} className="text-xl font-bold hover:text-blue-500 transition-colors">{item.val}</a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <form className="space-y-6" onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const formData = new FormData(form);
                const data = {
                  name: formData.get('name'),
                  email: formData.get('email'),
                  message: formData.get('message')
                };

                try {
                  const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                  });
                  const result = await response.json();
                  if (response.ok) {
                    alert('Message sent successfully!');
                    form.reset();
                  } else {
                    alert(result.error || 'Failed to send message.');
                  }
                } catch (error) {
                  console.error('Error:', error);
                  alert('Something went wrong. Please try again later.');
                }
              }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <input name="name" type="text" placeholder="Name" required className="w-full px-6 py-5 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:border-blue-500 outline-none font-bold" />
                  <input name="email" type="email" placeholder="Email" required className="w-full px-6 py-5 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:border-blue-500 outline-none font-bold" />
                </div>
                <textarea name="message" rows={5} placeholder="Your Message" required className="w-full px-6 py-5 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:border-blue-500 outline-none font-bold" />
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-2xl shadow-blue-500/40">
                  Send Message
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 text-center">
        <div className="text-4xl font-black text-gradient mb-8">RM.</div>
        <p className="text-xl font-bold mb-10">Helping businesses build smart digital solutions</p>
        <div className="flex justify-center gap-8 mb-12">
          {[
            { Icon: Github, href: 'https://github.com/Ritesh-mis' },
            { Icon: Linkedin, href: 'https://linkedin.com/in/ritesh-mishra-308581317' },
            { Icon: Mail, href: 'mailto:riteshmishra7552@gmail.com' }
          ].map((item, i) => (
            <motion.a 
              key={i} 
              whileHover={{ y: -5, color: '#3b82f6' }} 
              href={item.href} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 glass rounded-2xl"
            >
              <item.Icon size={24} />
            </motion.a>
          ))}
        </div>
        <p className="text-sm font-bold opacity-30 uppercase tracking-[0.3em]">© {new Date().getFullYear()} Ritesh Mishra</p>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-10 right-10 p-4 bg-blue-600 text-white rounded-2xl shadow-2xl z-50"
          >
            <ChevronUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}