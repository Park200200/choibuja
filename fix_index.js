const fs = require('fs');

let index = fs.readFileSync('index.html', 'utf8');

// 1. Rename trainingDropdown back to dropdown for consistency
index = index.replace(/const trainingDropdown = document.getElementById\('gnb-training-menu'\);/g, "const dropdown = document.getElementById('gnb-training-menu');");
index = index.replace(/const guideDropdown = document.getElementById\('gnb-guide-menu'\);/g, "const dropdown = document.getElementById('gnb-guide-menu');");
index = index.replace(/const facilityDropdown = document.getElementById\('gnb-facility-menu'\);/g, "const dropdown = document.getElementById('gnb-facility-menu');");

// 2. Wrap each menu rendering logic in an IIFE to scope 'const dropdown' and 'const title' and 'const li' properly
const regexTraining = /\/\/ \[1\] 연수프로그램 메뉴 렌더링([\s\S]*?)(\/\/ \[1-1\] 안내|\/\/ \[2\] 관련컨텐츠)/;
const regexGuide = /\/\/ \[1-1\] 안내 메뉴 렌더링([\s\S]*?)(\/\/ \[1-2\] 시설소개|\/\/ \[2\] 관련컨텐츠)/;
const regexFacility = /\/\/ \[1-2\] 시설소개 메뉴 렌더링([\s\S]*?)(\/\/ \[2\] 관련컨텐츠)/;

// Wait, the easiest way is to NOT use IIFE, but just replace "const dropdown" with "let dropdown" globally, except wait, then it would redeclare "let".
// We can just use block `{ ... }` around the blocks!
// But regex replacement is tricky if the blocks overlap.

// Let's just manually replace "const dropdown" with "let " only once!
// Actually, earlier I did:
// index.replace(/const guideDropdown = .../g, "const dropdown = ...");

// Let's rewrite the whole menu render block.
const replacement = `
            // [0] 블록 스코프 처리를 위한 안전한 렌더링
            {
                const dropdown = document.getElementById('gnb-training-menu');
                if(dropdown) {
                    let trainingPrograms = [];
                    try { trainingPrograms = JSON.parse(localStorage.getItem('trainingPrograms')) || []; } catch(e) {}
                    window.trainingProgramsData = trainingPrograms;
                    if(trainingPrograms.length > 0) {
                        dropdown.innerHTML = '';
                        trainingPrograms.forEach((prog, index) => {
                            const li = document.createElement('li');
                            li.innerHTML = '<a href="javascript:void(0);" onclick="showTrainingProgram(' + index + ')">' + (prog.title || '새 프로그램') + '</a>';
                            dropdown.appendChild(li);
                        });
                    } else { dropdown.innerHTML = '<li><a href="#">등록된 프로그램이 없습니다</a></li>'; }
                }
            }
            {
                const dropdown = document.getElementById('gnb-guide-menu');
                if(dropdown) {
                    let guidePrograms = [];
                    try { guidePrograms = JSON.parse(localStorage.getItem('guidePrograms')) || []; } catch(e) {}
                    window.guideProgramsData = guidePrograms;
                    if(guidePrograms.length > 0) {
                        dropdown.innerHTML = '';
                        guidePrograms.forEach((prog, index) => {
                            const li = document.createElement('li');
                            li.innerHTML = '<a href="javascript:void(0);" onclick="showGuideProgram(' + index + ')">' + (prog.title || '새 프로그램') + '</a>';
                            dropdown.appendChild(li);
                        });
                    } else { dropdown.innerHTML = '<li><a href="#">등록된 프로그램이 없습니다</a></li>'; }
                }
            }
            {
                const dropdown = document.getElementById('gnb-facility-menu');
                if(dropdown) {
                    let facilityPrograms = [];
                    try { facilityPrograms = JSON.parse(localStorage.getItem('facilityPrograms')) || []; } catch(e) {}
                    window.facilityProgramsData = facilityPrograms;
                    if(facilityPrograms.length > 0) {
                        dropdown.innerHTML = '';
                        facilityPrograms.forEach((prog, index) => {
                            const li = document.createElement('li');
                            li.innerHTML = '<a href="javascript:void(0);" onclick="showFacilityProgram(' + index + ')">' + (prog.title || '새 프로그램') + '</a>';
                            dropdown.appendChild(li);
                        });
                    } else { dropdown.innerHTML = '<li><a href="#">등록된 프로그램이 없습니다</a></li>'; }
                }
            }
`;

// Replace the entire section from `// [1] 연수프로그램 메뉴 렌더링` up to `// [2] 관련컨텐츠`
const blockRegex = /\/\/ \[1\] 연수프로그램 메뉴 렌더링[\s\S]*?(?=\/\/ \[2\] 관련컨텐츠)/;
index = index.replace(blockRegex, replacement);

fs.writeFileSync('index.html', index);
console.log('✅ JS SCOPE FIXED');
