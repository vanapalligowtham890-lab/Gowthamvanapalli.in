// Optional 100% free Google Apps Script relay (deploy at script.google.com on your Gmail account)
// Deploy as Web App -> Execute as: Me -> Who has access: Anyone
// Then paste the Web App URL into Cloudflare Pages Env Var: GMAIL_WEBHOOK_URL
// (and set matching GMAIL_WEBHOOK_SECRET in both Script Properties and Cloudflare Env Vars).
function doPost(e) {
  var data = JSON.parse(e.postData.contents || '{}');
  var expected = PropertiesService.getScriptProperties().getProperty('GMAIL_WEBHOOK_SECRET') || '';
  if (expected && data.secret !== expected) {
    return ContentService.createTextOutput(JSON.stringify({error: 'Unauthorized'})).setMimeType(ContentService.MimeType.JSON);
  }
  var recipient = 'vanapalligowtham890@gmail.com';
  var subject = data.kind === 'contact' ? 'New portfolio contact enquiry' : 'New portfolio project brief';
  var body = [
    data.kind === 'contact' ? 'CONTACT ENQUIRY' : 'BUILD WITH ME — PROJECT BRIEF',
    '',
    'Name: ' + (data.name || ''),
    'Email: ' + (data.email || ''),
    'Context: ' + (data.context || 'Not specified'),
    'Received: ' + (data.received || ''),
    '',
    'Message:',
    data.message || '',
    '',
    'Reference: ' + (data.id || '')
  ].join('\n');

  MailApp.sendEmail({
    to: recipient,
    replyTo: data.email || recipient,
    subject: subject,
    body: body
  });
  return ContentService.createTextOutput(JSON.stringify({ok: true})).setMimeType(ContentService.MimeType.JSON);
}
