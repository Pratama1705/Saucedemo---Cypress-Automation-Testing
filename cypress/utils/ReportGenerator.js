const { Document, Packer, Paragraph, TextRun, ImageRun } = require('docx');

const fs = require('fs');

async function generateWordReport(testState, testCaseName, screenshots) {
  if (testState == 'failed') {
    console.log(`TEST CASE "${testCaseName}" FAILED, REPORT NOT GENERATED`);
    return null;
  }

  const children = [];

  // Title Test Case Name
  children.push(
    new Paragraph({
      alignment: 'center',
      children: [
        new TextRun({
          text: testCaseName,
          bold: true,
          size: 32,
        }),
      ],
    }),
  );

  // Line Break
  for (let index = 0; index < 2; index++) {
    children.push(
      new Paragraph({
        text: '',
      }),
    );
  }

  // Loop Data Env
  screenshots.forEach((item, index) => {
    // Test Step Name
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `${index + 1}. ${item.step}`,
            bold: true,
            size: 24,
          }),
        ],
      }),
    );

    // Image
    const imageBuffer = Buffer.from(item.image, 'base64');
    children.push(
      new Paragraph({
        children: [
          new ImageRun({
            data: imageBuffer,
            transformation: {
              width: 300,
              height: 170,
            },
            type: 'png',
          }),
        ],
      }),
    );

    // Line Break
    children.push(
      new Paragraph({
        text: '',
      }),
    );
  });

  const doc = new Document({
    sections: [
      {
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);

  const fileName = `${testCaseName}.docx`;

  fs.writeFileSync(`cypress/reports/${fileName}`, buffer);

  console.log(`Report generated: ${fileName}`);

  return fileName;
}

module.exports = {
  generateWordReport,
};
