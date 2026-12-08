import { StrictMode, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles.css';

/** Mounts one page of the portfolio into its HTML file's #root. */
export function renderPage(Page: ComponentType) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
