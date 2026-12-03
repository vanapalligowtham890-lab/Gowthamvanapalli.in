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
    var attachments = [];
    var subject;
    var body;

    if (data.kind === 'internship') {
      subject = 'New Ishiva internship application — ' + (data.internshipType || 'Student Intern') + ' (' + data.name + ')';
      var frontendList = Array.isArray(data.frontendSkills) ? data.frontendSkills.join(', ') : '';
      var backendList = Array.isArray(data.backendSkills) ? data.backendSkills.join(', ') : '';
      body = [
        'ISHIVA DIGITAL TECHNOLOGIES — STUDENT INTERNSHIP APPLICATION (18+)',
        '',
        'Name: ' + data.name,
        'Email: ' + data.email,
        'Contact Number: ' + (data.phone || 'Not specified'),
        'Work Location with Ishiva: ' + (data.workLocation || 'Not specified'),
        'College / Institution: ' + (data.college || data.city || 'Not specified'),
        'Internship Track: ' + (data.internshipType || 'Not specified'),
        'Age 18+ Confirmed: ' + (data.age18Confirmed ? 'Yes' : 'No'),
        'Portfolio / GitHub: ' + (data.portfolioUrl || 'Not provided'),
        'Frontend Skills: ' + frontendList,
        'Backend Skills: ' + backendList,
        'Attached CV: ' + ((data.cv && data.cv.filename) ? data.cv.filename : 'None'),
        'Received: ' + (data.received || ''),
        '',
        'About Applicant:',
        data.about || data.message || '',
        '',
        'Reference: ' + (data.id || '')
      ].join('\n');

      if (data.cv && data.cv.contentBase64 && data.cv.filename) {
        var decoded = Utilities.base64Decode(data.cv.contentBase64);
        attachments.push(Utilities.newBlob(decoded, data.cv.mimeType || 'application/pdf', data.cv.filename));
      }
    } else {
      subject = data.kind === 'contact' ? 'New portfolio contact enquiry' : 'New portfolio project brief';
      body = [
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
    }

    var mailOptions = {
      to: recipient,
      replyTo: data.email || recipient,
      subject: subject,
      body: body
    };
    if (attachments.length > 0) {
      mailOptions.attachments = attachments;
    }
    MailApp.sendEmail(mailOptions);
    return jsonOut({ok: true});
  } catch (err) {
    return jsonOut({ok: false, error: 'Delivery failed'});
  }
}
