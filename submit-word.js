const RECIPIENT = process.env.CONTACT_TO || 'anashukakidze2005@gmail.com';
const DEFAULT_FROM = 'Kutxuri <onboarding@resend.dev>';

function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'მოთხოვნის მეთოდი არასწორია.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'ელფოსტის სერვისი ჯერ არ არის გამართული. Vercel-ში დაამატე RESEND_API_KEY.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (_) { body = {}; }
  }
  body = body && typeof body === 'object' ? body : {};

  // Honeypot field for simple bot filtering.
  if (clean(body.website, 120)) return res.status(200).json({ ok: true });

  const word = clean(body.word, 60);
  const region = clean(body.region, 80);
  const meaning = clean(body.meaning, 300);
  const example = clean(body.example, 300);
  const note = clean(body.note, 160);

  if (!word || !region || !meaning) {
    return res.status(400).json({ error: 'სიტყვა, რეგიონი და მნიშვნელობა აუცილებელია.' });
  }
  if (!/^[\p{L}\p{M}\s\-’'()]+$/u.test(word)) {
    return res.status(400).json({ error: 'სიტყვის ველში დაუშვებელი სიმბოლოებია.' });
  }

  const from = process.env.CONTACT_FROM || DEFAULT_FROM;
  const text = [
    'კუთხური — ახალი სიტყვა შემოვიდა',
    '',
    `სიტყვა: ${word}`,
    `რეგიონი: ${region}`,
    `მნიშვნელობა: ${meaning}`,
    `მაგალითი: ${example || 'არ არის მითითებული'}`,
    `დამატებითი შენიშვნა: ${note || 'არ არის მითითებული'}`,
    '',
    'სტატუსი: გადასამოწმებელი (არ დაამატო საჯარო ატლასში გადამოწმების გარეშე).'
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [RECIPIENT],
        subject: `კუთხური — ახალი კუთხური სიტყვა: ${word}`,
        text
      })
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Resend rejected the message:', response.status, result);
      return res.status(502).json({ error: 'ელფოსტის სერვისმა წერილი ვერ მიიღო. შეამოწმე Resend-ის დომენისა და გამგზავნის პარამეტრები.' });
    }

    return res.status(200).json({ ok: true, id: result.id || null });
  } catch (error) {
    console.error('Email delivery error:', error);
    return res.status(502).json({ error: 'ელფოსტის სერვისთან დაკავშირება ვერ მოხერხდა.' });
  }
};
