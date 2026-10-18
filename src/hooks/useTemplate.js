import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  initTemplate,
  initTabs,
  initAccordion,
  initCountdown,
  initProgressBars,
} from '../template/initTemplate.js';
import { getPageMeta } from '../layout/pageMeta.js';

const OPTIONAL = {
  tab: initTabs,
  accordion: initAccordion,
  countdown: initCountdown,
  progress: initProgressBars,
};

/**
 * Runs the template's scripts against the DOM React just rendered, and tears
 * them down before the next route renders. The static template ran these once
 * on DOMContentLoaded; here they re-run on every navigation.
 *
 * main.js runs everywhere, as it did in the template. The rest are loaded per
 * route, matching which pages shipped which <script> tags — a page that never
 * loaded countdown.js keeps its countdown markup static, and reproducing that
 * is the difference between matching the original and not.
 */
export function useTemplateScripts() {
  const { pathname } = useLocation();
  const { scripts } = getPageMeta(pathname);

  useLayoutEffect(() => {
    // One frame after paint, so Swiper and friends measure a laid-out DOM.
    let disposers = [];
    const frame = requestAnimationFrame(() => {
      disposers = [initTemplate(), ...scripts.map((name) => OPTIONAL[name]())];
    });

    return () => {
      cancelAnimationFrame(frame);
      disposers.forEach((dispose) => {
        try {
          dispose();
        } catch (err) {
          console.warn('template teardown failed', err);
        }
      });
    };
    // scripts comes from a static per-route table, so pathname is the real key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
}
