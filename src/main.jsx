import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ContentContext } from './content/content.js';

const root = createRoot(document.getElementById('root'));

/**
 * content.json is fetched before the first render so every slider is built on
 * top of its real slides. The original template rendered empty sliders first
 * and had to destroy and rebuild them once the JSON arrived.
 */
fetch('/content.json')
  .then((res) => res.json())
  .catch((err) => {
    console.error('content.json load failed:', err);
    return {};
  })
  .then((content) => {
    // No <StrictMode>: the template's jQuery-era plugins (Swiper, SlimSelect,
    // Splide, flatpickr) are imperative, and double-invoked effects would
    // initialise them twice in dev only, so dev would not match the build.
    root.render(
      <ContentContext.Provider value={content}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ContentContext.Provider>
    );
  });
