const fs = require('fs');
let admin = fs.readFileSync('admin.html', 'utf8');
let start = admin.indexOf('id="page-guide"');
let end = admin.indexOf('id="page-facility"');
console.log(admin.substring(start, end > 0 ? end : start + 3000));
