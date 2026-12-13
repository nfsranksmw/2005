const fs = require('fs');
const readline = require('readline');

async function extract() {
  const filePath = 'C:/Users/willi/.gemini/antigravity/brain/03c5adda-65a4-4eee-916c-fa39d6775fee/.system_generated/logs/transcript_full.jsonl';
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });
  for await (const line of rl) {
    if (line.includes('"step_index":7820') || line.includes('"step_index": 7820')) {
      const obj = JSON.parse(line);
      fs.writeFileSync('C:/Users/willi/.gemini/antigravity/scratch/user_stitch_snippet.txt', obj.content, 'utf8');
      console.log('Saved snippet! Length:', obj.content.length);
      break;
    }
  }
}
extract();
