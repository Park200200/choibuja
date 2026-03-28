const fs = require('fs');
let admin = fs.readFileSync('admin.html', 'utf8');
let idx = admin.indexOf('id="page-guide"');
if(idx !== -1){
    console.log('page-guide section found at:', idx);
    console.log(admin.substring(idx, idx+500));
} else {
    console.log('page-guide NOT found. Now searching nearby...');
    idx = admin.indexOf('page-guide');
    while(idx !== -1){
        let type = admin.substring(idx-3, idx);
        console.log('Found at', idx, ':', admin.substring(idx-3, idx+50));
        idx = admin.indexOf('page-guide', idx+1);
    }
}
console.log('\nguidePrograms save count:', (admin.match(/guidePrograms/g) || []).length);
