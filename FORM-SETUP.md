# Set up the review form (ratings update by themselves)

Students fill out a Google Form. The answers land in a Google Sheet, and the website reads that sheet every time someone opens it, so scores, noise levels and quotes stay up to date. No server or coding needed.

## 1. Make the form

**Shortcut:** `tools/create-forms.gs` builds this form and the feedback form for you. Paste it into script.google.com and click Run (steps at the top of the file). Then skip to step 3.

Create a new Google Form (forms.google.com) called **"Rate a Penn study spot"** with these questions. Keep the question wording close to this, because the website finds each answer by its wording.

| # | Question | Type | Options |
|---|----------|------|---------|
| 1 | **Which study spot are you rating?** | Dropdown, required | One option per spot, spelled exactly as on the site (e.g. "Van Pelt Library", "Huntsman Hall"), plus "Other" |
| 2 | **Overall, how would you rate it?** | Linear scale 1–5, required | 1 = Avoid it, 5 = Love it |
| 3 | **How loud is it usually?** | Linear scale 1–5 | 1 = Silent, 5 = Loud |
| 4 | **Is it good for group work?** | Multiple choice | Yes / No |
| 5 | **How easy is it to find an outlet?** | Multiple choice | Easy / OK / Hard |
| 6 | **How is the Wi-Fi?** | Multiple choice | Great / OK / Bad |
| 7 | **When do you usually go?** | Checkboxes | Morning / Afternoon / Evening / Late night |
| 8 | **In one sentence, why do you study here?** | Short answer | |
| 9 | **Your initials (optional)** | Short answer | |
| 10 | **Can we show your quote with your initials?** | Multiple choice | Yes / No |

If someone picks "Other" in question 1, add a section that asks **"What's the spot called and where is it?"** You'll see these in the sheet and can add good ones to `data/penn.js`.

## 2. Stop joke ratings

In the form's **Settings → Responses**:
- Turn on **Collect email addresses → Verified**. This makes people sign in with Google.
- Turn on **Limit to 1 response**.
- If your Penn Google account allows it, also restrict the form to users at upenn.edu.

The site never shows email addresses, only the initials people choose to give.

## 3. Publish the answers for the website

1. In the form, open the **Responses** tab and click **Link to Sheets** to create the response sheet.
2. In the sheet: **File → Share → Publish to web**.
3. Pick the responses tab, choose **Comma-separated values (.csv)**, and click **Publish**.
4. Copy the link. It looks like `https://docs.google.com/spreadsheets/d/e/.../pub?output=csv`.

Publishing the sheet makes everything in it readable by anyone who has that link, emails included. To keep emails private, create a second tab that copies only the columns you need: in cell A1 of a new tab, enter `=QUERY('Form Responses 1'!A:L, "select A, C, D, E, F, G, H, I, J, K, L")` (adjust the letters so the email column is left out). Then publish **that tab** instead.

## 4. Connect it to the site

Open `app.js` and paste the links at the top:

```js
reviewFormUrl: "https://forms.gle/your-form-link",        // shows "Rate this spot" buttons
responsesCsvUrl: "https://docs.google.com/.../pub?output=csv", // makes ratings update
```

Commit the change and you're done. Google refreshes the published CSV about every 5 minutes, so new ratings appear on the site soon after they're submitted.

## How the numbers are combined

- **Score:** the average of the original survey ratings plus every form rating, shown out of 10.
- **Noise, groups and outlets:** once a spot has 3 or more form answers, these come from the students' answers (the middle value) instead of the starter info.
- **Quotes:** up to 3 recent quotes per spot, only from people who answered "Yes" to showing them, credited by initials only.

---

# Part 2: Feedback form ("Send feedback" button)

This second, shorter form is for problems and ideas about the website itself, not ratings. Make a new Google Form called **"Study Spots@Penn feedback"**:

| # | Question | Type | Options |
|---|----------|------|---------|
| 1 | **What kind of feedback is it?** | Multiple choice, required | Something is wrong (hours, location, info) / A spot is missing / Bug or something broken / Idea or suggestion / Other |
| 2 | **Which spot or page is it about?** | Short answer | |
| 3 | **Tell us more** | Paragraph, required | |
| 4 | **How easy was it to find a study spot on the site?** | Linear scale 1–5 | 1 = Very hard, 5 = Very easy |
| 5 | **What device were you using?** | Multiple choice | Phone / Laptop or desktop / Tablet |
| 6 | **Email, if you'd like a reply (optional)** | Short answer | |

Paste the form's link into `feedbackFormUrl` at the top of `app.js`. Every "Send feedback" button on the site then opens it.

Don't publish this form's answers. They're only for you.

## Your feedback routine

1. About once a week, read new feedback in the form's Responses tab (or its linked Sheet).
2. Add a **Status** column in the Sheet (New / Fixed / Won't fix) and fill it in.
3. When you fix something, add an entry to the top of `data/changelog.js`. It appears on the site's **What's new** page as "You said… / We changed…".
4. Keep a count (responses received, issues fixed, average "how easy" score before and after). Those numbers are what make a good resume line.
