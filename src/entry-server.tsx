import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import App from './App';
import type { Language } from './data/coreData';

export function render(lang: Language): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let renderError: unknown = null;
    const stream = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        callback();
      },
    });

    const { pipe } = renderToPipeableStream(<App lang={lang} />, {
      onAllReady() {
        if (renderError) {
          reject(renderError);
          return;
        }
        pipe(stream);
      },
      onShellError(err) {
        reject(err);
      },
      onError(err) {
        renderError = err;
      },
    });

    stream.on('finish', () => {
      if (renderError) reject(renderError);
      else resolve(Buffer.concat(chunks).toString('utf8'));
    });
    stream.on('error', reject);
  });
}
