import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Smartphone,
  Award,
  Sparkles,
} from 'lucide-react';
import { Header } from './components/Header';
import { RegistrationStepper } from './components/RegistrationStepper';
import { EligibilityQuiz } from './components/EligibilityQuiz';
import { SchemeForm } from './components/SchemeForm';
import { AppDownloadModal } from './components/AppDownloadModal';
import { ReferenceSlipModal } from './components/ReferenceSlipModal';
import { Footer } from './components/Footer';
import { SubmissionApiResponse, SubmissionRecord } from './types';
import { triggerRegistrationConfetti } from './lib/confetti';
import cbnPosterImg from './assets/images/cbn_schemes_poster_1787350127197.jpg';

export default function App() {
  const [submissionData, setSubmissionData] = useState<SubmissionRecord | null>(null);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [activeSchemeId, setActiveSchemeId] = useState<string | null>(null);

  const handleFormSuccess = (response: SubmissionApiResponse) => {
    if (response.data) {
      setSubmissionData(response.data);
      setIsDownloadModalOpen(true);
      // Trigger festive celebration confetti
      triggerRegistrationConfetti();
    }
  };

  const handleSchemeSelectedFromQuiz = (schemeId: string) => {
    setActiveSchemeId(schemeId);
  };

  const currentStep = submissionData ? 3 : activeSchemeId ? 2 : 1;

  const handleStepClick = (step: number) => {
    if (step === 1) {
      document.getElementById('eligibility-quiz-section')?.scrollIntoView({ behavior: 'smooth' });
    } else if (step === 2) {
      document.getElementById('scheme-registration-card')?.scrollIntoView({ behavior: 'smooth' });
    } else if (step === 3 && submissionData) {
      setIsDownloadModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans antialiased selection:bg-emerald-200 selection:text-emerald-950">
      {/* Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {/* Clean Hero & Intro Section */}
        <section className="bg-gradient-to-b from-emerald-900 via-emerald-850 to-emerald-950 text-white pt-6 sm:pt-10 pb-12 sm:pb-16 px-3 sm:px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-2.5 sm:space-y-3.5">
            {/* Official Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-emerald-800/80 border border-emerald-600/40 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold text-emerald-200 shadow-xs max-w-full">
              <Award className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
              <span className="truncate">Government of Andhra Pradesh • Citizen Portal</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-snug">
              AP Government Schemes Registration
            </h1>

            {/* Short Introduction */}
            <p className="text-xs sm:text-sm text-emerald-100/90 max-w-lg mx-auto leading-relaxed">
              Select your scheme, enter your mobile number and name to register for direct welfare benefits and download the official citizen mobile application.
            </p>

            {/* Key Assurance Indicators */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5 sm:gap-6 text-[11px] sm:text-xs text-emerald-200 font-medium">
              <div className="flex items-center gap-1 bg-emerald-950/40 px-2 py-0.5 rounded-md sm:bg-transparent sm:p-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>DBT Direct Transfer</span>
              </div>
              <div className="flex items-center gap-1 bg-emerald-950/40 px-2 py-0.5 rounded-md sm:bg-transparent sm:p-0">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Aadhaar Verified</span>
              </div>
              <div className="flex items-center gap-1 bg-emerald-950/40 px-2 py-0.5 rounded-md sm:bg-transparent sm:p-0">
                <Smartphone className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
                <span>Official App</span>
              </div>
            </div>
          </div>
        </section>

        {/* Focused Main Container: Progress Stepper, Eligibility Quiz & Scheme Registration */}
        <section className="max-w-2xl mx-auto px-4 -mt-8 relative z-20">
          {/* Official CM Leadership Poster Banner */}
          <div
            id="cm-chandrababu-naidu-poster-banner"
            className="mb-4 sm:mb-5 rounded-2xl overflow-hidden shadow-lg border border-amber-400/40 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white relative animate-fade-in-up"
          >
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-slate-900">
              <img
                src={cbnPosterImg}
                alt="Hon'ble Chief Minister Sri Nara Chandrababu Naidu - Government of Andhra Pradesh"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent flex flex-col justify-end p-3.5 sm:p-5">
                <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
                  <span className="bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-black px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                    సూపర్ సిక్స్ పథకాలు
                  </span>
                  <span className="bg-emerald-800/80 text-emerald-100 border border-emerald-500/30 text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-full">
                    నవ్యాంధ్ర సంక్షేమ విజన్
                  </span>
                </div>
                <h2 className="text-sm sm:text-lg md:text-xl font-bold text-white tracking-tight drop-shadow-md">
                  శ్రీ నారా చంద్రబాబు నాయుడు • గౌరవ ముఖ్యమంత్రి
                </h2>
                <p className="text-[11px] sm:text-xs text-amber-200/90 font-medium drop-shadow-sm line-clamp-1">
                  Hon'ble Chief Minister Sri Nara Chandrababu Naidu • Andhra Pradesh Welfare &amp; DBT
                </p>
              </div>
            </div>
          </div>

          {/* Progress Stepper Bar */}
          <RegistrationStepper
            currentStep={currentStep}
            onStepClick={handleStepClick}
          />

          {/* Quick Eligibility Quiz */}
          <EligibilityQuiz onSelectScheme={handleSchemeSelectedFromQuiz} />

          {/* Main Registration Form */}
          <SchemeForm
            onSuccess={handleFormSuccess}
            preselectedSchemeId={activeSchemeId}
          />
        </section>
      </main>

      {/* App Download Modal */}
      <AppDownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        submissionData={submissionData}
        onOpenReceipt={() => {
          setIsDownloadModalOpen(false);
          setIsReceiptModalOpen(true);
        }}
      />

      {/* Printable Reference Receipt Modal */}
      <ReferenceSlipModal
        isOpen={isReceiptModalOpen}
        onClose={() => setIsReceiptModalOpen(false)}
        submission={submissionData}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
