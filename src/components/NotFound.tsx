import { motion } from 'motion/react';
import { Home, ArrowLeft, BookOpen, Calendar, HelpCircle } from 'lucide-react';

interface NotFoundProps {
  onNavigate: (tabId: string) => void;
}

export default function NotFound({ onNavigate }: NotFoundProps) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full text-center space-y-8">
        
        {/* Animated Visual Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="relative inline-block"
        >
          {/* Background Decorative Rings */}
          <div className="absolute inset-0 bg-indigo-100 rounded-full blur-3xl opacity-60 scale-150 animate-pulse" />
          
          <h1 className="relative text-9xl font-black font-display text-indigo-900 tracking-tighter select-none">
            4<span className="text-pink-600">0</span>4
          </h1>
        </motion.div>

        {/* Message Content */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-950 tracking-tight">
            Lost in Translation?
          </h2>
          <p className="text-slate-500 font-sans text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            The page you are looking for might have been moved, renamed, or is temporarily unavailable. Let's get you back on track to global success!
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 justify-center pt-4"
        >
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm tracking-wide transition-all shadow-md hover:shadow-indigo-200/50 cursor-pointer group"
          >
            <Home className="h-4 w-4 mr-2 group-hover:-translate-y-0.5 transition-transform" />
            Back to Home
          </button>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold text-sm transition-all cursor-pointer group"
          >
            <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Go Back
          </button>
        </motion.div>

        {/* Popular Quick-links Help Board */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-8 border-t border-slate-200/60 max-w-md mx-auto space-y-3"
        >
          <span className="text-xs font-semibold text-slate-400 font-mono tracking-wider block uppercase">
            Looking for something specific?
          </span>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
            <button
              onClick={() => onNavigate('courses')}
              className="flex items-center space-x-2.5 p-3 rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition-all text-slate-700 hover:text-indigo-600 group"
            >
              <BookOpen className="h-4 w-4 text-indigo-500 shrink-0" />
              <span className="text-xs font-bold font-sans">Browse Exam Classes</span>
            </button>
            
            <button
              onClick={() => onNavigate('register')}
              className="flex items-center space-x-2.5 p-3 rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition-all text-slate-700 hover:text-indigo-600 group"
            >
              <Calendar className="h-4 w-4 text-emerald-500 shrink-0" />
              <span className="text-xs font-bold font-sans">Book Official Exam</span>
            </button>

            <button
              onClick={() => onNavigate('about')}
              className="flex items-center space-x-2.5 p-3 rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition-all text-slate-700 hover:text-indigo-600 group"
            >
              <HelpCircle className="h-4 w-4 text-pink-500 shrink-0" />
              <span className="text-xs font-bold font-sans">About iLearn</span>
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="flex items-center space-x-2.5 p-3 rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition-all text-slate-700 hover:text-indigo-600 group"
            >
              <HelpCircle className="h-4 w-4 text-indigo-400 shrink-0" />
              <span className="text-xs font-bold font-sans">Contact Center</span>
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
