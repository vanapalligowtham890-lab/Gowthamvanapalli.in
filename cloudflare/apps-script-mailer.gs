// Free Google Apps Script relay (deploy at script.google.com under vanapalligowtham890@gmail.com)
// 1. Project Settings -> Script Properties -> add GMAIL_WEBHOOK_SECRET
// 2. Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone
// 3. Copy the Web App URL into Cloudflare Worker Secrets as GMAIL_WEBHOOK_URL
//    and set the exact same secret string as GMAIL_WEBHOOK_SECRET.
function jsonOut(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var expected = PropertiesService.getScriptProperties().getProperty('GMAIL_WEBHOOK_SECRET') || '';
    if (!expected || data.secret !== expected) {
      return jsonOut({ok: false, error: 'Unauthorized'});
    }
    if (!data.name || !data.email || !data.message) {
      return jsonOut({ok: false, error: 'Missing required fields'});
    }
    var recipient = 'vanapalligowtham890@gmail.com';
    var subject = data.kind === 'contact' ? 'New portfolio contact enquiry' : 'New portfolio project brief';
    var body = [
      data.kind === 'contact' ? 'CONTACT ENQUIRY' : 'BUILD WITH ME — PROJECT BRIEF',
      '',
      'Name: ' + data.name,
      'Email: ' + data.email,
      'Context: ' + (data.context || 'Not specified'),
      'Received: ' + (data.received || ''),
      '',
      'Message:',
      data.message,
      '',
      'Reference: ' + (data.id || '')
    ].join('\n');

    MailApp.sendEmail({
      to: recipient,
      replyTo: data.email || recipient,
      subject: subject,
      body: body
    });
    return jsonOut({ok: true});
  } catch (err) {
    return jsonOut({ok: false, error: 'Delivery failed'});
  }
}
