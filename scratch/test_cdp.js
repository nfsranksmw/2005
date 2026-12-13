const http = require('http');
const { spawn } = require('child_process');

async function main() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--window-size=1600,1200',
    'http://localhost:5522/index.html'
  ]);

  // wait 2 seconds for chrome to start
  await new Promise(r => setTimeout(r, 2000));

  // get list of pages
  const req = http.get('http://127.0.0.1:9222/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      try {
        const pages = JSON.parse(data);
        const page = pages[0];
        if (!page || !page.webSocketDebuggerUrl) {
          console.log('No page found');
          chrome.kill();
          return;
        }

        // Connect WebSocket using native ws or simple command
        console.log('Target found:', page.url);
        chrome.kill();
      } catch (e) {
        console.error(e);
        chrome.kill();
      }
    });
  });
  req.on('error', (err) => {
    console.error('HTTP error:', err.message);
    chrome.kill();
  });
}

main();
