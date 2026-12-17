import { text } from 'node:stream/consumers';
import { prerenderToNodeStream } from 'react-dom/static';
import App from './App';
import type { Language } from './data/coreData';

export async function render(lang: Language): Promise<string> {
  const errors: unknown[] = [];
  const { prelude } = await prerenderToNodeStream(<App lang={lang} />, {
    // Inline completed boundaries even when larger than React's streaming threshold.
    progressiveChunkSize: Number.MAX_SAFE_INTEGER,
    onError(error) {
      errors.push(error);
    },
  });
  const html = await text(prelude);
  if (errors.length) throw new AggregateError(errors, `Failed to render ${lang}`);
  return html;
}
