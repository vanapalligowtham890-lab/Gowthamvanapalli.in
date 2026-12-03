const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {parseEnv} = require('node:util');
const RECIPIENT = 'vanapalligowtham890@gmail.com';
const defaultConfigPath = path.join(process.env.LOCALAPPDATA || os.homedir(), 'GowthamPortfolio', 'mail.env');
const parentConfigPath = path.resolve(__dirname, '..', 'GowthamPortfolio', 'mail.env');
const configPath = process.env.PORTFOLIO_MAIL_CONFIG || (fs.existsSync(defaultConfigPath) ? defaultConfigPath : parentConfigPath);

function sanitizeHeaderName(value) {
  return String(value || '').replace(/[\r\n\x00-\x1f\x7f"<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
}

function configuration() {
  let saved = {};
  for (const candidate of [process.env.PORTFOLIO_MAIL_CONFIG, defaultConfigPath, parentConfigPath].filter(Boolean)) {
    try {
      saved = parseEnv(fs.readFileSync(candidate, 'utf8'));
      break;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  return {
    user: process.env.GMAIL_USER || saved.GMAIL_USER || RECIPIENT,
    password: (process.env.GMAIL_APP_PASSWORD || saved.GMAIL_APP_PASSWORD || '').replace(/\s/g, '')
  };
}

function messageFor(inquiry, user) {
  const isInternship = inquiry.kind === 'internship';
  const subject = isInternship
    ? `New Ishiva internship application — ${inquiry.context || 'Student Intern'} (${inquiry.name})`
    : inquiry.kind === 'contact'
      ? 'New portfolio contact enquiry'
      : 'New portfolio project brief';
  const msg = {
    from: {name: 'Gowtham Portfolio', address: user},
    to: RECIPIENT,
    replyTo: {name: sanitizeHeaderName(inquiry.name) || 'Portfolio visitor', address: inquiry.email},
    subject,
    messageId: `<${inquiry.id}@gowthamvanapalli.in>`,
    text: isInternship
      ? inquiry.message
      : [
          inquiry.kind === 'contact' ? 'CONTACT ENQUIRY' : 'BUILD WITH ME — PROJECT BRIEF',
          '', `Name: ${inquiry.name}`, `Email: ${inquiry.email}`,
          `Context: ${inquiry.context || 'Not specified'}`, `Received: ${inquiry.received}`,
          '', 'Message:', inquiry.message, '', `Reference: ${inquiry.id}`
        ].join('\n'),
    disableFileAccess: true,
    disableUrlAccess: true
  };
  if (isInternship && inquiry.cv && inquiry.cv.contentBase64 && inquiry.cv.filename) {
    msg.attachments = [{
      filename: inquiry.cv.filename,
      content: Buffer.from(inquiry.cv.contentBase64, 'base64'),
      contentType: inquiry.cv.mimeType || 'application/pdf'
    }];
  }
  return msg;
}

async function sendInquiry(inquiry) {
  const {user, password} = configuration();
  if (!password) return false; // Keep saved enquiries queued until configured.
  const transport = require('nodemailer').createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true,
    auth: {user, pass: password},
    connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 30000,
    logger: false, debug: false, disableFileAccess: true, disableUrlAccess: true
  });
  try {
    const result = await transport.sendMail(messageFor(inquiry, user));
    if (!result.accepted?.includes(RECIPIENT)) throw Object.assign(new Error('Recipient not accepted'), {code:'ERECIPIENT'});
    return true;
  } finally { transport.close(); }
}
module.exports = {sendInquiry, messageFor, configPath};
