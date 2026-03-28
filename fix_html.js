const fs = require('fs');

let index = fs.readFileSync('index.html', 'utf8');

const regex = /<!-- 연수프로그램 상세 열람 뷰 \([\s\S]*?<\/section>/;
const match = index.match(regex);

if (match) {
    const trainingHtml = match[0];
    
    const guideHtml = trainingHtml
        .replace(/<!-- 연수프로그램 상세/g, '<!-- 안내 상세')
        .replace(/"training-program-view"/g, '"guide-view"')
        .replace(/tc-images-container/g, 'gc-images-container')
        .replace(/<div class="quick-apply-btn" id="quick-apply-btn".*?<\/div>/s, '');
        
    const facilityHtml = trainingHtml
        .replace(/<!-- 연수프로그램 상세/g, '<!-- 시설소개 상세')
        .replace(/"training-program-view"/g, '"facility-view"')
        .replace(/tc-images-container/g, 'fc-images-container')
        .replace(/<div class="quick-apply-btn" id="quick-apply-btn".*?<\/div>/s, '');
        
    index = index.replace(trainingHtml, trainingHtml + '\n\n' + guideHtml + '\n\n' + facilityHtml);
    
    fs.writeFileSync('index.html', index);
    console.log('✅ HTML VIEW DUPLICATED');
} else {
    console.log('❌ NOT FOUND');
}
