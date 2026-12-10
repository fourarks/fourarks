/**
 * 4ARKS website — Google Apps Script web app (form webhook).
 *
 * Replaces the old script. Paste the WHOLE file into the Apps Script editor,
 * then Deploy → Manage deployments → Edit (pencil) → Version: "New version" → Deploy.
 * Keep the same deployment so the web-app URL (VITE_CONTACT_WEBHOOK) doesn't change.
 * On first run, approve the Drive + Gmail permissions.
 *
 * What changed vs the old script
 *  - Existing columns keep their positions; new columns are added at the END of each
 *    tab, so old rows stay aligned. Missing header cells are filled in automatically.
 *  - WhatsApp numbers: the site sends `whatsappNumber`; the old script read `whatsapp`,
 *    so numbers were not being saved. Both are read now.
 *  - careers: new internship fields; the resume PDF (sent as base64) is saved to Drive
 *    and its link goes in the sheet; branded confirmation email with the new wording.
 *  - getStarted: new "Lead type" column (demo / strategy / growth / applypilot-beta / assistant).
 *  - Security: text from visitors can no longer run as a spreadsheet formula, and error
 *    details are no longer sent back to the browser.
 */

// Optional: paste a Drive folder ID here. If left empty, a folder named
// "4ARKS Internship Resumes" is created in your Drive on the first application.
var RESUME_FOLDER_ID = '';
var RESUME_FOLDER_NAME = '4ARKS Internship Resumes';
var MAX_RESUME_BYTES = 5 * 1024 * 1024;

var SITE_URL = 'https://www.fourarks.live';
var CONTACT_EMAIL = 'contact@fourarks.live';

/* Column layout per tab: [header, value getter]. Old columns first, new ones appended. */
function columnsFor(sheetName) {
  var wa = function (d) { return d.whatsappNumber || d.whatsapp || ''; };
  var v = function (key) { return function (d) { return d[key] == null ? '' : d[key]; }; };

  if (sheetName === 'audit') {
    return [
      ['Timestamp', function (d, t) { return t; }],
      ['Name', v('name')],
      ['Contact', v('contact')],
      ['Tools', v('tools')],
    ];
  }

  if (sheetName === 'contact') {
    return [
      ['Timestamp', function (d, t) { return t; }],
      ['First name', v('firstName')],
      ['Last name', v('lastName')],
      ['Email', v('email')],
      ['WhatsApp', wa],
      ['Subject', v('subject')],
      ['Message', v('message')],
      // new
      ['Business type', v('businessType')],
    ];
  }

  if (sheetName === 'getStarted') {
    return [
      ['Timestamp', function (d, t) { return t; }],
      ['Business name', v('businessName')],
      ['Industry / business type', v('industry')],
      ['Website', v('website')],
      ['Company size', v('companySize')],
      ['Role', v('role')],
      ['Interested in', function (d) { return Array.isArray(d.services) ? d.services.join(', ') : (d.services || ''); }],
      ['Message / challenge', v('challenge')],
      ['Success metrics', v('successMetrics')],
      ['Timeline', v('timeline')],
      ['Budget', v('budget')],
      ['Contact name', v('contactName')],
      ['Country code', v('countryCode')],
      ['WhatsApp', wa],
      ['Email', v('email')],
      ['Preferred contact', v('preferredContact')],
      ['Best time', v('bestTime')],
      ['Referral source', v('referralSource')],
      ['Additional notes', v('additionalNotes')],
      // new
      ['Lead type', v('leadType')], // demo | strategy | growth | applypilot-beta | assistant
    ];
  }

  if (sheetName === 'careers') {
    return [
      ['Timestamp', function (d, t) { return t; }],
      ['Full name', v('fullName')],
      ['Email', v('email')],
      ['Country code', v('countryCode')],
      ['Phone', v('phone')],
      ['DOB (old form)', v('dob')],
      ['Gender (old form)', v('gender')],
      ['Country', v('country')],
      ['State', v('state')],
      ['City', v('city')],
      ['LinkedIn', v('linkedin')],
      ['Role', v('role')],
      ['Experience / status', v('experience')],
      ['Current role / degree', v('currentRole')],
      ['Portfolio', v('portfolio')],
      ['Cover letter / project', v('coverLetter')],
      ['Source', v('source')],
      // new (internship form, Nov 2026)
      ['Role ID', v('roleId')],
      ['City and state', v('cityState')],
      ['College / university', v('college')],
      ['Degree and branch', v('degree')],
      ['Current status', v('currentStatus')],
      ['Graduation year', v('graduationYear')],
      ['GitHub', v('github')],
      ['Skills', v('skills')],
      ['Project (screening answer)', v('project')],
      ['Full-time for 2 months', v('fullTimeAvailable')],
      ['Exams / commitments', v('commitments')],
      ['Stipend & no-fee confirmed', v('stipendAndNoFeeAcknowledged')],
      ['Resume', v('resumeUrl')],
    ];
  }

  return columnsFor('contact');
}

// Internship applications close at 11 December 2026, 12:00 AM India time (same as the website).
var CAREERS_CLOSE = new Date('2026-12-11T00:00:00+05:30');

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var data = JSON.parse(e.postData.contents);
    var timestamp = new Date();

    // 1. Which tab
    var sheetName =
      data.formType === 'careers' ? 'careers' :
      data.formType === 'contact' ? 'contact' :
      data.formType === 'getstarted' ? 'getStarted' :
      data.formType === 'audit' ? 'audit' : 'contact';

    // 2. Careers: server-side checks + save the resume before writing the row
    if (sheetName === 'careers') {
      if (new Date() >= CAREERS_CLOSE) {
        return json({ result: 'error', error: 'Applications are closed.' });
      }
      if (data.fullTimeAvailable && data.fullTimeAvailable !== 'Yes') {
        return json({ result: 'error', error: 'Full-time availability is required for this internship.' });
      }
      try {
        data.resumeUrl = saveResume(data);
      } catch (driveErr) {
        // Drive not authorised (or full): never lose the application — email the resume to the team instead.
        if (String(driveErr).indexOf('larger than 5 MB') !== -1) throw driveErr;
        console.error('Drive save failed, emailing resume instead: ' + driveErr);
        emailResumeToTeam(data, driveErr);
        data.resumeUrl = 'Emailed to ' + CONTACT_EMAIL + ' (Drive not available)';
      }
      delete data.resumeBase64; // never written to the sheet
    }

    // 3. Append the row (lock avoids two submissions writing the same row at once)
    lock.waitLock(20000);
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName(sheetName) || doc.insertSheet(sheetName);
    var cols = columnsFor(sheetName);
    ensureHeaders(sheet, cols.map(function (c) { return c[0]; }));
    sheet.appendRow(cols.map(function (c) { return plainText(c[1](data, timestamp)); }));
    lock.releaseLock();

    // 4. Confirmation email (careers only)
    if (sheetName === 'careers' && data.email) {
      try {
        sendCareersConfirmation(data.email, data.fullName, data.role);
      } catch (mailErr) {
        // The application is saved; a mail quota/error must not fail the submission.
        console.error('Confirmation email failed: ' + mailErr);
      }
    }

    return json({ result: 'success' });
  } catch (error) {
    try { lock.releaseLock(); } catch (ignore) {}
    console.error('Submission failed: ' + error);
    var tooBig = String(error).indexOf('larger than 5 MB') !== -1;
    return json({ result: 'error', error: tooBig ? 'Resume is larger than 5 MB.' : 'Could not save this submission.' });
  }
}

/*
 * Visitors control this text. Without the leading apostrophe, something like
 * =IMPORTXML(...) would run as a formula and could send sheet data to an outsider.
 * Sheets hides the apostrophe and shows the text as typed.
 */
function plainText(value) {
  if (value == null || value instanceof Date) return value || '';
  var s = String(value).slice(0, 5000);
  return /^[\s]*[=+\-@]/.test(s) ? "'" + s : s;
}

/* Saves the base64 PDF to Drive and returns its link ('' if none was sent). */
function saveResume(data) {
  if (!data.resumeBase64) return '';
  var bytes = Utilities.base64Decode(data.resumeBase64);
  if (bytes.length > MAX_RESUME_BYTES) throw new Error('Resume is larger than 5 MB.');
  var who = String(data.fullName || 'Candidate').replace(/[^\w\- ]+/g, '').trim() || 'Candidate';
  var role = String(data.role || 'Intern').replace(/[^\w\-&/ ]+/g, '').replace(/\//g, '-').trim();
  var stamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
  var blob = Utilities.newBlob(bytes, 'application/pdf', who + ' - ' + role + ' - ' + stamp + '.pdf');
  return resumeFolder().createFile(blob).getUrl();
}

/* Fallback when Drive can't be used: send the resume and key details to the team inbox. */
function emailResumeToTeam(data, reason) {
  var attachments = [];
  if (data.resumeBase64) {
    var bytes = Utilities.base64Decode(data.resumeBase64);
    if (bytes.length > MAX_RESUME_BYTES) throw new Error('Resume is larger than 5 MB.');
    attachments.push(Utilities.newBlob(bytes, 'application/pdf', (data.fullName || 'Candidate') + ' - resume.pdf'));
  }
  MailApp.sendEmail({
    to: CONTACT_EMAIL,
    subject: 'Internship application — ' + (data.role || 'Intern') + ' — ' + (data.fullName || ''),
    body:
      'New internship application (resume attached).\n\n' +
      'Name: ' + (data.fullName || '') + '\nEmail: ' + (data.email || '') + '\nPhone: ' + (data.phone || '') +
      '\nRole: ' + (data.role || '') + '\nCollege: ' + (data.college || '') + '\nGitHub: ' + (data.github || '') +
      '\nPortfolio: ' + (data.portfolio || '') + '\n\nFull details are in the "careers" tab of the sheet.\n\n' +
      '(Sent by email because saving to Drive failed: ' + reason + ')',
    attachments: attachments,
    name: '4ARKS Website',
  });
}

/* Run this once from the editor (function dropdown → authorizeDrive → Run) to grant Drive access and create the folder. */
function authorizeDrive() {
  var folder = resumeFolder();
  console.log('Drive is authorised. Resume folder: ' + folder.getName() + ' — ' + folder.getUrl());
}

/* The resume folder: RESUME_FOLDER_ID if set, otherwise found/created by name once and remembered. */
function resumeFolder() {
  if (RESUME_FOLDER_ID) return DriveApp.getFolderById(RESUME_FOLDER_ID);
  var props = PropertiesService.getScriptProperties();
  var saved = props.getProperty('RESUME_FOLDER_ID');
  if (saved) {
    try { return DriveApp.getFolderById(saved); } catch (gone) { /* folder deleted — recreate */ }
  }
  var it = DriveApp.getFoldersByName(RESUME_FOLDER_NAME);
  var folder = it.hasNext() ? it.next() : DriveApp.createFolder(RESUME_FOLDER_NAME);
  props.setProperty('RESUME_FOLDER_ID', folder.getId());
  return folder;
}

/* Adds headers to an empty tab, or fills in missing header cells to the right. Never overwrites. */
function ensureHeaders(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    return;
  }
  var firstCell = sheet.getRange(1, 1).getValue();
  if (firstCell instanceof Date) return; // row 1 is data, not a header row — leave it alone
  var current = sheet.getLastColumn();
  if (current < headers.length) {
    sheet.getRange(1, current + 1, 1, headers.length - current).setValues([headers.slice(current)]);
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---------------------------------------------------------
// EMAIL — careers confirmation (new 4ARKS design: light, near-black, red-orange accent)
// ---------------------------------------------------------
function sendCareersConfirmation(recipientEmail, fullName, roleName) {
  var name = escapeHtml(fullName || 'there');
  var role = escapeHtml(roleName || 'internship');
  var subject = 'Application received — ' + (roleName || 'Internship') + ' at 4ARKS';

  var htmlBody =
    '<div style="background:#F3F3F1;padding:32px 12px;font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif;">' +
      '<div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid rgba(14,14,14,0.08);border-radius:24px;overflow:hidden;">' +
        '<div style="padding:28px 32px 8px;">' +
          '<img src="' + SITE_URL + '/logo-dark.png" alt="4ARKS" height="24" style="height:24px;display:block;">' +
          '<p style="margin:6px 0 0;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:rgba(14,14,14,0.45);">Creative · Technology · Growth</p>' +
        '</div>' +
        '<div style="padding:16px 32px 8px;">' +
          '<span style="display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(255,77,31,0.08);color:#FF4D1F;font-size:12px;">● Application received</span>' +
          '<h1 style="margin:16px 0 0;font-size:26px;line-height:1.15;letter-spacing:-0.5px;color:#0E0E0E;font-weight:600;">Thanks for applying, ' + name + '.</h1>' +
          '<p style="margin:16px 0 0;font-size:15px;line-height:1.65;color:rgba(14,14,14,0.7);">' +
            'We have received your application for the <strong style="color:#0E0E0E;">' + role + '</strong> internship at 4ARKS.' +
          '</p>' +
          '<p style="margin:12px 0 0;font-size:15px;line-height:1.65;color:rgba(14,14,14,0.7);">' +
            'If you are shortlisted, we will email you a take-home assignment within 3 working days.' +
          '</p>' +
        '</div>' +
        '<div style="margin:20px 32px;padding:18px 20px;background:#0E0E0E;border-radius:16px;">' +
          '<p style="margin:0;font-size:13px;line-height:1.6;color:rgba(255,255,255,0.75);">' +
            '<strong style="color:#FFFFFF;">Internship details:</strong> 100% remote, anywhere in India · ' +
            '2-month training phase with a performance-based stipend.' +
          '</p>' +
          '<p style="margin:10px 0 0;font-size:13px;line-height:1.6;color:#FF6A3D;">4ARKS never charges any fee for applying, training or joining.</p>' +
        '</div>' +
        '<div style="padding:8px 32px 28px;border-top:1px solid rgba(14,14,14,0.06);">' +
          '<p style="margin:16px 0 0;font-size:12px;color:rgba(14,14,14,0.45);">This is an automated confirmation of your application.</p>' +
          '<p style="margin:6px 0 0;font-size:13px;">' +
            '<a href="' + SITE_URL + '/careers" style="color:#FF4D1F;text-decoration:none;">www.fourarks.live/careers</a>' +
            ' <span style="color:rgba(14,14,14,0.3);">|</span> ' +
            '<a href="mailto:' + CONTACT_EMAIL + '" style="color:#0E0E0E;text-decoration:none;">' + CONTACT_EMAIL + '</a>' +
          '</p>' +
        '</div>' +
      '</div>' +
    '</div>';

  var textBody =
    'Thanks for applying, ' + (fullName || 'there') + '.\n\n' +
    'We have received your application for the ' + (roleName || 'internship') + ' internship at 4ARKS. ' +
    'If you are shortlisted, we will email you a take-home assignment within 3 working days.\n\n' +
    '100% remote, anywhere in India.\n' +
    '4ARKS never charges any fee for applying, training or joining.\n\n' +
    SITE_URL + '/careers | ' + CONTACT_EMAIL;

  MailApp.sendEmail({
    to: recipientEmail,
    subject: subject,
    body: textBody,
    htmlBody: htmlBody,
    name: '4ARKS Careers',
    replyTo: CONTACT_EMAIL,
  });
}
