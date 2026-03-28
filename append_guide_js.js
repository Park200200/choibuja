const fs = require('fs');

let admin = fs.readFileSync('admin.html', 'utf8');

// Find the training JS block to duplicate
const startMarker = '// --- 연수.워크샵 관리 UI 제어 --- //';
const endMarker = '// --- 안내 관리 UI 제어 --- //';

let start = admin.indexOf(startMarker);
let end = admin.indexOf(endMarker);

if(start === -1 || end === -1) {
    console.log('❌ Markers not found. start:', start, 'end:', end);
    process.exit(1);
}

let trainingBlock = admin.substring(start, end);
console.log('Training block length:', trainingBlock.length);

// Create guide version
let guideBlock = trainingBlock
    .replace(/--- 연수\.워크샵 관리/g, '--- 안내 관리')
    .replace(/trainingPrograms/g, 'guidePrograms')
    .replace(/TrainingProgram/g, 'GuideProgram')
    .replace(/training-list/g, 'guide-list')
    .replace(/training-item/g, 'guide-item')
    .replace(/tp-title/g, 'gp-title')
    .replace(/tp-layout/g, 'gp-layout')
    .replace(/tp-images-container/g, 'gp-images-container')
    .replace(/tp-preview-box/g, 'gp-preview-box')
    .replace(/tp-file/g, 'gp-file')
    .replace(/TrainingImage/g, 'GuideImage')
    .replace(/training-expanded/g, 'guide-expanded')
    .replace(/'연수\.워크샵/g, "'안내")
    .replace(/'trainingPrograms'/g, "'guidePrograms'")
    .replace(/showToast\('연수\.워크샵 항목/g, "showToast('안내 항목");

// Create facility version
let facilityBlock = trainingBlock
    .replace(/--- 연수\.워크샵 관리/g, '--- 시설소개 관리')
    .replace(/trainingPrograms/g, 'facilityPrograms')
    .replace(/TrainingProgram/g, 'FacilityProgram')
    .replace(/training-list/g, 'facility-list')
    .replace(/training-item/g, 'facility-item')
    .replace(/tp-title/g, 'fp-title')
    .replace(/tp-layout/g, 'fp-layout')
    .replace(/tp-images-container/g, 'fp-images-container')
    .replace(/tp-preview-box/g, 'fp-preview-box')
    .replace(/tp-file/g, 'fp-file')
    .replace(/TrainingImage/g, 'FacilityImage')
    .replace(/training-expanded/g, 'facility-expanded')
    .replace(/'연수\.워크샵/g, "'시설소개")
    .replace(/'trainingPrograms'/g, "'facilityPrograms'")
    .replace(/showToast\('연수\.워크샵 항목/g, "showToast('시설소개 항목");

// NOW: Replace the existing empty guide block
const guideEndMarker = '// --- 시설소개 관리 UI 제어 --- //';
const facilityEndMarker = '// --- 컨텐츠 연결 관리 로직 --- //';

let guideStart = admin.indexOf(endMarker);
let guideEnd = admin.indexOf(guideEndMarker);
let facilityStart = guideEnd;
let facilityEnd = admin.indexOf(facilityEndMarker);

if(guideEnd === -1) {
    console.log('❌ guideEndMarker not found. Appending blocks...');
    // Insert BEFORE the content management section
    admin = admin.replace(endMarker, guideBlock + '\n\n' + endMarker);
    admin = admin.replace(guideEndMarker || facilityEndMarker, facilityBlock + '\n\n' + (guideEndMarker || facilityEndMarker));
} else {
    // Replace existing empty guide block
    let existingGuideBlock = admin.substring(guideStart, guideEnd);
    admin = admin.replace(existingGuideBlock, guideBlock + '\n\n' + guideEndMarker.substring(0, 5));
    
    // Update facility block
    let existingFacilityBlock = admin.substring(admin.indexOf(guideEndMarker), admin.indexOf(facilityEndMarker));
    admin = admin.replace(existingFacilityBlock, facilityBlock + '\n\n');
}

// Add initialization calls after renderOptions
admin = admin.replace(
    'try { renderOptions(); } catch(e) {}',
    'try { renderOptions(); } catch(e) {}\n        try { renderGuidePrograms(); } catch(e) {}\n        try { renderFacilityPrograms(); } catch(e) {}'
);

fs.writeFileSync('admin.html', admin);
console.log('✅ Guide & Facility JS blocks added!');
