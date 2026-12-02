import { UMAMI_SCRIPT_URL, UMAMI_WEBSITE_ID } from './site';

type Umami = {
  track: ((payload: (props: Record<string, unknown>) => Record<string, unknown>) => void) &
    ((name: string, data: Record<string, string>) => void);
};
const umami = () => (window as unknown as { umami?: Umami }).umami;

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

  // Clicks on "Register" (links marked data-register="<event id>") are counted as a "Register" event in
  // Umami, with the event's id, title and where on the site it was clicked. This is how we see whether
  // people go on to sign up, since registering happens on the organiser's site.
  document.addEventListener('click', (e) => {
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-register]');
    if (!link) return;
    umami()?.track('Register', {
      event: link.dataset.register ?? '',
      title: (link.dataset.registerTitle ?? '').slice(0, 80),
      from: link.dataset.registerFrom ?? '',
    });
  });
}
