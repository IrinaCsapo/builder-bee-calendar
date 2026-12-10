// Site-wide links. Change them here and they update everywhere.
// The Brevo signup form for the weekly email: its "action" link, from Brevo → Contacts → Forms →
// your form → Share → HTML code (looks like https://xxxx.sibforms.com/serve/MUIF...). Empty = no signup box.
export const NEWSLETTER_FORM_URL =
  'https://966df7bf.sibforms.com/serve/MUIFACVcDKD-wQvxIe7z6BLD_8r7ehVnAgavUagUS3vA9jtyVuIj3d_qTCqcsi6sTbi46DI5FIZ2erUaSLYhWRzH8UTN6eoae_-It2AxSV9favVb-3FagMHGawrmYbfg2lfOCsKNHCF_XjaFssUd_AF0Fby1Mehv8ejkcjS3qj1-XsuEfii-pmcU6iqCNQZ1cKQX7IqHTK3cTmLqzg==';

// Shown in the privacy and cookie policies for questions and data requests
export const CONTACT_EMAIL = 'hello@builderbee.club';

export const REPO_URL = 'https://github.com/IrinaCsapo/builder-bee-calendar';
export const SUBMIT_FORM_URL = `${REPO_URL}/issues/new?template=submit-event.yml`;
export const SUBMISSIONS_URL = `${REPO_URL}/issues?q=label%3Aevent-submission`;

// The Tally form on the Submit page (no account needed to fill it in). Paste the form's ID here:
// it's the end of its link, e.g. https://tally.so/r/wA1bC2 → 'wA1bC2'. Empty = GitHub form only.
// The questions to add in Tally are in docs/tally-form.md.
export const TALLY_FORM_ID = 'J1p2jJ';

// The show we built the site live on. Not shown anywhere yet: the About page's "Built live" section
// was taken out until we have the details (see git history for it). TODO: real name and link.
export const SHOW_NAME = 'the show';
export const SHOW_URL = '/about';

// The two of us, shown on the About page (photos are in src/assets/founders). Leave linkedin empty to show
// the name without a link. `title` is each of our LinkedIn headlines.
export const FOUNDERS = [
  {
    name: 'Irina',
    linkedin: 'https://www.linkedin.com/in/irinacsapo/',
    portfolio: 'https://irinacsapo.co.uk',
    title: 'Product Designer | AI | UX | UI | Artist | Maker of Delightful Things',
  },
  {
    name: 'Tracey',
    linkedin: 'https://www.linkedin.com/in/traceywindsor-host/',
    portfolio: 'https://traceywindsor.lovable.app',
    title: 'On-Camera Host, Talent & Creative Director | Social-First Series, Branded Entertainment & Immersive Experiences | Technology, Finance & Economics',
  },
];

// Umami analytics (cookieless, anonymous). Paste the website ID from Umami's settings here;
// empty = no analytics. Our Umami is self-hosted on Vercel.
export const UMAMI_WEBSITE_ID = '31c7c9a4-9499-4ebd-ae68-51ac360c3d44';
export const UMAMI_SCRIPT_URL = 'https://irina-umami.vercel.app/script.js';
