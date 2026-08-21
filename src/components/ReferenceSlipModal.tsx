import React from 'react';
import { X, Printer, Landmark, CheckCircle2, ShieldCheck, Download } from 'lucide-react';
import { SubmissionRecord } from '../types';

interface ReferenceSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  submission: SubmissionRecord | null;
}

export const ReferenceSlipModal: React.FC<ReferenceSlipModalProps> = ({
  isOpen,
  onClose,
  submission,
}) => {
  if (!isOpen || !submission) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="receipt-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150"
    >
      <div
        id="receipt-modal-card"
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-300 overflow-hidden my-auto"
      >
        {/* Modal Controls Bar */}
        <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold tracking-wide uppercase">
              Official Registration Acknowledgment
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
              title="Print Receipt"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Slip</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
              aria-label="Close receipt"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Slip Content */}
        <div id="printable-acknowledgment-slip" className="p-4 sm:p-7 space-y-4 sm:space-y-5 text-slate-800 bg-white">
          {/* Slip Header */}
          <div className="text-center border-b-2 border-slate-800 pb-3 sm:pb-4">
            <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-900 text-white mb-1.5 shadow-xs">
              <Landmark className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" />
            </div>
            <h2 className="text-sm sm:text-base md:text-lg font-black text-slate-900 tracking-tight uppercase">
              Government of Andhra Pradesh
            </h2>
            <p className="text-[11px] sm:text-xs font-bold text-emerald-800">
              ఆంధ్రప్రదేశ్ ప్రభుత్వం • నవరత్నాలు / సూపర్ సిక్స్ పథకాలు
            </p>
            <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium mt-0.5">
              Citizen Welfare Direct Benefit Transfer (DBT) Portal
            </p>
            <div className="inline-block mt-1.5 bg-emerald-100 border border-emerald-300 text-emerald-900 text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full">
              PROVISIONAL REGISTRATION SLIP
            </div>
          </div>

          {/* Reference Banner */}
          <div className="bg-slate-50 border border-slate-300 p-2.5 sm:p-3 rounded-xl text-center">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-widest block">
              Application Reference Number
            </span>
            <span className="text-base sm:text-lg md:text-xl font-black font-mono text-emerald-900 tracking-wider">
              {submission.referenceId}
            </span>
            <div className="flex items-center justify-center gap-1 text-emerald-700 text-[11px] sm:text-xs font-bold mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Status: Successfully Recorded</span>
            </div>
          </div>

          {/* Beneficiary Details Grid */}
          <div className="divide-y divide-slate-200 text-xs sm:text-sm">
            <div className="py-2 flex justify-between items-center gap-2">
              <span className="text-slate-500 font-medium">Beneficiary Name:</span>
              <strong className="text-slate-900 font-bold text-right truncate max-w-[180px] sm:max-w-none">{submission.fullName}</strong>
            </div>

            <div className="py-2 flex justify-between items-center gap-2">
              <span className="text-slate-500 font-medium">Registered Phone:</span>
              <strong className="text-slate-900 font-bold font-mono">+91 {submission.phoneNumber}</strong>
            </div>

            <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <span className="text-slate-500 font-medium">Selected Scheme:</span>
              <div className="sm:text-right min-w-0">
                <strong className="text-emerald-900 font-bold block text-xs sm:text-sm">{submission.schemeName}</strong>
                <span className="text-[11px] sm:text-xs text-slate-600 block">{submission.teluguName}</span>
              </div>
            </div>

            <div className="py-2 flex justify-between items-center gap-2">
              <span className="text-slate-500 font-medium">Timestamp:</span>
              <span className="text-slate-800 font-mono text-[11px] sm:text-xs">{submission.formattedDate}</span>
            </div>

            <div className="py-2 flex justify-between items-center gap-2">
              <span className="text-slate-500 font-medium">Verification Gateway:</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1 text-xs">
                <ShieldCheck className="w-3.5 h-3.5" /> MeeSeva / DBT Hub
              </span>
            </div>
          </div>

          {/* Instructions Box */}
          <div className="p-2.5 sm:p-3 bg-amber-50 border border-amber-200 rounded-xl text-[10px] sm:text-[11px] text-amber-900 space-y-1">
            <p className="font-bold">Next Steps for Beneficiary:</p>
            <ul className="list-disc pl-4 space-y-0.5 text-amber-800">
              <li>Keep this reference ID safe for all future inquiry and installment verification.</li>
              <li>Download the official AP Schemes mobile application to check DBT credit dates.</li>
              <li>For assistance, contact the Spandana citizen helpline at <strong>1902</strong>.</li>
            </ul>
          </div>

          {/* Footer of slip */}
          <div className="text-center text-[9px] sm:text-[10px] text-slate-400 border-t border-slate-200 pt-2.5">
            Computer generated acknowledgment. No physical signature required.
          </div>
        </div>

        {/* Action Button at bottom */}
        <div className="bg-slate-50 px-4 sm:px-6 py-3 border-t border-slate-200 flex items-center justify-between no-print">
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg"
          >
            Back
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Print Slip (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
