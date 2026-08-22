import React, { useEffect, useState } from 'react';
import {
  Download,
  X,
  Smartphone,
  CheckCircle,
  Copy,
  Check,
  FileText,
  Shield,
  Sparkles,
  ArrowDownToLine,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { APGovtLogo } from './APGovtLogo';
import { SubmissionRecord } from '../types';
import { triggerRegistrationConfetti } from '../lib/confetti';

interface AppDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  submissionData: SubmissionRecord | null;
  onOpenReceipt: () => void;
}

export const AppDownloadModal: React.FC<AppDownloadModalProps> = ({
  isOpen,
  onClose,
  submissionData,
  onOpenReceipt,
}) => {
  const [copied, setCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [downloadCompleted, setDownloadCompleted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      try {
        triggerRegistrationConfetti();
      } catch {
        // Safe fallback
      }
    }
  }, [isOpen]);

  if (!isOpen || !submissionData) return null;

  const APK_DOWNLOAD_URL =
    'https://github.com/patanking8989-lgtm/Frontend/releases/download/Government-Schmes/Government_Schmes.apk';

  const handleCopyRef = () => {
    navigator.clipboard.writeText(submissionData.referenceId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const schemeTitle = submissionData.schemeName;
    const refId = submissionData.referenceId;
    const ackNo = submissionData.acknowledgementNumber;
    const shareMessage = `*Andhra Pradesh Government Schemes Portal*\n\n` +
      `✅ *Scheme Applied:* ${schemeTitle} (${submissionData.teluguName})\n` +
      `📋 *Application Ref:* ${refId}\n` +
      `🔢 *Ack No:* ${ackNo}\n\n` +
      `📲 *Download Official Android App (APK):*\n${APK_DOWNLOAD_URL}\n\n` +
      `Check eligibility & apply for Super Six schemes (Annadata Sukhibhava, Thalliki Vandanam, Aadabidda Nidhi, Deepam 2.0 & more) online here:\n` +
      `${window.location.origin}`;

    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyShareLink = () => {
    const url = window.location.origin;
    navigator.clipboard.writeText(url);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const triggerDirectApkDownload = () => {
    const link = document.createElement('a');
    link.href = APK_DOWNLOAD_URL;
    link.download = 'Government_Schmes.apk';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadApp = () => {
    if (downloadCompleted) {
      triggerDirectApkDownload();
      return;
    }

    setDownloadProgress(20);
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev === null) return 20;
        if (prev >= 100) {
          clearInterval(interval);
          setDownloadCompleted(true);
          triggerDirectApkDownload();
          return 100;
        }
        return prev + 35;
      });
    }, 150);
  };

  return (
    <div
      id="app-download-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        id="app-download-modal-container"
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in zoom-in-95 duration-200"
      >
        {/* Top Header Banner */}
        <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white p-4 sm:p-6 relative overflow-hidden text-center sm:text-left">
          <div className="absolute -right-4 -bottom-4 opacity-15 pointer-events-none">
            <APGovtLogo size="xl" variant="circular" showBorder={false} />
          </div>

          {/* Close button */}
          <button
            id="modal-close-button"
            onClick={onClose}
            className="absolute top-3.5 right-3.5 text-emerald-200 hover:text-white bg-emerald-950/40 hover:bg-emerald-950/60 p-1.5 rounded-full transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <APGovtLogo size="xs" variant="circular" />
            <span className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
              <CheckCircle className="w-3 h-3 text-slate-950" />
              Registration Confirmed
            </span>
          </div>

          <h2 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight">
            నమోదు పూర్తి • Download App
          </h2>
          <p className="text-[11px] sm:text-xs text-emerald-100/90 mt-1 max-w-md leading-relaxed">
            Download the official mobile app to track your application approval, DBT credit alerts, and installment schedule.
          </p>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-3.5 sm:space-y-4">
          {/* Citizen Reference Card */}
          <div
            id="citizen-reference-badge"
            className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5"
          >
            <div className="min-w-0">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Application Reference ID
              </span>
              <span className="text-base sm:text-lg font-black font-mono text-emerald-900 tracking-tight">
                {submissionData.referenceId}
              </span>
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 truncate">
                <strong className="text-slate-800">{submissionData.fullName}</strong> • +91 {submissionData.phoneNumber}
              </p>
            </div>

            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              <button
                id="copy-ref-id-btn"
                type="button"
                onClick={handleCopyRef}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition-colors shadow-2xs"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-bold text-xs">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-xs">Copy ID</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenReceipt}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors shadow-2xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="text-xs">Receipt</span>
              </button>
            </div>
          </div>

          {/* Scheme Enrolled Banner */}
          <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] text-emerald-800 font-semibold uppercase tracking-wider">
                Enrolled Scheme
              </p>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {submissionData.schemeName}
              </h4>
              <p className="text-[11px] text-slate-600 truncate">
                {submissionData.teluguName}
              </p>
            </div>
          </div>

          {/* Download Action Section */}
          <div className="space-y-2.5 pt-1">
            <button
              id="modal-download-app-button"
              type="button"
              onClick={handleDownloadApp}
              disabled={downloadProgress !== null && downloadProgress < 100}
              className={`w-full py-3 sm:py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm text-white flex items-center justify-center gap-2 shadow-md transition-all ${
                downloadCompleted
                  ? 'bg-emerald-700 hover:bg-emerald-800 shadow-emerald-800/20'
                  : downloadProgress !== null
                  ? 'bg-emerald-800/90'
                  : 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 hover:from-emerald-800 hover:to-teal-900 shadow-emerald-900/20 active:scale-[0.99]'
              }`}
            >
              {downloadCompleted ? (
                <>
                  <Check className="w-4 h-4 text-amber-300" />
                  <span>APK Downloaded • Ready to Install</span>
                </>
              ) : downloadProgress !== null ? (
                <div className="w-full flex flex-col items-center gap-1.5">
                  <div className="flex items-center gap-2">
                    <ArrowDownToLine className="w-4 h-4 animate-bounce" />
                    <span>Downloading AP Schemes App ({downloadProgress}%)</span>
                  </div>
                  <div className="w-full bg-emerald-950/40 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-amber-300 h-full transition-all duration-200"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Get App</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
              <span className="font-mono text-[10px] sm:text-[11px] text-slate-600">
                v2.4.1 • Official Android APK
              </span>
              <span className="flex items-center gap-1 text-emerald-700 font-medium">
                <Shield className="w-3 h-3" />
                Verified &amp; Safe
              </span>
            </div>

            {/* WhatsApp Share Options */}
            <div className="pt-2.5 border-t border-slate-200/80 space-y-1.5">
              <button
                id="modal-whatsapp-share-button"
                type="button"
                onClick={handleWhatsAppShare}
                className="w-full py-2.5 sm:py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] flex items-center justify-center gap-2 shadow-sm transition-all duration-200 active:scale-[0.99]"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Share on WhatsApp</span>
                <span className="text-[10px] bg-black/15 px-1.5 py-0.2 rounded-full font-medium ml-0.5">
                  వాట్సాప్
                </span>
              </button>

              <div className="flex items-center justify-center">
                <button
                  id="modal-copy-share-link-button"
                  type="button"
                  onClick={handleCopyShareLink}
                  className="text-[11px] sm:text-xs text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <Share2 className="w-3 h-3 text-slate-500" />
                  <span>{shareCopied ? 'Link Copied to Clipboard!' : 'Share with Family & Friends'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="bg-slate-50 px-4 sm:px-6 py-2.5 sm:py-3 border-t border-slate-200 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3.5 py-1.5 rounded-xl hover:bg-slate-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
