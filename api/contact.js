export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Validate and trim email
  const trimmedEmail = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  try {
    const emailPayload = {
      sender: { name: 'Portfolio Contact', email: process.env.CONTACT_FROM_EMAIL },
      to: [{ email: process.env.CONTACT_TO_EMAIL, name: 'Chetan' }],
      subject: `New message from ${name}`,
      htmlContent: `<p><strong>From:</strong> ${name} (${trimmedEmail})</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br>')}</p>`,
    };

    // Add replyTo only if email is valid (Brevo v3 requires an object)
    if (trimmedEmail && emailRegex.test(trimmedEmail)) {
      emailPayload.replyTo = { email: trimmedEmail, name };
    }

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': process.env.BREVO_API_KEY,
      },
      body: JSON.stringify(emailPayload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Brevo error:', errorData);
      throw new Error(errorData.message || 'Email send failed');
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: error.message });
  }
}
