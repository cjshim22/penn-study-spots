/**
 * Study Spots@Penn: builds both Google Forms in one click.
 *
 * HOW TO USE (about 3 minutes)
 * 1. Go to https://script.google.com and click "New project".
 * 2. Delete the sample code, paste this whole file in, and click the save icon.
 * 3. At the top, make sure "createStudySpotForms" is selected, then click "Run".
 * 4. Google asks for permission. Click "Review permissions", choose your account.
 *    You'll see "Google hasn't verified this app" because you wrote it yourself:
 *    click "Advanced", then "Go to Untitled project (unsafe)", then "Allow".
 * 5. When it finishes, open "Execution log" at the bottom. It lists your links.
 *
 * It creates (in your Google Drive):
 *   - "Rate a Penn study spot" form + a "Study Spots@Penn ratings" sheet
 *     (the sheet has a "For website" tab without email addresses)
 *   - "Study Spots@Penn feedback" form + a private "Study Spots@Penn feedback" sheet
 */

const SPOTS = [
  "1920 Commons Starbucks",
  "ARCH Building",
  "Amy Gutmann Hall",
  "Annenberg School Library",
  "College Green",
  "Education Commons",
  "Fisher Fine Arts Library",
  "Harnwell College House",
  "Harrison College House",
  "Holman Biotech Commons",
  "Houston Hall",
  "Huntsman Hall",
  "Kelly Writers House",
  "Math/Physics/Astronomy Library",
  "Penn Bookstore Café",
  "Penn Museum Courtyard",
  "Perelman Center (PCPSE)",
  "Perry World House",
  "Rodin College House",
  "Singh Center for Nanotechnology",
  "Steinberg-Dietrich Hall",
  "Van Pelt Library",
];

function createStudySpotForms() {
  const ratings = createRatingsForm_();
  const feedback = createFeedbackForm_();

  Logger.log("==================== DONE ====================");
  Logger.log("Ratings form (share with students): " + ratings.formUrl);
  Logger.log("Ratings form editor: " + ratings.editUrl);
  Logger.log("Ratings sheet: " + ratings.sheetUrl);
  Logger.log("Feedback form (goes on the website): " + feedback.formUrl);
  Logger.log("Feedback form editor: " + feedback.editUrl);
  Logger.log("Feedback sheet (private): " + feedback.sheetUrl);
  Logger.log("LAST STEP: open the ratings sheet > File > Share > Publish to web >");
  Logger.log("pick the 'For website' tab + 'Comma-separated values (.csv)' > Publish, and copy that link.");
}

function shortUrl_(form) {
  try { return form.shortenFormUrl(form.getPublishedUrl()); } catch (e) { return form.getPublishedUrl(); }
}

function useVerifiedEmails_(form) {
  try {
    form.setEmailCollectionType(FormApp.EmailCollectionType.VERIFIED);
  } catch (e) {
    form.setCollectEmail(true); // older accounts
  }
  form.setLimitOneResponsePerUser(true);
}

function createRatingsForm_() {
  const form = FormApp.create("Rate a Penn study spot");
  form.setDescription(
    "Help other Penn students find a good place to study. Rate one spot per response. " +
    "Your answers update the scores on Study Spots@Penn. Your email is never shown; quotes only appear with your initials if you say yes."
  );
  useVerifiedEmails_(form);
  form.setLimitOneResponsePerUser(false); // allow rating several different spots
  form.setConfirmationMessage("Thanks! Your rating will show on the site within a few minutes.");
  form.setAllowResponseEdits(true);

  form.addListItem().setTitle("Which study spot are you rating?")
    .setChoiceValues(SPOTS.concat(["Other"])).setRequired(true);
  form.addScaleItem().setTitle("Overall, how would you rate it?")
    .setBounds(1, 5).setLabels("Avoid it", "Love it").setRequired(true);
  form.addScaleItem().setTitle("How loud is it usually?")
    .setBounds(1, 5).setLabels("Silent", "Loud");
  form.addMultipleChoiceItem().setTitle("Is it good for group work?")
    .setChoiceValues(["Yes", "No"]);
  form.addMultipleChoiceItem().setTitle("How easy is it to find an outlet?")
    .setChoiceValues(["Easy", "OK", "Hard"]);
  form.addMultipleChoiceItem().setTitle("How is the Wi-Fi?")
    .setChoiceValues(["Great", "OK", "Bad"]);
  form.addCheckboxItem().setTitle("When do you usually go?")
    .setChoiceValues(["Morning", "Afternoon", "Evening", "Late night"]);
  form.addTextItem().setTitle("In one sentence, why do you study here?");
  form.addTextItem().setTitle("Your initials (optional)");
  form.addMultipleChoiceItem().setTitle("Can we show your quote with your initials?")
    .setChoiceValues(["Yes", "No"]);
  form.addTextItem().setTitle("If you picked Other: what's the spot called and where is it?");

  const ss = SpreadsheetApp.create("Study Spots@Penn ratings");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(2000);

  // A copy of the answers without the email column, which is the only tab you publish.
  const responses = ss.getSheets().filter((s) => s.getFormUrl())[0] || ss.getSheets()[0];
  const pub = ss.insertSheet("For website");
  const name = responses.getName().replace(/'/g, "''");
  // Columns: A timestamp, B email, C onward = the questions. Skip B.
  pub.getRange("A1").setFormula(`=QUERY('${name}'!A:M, "select A, C, D, E, F, G, H, I, J, K, L, M", 1)`);
  const blank = ss.getSheetByName("Sheet1");
  if (blank && ss.getSheets().length > 2) ss.deleteSheet(blank);

  return {
    formUrl: shortUrl_(form),
    editUrl: form.getEditUrl(),
    sheetUrl: ss.getUrl(),
  };
}

function createFeedbackForm_() {
  const form = FormApp.create("Study Spots@Penn feedback");
  form.setDescription("Found something wrong, missing or confusing? Have an idea? Every message is read, and fixes are listed on the site's \"What's new\" page.");
  form.setConfirmationMessage("Thanks for the feedback! Check the \"What's new\" page to see what changes.");

  form.addMultipleChoiceItem().setTitle("What kind of feedback is it?")
    .setChoiceValues([
      "Something is wrong (hours, location, info)",
      "A spot is missing",
      "Bug or something broken",
      "Idea or suggestion",
      "Other",
    ]).setRequired(true);
  form.addTextItem().setTitle("Which spot or page is it about?");
  form.addParagraphTextItem().setTitle("Tell us more").setRequired(true);
  form.addScaleItem().setTitle("How easy was it to find a study spot on the site?")
    .setBounds(1, 5).setLabels("Very hard", "Very easy");
  form.addMultipleChoiceItem().setTitle("What device were you using?")
    .setChoiceValues(["Phone", "Laptop or desktop", "Tablet"]);
  form.addTextItem().setTitle("Email, if you'd like a reply (optional)");

  const ss = SpreadsheetApp.create("Study Spots@Penn feedback");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(2000);
  const responses = ss.getSheets().filter((s) => s.getFormUrl())[0] || ss.getSheets()[0];
  // Status column for your weekly review: New / Fixed / Won't fix
  const lastCol = responses.getLastColumn();
  responses.getRange(1, lastCol + 1).setValue("Status (New / Fixed / Won't fix)");
  responses.getRange(1, lastCol + 2).setValue("What I changed");
  const blank = ss.getSheetByName("Sheet1");
  if (blank && ss.getSheets().length > 1) ss.deleteSheet(blank);

  return {
    formUrl: shortUrl_(form),
    editUrl: form.getEditUrl(),
    sheetUrl: ss.getUrl(),
  };
}
