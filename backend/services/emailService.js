const { getMailTransporter } = require('../config/mail');
const env = require('../config/environment');

const buildEmailHtml = ({ recipientName, title, message, actionUrl, actionLabel }) => {
  const safeName = recipientName || 'User';
  const linkSection = actionUrl
    ? `<p style="margin: 20px 0;">
         <a href="${env.frontendUrl}${actionUrl}" style="background-color:#52796F;color:#FFFFFF;padding:10px 20px;text-decoration:none;border-radius:6px;font-weight:600;display:inline-block;">
           ${actionLabel || 'View on Daan Manch'}
         </a>
       </p>`
    : '';

  return `
    <div style="font-family: 'Inter', Arial, sans-serif; background-color: #F7F5EF; padding: 24px; color: #2D3436;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border-radius: 10px; border: 1px solid #E9E1D2; overflow: hidden;">
        <div style="background-color: #354F52; color: #FFFFFF; padding: 18px 24px;">
          <h2 style="margin: 0; font-size: 20px;">Daan Manch (दान मंच)</h2>
          <p style="margin: 4px 0 0; font-size: 12px; color: #E8EFEB;">Give Again. Make a Difference.</p>
        </div>
        <div style="padding: 24px;">
          <p style="margin-top: 0;">Hello ${safeName},</p>
          <h3 style="color: #354F52; margin-bottom: 12px;">${title}</h3>
          <p style="line-height: 1.6; color: #2D3436;">${message}</p>
          ${linkSection}
          <hr style="border: none; border-top: 1px solid #E9E1D2; margin: 24px 0;" />
          <p style="font-size: 12px; color: #6C757D; margin-bottom: 0;">
            Daan Manch connects donors with verified NGOs and individual beneficiaries in Nagpur, Maharashtra.
            For support, please use the Complaints section in your dashboard.
          </p>
        </div>
      </div>
    </div>
  `;
};

const sendEmail = async ({ to, recipientName, subject, title, message, actionUrl, actionLabel }) => {
  const transporter = getMailTransporter();
  if (!transporter || !to) {
    return {
      status: 'skipped',
      sentAt: null
    };
  }

  try {
    await transporter.sendMail({
      from: env.emailFrom,
      to,
      subject: `[Daan Manch] ${subject || title}`,
      text: `${title}\n\n${message}\n\nVisit: ${env.frontendUrl}${actionUrl || ''}`,
      html: buildEmailHtml({ recipientName, title, message, actionUrl, actionLabel })
    });

    return {
      status: 'sent',
      sentAt: new Date()
    };
  } catch (err) {
    if (env.nodeEnv !== 'test') {
      console.error('Email delivery failed (non-fatal):', err.message);
    }
    return {
      status: 'failed',
      sentAt: null
    };
  }
};

module.exports = { sendEmail };
