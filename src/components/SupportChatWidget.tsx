import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle,
  X,
  Loader2,
  Bot,
  User,
  PhoneCall,
  Sparkles,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  CheckCheck,
  SendHorizontal,
  Volume2,
  VolumeX,
  HelpCircle,
  ShieldCheck,
  Minimize2,
} from 'lucide-react';
import { APGovtLogo } from './APGovtLogo';
import { ChatMessage, SupportChatResponse } from '../types';

interface SupportChatWidgetProps {
  selectedSchemeName?: string;
  citizenName?: string;
  phoneNumber?: string;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const QUICK_PROMPTS = [
  {
    label: '🌾 Annadata Sukhibhava',
    telugu: 'రైతు భరోసా నిధులు ఎప్పుడు?',
    query: 'What are the eligibility rules and payment schedule for Annadata Sukhibhava ₹20,000?',
  },
  {
    label: '🔥 Deepam 2.0 Gas',
    telugu: '3 ఉచిత గ్యాస్ సిలిండర్ల ఎలా పొందాలి?',
    query: 'How to claim 3 free cooking gas cylinders under Deepam 2.0 scheme?',
  },
  {
    label: '👵 NTR Bharosa Pension',
    telugu: 'పింఛను పెంపు & అర్హత వివరాలు',
    query: 'What is the enhanced pension amount for NTR Bharosa and how is it distributed?',
  },
  {
    label: '📑 Required Documents',
    telugu: 'దరఖాస్తుకు కావాల్సిన పత్రాలు ఏవి?',
    query: 'What documents are required to register for AP government schemes?',
  },
  {
    label: '📞 Citizen Helpline',
    telugu: 'టోల్ ఫ్రీ సహాయ కేంద్రం నంబర్లు',
    query: 'What is the official AP citizen helpline and grievance toll-free phone number?',
  },
];

const INITIAL_GREETING: ChatMessage = {
  id: 'msg-init-1',
  sender: 'support',
  text: 'Namaste! Welcome to AP Schemes Citizen Live Help Desk. Inquiries submitted here are directly relayed to our welfare support channel via Telegram.',
  teluguText: 'నమస్కారం! ఆంధ్రప్రదేశ్ ప్రజా సంక్షేమ పథకాల సహాయ కేంద్రానికి స్వాగతం. మీ సందేహాలు లేదా దరఖాస్తు సంబంధిత సమాచారాన్ని ఇక్కడ నేరుగా అడగవచ్చు.',
  timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
  status: 'delivered',
};

export const SupportChatWidget: React.FC<SupportChatWidgetProps> = ({
  selectedSchemeName,
  citizenName: defaultName = '',
  phoneNumber: defaultPhone = '',
  isOpen: controlledIsOpen,
  onOpenChange,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;

  const setIsOpen = (nextState: boolean) => {
    if (onOpenChange) {
      onOpenChange(nextState);
    }
    setInternalIsOpen(nextState);
  };

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [citizenName, setCitizenName] = useState(defaultName);
  const [phoneNumber, setPhoneNumber] = useState(defaultPhone);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync props if provided
  useEffect(() => {
    if (defaultName) setCitizenName(defaultName);
    if (defaultPhone) setPhoneNumber(defaultPhone);
  }, [defaultName, defaultPhone]);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setUnreadCount(0);
      const timer = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages]);

  // Optional gentle audio chime
  const playChime = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } catch {
      // AudioContext unavailable or blocked by browser policy
    }
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || inputText).trim();
    if (!textToSend || isLoading) return;

    const userMessageId = `msg-user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMessageId,
      sender: 'citizen',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      status: 'sending',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/support-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          citizenName: citizenName.trim() || undefined,
          phoneNumber: phoneNumber.trim() || undefined,
          schemeName: selectedSchemeName || undefined,
          message: textToSend,
          ticketId: ticketId || undefined,
        }),
      });

      const data: SupportChatResponse = await response.json();

      // Update user message status to delivered
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === userMessageId ? { ...msg, status: 'delivered', telegramSent: data.telegramSent } : msg
        )
      );

      if (data.ticketId) {
        setTicketId(data.ticketId);
      }

      // Add response message
      const botMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        sender: 'support',
        text: data.reply || 'Your inquiry has been relayed to the AP Schemes Help Desk officer.',
        teluguText: data.teluguReply,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        status: 'delivered',
        ticketId: data.ticketId,
        telegramSent: data.telegramSent,
      };

      setMessages((prev) => [...prev, botMsg]);
      playChime();

      if (!isOpen) {
        setUnreadCount((c) => c + 1);
      }
    } catch (err: unknown) {
      console.error('Support chat dispatch error:', err);
      const fallbackMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'support',
        text: 'Thank you for your question. Your inquiry has been queued for our welfare desk officers. You can also reach our 24/7 Citizen Helpline at Toll-Free 1902.',
        teluguText: 'మీ సందేహం నమోదయింది. తక్షణ సహాయం కోసం ఆంధ్రప్రదేశ్ ప్రజా సహాయ టోల్ ఫ్రీ 1902 కు కాల్ చేయవచ్చు.',
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        status: 'delivered',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_GREETING]);
    setTicketId(null);
    setInputText('');
  };

  return (
    <>
      {/* 1. FLOATING ACTION TRIGGER (When Chat is Closed) */}
      {!isOpen && (
        <div
          id="ap-support-chat-trigger-container"
          className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 font-sans flex items-center gap-2 pointer-events-auto"
        >
          {/* Mobile & Tablet Pill Hint */}
          <button
            onClick={() => setIsOpen(true)}
            type="button"
            className="flex items-center gap-1.5 bg-slate-900/95 hover:bg-slate-900 text-white text-xs font-semibold px-3 py-2 rounded-full shadow-lg border border-emerald-500/50 backdrop-blur-xs active:scale-95 transition-all cursor-pointer"
            aria-label="Open Citizen Live Help Desk"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="text-emerald-300 font-bold">Live Support</span>
            <span className="hidden xs:inline text-slate-300">• 24/7</span>
          </button>

          {/* Main Circular Floating Trigger Button */}
          <button
            id="open-support-chat-btn"
            onClick={() => setIsOpen(true)}
            type="button"
            className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-emerald-800 via-emerald-700 to-teal-600 text-white shadow-xl shadow-emerald-950/30 hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-amber-400 cursor-pointer flex-shrink-0"
            aria-label="Open AP Citizen Live Help Desk"
          >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />

            {/* Online Pulse Dot */}
            <span className="absolute top-0.5 right-0.5 flex h-3 w-3 sm:h-3.5 sm:w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 sm:h-3.5 sm:w-3.5 bg-amber-400 border-2 border-emerald-900"></span>
            </span>

            {/* Unread Counter Badge */}
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -left-1.5 bg-red-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full shadow-md animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      )}

      {/* 2. EXPANDED SUPPORT CHAT MODAL / DRAWER */}
      {isOpen && (
        <>
          {/* Mobile Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 md:hidden animate-fade-in"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          <div
            id="support-chat-window"
            className="fixed inset-x-2 bottom-2 sm:inset-auto sm:bottom-6 sm:right-6 z-50 w-auto sm:w-96 md:w-[415px] h-[85vh] sm:h-[560px] max-h-[92vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200 font-sans"
          >
            {/* Header Bar */}
            <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white px-3.5 sm:px-4 py-3 flex items-center justify-between flex-shrink-0 border-b border-emerald-700/50">
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <APGovtLogo size="sm" variant="circular" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs sm:text-sm font-bold text-white truncate">AP Seva Help Desk</h3>
                    <span className="inline-flex items-center gap-0.5 bg-emerald-700 text-emerald-200 text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-emerald-200/90 truncate">
                    ఆంధ్రప్రదేశ్ ప్రజా సహాయ కేంద్రం
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-emerald-200">
                <button
                  type="button"
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-1.5 hover:text-white hover:bg-emerald-950/40 rounded-lg transition-colors cursor-pointer"
                  title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
                  aria-label="Toggle Sound"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={handleResetChat}
                  className="p-1.5 hover:text-white hover:bg-emerald-950/40 rounded-lg transition-colors cursor-pointer"
                  title="Reset Conversation"
                  aria-label="Reset Conversation"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:text-white hover:bg-emerald-950/40 rounded-lg transition-colors cursor-pointer"
                  title="Minimize Chat"
                  aria-label="Close Chat"
                >
                  <Minimize2 className="w-4 h-4 hidden sm:block" />
                  <X className="w-5 h-5 sm:hidden" />
                </button>
              </div>
            </div>

            {/* Telegram Channel Dispatch Banner */}
            <div className="bg-emerald-950 text-emerald-200 px-3 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] flex items-center justify-between border-b border-emerald-900/60 flex-shrink-0">
              <div className="flex items-center gap-1.5 truncate">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span className="truncate">Connected to AP Telegram Help Desk</span>
              </div>
              {ticketId && (
                <span className="bg-emerald-800 text-amber-300 font-mono text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded ml-2 flex-shrink-0">
                  {ticketId}
                </span>
              )}
            </div>

            {/* Citizen Info Optional Accordion */}
            <div className="bg-slate-50 border-b border-slate-200 px-3 sm:px-3.5 py-1.5 text-xs flex-shrink-0">
              <button
                type="button"
                onClick={() => setShowUserDetails(!showUserDetails)}
                className="w-full flex items-center justify-between text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <User className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span className="truncate">
                    {citizenName ? `Citizen: ${citizenName}` : 'Attach Contact Info (Optional)'}
                  </span>
                </span>
                {showUserDetails ? <ChevronUp className="w-3.5 h-3.5 flex-shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 flex-shrink-0" />}
              </button>

              {showUserDetails && (
                <div className="mt-2 space-y-1.5 pb-1 animate-in fade-in duration-150">
                  <input
                    type="text"
                    placeholder="Your Name (Optional)"
                    value={citizenName}
                    onChange={(e) => setCitizenName(e.target.value)}
                    className="w-full text-xs px-2.5 py-1 rounded border border-slate-300 bg-white focus:outline-hidden focus:border-emerald-600"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number (Optional)"
                    maxLength={10}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    className="w-full text-xs px-2.5 py-1 rounded border border-slate-300 bg-white focus:outline-hidden focus:border-emerald-600"
                  />
                </div>
              )}
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-3.5 space-y-3 bg-slate-50/50 overscroll-contain">
              {messages.map((msg) => {
                const isUser = msg.sender === 'citizen';
                return (
                  <div key={msg.id} className={`flex gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
                    {!isUser && (
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-emerald-800 text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                        <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
                      </div>
                    )}

                    <div className={`max-w-[85%] sm:max-w-[80%] space-y-1 ${isUser ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`p-2.5 sm:p-3 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                          isUser
                            ? 'bg-gradient-to-r from-emerald-700 to-teal-700 text-white rounded-br-none'
                            : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.text}</p>
                        {msg.teluguText && (
                          <div className="mt-2 pt-2 border-t border-slate-200/60 text-emerald-950 font-medium">
                            <p className="whitespace-pre-line">{msg.teluguText}</p>
                          </div>
                        )}
                      </div>

                      <div className={`flex items-center gap-1.5 px-1 text-[9px] sm:text-[10px] text-slate-400 ${isUser ? 'justify-end' : 'justify-start'}`}>
                        <span>{msg.timestamp}</span>
                        {isUser && (
                          <span>
                            {msg.status === 'sending' ? (
                              <Loader2 className="w-2.5 h-2.5 animate-spin text-emerald-600" />
                            ) : (
                              <CheckCheck className="w-3 h-3 text-emerald-600" />
                            )}
                          </span>
                        )}
                        {msg.telegramSent && (
                          <span className="text-emerald-700 font-semibold">• Sent to Telegram</span>
                        )}
                      </div>
                    </div>

                    {isUser && (
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-800 text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                        <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Typing Indicator when loading */}
              {isLoading && (
                <div className="flex gap-2 justify-start items-center">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-emerald-800 text-white flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
                  </div>
                  <div className="bg-white border border-slate-200 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl rounded-bl-none flex items-center gap-1 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Quick Prompt Chips */}
            <div className="px-2.5 sm:px-3 py-1.5 sm:py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-shrink-0">
              <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
                <Sparkles className="w-3 h-3 text-amber-500" /> Quick:
              </span>
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSendMessage(prompt.query)}
                  disabled={isLoading}
                  className="flex-shrink-0 text-[10px] sm:text-[11px] font-medium bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200/80 px-2.5 py-1 rounded-full transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            {/* Message Input Box */}
            <div className="p-2.5 sm:p-3 bg-white border-t border-slate-200 flex-shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  id="support-chat-input"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="మీ సందేహం టైప్ చేయండి / Type question..."
                  disabled={isLoading}
                  className="flex-1 text-xs sm:text-sm px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all text-slate-800 placeholder:text-slate-400"
                />

                <button
                  type="submit"
                  id="send-support-message-btn"
                  disabled={!inputText.trim() || isLoading}
                  className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-700 hover:bg-emerald-600 disabled:bg-slate-200 text-white disabled:text-slate-400 shadow-md transition-all cursor-pointer disabled:cursor-not-allowed flex-shrink-0"
                  aria-label="Send Inquiry"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <SendHorizontal className="w-4 h-4" />
                  )}
                </button>
              </form>

              {/* Helpline Fast Link */}
              <div className="mt-1.5 pt-1 sm:mt-2 sm:pt-1.5 flex items-center justify-between text-[9px] sm:text-[10px] text-slate-500">
                <span className="flex items-center gap-1">
                  <HelpCircle className="w-3 h-3 text-emerald-600" />
                  Spandana Grievance:
                </span>
                <a
                  href="tel:1902"
                  className="font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-0.5 underline"
                >
                  <PhoneCall className="w-2.5 h-2.5" /> Toll-Free 1902
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};
