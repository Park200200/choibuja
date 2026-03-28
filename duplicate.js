const fs = require('fs');
const path = require('path');

const adminPath = path.join(__dirname, 'admin.html');
const indexPath = path.join(__dirname, 'index.html');

let adminHtml = fs.readFileSync(adminPath, 'utf-8');
let indexHtml = fs.readFileSync(indexPath, 'utf-8');

// 1. admin.html HTML duplication
const adminHtmlMatch = adminHtml.match(/<div id="page-training".*?<\/div>[\s]*<\/div>[\s]*<\/div>/s);
if (adminHtmlMatch) {
    const trainingHtml = adminHtmlMatch[0];
    const guideHtml = trainingHtml
        .replace(/"page-training"/g, '"page-guide"')
        .replace(/>연수프로그램 메뉴 관리</g, '>안내 메뉴 관리<')
        .replace(/addTrainingProgram/g, 'addGuideProgram')
        .replace(/"training-list"/g, '"guide-list"');
        
    const facilityHtml = trainingHtml
        .replace(/"page-training"/g, '"page-facility"')
        .replace(/>연수프로그램 메뉴 관리</g, '>시설소개 메뉴 관리<')
        .replace(/addTrainingProgram/g, 'addFacilityProgram')
        .replace(/"training-list"/g, '"facility-list"');
        
    adminHtml = adminHtml.replace(trainingHtml, trainingHtml + '\n\n    ' + guideHtml + '\n\n    ' + facilityHtml);
}

// 2. admin.html JS duplication
const adminJsRegex = /\/\/ --- 연수프로그램 관리 UI 제어 --- \/\/.*?(?=\/\/ --- 컨텐츠 연결 관리 로직 --- \/\/)/s;
const adminJsMatch = adminHtml.match(adminJsRegex);
if (adminJsMatch) {
    const trainingJs = adminJsMatch[0];
    
    let guideJs = trainingJs
        .replace(/--- 연수프로그램/g, '--- 안내')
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
        .replace(/'연수프로그램/g, "'안내");

    let facilityJs = trainingJs
        .replace(/--- 연수프로그램/g, '--- 시설소개')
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
        .replace(/'연수프로그램/g, "'시설소개");

    adminHtml = adminHtml.replace(trainingJs, trainingJs + '\n\n        ' + guideJs + '\n\n        ' + facilityJs);
}

// 3. index.html Menu modification
indexHtml = indexHtml.replace(/<ul class="dropdown">\s*<li><a href="#">인사말<\/a><\/li>[\s\S]*?<\/ul>/, '<ul class="dropdown" id="gnb-guide-menu">\n                    <!-- JS에서 동적 로드됨 -->\n                </ul>');
indexHtml = indexHtml.replace(/<ul class="dropdown">\s*<li><a href="#">고택<\/a><\/li>[\s\S]*?<\/ul>/, '<ul class="dropdown" id="gnb-facility-menu">\n                    <!-- JS에서 동적 로드됨 -->\n                </ul>');

// 4. index.html JS dropdown rendering duplication
const indexMenuJsRegex = /\/\/ \[1\] 연수프로그램 메뉴 렌더링.*?\} else \{[\s\S]*?\}[\s\S]*?\}/s;
const indexMenuMatch = indexHtml.match(indexMenuJsRegex);
if(indexMenuMatch) {
    const trainingMenuJs = indexMenuMatch[0];
    const guideMenuJs = trainingMenuJs
        .replace(/\[1\] 연수프로그램/g, '[1-1] 안내')
        .replace(/gnb-training-menu/g, 'gnb-guide-menu')
        .replace(/trainingPrograms/g, 'guidePrograms')
        .replace(/showTrainingProgram/g, 'showGuideProgram');
        
    const facilityMenuJs = trainingMenuJs
        .replace(/\[1\] 연수프로그램/g, '[1-2] 시설소개')
        .replace(/gnb-training-menu/g, 'gnb-facility-menu')
        .replace(/trainingPrograms/g, 'facilityPrograms')
        .replace(/showTrainingProgram/g, 'showFacilityProgram');
        
    indexHtml = indexHtml.replace(trainingMenuJs, trainingMenuJs + '\n\n            ' + guideMenuJs + '\n\n            ' + facilityMenuJs);
}

// 5. index.html HTML View duplication
const indexViewHtmlRegex = /<!-- 연수프로그램 상세 열람 뷰.*?(?=<section id="contents"|<!-- 컨텐츠 목록)/s;
const indexViewHtmlMatch = indexHtml.match(indexViewHtmlRegex);
if(indexViewHtmlMatch) {
    const trainingHtml = indexViewHtmlMatch[0];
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
        
    indexHtml = indexHtml.replace(trainingHtml, trainingHtml + '\n' + guideHtml + '\n' + facilityHtml);
}

// 6. index.html JS view function duplication
const indexViewJsRegex = /\/\/ --- 연수프로그램 전용 페이지로 화면 전환 --- \/\/.*?(?=\/\/ --- 뷰어 모달 팝업\(컨텐츠 보기\) --- \/\/)/s;
const indexViewMatch = indexHtml.match(indexViewJsRegex);
if(indexViewMatch) {
    const trainingViewJs = indexViewMatch[0];
    const guideViewJs = trainingViewJs
        .replace(/--- 연수프로그램 전용/g, '--- 안내 전용')
        .replace(/showTrainingProgram/g, 'showGuideProgram')
        .replace(/trainingProgramsData/g, 'guideProgramsData')
        .replace(/tc-images-container/g, 'gc-images-container')
        .replace(/training-program-view/g, 'guide-view')
        .replace(/document.getElementById\('quick-apply-btn'\).style.display = 'flex';/, '');
        
    const facilityViewJs = trainingViewJs
        .replace(/--- 연수프로그램 전용/g, '--- 시설소개 전용')
        .replace(/showTrainingProgram/g, 'showFacilityProgram')
        .replace(/trainingProgramsData/g, 'facilityProgramsData')
        .replace(/tc-images-container/g, 'fc-images-container')
        .replace(/training-program-view/g, 'facility-view')
        .replace(/document.getElementById\('quick-apply-btn'\).style.display = 'flex';/, '');
        
    indexHtml = indexHtml.replace(trainingViewJs, trainingViewJs + '\n\n        ' + guideViewJs + '\n\n        ' + facilityViewJs);
}

// 7. Hide views selectively
fs.writeFileSync(adminPath, adminHtml);
fs.writeFileSync(indexPath, indexHtml);
console.log('✅ Updated admin.html and index.html');
