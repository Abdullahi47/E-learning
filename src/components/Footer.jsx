import { Link } from 'react-router-dom';
import { FiBookOpen, FiFacebook, FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary text-white">
              <FiBookOpen size={24} />
            </span>
            <span className="text-xl font-extrabold text-white">Ilbax courses</span>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Career-focused online learning for students, creators, and professionals who want practical skills.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-white">Platform</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <Link to="/courses" className="hover:text-white">Courses</Link>
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
            <Link to="/login" className="hover:text-white">Student Login</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Categories</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <span>Web Development</span>
            <span>Data Science</span>
            <span>Business</span>
            <span>Design</span>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Connect</h3>
          <p className="mt-4 text-sm text-slate-400">hello@learnsphere.edu</p>
          <div className="mt-5 flex gap-3">
            {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, index) => (
              <a key={index} href="#" className="grid h-10 w-10 place-items-center rounded-lg bg-slate-900 text-white transition hover:bg-primary" aria-label="Social media link">
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-sm text-slate-500">
        Copyright 2026 LearnSphere. All rights reserved.
      </div>
    </footer>
  );
}
