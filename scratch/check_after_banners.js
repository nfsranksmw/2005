const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Let's find each <section> and its banners, and what comes immediately after the banner
const sectionRegex = /<section[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g;
let match;
while ((match = sectionRegex.exec(html)) !== null) {
  const sectionId = match[1];
  const sectionContent = match[2];
  
  // check for banners
  const bannerMatches = sectionContent.match(/class="[^"]*(?:video-banner|banner|hero)[^"]*"/g);
  if (bannerMatches) {
    console.log(`\n=== Section: ${sectionId} ===`);
    console.log('Banners found:', bannerMatches);
    
    // find what elements are after the banner
    const parts = sectionContent.split(/class="[^"]*(?:section-video-banner|section-hero|uiverse-hero)[^"]*"/);
    if (parts.length > 1) {
      // Look at what starts after the banner closing tag
      const afterBanner = parts[1];
      const snippet = afterBanner.substring(0, 500).replace(/\s+/g, ' ');
      console.log('Snippet after banner:', snippet);
    }
  }
}
