import { execFile, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const port = 8080;
const url = `http://localhost:${port}`;
const nextCli = fileURLToPath(new URL('../node_modules/next/dist/bin/next', import.meta.url));
const next = spawn(process.execPath, [nextCli, 'dev', '--port', String(port)], {
  stdio: 'inherit',
});

next.on('error', (error) => {
  console.error('Failed to start the Next.js development server:', error);
  process.exitCode = 1;
});

next.on('exit', (code) => {
  process.exitCode = code ?? 1;
});

async function openWhenReady() {
  while (next.exitCode === null && !next.killed) {
    try {
      const response = await fetch(url);
      await response.body?.cancel();
      openBrowser();
      return;
    } catch (error) {
      if (!(error instanceof TypeError)) {
        console.error('Failed while waiting for the development server:', error);
        next.kill();
        process.exitCode = 1;
        return;
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

function openBrowser() {
  const command =
    process.platform === 'win32'
      ? ['cmd.exe', ['/d', '/s', '/c', `start "" "${url}"`]]
      : process.platform === 'darwin'
        ? ['open', [url]]
        : ['xdg-open', [url]];

  execFile(command[0], command[1], (error) => {
    if (error) {
      console.error(`Failed to open ${url} in a browser:`, error);
    }
  });
}

openWhenReady();
