const fs = require('fs');

let index = fs.readFileSync('index.html', 'utf8');

const targetSection = index.match(/function showTrainingProgram[\s\S]*?(?=function hideTrainingProgram)/);

if(targetSection) {
    const trainingJs = targetSection[0];

    // Create guideJs
    const guideJs = trainingJs
        .replace(/showTrainingProgram/g, 'showGuideProgram')
        .replace(/trainingProgramsData/g, 'guideProgramsData')
        .replace(/tc-images-container/g, 'gc-images-container')
        .replace(/training-page/g, 'guide-view')
        .replace(/document.getElementById\('quick-apply-btn'\).style.display = 'flex';/g, '');

    // Create facilityJs
    const facilityJs = trainingJs
        .replace(/showTrainingProgram/g, 'showFacilityProgram')
        .replace(/trainingProgramsData/g, 'facilityProgramsData')
        .replace(/tc-images-container/g, 'fc-images-container')
        .replace(/training-page/g, 'facility-view')
        .replace(/document.getElementById\('quick-apply-btn'\).style.display = 'flex';/g, '');

    index = index.replace(trainingJs, trainingJs + '\n\n' + guideJs + '\n\n' + facilityJs);
    
    fs.writeFileSync('index.html', index);
    console.log('✅ FIXED SHOW FUNCTIONS');
} else {
    console.log('❌ NOT FOUND');
}
