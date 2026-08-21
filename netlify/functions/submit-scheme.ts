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

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export const handler = async (event: { httpMethod: string; body: string | null }) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ success: false, error: 'Method Not Allowed' }),
    };
  }

  try {
    const payload = event.body ? JSON.parse(event.body) : {};
    const { fullName, phoneNumber, schemeId } = payload;

    const cleanName = typeof fullName === 'string' ? fullName.trim().toUpperCase() : '';
    if (!cleanName || cleanName.length < 2 || cleanName.length > 80) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          success: false,
          error: 'Please provide a valid full name between 2 and 80 characters in UPPERCASE.',
        }),
      };
    }

    const rawPhone = typeof phoneNumber === 'string' ? phoneNumber : String(phoneNumber || '');
    const cleanPhone = rawPhone.replace(/\D/g, '').slice(-10);

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          success: false,
          error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
        }),
      };
    }

    const cleanSchemeId = typeof schemeId === 'string' ? schemeId.trim() : '';
    const schemeDetails = SCHEME_MAP[cleanSchemeId];

    if (!cleanSchemeId || !schemeDetails) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          success: false,
          error: 'Please select a valid Andhra Pradesh Welfare Scheme from the list.',
        }),
      };
    }

    const referenceId = generateReferenceId();
    const isoTimestamp = new Date().toISOString();
    const formattedDate = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium',
    });

    const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
    let telegramSent = false;
    let telegramNote = 'Telegram notifications not configured';

    if (botToken && chatId) {
      try {
        const telegramHtml = `
🏛️ <b>NEW AP SCHEMES CITIZEN SUBMISSION</b>
━━━━━━━━━━━━━━━━━━━━
🆔 <b>Application Ref:</b> <code>${referenceId}</code>
👤 <b>Full Name:</b> ${escapeHtml(cleanName)}
📱 <b>Phone:</b> <a href="tel:+91${cleanPhone}">+91 ${cleanPhone}</a>
📋 <b>Selected Scheme:</b>
👉 <b>${escapeHtml(schemeDetails.name)}</b>
<i>(${escapeHtml(schemeDetails.teluguName)})</i>
🏢 <b>Department:</b> ${escapeHtml(schemeDetails.department)}
🎁 <b>Benefits:</b> ${escapeHtml(schemeDetails.benefits)}
⏱️ <b>Submission Time:</b> ${escapeHtml(formattedDate)} (IST)
🌐 <b>Status:</b> ✅ Verified Citizen Form
━━━━━━━━━━━━━━━━━━━━
📲 <i>Sent via AP Schemes Portal (Netlify Gateway)</i>
`.trim();

        const telegramRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: telegramHtml,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
        });

        const telegramData = (await telegramRes.json()) as { ok: boolean };
        telegramSent = telegramData.ok;
        telegramNote = telegramSent ? 'Telegram alert dispatched successfully' : 'Telegram API dispatch failed';
      } catch (err: unknown) {
        console.error('Error dispatching telegram message:', err);
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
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
          telegramSent,
          notes: telegramNote,
        },
      }),
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown server error';
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: `Failed to process scheme submission: ${errorMsg}`,
      }),
    };
  }
};
