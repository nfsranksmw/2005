const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

function inspectAfterBanner(sectionId) {
  const sectionStart = html.indexOf(`id="${sectionId}"`);
  if (sectionStart === -1) return;
  const sectionEnd = html.indexOf('</section>', sectionStart);
  const sectionText = html.substring(sectionStart, sectionEnd);
  
  // Find banner end
  const bannerEndIdx = sectionText.indexOf('<!-- Toolbar Header') !== -1 
    ? sectionText.indexOf('<!-- Toolbar Header')
    : sectionText.indexOf('class="catalog-toolbar');
    
  console.log(`\n=================== ${sectionId} ===================`);
  if (bannerEndIdx !== -1) {
    console.log(sectionText.substring(bannerEndIdx, bannerEndIdx + 1200));
  } else {
    // Find where section-video-banner ends
    const bPos = sectionText.indexOf('section-video-banner');
    if (bPos !== -1) {
      console.log('Banner found, next 800 chars after banner container:');
      console.log(sectionText.substring(bPos, bPos + 1000));
    }
  }
}

inspectAfterBanner('view-challenges');
inspectAfterBanner('view-blog');
