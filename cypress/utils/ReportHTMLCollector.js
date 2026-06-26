const fs = require('fs');

export function collectors(htmlDataObject) {
  let html = fs.readFileSync('cypress/utils/report-template.html', 'utf8');

  html = html.replace('__SCENARIO_DATA__', JSON.stringify(htmlDataObject));

  fs.writeFileSync(`cypress/reports/Automation Report ${Date.now()}.html`, html);

  return htmlDataObject;
}
