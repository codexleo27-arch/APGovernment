import React, { useState, useMemo } from 'react';
import {
  HelpCircle,
  CheckCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Award,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AP_SCHEMES_LIST } from '../data/schemes';
import { APScheme } from '../types';

interface EligibilityQuizProps {
  onSelectScheme: (schemeId: string) => void;
}

interface QuizAnswers {
  profile?: string;
  familyStatus?: string;
  primaryGoal?: string;
}

export const EligibilityQuiz: React.FC<EligibilityQuizProps> = ({ onSelectScheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);

  // Step 1: Citizen Profile
  const profileOptions = [
    {
      id: 'farmer',
      icon: '🌾',
      label: 'Farmer / Land Cultivator / Tenant',
      telugu: 'రైతు / కౌలు రైతు',
      desc: 'Own cultivable land or hold tenant CCRC card',
    },
    {
      id: 'woman_mother',
      icon: '👩',
      label: 'Woman / Mother',
      telugu: 'మహిళ / విద్యార్థి తల్లి',
      desc: 'Resident woman (18-59 yrs) or mother of school children',
    },
    {
      id: 'youth_student',
      icon: '🎓',
      label: 'Student / Educated Youth',
      telugu: 'యువత / విద్యార్థులు',
      desc: 'Pursuing college or looking for skill & employment allowance',
    },
    {
      id: 'senior_pensioner',
      icon: '🛡️',
      label: 'Senior Citizen (60+) / Pensioner / Widow',
      telugu: 'వృద్ధులు / వికలాంగులు / వితంతువులు',
      desc: 'Eligible for monthly social security DBT pension',
    },
    {
      id: 'driver_fisher',
      icon: '🛺',
      label: 'Auto Driver / Fisherman / Artisan',
      telugu: 'ఆటో డ్రైవర్ / మత్స్యకారుడు',
      desc: 'Self-employed transport driver or registered fisherman',
    },
    {
      id: 'general_bpl',
      icon: '🏠',
      label: 'General Household / White Card Holder',
      telugu: 'తెల్ల రేషన్ కార్డు కుటుంబం',
      desc: 'Seeking free gas, health coverage, or general citizen welfare',
    },
  ];

  // Step 2: Specific Condition depending on Profile
  const getFamilyOptions = () => {
    if (answers.profile === 'farmer') {
      return [
        { id: 'owns_land', label: 'Landowner Farmer (Pattadar Passbook)', telugu: 'వ్యవసాయ భూమి గల రైతు' },
        { id: 'tenant_farmer', label: 'Tenant Farmer with CCRC Agreement', telugu: 'కౌలు రైతు ఒప్పంద పత్రం' },
        { id: 'marine_fisher', label: 'Marine / Inland Fishing Household', telugu: 'చేపల వేట కుటుంబం' },
      ];
    }
    if (answers.profile === 'woman_mother') {
      return [
        { id: 'has_school_kids', label: 'Mother with School Children (Class 1-12)', telugu: 'పాఠశాలకు వెళ్లే పిల్లలు ఉన్న తల్లి' },
        { id: 'woman_18_59', label: 'Woman Aged 18 to 59 Years (Aadabidda Nidhi)', telugu: '18 నుండి 59 సంవత్సరాల మహిళ' },
        { id: 'getting_married', label: 'Bride / Bride’s Family (Chandranna Pelli Kanuka)', telugu: 'వివాహం చేసుకోబోయే యువతులు / వధువులు' },
      ];
    }
    if (answers.profile === 'youth_student') {
      return [
        { id: 'unemployed_youth', label: 'Educated Youth Seeking Allowance & Skills (Yuva Galam)', telugu: 'ఉద్యోగార్థులు / నిరుద్యోగ యువత' },
        { id: 'school_student', label: 'School Student Seeking Nutrition & Midday Meals', telugu: 'పాఠశాల విద్యార్థులు (డొక్కా సీతమ్మ భోజనం)' },
      ];
    }
    if (answers.profile === 'senior_pensioner') {
      return [
        { id: 'age_60_plus', label: 'Senior Citizen Aged 60+ (NTR Bharosa Pension ₹4,000)', telugu: '60 ఏళ్లు పైబడిన వృద్ధులు' },
        { id: 'differently_abled', label: 'Specially Abled / Disability (NTR Pension ₹6,000)', telugu: 'దివ్యాంగులు (వికలాంగుల పెన్షన్)' },
        { id: 'widow_weaver', label: 'Widow / Weaver / Toddy Tapper (Pension ₹4,000)', telugu: 'వితంతు / చేనేత / కల్లు గీత కార్మికులు' },
      ];
    }
    if (answers.profile === 'driver_fisher') {
      return [
        { id: 'auto_taxi_owner', label: 'Self-Employed Auto / Taxi / Cab Driver Owner', telugu: 'స్వంత ఆటో/క్యాబ్ డ్రైవర్' },
        { id: 'marine_boat', label: 'Fisherman Household (Ban Period Relief & Fuel)', telugu: 'సముద్ర వేట నిషేధ పరిహారం' },
        { id: 'bc_artisan', label: 'BC Traditional Artisan / Tailor / Barber (Adarana 3.0)', telugu: 'చేతివృత్తుల కార్మికులు (ఆదరణ 3.0)' },
      ];
    }
    return [
      { id: 'has_white_card', label: 'Possess AP White Ration / Rice Card (Deepam 2.0 Free Gas)', telugu: 'తెల్ల రేషన్ కార్డు కలిగి ఉన్నాము' },
      { id: 'bpl_income', label: 'Seeking NTR Housing Subsidy & Clean Drinking Water', telugu: 'గృహ నిర్మాణం & మంచినీటి సౌకర్యం' },
      { id: 'need_cooking_gas', label: 'Active LPG Connection for 3 Free Gas Refills', telugu: 'గ్యాస్ కనెక్షన్ కలిగి ఉన్నాము' },
    ];
  };

  // Step 3: Priority Benefit Choice
  const goalOptions = [
    {
      id: 'direct_cash',
      label: 'Direct Cash Transfer / Annadata Sukhibhava',
      telugu: 'రైతుకు ₹20,000 నేరుగా నగదు బదిలీ',
      desc: 'Annual financial assistance to farmer bank account',
    },
    {
      id: 'women_empowerment',
      label: 'Women Empowerment (Aadabidda Nidhi & Thalliki Vandanam)',
      telugu: 'మహిళలకు ₹1,500/నెల & ₹15,000/ఏడాది',
      desc: 'Monthly cash allowance or school child mother grant',
    },
    {
      id: 'monthly_pension',
      label: 'NTR Bharosa Monthly Doorstep Pension (₹4,000 - ₹15,000)',
      telugu: 'ప్రతినెల 1వ తేదీన ఇంటివద్దే పెన్షన్',
      desc: 'Doorstep monthly cash support for elderly & vulnerable',
    },
    {
      id: 'free_gas_transport',
      label: 'Deepam 2.0 (3 Free Cylinders) & Free Bus Travel',
      telugu: '3 ఉచిత గ్యాస్ సిలిండర్లు & ఉచిత బస్సు ప్రయాణం',
      desc: 'Super Six household welfare and women mobility',
    },
    {
      id: 'healthcare_cover',
      label: 'NTR Vaidya Seva Cashless Medical Treatment (₹25 Lakhs)',
      telugu: 'ఎన్టీఆర్ వైద్య సేవ ఉచిత చికిత్స',
      desc: 'Comprehensive hospital coverage for entire family',
    },
  ];

  // Matched schemes calculation
  const matchedSchemes = useMemo(() => {
    if (!answers.profile) return [];

    const matches: { scheme: APScheme; matchScore: number; reason: string }[] = [];

    // Evaluate matching schemes based on user inputs
    AP_SCHEMES_LIST.forEach((scheme) => {
      let score = 0;
      let reason = '';

      if (answers.profile === 'farmer') {
        if (scheme.id === 'annadata-sukhibhava') {
          score += 95;
          reason = '₹20,000/yr financial support (PM-Kisan + AP Govt) for landholding & tenant farmers.';
        }
        if (answers.familyStatus === 'marine_fisher' && scheme.id === 'matsyakara-bharosa') {
          score += 100;
          reason = '₹10,000 seasonal ban relief grant + diesel subsidy for fishing families.';
        }
      }

      if (answers.profile === 'woman_mother') {
        if (answers.familyStatus === 'has_school_kids' && scheme.id === 'thalliki-vandanam') {
          score += 100;
          reason = '₹15,000 annual direct benefit directly to mother’s bank account per school student.';
        }
        if (scheme.id === 'aadabidda-nidhi') {
          score += 90;
          reason = '₹1,500 monthly (₹18,000/year) Maha Shakthi assistance for women aged 18 to 59.';
        }
        if (scheme.id === 'free-rtc-bus-travel') {
          score += 85;
          reason = '100% zero-fare travel across APSRTC buses for all AP women.';
        }
        if (answers.familyStatus === 'getting_married' && scheme.id === 'chandranna-pelli-kanuka') {
          score += 98;
          reason = 'Financial marriage incentive grant from ₹50,000 up to ₹1,50,000 for brides.';
        }
      }

      if (answers.profile === 'youth_student') {
        if (scheme.id === 'yuva-galam-allowance') {
          score += 100;
          reason = '₹3,000 monthly unemployment allowance + free skill training & mega job placement.';
        }
        if (answers.familyStatus === 'school_student' && scheme.id === 'dokka-seethamma-bhojanam') {
          score += 95;
          reason = 'High-nutrition hygienic hot cooked school meals and health drinks.';
        }
        if (scheme.id === 'thalliki-vandanam') {
          score += 80;
          reason = '₹15,000 education grant per school student to mother.';
        }
      }

      if (answers.profile === 'senior_pensioner') {
        if (scheme.id === 'ntr-bharosa-pension') {
          score += 100;
          reason = '₹4,000 to ₹15,000 enhanced monthly doorstep social security pension.';
        }
      }

      if (answers.profile === 'driver_fisher') {
        if (answers.familyStatus === 'auto_taxi_owner' && scheme.id === 'auto-driver-seva') {
          score += 100;
          reason = '₹10,000 annual grant for auto & taxi driver-owners towards fitness & insurance.';
        }
        if (answers.familyStatus === 'marine_boat' && scheme.id === 'matsyakara-bharosa') {
          score += 100;
          reason = '₹10,000 annual fishing relief allowance & diesel subsidy.';
        }
        if (answers.familyStatus === 'bc_artisan' && scheme.id === 'adarana-artisan-support') {
          score += 100;
          reason = '70%–90% subsidy on modern machinery & equipment toolkits for BC artisans.';
        }
      }

      // Universal scheme matches
      if (answers.primaryGoal === 'free_gas_transport' || scheme.id === 'deepam-free-gas') {
        if (scheme.id === 'deepam-free-gas') {
          score += 85;
          reason = reason || '3 free LPG domestic cooking gas refills every calendar year.';
        }
      }

      if (answers.primaryGoal === 'healthcare_cover' || scheme.id === 'ntr-vaidya-seva') {
        if (scheme.id === 'ntr-vaidya-seva') {
          score += 80;
          reason = reason || 'Cashless treatment up to ₹25 Lakhs across 3,250+ network hospitals.';
        }
      }

      if (score > 0) {
        matches.push({ scheme, matchScore: score, reason });
      }
    });

    // Sort by match score descending
    return matches.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
  }, [answers]);

  const handleSelectProfile = (profileId: string) => {
    setAnswers((prev) => ({ ...prev, profile: profileId, familyStatus: undefined }));
    setCurrentStep(2);
  };

  const handleSelectFamily = (familyId: string) => {
    setAnswers((prev) => ({ ...prev, familyStatus: familyId }));
    setCurrentStep(3);
  };

  const handleSelectGoal = (goalId: string) => {
    setAnswers((prev) => ({ ...prev, primaryGoal: goalId }));
    setCurrentStep(4); // Results step
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(1);
    setSelectedSchemeId(null);
  };

  const handleApplyWithScheme = (schemeId: string) => {
    setSelectedSchemeId(schemeId);
    onSelectScheme(schemeId);
    // Smooth scroll down to registration form
    const formElement = document.getElementById('scheme-registration-card');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      id="eligibility-quiz-section"
      className="bg-white rounded-2xl border border-emerald-200/90 shadow-sm overflow-hidden mb-6 transition-all duration-300 ease-out animate-fade-in-up"
    >
      {/* Quiz Header Bar (Collapsible / Banner) */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3.5 sm:p-4 bg-gradient-to-r from-emerald-50 via-teal-50/60 to-slate-50 cursor-pointer hover:bg-emerald-100/50 transition-colors duration-200 select-none"
      >
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-xs flex-shrink-0 transition-transform duration-200 hover:scale-105">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider bg-emerald-200/80 text-emerald-900 px-1.5 py-0.5 rounded-full">
                Interactive Assistant
              </span>
              {currentStep === 4 && (
                <span className="text-[9px] sm:text-[10px] font-bold text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded-full animate-fade-in-scale">
                  {matchedSchemes.length} Matched
                </span>
              )}
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 truncate">
              Check Eligibility (అర్హత పరిశీలన)
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-600 truncate">
              Answer 3 quick questions to discover your eligible welfare benefits.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 flex-shrink-0">
          <span className="hidden sm:inline">
            {isOpen ? 'Minimize' : 'Start'}
          </span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-emerald-200 flex items-center justify-center text-emerald-800 shadow-2xs transition-transform duration-200">
            {isOpen ? <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </div>
        </div>
      </div>

      {/* Quiz Body */}
      {isOpen && (
        <div className="p-3.5 sm:p-5 border-t border-emerald-100/80 bg-white animate-fade-in-down transition-all duration-300">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-slate-100 text-xs">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-bold text-emerald-900 text-[11px] sm:text-xs whitespace-nowrap">
                {currentStep === 4 ? 'Completed' : `Step ${currentStep} of 3`}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-600 text-[11px] sm:text-xs truncate">
                {currentStep === 1 && 'Citizen category'}
                {currentStep === 2 && 'Specific details'}
                {currentStep === 3 && 'Key benefit'}
                {currentStep === 4 && 'Your Eligible Schemes'}
              </span>
            </div>

            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-1 text-slate-500 hover:text-slate-800 font-semibold transition-colors duration-150 text-[11px] sm:text-xs flex-shrink-0"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* STEP 1: Profile Category */}
          {currentStep === 1 && (
            <div className="space-y-2.5 animate-fade-in-up">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                1. What describes you or your primary family member best?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {profileOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectProfile(opt.id)}
                    className="text-left p-2.5 sm:p-3 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 transition-all duration-200 ease-out hover:shadow-xs active:scale-[0.99] flex items-start gap-2.5 group"
                  >
                    <span className="text-xl sm:text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200">{opt.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-emerald-900 transition-colors truncate">
                        {opt.label}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-emerald-700 font-medium truncate">
                        {opt.telugu}
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {opt.desc}
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all flex-shrink-0 self-center" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Family Status / Specific Condition */}
          {currentStep === 2 && (
            <div className="space-y-2.5 animate-fade-in-up">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                2. Which of the following applies to your current family situation?
              </h4>
              <div className="space-y-1.5">
                {getFamilyOptions().map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectFamily(opt.id)}
                    className="w-full text-left p-2.5 sm:p-3 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 transition-all duration-200 ease-out hover:shadow-xs active:scale-[0.99] flex items-center justify-between gap-2.5 group"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-emerald-900 transition-colors truncate">
                        {opt.label}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-emerald-700 font-medium truncate">
                        {opt.telugu}
                      </div>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Goal / Benefit Priority */}
          {currentStep === 3 && (
            <div className="space-y-2.5 animate-fade-in-up">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                3. What type of welfare benefit are you primarily seeking?
              </h4>
              <div className="space-y-1.5">
                {goalOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectGoal(opt.id)}
                    className="w-full text-left p-2.5 sm:p-3 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 transition-all duration-200 ease-out hover:shadow-xs active:scale-[0.99] flex items-center justify-between gap-2.5 group"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-emerald-900 transition-colors truncate">
                        {opt.label}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-emerald-700 font-medium truncate">
                        {opt.telugu}
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 truncate">
                        {opt.desc}
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Results & Matched Schemes */}
          {currentStep === 4 && (
            <div className="space-y-3 animate-fade-in-scale">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700" />
                    <span>Eligible Schemes Identified</span>
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-600">
                    Based on your profile, you meet the criteria for:
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[11px] sm:text-xs text-emerald-800 hover:underline font-semibold"
                >
                  Retake Quiz
                </button>
              </div>

              {matchedSchemes.length === 0 ? (
                <div className="p-4 text-center bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 animate-fade-in-scale">
                  <p className="font-semibold text-slate-800">No exact match found for this filter combination.</p>
                  <p className="mt-1 text-[11px]">You can still choose any active scheme directly from the registration form below.</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {matchedSchemes.map(({ scheme, reason }, idx) => {
                    const isSelected = selectedSchemeId === scheme.id;
                    return (
                      <div
                        key={scheme.id}
                        style={{ animationDelay: `${idx * 60}ms` }}
                        className={`p-3 sm:p-3.5 rounded-xl border transition-all duration-200 ease-out animate-fade-in-up ${
                          isSelected
                            ? 'bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-500/20'
                            : 'bg-slate-50/60 border-slate-200 hover:border-emerald-300'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap mb-1">
                              <span className="bg-emerald-700 text-white text-[9px] sm:text-[10px] font-bold px-1.5 py-0.2 rounded-full uppercase">
                                {scheme.categoryLabel}
                              </span>
                              <span className="bg-amber-100 text-amber-900 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.2 rounded-full flex items-center gap-1">
                                <Award className="w-2.5 h-2.5" />
                                Eligible
                              </span>
                            </div>

                            <h5 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                              {scheme.name}
                            </h5>
                            <p className="text-[11px] sm:text-xs text-emerald-800 font-medium truncate">
                              {scheme.teluguName}
                            </p>
                            <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                              <strong className="text-slate-800">Benefit: </strong>
                              {scheme.benefits}
                            </p>
                            <p className="text-[10px] sm:text-[11px] text-emerald-700 mt-0.5">
                              💡 <em>{reason}</em>
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleApplyWithScheme(scheme.id)}
                            className={`flex-shrink-0 px-3.5 py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-200 ease-out shadow-xs active:scale-[0.98] w-full sm:w-auto ${
                              isSelected
                                ? 'bg-emerald-800 text-white'
                                : 'bg-emerald-700 hover:bg-emerald-800 text-white hover:shadow-sm'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <CheckCircle className="w-3.5 h-3.5 text-amber-300" />
                                <span>Selected in Form</span>
                              </>
                            ) : (
                              <>
                                <span>Apply in Form</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
