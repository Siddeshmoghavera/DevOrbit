import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <a href="#home" className="text-2xl font-display font-bold text-white flex items-center gap-2 mb-4">
              <span className="text-brand-500">&lt;</span>
              DevOrbit
              <span className="text-brand-500">/&gt;</span>
            </a>
            <p className="text-slate-400 max-w-xs">
              A digital product agency transforming bold ideas into scalable, high-performance web and mobile applications.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-slate-400 hover:text-brand-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-brand-500 transition-colors">About Us</a></li>
              <li><a href="#projects" className="text-slate-400 hover:text-brand-500 transition-colors">Portfolio</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-brand-500 transition-colors">Services</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-900 transition-all">
                <Github size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-400 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
              <a href="mailto:hello@devorbit.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-red-500 hover:text-white transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} DevOrbit Inc. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Made with <span className="text-red-500">â ¤ï¸ </span> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
