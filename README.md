# Assignment Email Automation (Google Apps Script)

This project automates assignment allocation emails using **Google Apps Script** and **Google Sheets**.

## 🚀 Features
- Sends assignment emails automatically
- Supports CC recipients
- Prevents duplicate sends using Status column
- Timestamped delivery tracking
- Configurable through Google Sheets

## 📋 Required Sheet Columns

| Column Name |
|------------|
| Name |
| Email Address |
| Test Name |
| Subject |
| Topic |
| No. of Questions |
| Email cc |
| Send |
| Status |
| Submit By |
| Doc link |

➡️ Email is sent only when:
- **Send = Yes**
- **Status is blank**

## 🛠 Setup Instructions

1. Open Google Sheets  
2. Go to **Extensions → Apps Script**
3. Paste the code from `src/sendAssignmentEmails.gs`
4. Save and authorize the script
5. Run `sendAssignmentEmails()`

## 🔐 Permissions Used
- Gmail (send emails)
- Google Sheets (read/write data)

## 📌 Use Case
Ideal for:
- Educational institutions
- Content operations teams
- Assignment / test management workflows

## 📄 License
MIT (optional)
