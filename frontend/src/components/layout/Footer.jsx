import { Github, Mail } from 'lucide-react';
import BrandLogo from './BrandLogo';

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/90 py-10 text-slate-700 dark:border-slate-800 dark:bg-slate-950/90 dark:text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <BrandLogo />
          <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-slate-400">A modern learning platform designed for African students and instructors with a focus on practical courses, quizzes, and certificates.</p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-slate-900 dark:text-white">Quick links</p>
            <div className="flex flex-wrap gap-3 text-slate-500 dark:text-slate-400">
              <a href="#" className="transition hover:text-primary-600">Courses</a>
              <a href="#" className="transition hover:text-primary-600">About</a>
              <a href="#" className="transition hover:text-primary-600">Support</a>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <a href="#" className="inline-flex items-center gap-2 transition hover:text-primary-600"><Github className="h-4 w-4" /> GitHub</a>
            <a href="#" className="inline-flex items-center gap-2 transition hover:text-primary-600"><Mail className="h-4 w-4" /> Contact</a>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © 2026 Imbiyow Technology. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
