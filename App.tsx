
import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Menu, X, Award, Briefcase, Code, User, Rocket, ChevronRight, Quote, Sparkles, ShieldCheck, Upload, Camera } from 'lucide-react';
import { WORK_EXPERIENCE, PROJECTS, CERTIFICATIONS } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Profile', path: '/', icon: <User size={18} /> },
    { name: 'Experience', path: '/experience', icon: <Briefcase size={18} /> },
    { name: 'Innovation Hub', path: '/projects', icon: <Code size={18} /> },
    { name: 'Credentials', path: '/certifications', icon: <Award size={18} /> },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0">
            <Link to="/" className="flex flex-col group">
              <span className="text-xl font-serif font-black tracking-tighter text-[#0f172a] leading-none group-hover:text-[#d4af37] transition-colors">NAVEEN HANUMAN</span>
              <span className="text-[10px] font-bold text-[#d4af37] tracking-[0.4em] uppercase mt-1">Senior Software Engineer</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[11px] tracking-[0.25em] transition-all font-bold uppercase ${
                  location.pathname === link.path ? 'text-[#d4af37]' : 'text-slate-500 hover:text-[#0f172a]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-6 space-y-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-4 px-4 py-4 rounded-2xl text-slate-600 hover:bg-slate-50 hover:text-[#d4af37] transition-all font-bold uppercase text-xs tracking-widest"
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-[#0f172a] text-slate-400 py-24 border-t border-white/5 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-30"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
        <div className="md:col-span-5">
          <h3 className="text-white font-serif text-3xl font-bold mb-6">Naveen Hanuman</h3>
          <p className="max-w-sm mb-10 text-slate-400 leading-relaxed font-light text-lg italic">
            "Engineering mission-critical systems with precision and integrity for global infrastructure."
          </p>
          <div className="flex space-x-6">
            <a href="https://github.com/naveenah" target="_blank" className="p-3 bg-white/5 rounded-full text-slate-400 hover:text-[#d4af37] transition-all transform hover:-translate-y-1 shadow-lg"><Github size={22} /></a>
            <a href="https://www.linkedin.com/in/naveen-hanuman-b8670916" target="_blank" className="p-3 bg-white/5 rounded-full text-slate-400 hover:text-[#d4af37] transition-all transform hover:-translate-y-1 shadow-lg"><Linkedin size={22} /></a>
            <a href="mailto:Naveen.ah@gmail.com" className="p-3 bg-white/5 rounded-full text-slate-400 hover:text-[#d4af37] transition-all transform hover:-translate-y-1 shadow-lg"><Mail size={22} /></a>
          </div>
        </div>
        <div className="md:col-span-3">
          <h4 className="text-[#d4af37] font-black mb-8 text-[11px] uppercase tracking-[0.4em]">Direct Contact</h4>
          <ul className="space-y-6 text-sm">
            <li className="flex items-center space-x-4 group cursor-pointer text-slate-300">
              <Mail size={16} className="text-[#d4af37] group-hover:scale-125 transition-transform" />
              <span className="group-hover:text-white transition-colors">Naveen.ah@gmail.com</span>
            </li>
            <li className="flex items-center space-x-4 group cursor-pointer text-slate-300">
              <Phone size={16} className="text-[#d4af37] group-hover:scale-125 transition-transform" />
              <span className="group-hover:text-white transition-colors">(412) 320-5233</span>
            </li>
            <li className="flex items-center space-x-4 group cursor-pointer text-slate-300">
              <MapPin size={16} className="text-[#d4af37] group-hover:scale-125 transition-transform" />
              <span className="group-hover:text-white transition-colors">Pittsburgh, PA</span>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <h4 className="text-[#d4af37] font-black mb-8 text-[11px] uppercase tracking-[0.4em]">Resource Map</h4>
          <ul className="grid grid-cols-1 gap-4 text-sm font-medium">
            <li><Link to="/experience" className="text-slate-300 hover:text-white transition-colors flex items-center space-x-2"><ChevronRight size={14} className="text-[#d4af37]" /><span>Career Timeline</span></Link></li>
            <li><Link to="/projects" className="text-slate-300 hover:text-white transition-colors flex items-center space-x-2"><ChevronRight size={14} className="text-[#d4af37]" /><span>Hobby Projects</span></Link></li>
            <li><Link to="/certifications" className="text-slate-300 hover:text-white transition-colors flex items-center space-x-2"><ChevronRight size={14} className="text-[#d4af37]" /><span>Expert Credentials</span></Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.3em] font-bold uppercase text-slate-500">
        <span>&copy; {new Date().getFullYear()} NAVEEN HANUMAN. PROFESSIONAL EXCELLENCE.</span>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <span className="hover:text-white transition-colors">Infrastructure Engineering</span>
          <span className="hover:text-white transition-colors">High Integrity Code</span>
        </div>
      </div>
    </div>
  </footer>
);

const ProfileImage = () => {
  const [imageSrc, setImageSrc] = React.useState("profile.jpeg");
  const [error, setError] = React.useState(false);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if(file) {
       const reader = new FileReader();
       reader.onload = (event) => {
         if (event.target?.result) {
            setImageSrc(event.target.result as string);
            setError(false);
         }
       };
       reader.readAsDataURL(file);
    }
  }

  return (
    <div className="relative w-80 h-[32rem] md:w-[26rem] md:h-[38rem] rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] border-4 border-[#1e293b] bg-[#0f172a] flex items-center justify-center group z-20">
       {!error ? (
          <img 
            src={imageSrc}
            alt="Naveen Hanuman" 
            className="w-full h-full object-cover transition-all duration-1000 scale-100 group-hover:scale-105"
            onError={() => setError(true)}
          />
       ) : (
          <div className="flex flex-col items-center justify-center text-center p-8 bg-slate-900 w-full h-full animate-in fade-in">
             <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center mb-6 text-slate-600">
                <Camera size={40} />
             </div>
             
             <h3 className="text-white font-serif text-lg font-bold mb-2">Photo Missing</h3>
             <p className="text-[11px] text-slate-400 leading-relaxed mb-8 max-w-[220px]">
               Please save your photo as 
               <code className="bg-slate-800 px-1 py-0.5 rounded mx-1 text-[#d4af37]">profile.jpeg</code> 
               in the project folder.
             </p>
             
             <label className="cursor-pointer group/btn relative inline-flex items-center space-x-3 px-8 py-3 bg-[#d4af37] text-[#0f172a] rounded-full overflow-hidden hover:bg-white transition-colors shadow-lg">
                <Upload size={14} className="relative z-10" />
                <span className="relative z-10 text-[10px] font-black uppercase tracking-widest">Upload Photo</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
             </label>
          </div>
       )}
       
       {/* Overlay Name Tag */}
       <div className="absolute bottom-10 left-0 right-0 text-center px-8 pointer-events-none z-30">
         <div className="bg-gradient-to-t from-[#0f172a] via-[#0f172a]/90 to-transparent pt-20 pb-4">
            <span className="text-white font-serif text-3xl font-bold tracking-tight block drop-shadow-lg">Naveen Hanuman</span>
            <div className="flex items-center justify-center space-x-3 mt-3">
              <div className="h-[1px] w-6 bg-[#d4af37]"></div>
              <p className="text-[#d4af37] text-[11px] font-black uppercase tracking-[0.5em] drop-shadow-md">Senior Software Engineer</p>
              <div className="h-[1px] w-6 bg-[#d4af37]"></div>
            </div>
         </div>
       </div>
    </div>
  )
}

const Home = () => {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-[#0f172a] pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-[140px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center space-x-3 px-5 py-2 bg-white/5 border border-white/10 rounded-full mb-10 backdrop-blur-xl">
                <Sparkles size={16} className="text-[#d4af37]" />
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#d4af37]">Senior Software Engineer</span>
              </div>
              <h1 className="text-6xl md:text-[5.5rem] font-serif font-bold text-white mb-10 leading-[1.1] tracking-tight">
                Engineering <span className="text-[#d4af37] italic">Legacy</span> <br /> Infrastructure.
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 mb-14 max-w-2xl font-light leading-relaxed">
                Senior Developer at Walmart Global Tech and M.Tech Gold Medalist. Specializing in high-performance C++, OpenCV, and the strategic integration of Generative AI.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-10">
                <Link to="/experience" className="group w-full sm:w-auto px-14 py-6 bg-[#d4af37] text-[#0f172a] font-black rounded-full hover:bg-white transition-all duration-700 flex items-center justify-center space-x-4 shadow-[0_20px_50px_rgba(212,175,55,0.2)] uppercase tracking-widest text-sm">
                  <span>Experience History</span>
                  <ChevronRight size={20} className="group-hover:translate-x-3 transition-transform" />
                </Link>
                <div className="flex space-x-8">
                   <a href="https://linkedin.com/in/naveen-hanuman-b8670916" target="_blank" className="p-4 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-[#d4af37] hover:bg-[#d4af37]/5 transition-all transform hover:-rotate-12"><Linkedin size={28} /></a>
                   <a href="https://github.com/naveenah" target="_blank" className="p-4 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-[#d4af37] hover:bg-[#d4af37]/5 transition-all transform hover:-rotate-12"><Github size={28} /></a>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-6 border-2 border-[#d4af37]/40 rounded-[3rem] group-hover:rotate-3 transition-transform duration-1000"></div>
                <div className="absolute -inset-3 border border-white/10 rounded-[2.8rem] group-hover:-rotate-2 transition-transform duration-1000"></div>
                
                <ProfileImage />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Trust */}
      <section className="py-40 bg-[#fcfcfd] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-32 items-center">
            <div>
              <div className="text-[#d4af37] font-black text-xs uppercase tracking-[0.6em] mb-6">Expertise Highlights</div>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#0f172a] mb-12 leading-tight">Navigating mission-critical complexity.</h2>
              
              <div className="space-y-10">
                <div className="flex space-x-8 p-10 rounded-[2.5rem] bg-white border border-slate-100 group hover:border-[#d4af37]/30 transition-all shadow-sm hover:shadow-xl">
                  <div className="w-16 h-16 rounded-2xl bg-[#0f172a] flex items-center justify-center flex-shrink-0 text-[#d4af37] shadow-2xl group-hover:bg-[#d4af37] group-hover:text-white transition-all">
                    <ShieldCheck size={32} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0f172a] mb-3 text-2xl font-serif">Hitachi Rail: SPIE & WSDL</h4>
                    <p className="text-slate-500 leading-relaxed font-medium italic text-lg">"Mastery in architecting SPIE interface web services using the WSDL protocol for global signaling systems."</p>
                  </div>
                </div>
                <div className="flex space-x-8 p-10 rounded-[2.5rem] bg-white border border-slate-100 group hover:border-[#d4af37]/30 transition-all shadow-sm hover:shadow-xl">
                  <div className="w-16 h-16 rounded-2xl bg-[#0f172a] flex items-center justify-center flex-shrink-0 text-[#d4af37] shadow-2xl group-hover:bg-[#d4af37] group-hover:text-white transition-all">
                    <Rocket size={32} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0f172a] mb-3 text-2xl font-serif">Vision SDKs & AI</h4>
                    <p className="text-slate-500 leading-relaxed font-medium italic text-lg">"Harnessing OpenCV and Generative LLMs to build high-throughput scanning and automation suites."</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-[#0f172a] rounded-[3.5rem] p-16 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-12 right-12 text-[#d4af37] opacity-10">
                <Quote size={100} />
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-serif italic mb-10 leading-snug">"Technical leadership is about building resilient foundations that stand the test of time and scale."</h3>
                <div className="flex items-center justify-center space-x-8 mb-12">
                  <div className="h-[2px] w-20 bg-[#d4af37]"></div>
                  <span className="text-[#d4af37] font-black tracking-[0.4em] text-[11px] uppercase">Engineering Vision</span>
                  <div className="h-[2px] w-20 bg-[#d4af37]"></div>
                </div>
                <div className="grid grid-cols-2 gap-12">
                  <div>
                    <div className="text-5xl font-serif font-bold text-[#d4af37]">17+</div>
                    <div className="text-[11px] uppercase font-black tracking-widest text-slate-500 mt-2">Years In Tech</div>
                  </div>
                  <div>
                    <div className="text-5xl font-serif font-bold text-[#d4af37]">Gold</div>
                    <div className="text-[11px] uppercase font-black tracking-widest text-slate-500 mt-2">M.Tech Medal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Experience = () => (
  <div className="max-w-6xl mx-auto px-4 py-32">
    <div className="mb-24 text-center">
      <div className="text-[#d4af37] font-black text-xs uppercase tracking-[0.6em] mb-4">Professional Arc</div>
      <h1 className="text-7xl font-serif font-bold text-[#0f172a] mb-8">Career Journey</h1>
      <p className="text-2xl text-slate-500 font-light max-w-2xl mx-auto leading-relaxed italic">"A proven track record of architecting critical infrastructure across global enterprises."</p>
    </div>

    <div className="space-y-40 relative">
      <div className="absolute left-[31px] top-0 bottom-0 w-[2px] bg-slate-100 -z-10 hidden md:block"></div>
      {WORK_EXPERIENCE.map((job, idx) => (
        <div key={idx} className="group relative md:pl-20 transition-all duration-700">
          <div className="absolute left-[20px] top-0 w-6 h-6 bg-white border-4 border-slate-200 group-hover:border-[#d4af37] group-hover:scale-125 rounded-full transition-all duration-500 hidden md:block"></div>
          
          <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-10 gap-10">
            <div>
              <h3 className="text-5xl font-serif font-bold text-[#0f172a] group-hover:text-[#d4af37] transition-colors mb-4">{job.company}</h3>
              <p className="text-[#d4af37] font-black tracking-[0.4em] uppercase text-[12px]">{job.designation}</p>
            </div>
            <div className="bg-[#0f172a] text-[#d4af37] px-10 py-4 rounded-full text-[12px] font-black shadow-xl uppercase tracking-[0.2em] self-start">
              {job.period} • {job.location}
            </div>
          </div>
          
          <ul className="grid grid-cols-1 gap-6 mb-16">
            {job.highlights.map((h, i) => (
              <li key={i} className="flex items-start space-x-6 p-8 rounded-[2.5rem] bg-white border border-slate-100 hover:border-[#d4af37]/20 transition-all shadow-sm hover:shadow-xl">
                <ChevronRight size={24} className="mt-1 text-[#d4af37] flex-shrink-0" />
                <span className="text-slate-600 leading-relaxed text-lg font-medium">{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            {job.environment.map((env) => (
              <span key={env} className="px-5 py-2.5 bg-[#f8fafc] text-[#0f172a] border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-[#d4af37] transition-colors cursor-default">
                {env}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProjectDetail = () => (
  <div className="max-w-7xl mx-auto px-4 py-32">
    <div className="mb-32 text-center">
      <div className="text-[#d4af37] font-black text-xs uppercase tracking-[0.6em] mb-6">Innovative Side Ventures</div>
      <h1 className="text-7xl font-serif font-bold text-[#0f172a] mb-10">Innovation Hub</h1>
      <p className="text-2xl text-slate-500 font-light max-w-3xl mx-auto leading-relaxed">Exploring high-performance microservices and AI-driven automation suites.</p>
    </div>

    <div className="space-y-48">
      {PROJECTS.map((project, idx) => (
        <div key={idx} className={`grid lg:grid-cols-2 gap-24 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
          <div className={idx % 2 !== 0 ? 'lg:order-2' : ''}>
            <div className="inline-flex items-center space-x-4 px-6 py-2.5 bg-[#0f172a] text-[#d4af37] rounded-full text-[11px] font-black uppercase tracking-[0.3em] mb-8">
              <Rocket size={18} />
              <span>Featured Hobby Project</span>
            </div>
            <h2 className="text-5xl font-serif font-bold text-[#0f172a] mb-8 leading-tight">{project.title}</h2>
            <p className="text-slate-500 mb-12 leading-relaxed text-xl font-light italic">{project.fullDescription}</p>
            
            <div className="space-y-8 mb-12">
              <h4 className="text-[11px] font-black uppercase tracking-[0.5em] text-[#0f172a] flex items-center space-x-6">
                <div className="w-12 h-[2px] bg-[#d4af37]"></div>
                <span>Architecture Core</span>
              </h4>
              <div className="grid grid-cols-1 gap-5">
                {project.features.map((f, i) => (
                  <div key={i} className="flex items-center space-x-5 text-slate-700 group cursor-default">
                    <div className="w-2.5 h-2.5 bg-[#d4af37] rounded-full group-hover:scale-150 transition-all duration-300"></div>
                    <span className="font-semibold text-lg">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-12">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-5 py-2 bg-white border border-slate-200 text-[#0f172a] rounded-2xl text-[10px] font-black tracking-widest uppercase hover:border-[#d4af37] transition-all">
                  {tech}
                </span>
              ))}
            </div>

            <a 
              href={project.githubUrl} 
              target="_blank" 
              className="inline-flex items-center space-x-4 px-12 py-5 bg-[#0f172a] text-white rounded-full hover:bg-[#d4af37] hover:text-[#0f172a] transition-all duration-500 font-black text-xs uppercase tracking-[0.3em] shadow-xl"
            >
              <Github size={24} />
              <span>Source Repository</span>
            </a>
          </div>
          
          <div className={`relative group ${idx % 2 !== 0 ? 'lg:order-1' : ''}`}>
             <div className="absolute -inset-8 bg-[#d4af37] opacity-[0.03] rounded-[4rem] group-hover:rotate-6 transition-transform duration-1000"></div>
             <div className="relative rounded-[3.5rem] overflow-hidden shadow-2xl border-[10px] border-white transition-all duration-700 group-hover:shadow-amber-500/10">
              <img 
                src={`https://images.unsplash.com/photo-${idx === 0 ? '1558494949-ef010cbdcc31' : '1460925895917-afdab827c52f'}?auto=format&fit=crop&q=80&w=1200`} 
                alt={project.title} 
                className="w-full h-[36rem] object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[20%] group-hover:grayscale-0"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CertsPage = () => (
  <div className="max-w-7xl mx-auto px-4 py-32">
    <div className="text-center mb-32">
      <div className="text-[#d4af37] font-black text-xs uppercase tracking-[0.6em] mb-6">Expertise Verified</div>
      <h1 className="text-7xl font-serif font-bold text-[#0f172a] mb-10">Credentials</h1>
      <p className="text-2xl text-slate-500 font-light max-w-3xl mx-auto italic">"Staying at the forefront of AI and Computer Vision through continuous research."</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
      {CERTIFICATIONS.map((cert, idx) => (
        <div key={idx} className="bg-white rounded-[3.5rem] overflow-hidden shadow-2xl border border-slate-50 hover:border-[#d4af37]/30 transition-all duration-1000 flex flex-col group h-full hover:-translate-y-4">
          <div className="h-72 overflow-hidden relative">
            <img src={cert.image} alt={cert.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
            <div className="absolute bottom-10 left-10 right-10">
              <span className="inline-block px-5 py-1.5 bg-[#d4af37] text-[#0f172a] text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-5 shadow-xl">Verified Credential</span>
              <h3 className="font-serif font-bold text-2xl text-white leading-tight group-hover:text-[#d4af37] transition-colors">{cert.title}</h3>
            </div>
          </div>
          <div className="p-12 flex-grow flex flex-col">
            <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[11px] mb-8">{cert.issuer}</p>
            <div className="mt-auto pt-8 flex items-center justify-between border-t border-slate-100">
              <span className="text-xs text-slate-500 font-black italic tracking-widest">{cert.date}</span>
              {cert.url && (
                <a href={cert.url} target="_blank" className="w-14 h-14 flex items-center justify-center bg-[#f8fafc] text-[#0f172a] rounded-2xl hover:bg-[#d4af37] hover:text-[#0f172a] transition-all transform hover:rotate-12 shadow-inner">
                  <ExternalLink size={24} />
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const App: React.FC = () => (
  <HashRouter>
    <div className="min-h-screen flex flex-col selection:bg-[#d4af37] selection:text-[#0f172a] antialiased">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<ProjectDetail />} />
          <Route path="/certifications" element={<CertsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </HashRouter>
);

export default App;
