/**
 * Sends the site's emails from your own Gmail.
 *
 * Why: Render's free plan blocks normal email sending. This small script runs
 * in your Google account and sends for the site over the web instead. It can
 * only send. It cannot read your inbox. A normal Gmail account can send to
 * about 100 people a day this way.
 *
 * Steps are in EMAIL_SETUP.md. Run setup() once, then deploy as a web app.
 */

function setup() {
  var store = PropertiesService.getScriptProperties();
  var secret = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  store.setProperty('SECRET', secret);
  console.log('Copy this into Render as GMAIL_RELAY_SECRET:');
  console.log(secret);
  console.log('Emails you can still send today: ' + MailApp.getRemainingDailyQuota());
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || data.secret !== secret) return reply({ ok: false, error: 'secret' });
    // One plain address only, so nobody can turn this into a mailing list.
    if (!/^[^\s@,;<>]+@[^\s@,;<>]+$/.test(String(data.to))) return reply({ ok: false, error: 'address' });
    if (MailApp.getRemainingDailyQuota() < 1) return reply({ ok: false, error: 'quota' });
    MailApp.sendEmail({
      to: data.to,
      subject: String(data.subject).slice(0, 200),
      body: String(data.text || 'Please open this email in an app that shows HTML.'),
      htmlBody: String(data.html),
      name: String(data.name || 'IELTS Master')
    });
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: 'failed' });
  }
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
