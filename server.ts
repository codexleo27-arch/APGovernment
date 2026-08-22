import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

// In-memory store for recent submissions (for duplicate detection and tracking)
interface StoredSubmission {
  referenceId: string;
  fullName: string;
  phoneNumber: string;
  schemeId: string;
  schemeName: string;
  teluguName: string;
  timestamp: string;
  formattedDate: string;
  ip: string;
}

const recentSubmissions: StoredSubmission[] = [];
const rateLimitMap = new Map<string, number>();

// Known scheme lookup map
const SCHEME_MAP: Record<string, { name: string; teluguName: string; department: string; benefits: string }> = {
  'annadata-sukhibhava': {
    name: 'Annadata Sukhibhava (Super Six Farmer Support)',
    teluguName: 'అన్నదాత సుఖీభవ (రైతు సంక్షేమ పథకం)',
    department: 'Department of Agriculture & Farmers Welfare, AP',
    benefits: '₹20,000 per year in 3 direct DBT installments',
  },
  'thalliki-vandanam': {
    name: 'Thalliki Vandanam (Mother & Student Grant)',
    teluguName: 'తల్లికి వందనం (పాఠశాల విద్యార్థుల తల్లులకు)',
    department: 'Department of School Education, AP',
    benefits: '₹15,000 annually per eligible school student',
  },
  'aadabidda-nidhi': {
    name: 'Aadabidda Nidhi - Maha Shakthi (Women Assistance)',
    teluguName: 'ఆడబిడ్డ నిధి - మహాశక్తి పథకం',
    department: 'Department of Women Development & Child Welfare, AP',
    benefits: '₹1,500 monthly (₹18,000 annually) direct transfer',
  },
  'deepam-free-gas': {
    name: 'Deepam 2.0 (3 Free Cooking Gas Cylinders)',
    teluguName: 'దీపం 2.0 పథకం (3 ఉచిత గ్యాస్ సిలిండర్లు)',
    department: 'Department of Civil Supplies & Consumer Affairs, AP',
    benefits: '100% subsidy reimbursement for 3 LPG refills/year',
  },
  'free-rtc-bus-travel': {
    name: 'Maha Shakthi / Free RTC Bus Travel for Women',
    teluguName: 'మహాశక్తి / మహిళలకు ఉచిత ఆర్టీసీ బస్సు ప్రయాణం',
    department: 'AP State Road Transport Corporation (APSRTC)',
    benefits: '100% free bus travel across Andhra Pradesh state network',
  },
  'yuva-galam-allowance': {
    name: 'Yuva Galam (Youth Skill & ₹3,000 Allowance)',
    teluguName: 'యువగళం / నిరుద్యోగ భృతి & ఉచిత నైపుణ్య శిక్షణ',
    department: 'AP State Skill Development Corporation (APSSDC)',
    benefits: '₹3,000/mo allowance + free skill training',
  },
  'ntr-bharosa-pension': {
    name: 'NTR Bharosa Social Security Pension',
    teluguName: 'ఎన్టీఆర్ భరోసా సామాజిక పింఛను పథకం',
    department: 'Society for Elimination of Rural Poverty (SERP), AP',
    benefits: '₹4,000 to ₹15,000 monthly doorstep pension',
  },
  'ntr-vaidya-seva': {
    name: 'NTR Vaidya Seva / Universal Free Health Insurance',
    teluguName: 'ఎన్టీఆర్ వైద్య సేవ (సమగ్ర ఉచిత వైద్య చికిత్స)',
    department: 'Dr. NTR Vaidya Seva Trust, AP',
    benefits: 'Cashless healthcare coverage up to ₹25 Lakhs per family',
  },
  'chandranna-pelli-kanuka': {
    name: 'Chandranna Pelli Kanuka (Wedding Incentive Grant)',
    teluguName: 'చంద్రన్న పెళ్లి కానుక పథకం',
    department: 'Social Welfare & BC Welfare Department, AP',
    benefits: '₹50,000 to ₹1,50,000 marriage incentive grant',
  },
  'adarana-artisan-support': {
    name: 'Adarana 3.0 (Modern Toolkits for BC Artisans)',
    teluguName: 'ఆదరణ 3.0 పథకం (బీసీ చేతివృత్తుల ఆధునిక పరికరాలు)',
    department: 'Backward Classes Welfare Department, AP',
    benefits: '70%–90% subsidized toolkits and modern equipment',
  },
  'ntr-sujala-sravanthi': {
    name: 'NTR Sujala Sravanthi (Safe Purified Drinking Water)',
    teluguName: 'ఎన్టీఆర్ సుజల స్రవంతి (రక్షిత మంచినీటి పథకం)',
    department: 'Panchayat Raj & Rural Development Department, AP',
    benefits: '20L pure mineral RO drinking water at ₹2-4 per can',
  },
  'dokka-seethamma-bhojanam': {
    name: 'Dokkaseethamma Madhyahna Bhojanam (School Meals)',
    teluguName: 'డొక్కా సీతమ్మ మధ్యాహ్న భోజన పథకం',
    department: 'Department of School Education, AP',
    benefits: 'Hygienic hot meals + eggs 5 days + ragi java drinks',
  },
  'nethanna-weaver-support': {
    name: 'Nethanna Welfare & Yarn Subsidy Scheme',
    teluguName: 'చేనేత కార్మికుల సంక్షేమం & నూలు రాయితీ',
    department: 'Department of Handlooms & Textiles, AP',
    benefits: '50% yarn subsidy + ₹24,000 annual working capital',
  },
  'matsyakara-bharosa': {
    name: 'Matsyakara Welfare & Fishing Ban Relief Allowance',
    teluguName: 'మత్స్యకార సంక్షేమం & వేట నిషేధ భృతి',
    department: 'Department of Fisheries, AP',
    benefits: '₹10,000 relief grant + subsidized boat diesel',
  },
  'auto-driver-seva': {
    name: 'Auto & Taxi Driver Seva (Insurance & Fitness Aid)',
    teluguName: 'ఆటో & ట్యాక్సీ డ్రైవర్ల సంక్షేమం',
    department: 'Transport Department, AP',
    benefits: '₹10,000 annual aid towards vehicle fitness & insurance',
  },
  'ntr-gruha-nirmana': {
    name: 'NTR Gruha Nirmana Pathakam (PMAY Housing)',
    teluguName: 'ఎన్టీఆర్ గృహ నిర్మాణ పథకం (ఇళ్ల నిర్మాణం)',
    department: 'AP State Housing Corporation Limited (APSHCL)',
    benefits: 'Free house site patta + ₹2.5 Lakhs construction subsidy',
  },
};

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const randomAlpha = Math.random().toString(36).substring(2, 6).toUpperCase();
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `AP-SCH-${year}-${randomAlpha}${randomNum}`;
}

function generateSupportTicketId(): string {
  const randomAlpha = Math.random().toString(36).substring(2, 5).toUpperCase();
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `AP-TICK-${randomAlpha}${randomNum}`;
}

async function sendTelegramSupportInquiry(payload: {
  ticketId: string;
  citizenName: string;
  phoneNumber: string;
  schemeName: string;
  category: string;
  message: string;
  timestamp: string;
  formattedDate: string;
  ip: string;
}): Promise<{ sent: boolean; message?: string; error?: string }> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    console.log('\n[Telegram Help Desk Service] Simulation Mode (Token or Chat ID not configured)');
    console.log('----------------------------------------------------');
    console.log(`🎫 Ticket ID:    ${payload.ticketId}`);
    console.log(`👤 Citizen Name: ${payload.citizenName}`);
    console.log(`📱 Phone:        ${payload.phoneNumber}`);
    console.log(`🏛️ Scheme/Topic: ${payload.schemeName} (${payload.category})`);
    console.log(`💬 Inquiry:      "${payload.message}"`);
    console.log(`⏰ Time:         ${payload.formattedDate}`);
    console.log('----------------------------------------------------\n');
    return {
      sent: false,
      message: 'Telegram credentials not set. Simulated local help desk ticket recorded.',
    };
  }

  const telegramHtml = `
💬 <b>NEW AP CITIZEN HELP DESK INQUIRY</b>
━━━━━━━━━━━━━━━━━━━━
🎫 <b>Ticket ID:</b> <code>${payload.ticketId}</code>
👤 <b>Citizen:</b> ${escapeHtml(payload.citizenName)}
📱 <b>Phone:</b> ${payload.phoneNumber !== 'Not provided' ? `<a href="tel:+91${payload.phoneNumber}">+91 ${payload.phoneNumber}</a>` : '<i>Not provided</i>'}
🏛️ <b>Topic/Scheme:</b> <b>${escapeHtml(payload.schemeName)}</b> <i>(${escapeHtml(payload.category)})</i>
━━━━━━━━━━━━━━━━━━━━
❓ <b>Citizen Query:</b>
<blockquote>${escapeHtml(payload.message)}</blockquote>
━━━━━━━━━━━━━━━━━━━━
⏱️ <b>Time:</b> ${escapeHtml(payload.formattedDate)} (IST)
🌐 <b>IP:</b> <code>${payload.ip}</code>
━━━━━━━━━━━━━━━━━━━━
📲 <i>AP Schemes Portal Live Help Desk Dispatch</i>
`.trim();

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramHtml,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const result = (await response.json()) as { ok: boolean; description?: string };
    if (!result.ok) {
      console.error('[Telegram Support Service Error]', result.description);
      return {
        sent: false,
        error: result.description || 'Telegram API returned error status',
      };
    }

    console.log(`[Telegram Support Service] Successfully dispatched ticket ${payload.ticketId}`);
    return { sent: true };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error('[Telegram Support Exception]', errorMsg);
    return {
      sent: false,
      error: `Network error reaching Telegram: ${errorMsg}`,
    };
  }
}

function generateSupportAnswer(message: string, schemeName?: string): { english: string; telugu: string } {
  const query = (message + ' ' + (schemeName || '')).toLowerCase();

  if (query.includes('annadata') || query.includes('farmer') || query.includes('rythu') || query.includes('రైతు') || query.includes('సుఖీభవ') || query.includes('20000') || query.includes('20,000')) {
    return {
      english: 'Annadata Sukhibhava provides ₹20,000/year in direct DBT assistance across 3 seasonal installments. Landowners and registered tenant farmers with CCRC cards are eligible. Required: Aadhaar, Pattadar Passbook, and active bank account linked to NPCI.',
      telugu: 'అన్నదాత సుఖీభవ పథకం ద్వారా రైతులకు మరియు కౌలు రైతులకు ఏడాదికి ₹20,000 నేరుగా బ్యాంక్ ఖాతాలో 3 విడతల్లో జమ అవుతుంది. ఆధార్, పట్టాదారు పాస్‌బుక్, NPCI లింక్ అయిన బ్యాంక్ ఖాతా అవసరం.',
    };
  }

  if (query.includes('deepam') || query.includes('gas') || query.includes('lpg') || query.includes('సిలిండర్') || query.includes('దీపం')) {
    return {
      english: 'Deepam 2.0 provides 3 Free LPG Gas Cylinders per financial year for eligible White Ration Card holders. Book cylinder with your gas distributor (HP, Indane, Bharat Gas) and 100% subsidy is credited back to your bank within 48 hours.',
      telugu: 'దీపం 2.0 పథకం ద్వారా అర్హులైన తెల్ల రేషన్ కార్డుదారులకు ఏడాదికి 3 గ్యాస్ సిలిండర్లు ఉచితంగా లభిస్తాయి. గ్యాస్ బుక్ చేసుకున్న 48 గంటల్లో ప్రభుత్వం పూర్తి సబ్సిడీని మీ బ్యాంక్ ఖాతాలో జమ చేస్తుంది.',
    };
  }

  if (query.includes('thalliki') || query.includes('vandanam') || query.includes('school') || query.includes('student') || query.includes('తల్లికి') || query.includes('15000') || query.includes('15,000')) {
    return {
      english: 'Thalliki Vandanam grants ₹15,000 annually per school-going child directly to the mother’s bank account without child restrictions for eligible low-income families.',
      telugu: 'తల్లికి వందనం పథకం క్రింద పాఠశాలకు వెళ్లే ప్రతి విద్యార్థి తల్లి బ్యాంక్ ఖాతాలో ఏడాదికి ₹15,000 ఆర్థిక సాయం నేరుగా జమ చేయబడుతుంది.',
    };
  }

  if (query.includes('pension') || query.includes('bharosa') || query.includes('ntr') || query.includes('పింఛను') || query.includes('4000') || query.includes('6000')) {
    return {
      english: 'NTR Bharosa Social Security Pension provides ₹4,000/month for old-age, widows, and weavers, ₹6,000/month for disabled citizens, and up to ₹15,000 for severe chronic illnesses with 1st of every month doorstep delivery.',
      telugu: 'ఎన్టీఆర్ భరోసా పింఛను పథకం ద్వారా వృద్ధులు, వితంతువులకు నెలకు ₹4,000/-, దివ్యాంగులకు ₹6,000/- ప్రతి నెలా 1వ తేదీనే గ్రామ/వార్డు సచివాలయం ద్వారా ఇంటి వద్దే అందజేస్తారు.',
    };
  }

  if (query.includes('document') || query.includes('documents') || query.includes('పత్రాలు') || query.includes('proof') || query.includes('certificate')) {
    return {
      english: 'Key documents required for AP Schemes: 1. Aadhaar Card, 2. White Ration Card / Rice Card, 3. Active Bank Passbook with NPCI Aadhaar-seeding, 4. Passport size photo, 5. Scheme-specific proofs (Pattadar book, study certificate, or disability certificate).',
      telugu: 'పథకాలకు అవసరమైన ముఖ్య పత్రాలు: 1. ఆధార్ కార్డు, 2. తెల్ల రేషన్ కార్డు / రైస్ కార్డు, 3. ఆధార్ NPCI లింక్ అయిన బ్యాంక్ పాస్‌బుక్, 4. పాస్‌పోర్ట్ ఫోటో, 5. పథకానికి సంబంధించిన సర్టిఫికేట్లు.',
    };
  }

  if (query.includes('status') || query.includes('track') || query.includes('check') || query.includes('స్టేటస్') || query.includes('ఎప్పుడు')) {
    return {
      english: 'You can check your application or payment status using your Application Reference ID or Aadhaar at your nearest Grama/Ward Sachivalayam or by calling Citizen Helpline 1902.',
      telugu: 'మీ దరఖాస్తు లేదా చెల్లింపు స్థితిని మీ రిఫరెన్స్ నంబర్ లేదా ఆధార్ కార్డుతో మీ గ్రామ/వార్డు సచివాలయంలో లేదా 1902 టోల్ ఫ్రీ నంబర్ ద్వారా తెలుసుకోవచ్చు.',
    };
  }

  if (query.includes('helpline') || query.includes('contact') || query.includes('phone') || query.includes('నంబర్') || query.includes('ఫోన్')) {
    return {
      english: 'Official AP Government Helplines: Citizen Welfare Toll-Free 1902 | MeeSeva Portal Support: 1100 | Emergency & Health Seva: 108 / 104.',
      telugu: 'ఆంధ్రప్రదేశ్ అధికారిక హెల్ప్‌లైన్లు: ప్రజా సంక్షేమ టోల్ ఫ్రీ 1902 | మీసేవ సహాయం: 1100 | అత్యవసర ఉచిత వైద్యం: 108 / 104.',
    };
  }

  return {
    english: `Thank you for reaching out! Your inquiry has been forwarded to the AP Citizen Welfare Help Desk officers. You can also visit your local Grama/Ward Sachivalayam or dial Toll-Free 1902 for instant assistance.`,
    telugu: `మీ విజ్ఞప్తిని నమోదు చేసి ఆంధ్రప్రదేశ్ సంక్షేమ సహాయ కేంద్రం అధికారులకు పంపించాము. తక్షణ సహాయం కోసం మీ గ్రామ/వార్డు సచివాలయాన్ని సంప్రదించవచ్చు లేదా టోల్ ఫ్రీ 1902 కు కాల్ చేయవచ్చు.`,
  };
}

async function sendTelegramNotification(payload: {
  referenceId: string;
  fullName: string;
  phoneNumber: string;
  schemeName: string;
  teluguName: string;
  department: string;
  benefits: string;
  timestamp: string;
  formattedDate: string;
  ip: string;
}): Promise<{ sent: boolean; message?: string; error?: string }> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    console.log('\n[Telegram Service] Simulation Mode (Token or Chat ID not configured in environment)');
    console.log('----------------------------------------------------');
    console.log(`📋 Ref ID:       ${payload.referenceId}`);
    console.log(`👤 Name:         ${payload.fullName}`);
    console.log(`📱 Phone:        +91 ${payload.phoneNumber}`);
    console.log(`🏛️ Scheme:       ${payload.schemeName} (${payload.teluguName})`);
    console.log(`⏰ Time:         ${payload.formattedDate}`);
    console.log('----------------------------------------------------\n');
    return {
      sent: false,
      message: 'Telegram credentials not set. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in environment to receive live notifications.',
    };
  }

  const telegramHtml = `
🏛️ <b>NEW AP SCHEMES CITIZEN SUBMISSION</b>
━━━━━━━━━━━━━━━━━━━━
🆔 <b>Application Ref:</b> <code>${payload.referenceId}</code>
👤 <b>Full Name:</b> ${escapeHtml(payload.fullName)}
📱 <b>Phone:</b> <a href="tel:+91${payload.phoneNumber}">+91 ${payload.phoneNumber}</a>
📋 <b>Selected Scheme:</b>
👉 <b>${escapeHtml(payload.schemeName)}</b>
<i>(${escapeHtml(payload.teluguName)})</i>
🏢 <b>Department:</b> ${escapeHtml(payload.department)}
🎁 <b>Benefits:</b> ${escapeHtml(payload.benefits)}
⏱️ <b>Submission Time:</b> ${escapeHtml(payload.formattedDate)} (IST)
🌐 <b>Status:</b> ✅ Verified Citizen Form
━━━━━━━━━━━━━━━━━━━━
📲 <i>Sent via AP Schemes Portal &amp; App Distribution Gateway</i>
`.trim();

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramHtml,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const result = (await response.json()) as { ok: boolean; description?: string };

    if (!result.ok) {
      console.error('[Telegram Service Error]', result.description);
      return {
        sent: false,
        error: result.description || 'Telegram API returned error status',
      };
    }

    console.log(`[Telegram Service] Successfully dispatched alert for ${payload.referenceId}`);
    return { sent: true };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error('[Telegram Service Fetch Exception]', errorMsg);
    return {
      sent: false,
      error: `Network error reaching Telegram API: ${errorMsg}`,
    };
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Route: Health & Configuration Status
  app.get('/api/health', (req, res) => {
    const isTelegramConfigured = !!(
      process.env.TELEGRAM_BOT_TOKEN?.trim() &&
      process.env.TELEGRAM_CHAT_ID?.trim()
    );

    res.json({
      status: 'ok',
      service: 'AP Schemes Portal & App Distribution API',
      timestamp: new Date().toISOString(),
      telegramIntegration: {
        configured: isTelegramConfigured,
        hasBotToken: !!process.env.TELEGRAM_BOT_TOKEN?.trim(),
        hasChatId: !!process.env.TELEGRAM_CHAT_ID?.trim(),
      },
      totalSubmissions: recentSubmissions.length,
    });
  });

  // API Route: Scheme Submission & Telegram Notification
  app.post('/api/submit-scheme', async (req, res) => {
    try {
      const { fullName, phoneNumber, schemeId } = req.body;

      // 1. Validate & Sanitize Full Name (Uppercase Only)
      const cleanName = typeof fullName === 'string' ? fullName.trim().toUpperCase() : '';
      if (!cleanName || cleanName.length < 2 || cleanName.length > 80) {
        return res.status(400).json({
          success: false,
          error: 'Please provide a valid full name between 2 and 80 characters in UPPERCASE.',
        });
      }

      // Check if name contains valid character pattern (letters, spaces, dots)
      if (!/^[A-Z\s.']{2,80}$/.test(cleanName)) {
        return res.status(400).json({
          success: false,
          error: 'Name must contain only UPPERCASE alphabetic characters and spaces.',
        });
      }

      // 2. Validate & Sanitize Phone Number (Indian mobile format: 10 digits starting with 6-9)
      const rawPhone = typeof phoneNumber === 'string' ? phoneNumber : String(phoneNumber || '');
      const cleanPhone = rawPhone.replace(/\D/g, '').slice(-10); // get last 10 digits

      if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
        return res.status(400).json({
          success: false,
          error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
        });
      }

      // 3. Validate Scheme ID
      const cleanSchemeId = typeof schemeId === 'string' ? schemeId.trim() : '';
      const schemeDetails = SCHEME_MAP[cleanSchemeId];

      if (!cleanSchemeId || !schemeDetails) {
        return res.status(400).json({
          success: false,
          error: 'Please select a valid Andhra Pradesh Welfare Scheme from the list.',
        });
      }

      // 4. Rate Limiting & Duplicate Prevention (per phone number within 15 seconds)
      const now = Date.now();
      const lastAttempt = rateLimitMap.get(cleanPhone);
      if (lastAttempt && now - lastAttempt < 15000) {
        return res.status(429).json({
          success: false,
          error: 'You have recently submitted a request with this number. Please wait a few moments.',
        });
      }
      rateLimitMap.set(cleanPhone, now);

      // 5. Build Record & Metadata
      const referenceId = generateReferenceId();
      const isoTimestamp = new Date().toISOString();
      const formattedDate = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'medium',
      });

      const clientIp =
        (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
        req.socket.remoteAddress ||
        '127.0.0.1';

      // 6. Send Telegram Alert (server-side only)
      const telegramResult = await sendTelegramNotification({
        referenceId,
        fullName: cleanName,
        phoneNumber: cleanPhone,
        schemeName: schemeDetails.name,
        teluguName: schemeDetails.teluguName,
        department: schemeDetails.department,
        benefits: schemeDetails.benefits,
        timestamp: isoTimestamp,
        formattedDate,
        ip: clientIp,
      });

      // 7. Store in recent submissions
      const submissionRecord: StoredSubmission = {
        referenceId,
        fullName: cleanName,
        phoneNumber: cleanPhone,
        schemeId: cleanSchemeId,
        schemeName: schemeDetails.name,
        teluguName: schemeDetails.teluguName,
        timestamp: isoTimestamp,
        formattedDate,
        ip: clientIp,
      };

      recentSubmissions.unshift(submissionRecord);
      if (recentSubmissions.length > 200) {
        recentSubmissions.pop();
      }

      return res.status(200).json({
        success: true,
        message: 'Your AP Scheme registration has been successfully recorded!',
        data: {
          referenceId,
          fullName: cleanName,
          phoneNumber: cleanPhone,
          schemeId: cleanSchemeId,
          schemeName: schemeDetails.name,
          teluguName: schemeDetails.teluguName,
          timestamp: isoTimestamp,
          formattedDate,
          telegramSent: telegramResult.sent,
          notes: telegramResult.message,
        },
      });
    } catch (err: unknown) {
      console.error('[Submit Scheme API Error]', err);
      return res.status(500).json({
        success: false,
        error: 'An internal server error occurred while processing your scheme application.',
      });
    }
  });

  // API Route: Live Chat & Help Desk Inquiry via Telegram Bot
  app.post('/api/support-chat', async (req, res) => {
    try {
      const { citizenName, phoneNumber, schemeName, category, message, ticketId } = req.body;

      const cleanMessage = typeof message === 'string' ? message.trim() : '';
      if (!cleanMessage || cleanMessage.length < 2 || cleanMessage.length > 1000) {
        return res.status(400).json({
          success: false,
          error: 'Please enter a valid question or inquiry message between 2 and 1000 characters.',
        });
      }

      const activeTicketId = ticketId && typeof ticketId === 'string' && ticketId.startsWith('AP-TICK-')
        ? ticketId.trim()
        : generateSupportTicketId();

      const cleanName = typeof citizenName === 'string' && citizenName.trim()
        ? citizenName.trim().toUpperCase()
        : 'Citizen (Anonymous)';

      const rawPhone = typeof phoneNumber === 'string' ? phoneNumber : '';
      const cleanPhone = rawPhone.replace(/\D/g, '').slice(-10);
      const displayPhone = cleanPhone.length === 10 ? cleanPhone : 'Not provided';

      const cleanScheme = typeof schemeName === 'string' && schemeName.trim()
        ? schemeName.trim()
        : 'General Scheme Inquiries';

      const cleanCategory = typeof category === 'string' && category.trim()
        ? category.trim()
        : 'Citizen Support';

      const isoTimestamp = new Date().toISOString();
      const formattedDate = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'medium',
      });

      const clientIp =
        (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
        req.socket.remoteAddress ||
        '127.0.0.1';

      // 1. Dispatch Help Desk Inquiry to Telegram
      const telegramResult = await sendTelegramSupportInquiry({
        ticketId: activeTicketId,
        citizenName: cleanName,
        phoneNumber: displayPhone,
        schemeName: cleanScheme,
        category: cleanCategory,
        message: cleanMessage,
        timestamp: isoTimestamp,
        formattedDate,
        ip: clientIp,
      });

      // 2. Generate Intelligent Bilingual Help Desk Response
      const answers = generateSupportAnswer(cleanMessage, cleanScheme);

      return res.status(200).json({
        success: true,
        ticketId: activeTicketId,
        reply: answers.english,
        teluguReply: answers.telugu,
        telegramSent: telegramResult.sent,
        notes: telegramResult.message,
      });
    } catch (err: unknown) {
      console.error('[Support Chat API Error]', err);
      return res.status(500).json({
        success: false,
        error: 'An internal error occurred while processing your help desk inquiry.',
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AP Schemes Server] Running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
