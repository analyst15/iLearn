import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Headphones,
  Mic,
  PenTool,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  ChevronDown,
  ShieldCheck,
  Info,
  Check,
  Monitor,
  Calendar,
} from 'lucide-react';
import heroCenterImg from '../assets/images/toefl_testing_center_hero_1796029444298.jpg';
import coachingSessionImg from '../assets/images/toefl_academic_coaching_session_1796029444294.jpg';

interface ToeflPageProps {
  onNavigate: (tabId: string) => void;
  onAddBooking: (formData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    service: string;
    residence: string;
    message: string;
  }) => void;
}

interface SectionDetail {
  id: string;
  number: string;
  title: string;
  duration: string;
  questions: string;
  scale: string;
  summary: string;
  tasks: string[];
  coachingFocus: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TOEFL_SECTIONS: SectionDetail[] = [
  {
    id: 'reading',
    number: '01',
    title: 'Reading',
    duration: '35 min',
    questions: '20 questions',
    scale: '0–30 pts',
    summary:
      'Evaluate your ability to read and understand university-level academic texts across natural sciences, humanities, and social sciences.',
    tasks: [
      '2 academic passages (~700 words each) with 10 questions per passage',
      'Factual, negative factual, inference, and rhetorical purpose items',
      'Sentence insertion and 3-point prose summary synthesis tasks',
    ],
    coachingFocus:
      'Timed skimming frameworks, academic vocabulary in context, and elimination patterns for inference traps.',
    icon: BookOpen,
  },
  {
    id: 'listening',
    number: '02',
    title: 'Listening',
    duration: '36 min',
    questions: '28 questions',
    scale: '0–30 pts',
    summary:
      'Measure comprehension of university lectures and everyday campus conversations in realistic academic settings.',
    tasks: [
      '3 academic lectures (3–5 minutes each, 6 questions per lecture)',
      '2 campus conversations (3 minutes each, 5 questions per conversation)',
      'Gist-content, speaker attitude, function, and connecting-content items',
    ],
    coachingFocus:
      'Structured shorthand note-taking, tracking speaker transitions, and identifying implied stance.',
    icon: Headphones,
  },
  {
    id: 'speaking',
    number: '03',
    title: 'Speaking',
    duration: '16 min',
    questions: '4 tasks',
    scale: '0–30 pts',
    summary:
      'Demonstrate clear, well-organized spoken English in response to independent prompts and integrated reading-listening materials.',
    tasks: [
      'Task 1 (Independent): Express and defend a personal viewpoint (15s prep / 45s response)',
      'Task 2 (Integrated Campus): Summarize a campus announcement and student opinion',
      'Tasks 3 & 4 (Integrated Academic): Explain a concept or lecture with examples',
    ],
    coachingFocus:
      'Live microphone drills in our test labs, pacing templates under strict 45–60s clocks, and pronunciation clarity.',
    icon: Mic,
  },
  {
    id: 'writing',
    number: '04',
    title: 'Writing',
    duration: '29 min',
    questions: '2 tasks',
    scale: '0–30 pts',
    summary:
      'Present structured academic arguments cleanly in a timed digital environment without external spelling aids.',
    tasks: [
      'Integrated Writing (20 min): Synthesize points from a short passage and contrasting lecture',
      'Writing for an Academic Discussion (10 min): Contribute an original, well-supported post to a seminar thread',
      'Graded on coherence, source accuracy, lexical range, and grammatical control',
    ],
    coachingFocus:
      'Line-by-line tutor feedback on mock essays, transition fluency, and rapid 10-minute discussion outlining.',
    icon: PenTool,
  },
];

const TOEFL_FAQS = [
  {
    question: 'What identification do I need on TOEFL iBT test day in Kenya?',
    answer:
      'ETS requires a valid, unexpired original international passport for test-center entry in Kenya. Photocopies, expired passports, or digital images are not accepted at check-in. Please verify that the exact spelling on your registration matches your passport.',
  },
  {
    question: 'How long is a TOEFL iBT score valid, and when do results arrive?',
    answer:
      'Official TOEFL iBT scores remain valid for 2 years from your test date. Unofficial Reading and Listening scores appear immediately upon finishing the exam, and your full official score report (out of 120) is typically released online within 4 to 8 days.',
  },
  {
    question: 'Can I take TOEFL preparation classes online or physically at iLearn?',
    answer:
      'Both options are available. You can attend small-group or 1-on-1 physical classes at our Westlands (Nairobi), Eastleigh, Eldoret, or Kapsabet centres, or join live interactive Zoom sessions with full screen-shared mock practice and tutor feedback.',
  },
  {
    question: 'Does iLearn assist with official TOEFL exam registration?',
    answer:
      'Yes. As an official ETS TOEFL partner, iLearn guides candidates through account setup, seat booking at approved test labs in Nairobi and Eldoret, and official score-recipient selection for universities in the US, Canada, UK, and Europe.',
  },
];

const BRANCH_CONTACTS = [
  {
    name: 'Head Office · Westlands, Nairobi',
    address: 'Ground Floor, Sound Plaza, Woodvale Grove Road',
    phone: '(+254) 113 876749',
    phoneRaw: '+254113876749',
  },
  {
    name: 'Eldoret Test & Training Centre',
    address: '1st Floor, Highlands Mall.',
    phone: '(+254) 752 503636',
    phoneRaw: '+254752503636',
  },
  {
    name: 'Eastleigh Office · Nairobi',
    address: 'BBS Mall, 1st Floor, Opp. Taaj Money Transfer',
    phone: '(+254) 101 353731',
    phoneRaw: '+254101353731',
  },
  {
    name: 'Kapsabet Office',
    address: '1st Floor, Raiya Plaza, Opp. Kapsabet Bus Stage',
    phone: '(+254) 756 696250',
    phoneRaw: '+254756696250',
  },
];

export default function ToeflPage({ onNavigate, onAddBooking }: ToeflPageProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>('reading');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgError, setHeroImgError] = useState(false);
  const [coachingImgError, setCoachingImgError] = useState(false);

  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    track: 'TOEFL Exam Booking + Prep Classes',
    branch: 'Nairobi — Westlands (Head Office)',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const activeSection =
    TOEFL_SECTIONS.find((s) => s.id === activeSectionId) || TOEFL_SECTIONS[0];

  const scrollToBooking = () => {
    const target = document.getElementById('toefl-booking-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToStructure = () => {
    const target = document.getElementById('toefl-structure-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim());
    if (
      !formState.firstName.trim() ||
      !formState.lastName.trim() ||
      !emailValid ||
      formState.phone.trim().length < 7
    ) {
      setErrorMsg('Please enter your full name, a valid email address, and a reachable phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const compiledMessage = [
        `Track: ${formState.track}`,
        `Preferred Centre: ${formState.branch}`,
        formState.notes.trim() ? `Notes: ${formState.notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'registration',
          data: {
            firstName: formState.firstName.trim(),
            lastName: formState.lastName.trim(),
            email: formState.email.trim(),
            phone: formState.phone.trim(),
            service: `TOEFL (${formState.track})`,
            residence: formState.branch,
            message: compiledMessage,
          },
        }),
      });

      const resData = await response.json();
      if (!response.ok || !resData.success) {
        throw new Error(resData.error || 'Could not submit your TOEFL request.');
      }

      onAddBooking({
        firstName: formState.firstName.trim(),
        lastName: formState.lastName.trim(),
        email: formState.email.trim(),
        phone: formState.phone.trim(),
        service: 'TOEFL',
        residence: formState.branch,
        message: compiledMessage,
      });

      setSubmitted(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to send request right now. Please try again or call our Westlands desk.';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetBooking = () => {
    setFormState({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      track: 'TOEFL Exam Booking + Prep Classes',
      branch: 'Nairobi — Westlands (Head Office)',
      notes: '',
    });
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <div id="toefl-page-root" className="bg-white text-slate-900">
      {/* 1. HERO SPLIT + QUANTITATIVE STRIP */}
      <section className="bg-[#0B1B3D] text-white pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Left Column */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6 py-2">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-indigo-300 tracking-wide">
                  <span>Official ETS TOEFL Partner</span>
                  <span aria-hidden="true">·</span>
                  <span>Nairobi &amp; Eldoret Test Centres</span>
                </div>

                <h1 className="font-display font-black text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-white [text-wrap:balance] max-w-2xl">
                  TOEFL iBT preparation and official exam booking in Kenya
                </h1>

                <p className="text-base text-slate-300 leading-relaxed max-w-xl font-sans">
                  Prepare with structured 6–8 week coaching built around ETS scoring rubrics, then sit your official computer-based TOEFL iBT exam in our quiet, sound-insulated testing labs.
                </p>
              </div>

              <div className="space-y-6 pt-2">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="inline-flex items-center gap-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                  >
                    <span>Book TOEFL Session</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={scrollToStructure}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-white underline underline-offset-4 decoration-slate-500 hover:decoration-white transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 py-2.5 px-2"
                  >
                    <span>Explore Exam Structure</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 font-sans border-t border-white/10 pt-4">
                  <span>Mon–Fri 8:30 AM – 5:00 PM</span>
                  <span aria-hidden="true">·</span>
                  <span>Sat 8:30 AM – 3:00 PM</span>
                  <span aria-hidden="true">·</span>
                  <span>Physical &amp; Live Online Cohorts</span>
                </div>
              </div>
            </div>

            {/* Hero Right Column: 16:9 Architectural Testing Centre Visual */}
            <div className="lg:col-span-6">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] rounded-2xl overflow-hidden border border-white/15 bg-slate-900">
                {!heroImgError ? (
                  <img
                    src={heroCenterImg}
                    alt="Candidate taking a computer-based TOEFL iBT assessment at a quiet iLearn workstation"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-900 to-indigo-950">
                    <Monitor className="h-10 w-10 text-indigo-400 mb-3" />
                    <p className="text-sm font-semibold text-white">
                      Official Computer-Based TOEFL iBT Lab
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Westlands (Nairobi) &amp; Eldoret Testing Facilities
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Quantitative Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/15">
            <div className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                120 pts
              </div>
              <div className="text-xs font-medium text-slate-300">
                Total TOEFL iBT Scale (4 × 30)
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                &lt; 2 hrs
              </div>
              <div className="text-xs font-medium text-slate-300">
                Streamlined Official Exam Length
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                6–8 wks
              </div>
              <div className="text-xs font-medium text-slate-300">
                Structured Prep Track (100+ Target)
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                98.7%
              </div>
              <div className="text-xs font-medium text-slate-300">
                Candidate Target Achievement Rate
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE TOEFL iBT 4-SECTION BREAKDOWN */}
      <section id="toefl-structure-section" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold text-indigo-600 tracking-wide">
                Exam Anatomy &amp; Scoring
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 [text-wrap:balance]">
                Master every section of the TOEFL iBT exam
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Select a test section below to inspect exact timing, task breakdown, and how our tutors coach you to score 25+ in each band.
              </p>
            </div>

            {/* Segmented Interactive Tab Bar */}
            <div
              role="tablist"
              aria-label="TOEFL iBT Test Sections"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-slate-200 rounded-xl self-start lg:self-auto"
            >
              {TOEFL_SECTIONS.map((sec) => {
                const isActive = sec.id === activeSection.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSectionId(sec.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                      isActive
                        ? 'bg-[#0B1B3D] text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {sec.number}. {sec.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section Content Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                        <activeSection.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 font-medium">
                          Section {activeSection.number}
                        </div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                          {activeSection.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-mono text-slate-600 tabular-nums">
                      <span>{activeSection.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeSection.questions}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-indigo-600">{activeSection.scale}</span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeSection.summary}
                  </p>

                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-slate-900 tracking-wide">
                      What you will face on exam day
                    </div>
                    <ul className="space-y-2.5">
                      {activeSection.tasks.map((task, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                          <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-1" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-1">
                    <div className="text-xs font-semibold text-indigo-600">
                      iLearn Coaching Strategy
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {activeSection.coachingFocus}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Coaching Photo */}
            <div className="lg:col-span-5">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                {!coachingImgError ? (
                  <img
                    src={coachingSessionImg}
                    alt="iLearn tutor guiding a TOEFL candidate through integrated writing and speaking exercises"
                    referrerPolicy="no-referrer"
                    onError={() => setCoachingImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100">
                    <BookOpen className="h-8 w-8 text-indigo-600 mb-2" />
                    <p className="text-sm font-semibold text-slate-900">
                      Guided ETS Practice Sessions
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Individualized scoring feedback across all four modules
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRAINING VS OFFICIAL TEST REGISTRATION (ASYMMETRIC EDITORIAL CAPABILITIES) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-indigo-600 tracking-wide">
              How iLearn Supports Candidates
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 [text-wrap:balance]">
              Preparation classes and official exam registration under one roof
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* 01. Preparation Program */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    01. TOEFL iBT Intensive Coaching
                  </h3>
                  <span className="text-xs font-mono text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                    6–8 Weeks · 100+ Aim
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Designed for undergraduate, postgraduate, and professional visa applicants targeting competitive universities in the United States, Canada, Europe, and beyond.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2">
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-slate-900">
                      Baseline Diagnostic Assessment
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Pinpoint exact score gaps across Reading, Listening, Speaking, and Writing before week one.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-slate-900">
                      Live Grader Essay Reviews
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Structured feedback on Integrated Writing and the Academic Discussion task.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-slate-900">
                      Timed Computer Mock Exams
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Full simulated test runs under official ETS timing to build stamina and pacing.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-slate-900">
                      Flexible Study Schedules
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Morning, afternoon, evening, and Saturday sessions in person or via live Zoom.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-600 font-medium">
                  Physical Classes · Live Online Zoom · 1-on-1 Coaching
                </div>
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Reserve a Prep Seat</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 02. Official Test Booking */}
            <div className="lg:col-span-5 bg-[#0B1B3D] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                  <h3 className="font-display font-bold text-xl text-white">
                    02. Official Exam Registration
                  </h3>
                  <Calendar className="h-5 w-5 text-indigo-300 shrink-0" />
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Skip registration errors and test-day guesswork. As an official TOEFL partner, iLearn handles seat reservation and provides calm, ETS-compliant workstations.
                </p>

                <ul className="space-y-3 pt-1">
                  <li className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-1" />
                    <span>ETS profile verification and error-free passport matching</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-1" />
                    <span>Dedicated acoustic booths and noise-isolating headsets</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-1" />
                    <span>Test dates available across Nairobi and Eldoret centres</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-1" />
                    <span>Free institution score-recipient selection guidance</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="w-full py-3 px-5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer text-center whitespace-nowrap"
                >
                  Request Official Test Seat
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOOKING FORM + BRANCH CENTRES + FAQ */}
      <section id="toefl-booking-section" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Booking & Inquiry Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="toefl-booking-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-5"
                  >
                    <div className="h-14 w-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                      <Check className="h-7 w-7" />
                    </div>
                    <div className="space-y-2 max-w-md mx-auto">
                      <h3 className="font-display font-bold text-2xl text-slate-900">
                        TOEFL Request Received
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Thank you, <strong className="text-slate-900">{formState.firstName}</strong>. An iLearn TOEFL advisor at our <strong className="text-slate-900">{formState.branch}</strong> desk will contact you with upcoming exam dates and class schedules.
                      </p>
                    </div>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleResetBooking}
                        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Submit Another Request
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('courses')}
                        className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Browse All Classes
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="toefl-booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1.5 pb-4 border-b border-slate-200">
                      <div className="text-xs font-semibold text-indigo-600">
                        TOEFL Registration Desk
                      </div>
                      <h2 className="font-display font-bold text-2xl text-slate-900">
                        Book your TOEFL exam or prep cohort
                      </h2>
                      <p className="text-sm text-slate-600">
                        Share your preferred service and branch. Our coordinators respond within business hours.
                      </p>
                    </div>

                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      {errorMsg && (
                        <div
                          role="alert"
                          className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2"
                        >
                          <Info className="h-4 w-4 shrink-0" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="toefl-first-name"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            First Name <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="toefl-first-name"
                            type="text"
                            required
                            disabled={submitting}
                            value={formState.firstName}
                            onChange={(e) =>
                              setFormState({ ...formState, firstName: e.target.value })
                            }
                            placeholder="e.g. Aisha"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="toefl-last-name"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Last Name <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="toefl-last-name"
                            type="text"
                            required
                            disabled={submitting}
                            value={formState.lastName}
                            onChange={(e) =>
                              setFormState({ ...formState, lastName: e.target.value })
                            }
                            placeholder="e.g. Kamau"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="toefl-email"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Email Address <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="toefl-email"
                            type="email"
                            required
                            disabled={submitting}
                            value={formState.email}
                            onChange={(e) =>
                              setFormState({ ...formState, email: e.target.value })
                            }
                            placeholder="name@example.com"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="toefl-phone"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Phone Number <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="toefl-phone"
                            type="tel"
                            required
                            disabled={submitting}
                            value={formState.phone}
                            onChange={(e) =>
                              setFormState({ ...formState, phone: e.target.value })
                            }
                            placeholder="+254 712 345 678"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="toefl-track"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            TOEFL Service Track
                          </label>
                          <select
                            id="toefl-track"
                            disabled={submitting}
                            value={formState.track}
                            onChange={(e) =>
                              setFormState({ ...formState, track: e.target.value })
                            }
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white cursor-pointer"
                          >
                            <option value="TOEFL Exam Booking + Prep Classes">
                              Exam Booking + Prep Classes
                            </option>
                            <option value="TOEFL Prep Classes (Physical)">
                              TOEFL Prep Classes (Physical)
                            </option>
                            <option value="TOEFL Prep Classes (Live Online)">
                              TOEFL Prep Classes (Live Online)
                            </option>
                            <option value="Official TOEFL Exam Seat Only">
                              Official TOEFL Exam Seat Only
                            </option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="toefl-branch"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Preferred Centre
                          </label>
                          <select
                            id="toefl-branch"
                            disabled={submitting}
                            value={formState.branch}
                            onChange={(e) =>
                              setFormState({ ...formState, branch: e.target.value })
                            }
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white cursor-pointer"
                          >
                            <option value="Nairobi — Westlands (Head Office)">
                              Nairobi — Westlands (Head Office)
                            </option>
                            <option value="Eldoret Office">Eldoret Office</option>
                            <option value="Nairobi — Eastleigh Office">
                              Nairobi — Eastleigh Office
                            </option>
                            <option value="Kapsabet Office">Kapsabet Office</option>
                            <option value="Live Online (Zoom)">Live Online (Zoom)</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="toefl-notes"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Target Score &amp; Preferred Exam Date (Optional)
                        </label>
                        <textarea
                          id="toefl-notes"
                          rows={3}
                          disabled={submitting}
                          value={formState.notes}
                          onChange={(e) =>
                            setFormState({ ...formState, notes: e.target.value })
                          }
                          placeholder="Share your target score (e.g. 100+), target university deadline, or preferred intake month."
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white resize-none transition-all"
                        />
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <ShieldCheck className="h-4 w-4 text-indigo-600 shrink-0" />
                          <span>Direct ETS registration guidance included</span>
                        </div>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full sm:w-auto px-7 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center gap-2"
                        >
                          {submitting ? (
                            <>
                              <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <span>Submit TOEFL Request</span>
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Branch Locations & TOEFL FAQs */}
            <div className="lg:col-span-5 space-y-8">
              {/* Branch Contacts & Hours */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                <div className="space-y-1 pb-3 border-b border-slate-200">
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    Test &amp; Training Branches
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                    <span>Mon–Fri: 8:30 AM – 5:00 PM</span>
                    <span aria-hidden="true">·</span>
                    <span>Sat: 8:30 AM – 3:00 PM</span>
                    <span aria-hidden="true">·</span>
                    <span>Sun &amp; Public Holidays: Closed</span>
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  {BRANCH_CONTACTS.map((branch) => (
                    <div key={branch.name} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {branch.name}
                        </span>
                        <a
                          href={`tel:${branch.phoneRaw}`}
                          className="text-xs font-mono font-semibold text-indigo-600 hover:text-indigo-700 tabular-nums whitespace-nowrap shrink-0 flex items-center gap-1"
                        >
                          <Phone className="h-3 w-3" />
                          <span>{branch.phone}</span>
                        </a>
                      </div>
                      <div className="flex items-start gap-1.5 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{branch.address}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TOEFL FAQ Accordion */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h3 className="font-display font-bold text-lg text-slate-900 pb-2 border-b border-slate-200">
                  Frequently Asked Questions
                </h3>
                <div className="divide-y divide-slate-100">
                  {TOEFL_FAQS.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.question} className="py-3 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-3 text-left py-1 cursor-pointer group"
                        >
                          <span className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-indigo-600' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.18 }}
                              className="overflow-hidden"
                            >
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 pb-1">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
