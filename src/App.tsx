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
import { SchemeBannerCarousel } from './components/SchemeBannerCarousel';
import { SchemeForm } from './components/SchemeForm';
import { AppDownloadModal } from './components/AppDownloadModal';
import { ReferenceSlipModal } from './components/ReferenceSlipModal';
import { Footer } from './components/Footer';
import { APGovtLogo } from './components/APGovtLogo';
import { SupportChatWidget } from './components/SupportChatWidget';
import { SubmissionApiResponse, SubmissionRecord } from './types';
import { triggerRegistrationConfetti } from './lib/confetti';

export default function App() {
  const [submissionData, setSubmissionData] = useState<SubmissionRecord | null>(null);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [isSupportChatOpen, setIsSupportChatOpen] = useState(false);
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
      <Header onOpenSupport={() => setIsSupportChatOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {/* Clean Hero & Intro Section */}
        <section className="bg-gradient-to-b from-emerald-900 via-emerald-850 to-emerald-950 text-white pt-6 sm:pt-10 pb-12 sm:pb-16 px-3 sm:px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-2.5 sm:space-y-3.5">
            {/* Official Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-emerald-800/90 border border-emerald-500/50 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold text-emerald-100 shadow-md max-w-full backdrop-blur-xs">
              <APGovtLogo size="xs" variant="circular" />
              <span className="truncate">Government of Andhra Pradesh • ఆంధ్రప్రదేశ్ ప్రభుత్వం</span>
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
          {/* Dynamic Government Scheme Promotional Image Banner Carousel */}
          <SchemeBannerCarousel onSelectScheme={handleSchemeSelectedFromQuiz} />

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

      {/* Mock Live-Chat Support Widget with Mobile-friendly drawer and header trigger */}
      <SupportChatWidget
        isOpen={isSupportChatOpen}
        onOpenChange={setIsSupportChatOpen}
        selectedSchemeName={submissionData?.schemeName || undefined}
        citizenName={submissionData?.fullName}
        phoneNumber={submissionData?.phoneNumber}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
