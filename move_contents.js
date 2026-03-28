const fs = require('fs');

let index = fs.readFileSync('index.html', 'utf8');

// 1. Change GNB link
index = index.replace(/href="#contents"/g, 'href="javascript:void(0);" onclick="showContentsPage()"');

// 2. Change section to div
index = index.replace(/<section id="contents">/g, '<div id="contents-view" class="page-view" style="display:none; padding: 60px 0;">');
index = index.replace(/id="contents"/g, 'id="contents-view"'); 
// Wait, replacing all id="contents" might be dangerous. Let's rely on the previous single replacement.
index = index.replace(/<div id="contents-view"[\\s\\S]*?<\/div>(\s*)<\/section>/, '<div id="contents-view"$1</div>$2</div>');

// 3. Add JS function
const jsBlockToAppend = `
        function showContentsPage() {
            // 1. 메인화면 콘텐츠 숨기기
            document.querySelectorAll('header.hero, section').forEach(el => el.style.display = 'none');
            
            // 2. 기존 다른 뷰 숨기기
            const gv = document.getElementById('guide-view'); if(gv) gv.style.display = 'none';
            const fv = document.getElementById('facility-view'); if(fv) fv.style.display = 'none';
            const tv = document.getElementById('training-program-view'); if(tv) tv.style.display = 'none';
            
            // 3. 컨텐츠 페이지 보이기
            const cv = document.getElementById('contents-view');
            if(cv) cv.style.display = 'block';
            
            // 4. 페이지 상단 이동
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            document.getElementById('mobile-menu').classList.remove('active');
        }
`;

// Insert it somewhere near showGuideProgram
let indexOfShow = index.indexOf('function showGuideProgram');
if(indexOfShow !== -1) {
    index = index.slice(0, indexOfShow) + jsBlockToAppend + '\n' + index.slice(indexOfShow);
} else {
    // just append to the end of script
    index = index.replace(/<\/script>\s*<\/body>/, jsBlockToAppend + '\n    </script>\n</body>');
}

fs.writeFileSync('index.html', index);
console.log('✅ MOVED CONTENTS');
