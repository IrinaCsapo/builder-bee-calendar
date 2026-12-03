import { UMAMI_SCRIPT_URL, UMAMI_WEBSITE_ID } from './site';

type Umami = {
  track: ((payload: (props: Record<string, unknown>) => Record<string, unknown>) => void) &
    ((name: string, data: Record<string, string>) => void);
};
const umami = () => (window as unknown as { umami?: Umami }).umami;

/** Counts a named event in Umami (does nothing on localhost, where Umami isn't loaded). Values are cut to 80 characters. */
export function trackEvent(name: string, data: Record<string, string> = {}) {
  const short = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.slice(0, 80)]));
  umami()?.track(name, short);
}

/**
 * Loads Umami (cookieless, anonymous visit counts) on the live site only.
 * We send each page view ourselves (auto-tracking is off) so that changing filters,
 * which rewrites the address, isn't counted as a new page view. Only the path is sent.
 */
export function startAnalytics() {
  if (!UMAMI_WEBSITE_ID || import.meta.env.DEV || location.hostname === 'localhost') return;

  let last = '';
  const send = () => {
    const url = location.pathname.replace(/(.)\/$/, '$1');
    if (url === last) return;
    last = url;
    umami()?.track((props) => ({ ...props, url }));
  };

  const script = document.createElement('script');
  script.defer = true;
  script.src = UMAMI_SCRIPT_URL;
  script.dataset.websiteId = UMAMI_WEBSITE_ID;
  script.dataset.autoTrack = 'false';
  script.onload = send;
  document.head.appendChild(script);
  window.addEventListener('routechange', send);
  window.addEventListener('popstate', send);

  // Clicks on anything marked data-track="<name>" are counted as that event in Umami, with every
  // data-track-<key>="<value>" on it as the event's details. In use:
  //   "Register"              event, title, from (Home page or Event page)
  //   "Add to calendar"       calendar (Google, Outlook, Apple, Microsoft 365), event, title
  //   "Subscribe to calendar" calendar (the whole BuilderBee calendar, on /subscribe)
  // The weekly email signup is counted separately, as "Subscribe to email" (see lib/newsletter.ts).
  // Registering and saving happen on other sites, so the click is the only thing we can see.
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (!el?.dataset.track) return;
    const data: Record<string, string> = {};
    for (const [key, value] of Object.entries(el.dataset)) {
      if (key.startsWith('track') && key !== 'track' && value) data[key.slice(5).toLowerCase()] = value.slice(0, 80);
    }
    trackEvent(el.dataset.track, data);
  });
}
