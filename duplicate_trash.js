const fs = require('fs');

let html = fs.readFileSync('admin.html', 'utf8');

const targetStr = '<span style="font-weight:bold; color:#555;">서브메뉴명</span>';

// Calculate indices to determine which section we are in
const guideIdx = html.indexOf('guidePrograms');
const facilityIdx = html.indexOf('facilityPrograms');

const replacementFn = (match, offset) => {
    let fnName = 'deleteTrainingProgram';
    if (offset > facilityIdx) {
        fnName = 'deleteFacilityProgram';
    } else if (offset > guideIdx) {
        fnName = 'deleteGuideProgram';
    }

    return `<span style="font-weight:bold; color:#555; display:flex; align-items:center; gap:5px;"><svg onclick="${fnName}(\${index})" style="cursor:pointer; color:#e74c3c; width:18px; height:18px; margin-right:2px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" title="서브메뉴 삭제"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>서브메뉴명</span>`;
};

html = html.replace(new RegExp(targetStr, 'g'), replacementFn);

fs.writeFileSync('admin.html', html);
console.log('✅ TRASH ICON APPLIED');
