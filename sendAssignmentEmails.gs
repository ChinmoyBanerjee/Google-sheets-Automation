function sendAssignmentEmails() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  const headers = data[0];

  const requiredColumns = [
    'Name', 'Email Address', 'Test Name', 'Subject', 'Topic',
    'No. of Questions', 'Email cc', 'Send', 'Status', 'Submit By', 'Doc link'
  ];

  const columnIndices = {};
  let missing = [];

  requiredColumns.forEach(col => {
    const index = headers.indexOf(col);
    if (index === -1) {
      missing.push(col);
    } else {
      columnIndices[col] = index;
    }
  });

  if (missing.length > 0) {
    console.error('Missing columns: ' + missing.join(', '));
    return;
  }

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const name = row[columnIndices['Name']];
    const email = row[columnIndices['Email Address']];
    const testName = row[columnIndices['Test Name']];
    const subject = row[columnIndices['Subject']];
    const topic = row[columnIndices['Topic']];
    const numQuestions = row[columnIndices['No. of Questions']];
    const cc = row[columnIndices['Email cc']];
    const sendFlag = row[columnIndices['Send']];
    const status = row[columnIndices['Status']];
    const submitBy = row[columnIndices['Submit By']];
    const docLink = row[columnIndices['Doc link']];

    if (!email || sendFlag.toString().toLowerCase() !== 'yes' || status) continue;

    const message = `
Dear ${name},

We are assigning you a new assignment.

Test: ${testName}
Subject: ${subject}
Topics: ${topic}

Please ensure that questions are not AI-generated and strictly avoid plagiarism.

Number of Questions: ${numQuestions}
Types of Questions: [Specify types here]
Difficulty Level: Hard > Medium > Easy

Ensure all questions align with UPSC standards. Please refer to the SoP shared earlier.

Please create the assignment in this Doc: ${docLink}

Submit by: ${submitBy}

Best regards,
Your Team
`;

    MailApp.sendEmail({
      to: email,
      cc: cc || '',
      subject: `New Assignment - ${subject}`,
      body: message
    });

    const timestamp = new Date().toLocaleString();
    sheet.getRange(i + 1, columnIndices['Status'] + 1).setValue(`Sent: ${timestamp}`);
    sheet.getRange(i + 1, columnIndices['Send'] + 1).setValue('');
  }
}
