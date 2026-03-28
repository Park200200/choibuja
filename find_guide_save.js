const fs = require('fs');
let admin = fs.readFileSync('admin.html', 'utf8');

// Find all localStorage.setItem calls related to guide
let matches = admin.match(/localStorage\.setItem[^\n]*/g);
if(matches) {
    matches.forEach(m => { if(m.includes('guide') || m.includes('Guide') || m.includes('facility') || m.includes('Facility')) console.log(m); });
}

// Find addGuideProgram function
let addIdx = admin.indexOf('function addGuideProgram');
if(addIdx !== -1) {
    console.log('\naddGuideProgram:', admin.substring(addIdx, addIdx+300));
}

// Find renderGuidePrograms call
let renderIdx = admin.indexOf('renderGuidePrograms()');
if(renderIdx !== -1) {
    console.log('\nrenderGuidePrograms call found at idx:', renderIdx);
} else {
    console.log('\n❌ renderGuidePrograms() call NOT FOUND');
}

// Confirm init block
let initIdx = admin.indexOf('guidePrograms = JSON.parse');
if(initIdx !== -1) {
    console.log('\nInit block:', admin.substring(initIdx-10, initIdx+200));
}
