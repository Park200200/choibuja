const fs = require('fs');
let admin = fs.readFileSync('admin.html', 'utf8');
let idx = admin.indexOf('function renderContentList');
if(idx === -1) idx = admin.indexOf('function renderContent');
console.log('renderContent at:', idx);
if(idx !== -1) console.log(admin.substring(idx, idx+1500));
