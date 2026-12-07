# Set up the review form (ratings update by themselves)

Students fill out a Google Form. The answers land in a Google Sheet, and the website reads that sheet every time someone opens it, so scores, noise levels and quotes stay up to date. No server or coding needed.

## 1. Make the form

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
