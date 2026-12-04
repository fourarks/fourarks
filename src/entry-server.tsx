/**
 * Server entry used only at build time by scripts/prerender.mjs.
 * Renders one route to HTML (waiting for lazy pages) and returns the head tags
 * collected by <SEO>.
 */
import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import { takeSsrHead, headToHtml } from './components/SEO';

async function streamToString(stream: NodeJS.ReadableStream): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(Buffer.from(chunk as Buffer));
  return Buffer.concat(chunks).toString('utf8');
}

export async function render(url: string): Promise<{ html: string; head: string }> {
  const { prelude } = await prerenderToNodeStream(
    <React.StrictMode>
      <ErrorBoundary>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </ErrorBoundary>
    </React.StrictMode>
  );
  const html = await streamToString(prelude);
  const h = takeSsrHead();
  return { html, head: h ? headToHtml(h) : '' };
}

/** Public content handed to scripts/build-knowledge.mjs for the AI assistant. */
export { SITE } from './data/site';
export { products } from './data/products';
export { solutions, customProcess, handover } from './data/solutions';
export { industries } from './data/industries';
export { roles, internshipDetails, applicationsOpen } from './data/careers';
