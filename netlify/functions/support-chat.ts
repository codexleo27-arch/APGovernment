function generateSupportTicketId(): string {
  const randomAlpha = Math.random().toString(36).substring(2, 5).toUpperCase();
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `AP-TICK-${randomAlpha}${randomNum}`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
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
    const { citizenName, phoneNumber, schemeName, category, message, ticketId } = payload;

    const cleanMessage = typeof message === 'string' ? message.trim() : '';
    if (!cleanMessage || cleanMessage.length < 2 || cleanMessage.length > 1000) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          success: false,
          error: 'Please enter a valid inquiry message between 2 and 1000 characters.',
        }),
      };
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
💬 <b>NEW AP CITIZEN HELP DESK INQUIRY</b>
━━━━━━━━━━━━━━━━━━━━
🎫 <b>Ticket ID:</b> <code>${activeTicketId}</code>
👤 <b>Citizen:</b> ${escapeHtml(cleanName)}
📱 <b>Phone:</b> ${displayPhone !== 'Not provided' ? `<a href="tel:+91${displayPhone}">+91 ${displayPhone}</a>` : '<i>Not provided</i>'}
🏛️ <b>Topic/Scheme:</b> <b>${escapeHtml(cleanScheme)}</b> <i>(${escapeHtml(cleanCategory)})</i>
━━━━━━━━━━━━━━━━━━━━
❓ <b>Citizen Query:</b>
<blockquote>${escapeHtml(cleanMessage)}</blockquote>
━━━━━━━━━━━━━━━━━━━━
⏱️ <b>Time:</b> ${escapeHtml(formattedDate)} (IST)
━━━━━━━━━━━━━━━━━━━━
📲 <i>AP Schemes Portal Live Help Desk (Netlify Gateway)</i>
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
        telegramNote = telegramSent ? 'Telegram inquiry dispatched successfully' : 'Telegram API dispatch failed';
      } catch (err: unknown) {
        console.error('Error dispatching telegram message:', err);
      }
    }

    const answers = generateSupportAnswer(cleanMessage, cleanScheme);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        ticketId: activeTicketId,
        reply: answers.english,
        teluguReply: answers.telugu,
        telegramSent,
        notes: telegramNote,
      }),
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown server error';
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: `Failed to process support inquiry: ${errorMsg}`,
      }),
    };
  }
};
