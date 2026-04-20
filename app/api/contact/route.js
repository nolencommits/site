import { Resend } from 'resend'

export async function POST(request) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  try {
    const { name, email, school, message } = await request.json()

    await resend.emails.send({
      from: 'Orbyss Contact <hello@orbyss.one>',
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `New message from ${name} — ${school}`,
      html: `
        <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;background:#f0f4f8;padding:32px 16px">
          <div style="background:rgba(255,255,255,0.85);border-radius:24px;overflow:hidden;border:1px solid rgba(255,255,255,0.9);box-shadow:0 4px 24px rgba(100,130,200,0.10)">

            <div style="background:linear-gradient(135deg,#1e293b 0%,#334155 100%);padding:32px 36px">
              <div style="font-size:22px;font-weight:900;color:#ffffff;letter-spacing:-0.5px">Orbyss</div>
              <div style="font-size:13px;color:rgba(255,255,255,0.5);margin-top:4px;font-weight:600;letter-spacing:2px;text-transform:uppercase">New Contact Submission</div>
            </div>

            <div style="padding:32px 36px">
              <p style="margin:0 0 24px;font-size:15px;color:#64748b;font-weight:500">Someone filled out the <strong style="color:#1e293b">Let's Talk</strong> form on orbyss.one.</p>

              <div style="background:#f8fafc;border-radius:16px;padding:20px 24px;margin-bottom:24px;border:1px solid #e2e8f0">
                <div style="display:flex;flex-direction:column;gap:14px">
                  <div>
                    <div style="font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:3px">Name</div>
                    <div style="font-size:15px;font-weight:600;color:#1e293b">${name}</div>
                  </div>
                  <div style="border-top:1px solid #e2e8f0;padding-top:14px">
                    <div style="font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:3px">Email</div>
                    <div style="font-size:15px;font-weight:600;color:#3b82f6"><a href="mailto:${email}" style="color:#3b82f6;text-decoration:none">${email}</a></div>
                  </div>
                  <div style="border-top:1px solid #e2e8f0;padding-top:14px">
                    <div style="font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:3px">School / District</div>
                    <div style="font-size:15px;font-weight:600;color:#1e293b">${school}</div>
                  </div>
                </div>
              </div>

              <div style="background:#f8fafc;border-radius:16px;padding:20px 24px;border:1px solid #e2e8f0">
                <div style="font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:10px">Message</div>
                <div style="font-size:15px;color:#1e293b;line-height:1.7;white-space:pre-wrap">${message}</div>
              </div>

              <div style="margin-top:28px;text-align:center">
                <a href="mailto:${email}" style="display:inline-block;background:#1e293b;color:#ffffff;font-size:14px;font-weight:700;padding:14px 32px;border-radius:100px;text-decoration:none;letter-spacing:0.2px">Reply to ${name}</a>
              </div>
            </div>

            <div style="padding:20px 36px;border-top:1px solid #e2e8f0;text-align:center">
              <div style="font-size:12px;color:#94a3b8;font-weight:500">© 2024 Orbyss · <a href="https://orbyss.one" style="color:#94a3b8;text-decoration:none">orbyss.one</a></div>
            </div>
          </div>
        </div>
      `,
    })

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
