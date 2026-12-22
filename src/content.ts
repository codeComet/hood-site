/**
 * Every word on the page. Hood is a real app; nothing here is invented about
 * customers or numbers.
 */

export const brand = {
  name: 'Hood',
  wordmark: 'HOOD',
  email: 'hello@devbishal.com',
  version: '0.5.2',
  download: '/download/Hood-0.5.2.dmg',
  downloadSize: '5.3 MB',
  buyUrl: 'https://buy.polar.sh/polar_cl_jKa7bXRnp392qfAVhmGb3NNxNgbNYX5hm5EHq2Lhd4F',
};

export const nav = [
  {label: 'Tools', href: '#tools'},
  {label: 'Your day', href: '#day'},
  {label: 'Why Hood', href: '#why'},
  {label: 'Plans', href: '#plans'},
  {label: 'Download', href: '#download'},
];

export const hero = {
  title: 'HOOD',
  kicker: 'The Swiss Army knife for your MacBook’s notch',
  veil: 'Your notch does nothing.',
  scroll: 'Scroll to wake it up',
  caption: 'Hover the notch. Nineteen tools fold out.',
  site: 'MacBook Pro · macOS 14 or later',
};

export const intro = {
  eyebrow: 'The tools',
  heading: 'Nineteen tools, one notch.',
  body: 'Music, meetings, your clipboard, your agents. Each one a hover away, and gone again the moment you move on.',
};

export const tools = [
  {tag: 'Media', title: 'Now playing', body: 'Artwork, synced lyrics and transport for Music and Spotify.', image: '/media/hood/panel-media.webp'},
  {tag: 'Calendar', title: 'Join the call', body: 'Your day at a glance, and a Join button for Zoom, Meet and Teams.', image: '/media/hood/panel-calendar.webp'},
  {tag: '⌃⌥V', title: 'Clipboard history', body: 'Everything you copied, searchable. Pin snippets so they never go away.', image: '/media/hood/panel-clipboard.webp'},
  {tag: 'Claude Code', title: 'Approve from the notch', body: 'See what your agent wants to run and allow or deny it in place.', image: '/media/hood/panel-ai.webp'},
  {tag: 'Usage', title: 'AI usage meters', body: 'ChatGPT and Claude plan limits, with what’s left and when it resets.', image: '/media/hood/panel-usage.webp'},
  {tag: 'Focus', title: 'Pomodoro', body: 'A ring timer that keeps counting beside the notch when it closes.', image: '/media/hood/panel-focus.webp'},
  {tag: 'Health', title: 'Breaks & breathing', body: 'Daily rings for breaks, water and mindful minutes.', image: '/media/hood/panel-health.webp'},
  {tag: 'Files', title: 'Drop actions', body: 'Drag files onto the notch to zip, convert, AirDrop or shelve them.', image: '/media/hood/panel-drop.webp'},
  {tag: 'Windows', title: 'Snap layouts', body: 'Drag a window to the notch and drop it into halves, thirds or quarters.', image: '/media/hood/panel-snap.webp'},
  {tag: 'Capture', title: 'Screenshots', body: 'Grab an area, keep every capture, click one to copy it again.', image: '/media/hood/panel-screenshots.webp'},
];

/** Four moments of a working day, drawn in order. */
export const day = {
  eyebrow: 'Your day',
  heading: 'A day with Hood, 09:00 to 18:00.',
  legs: [
    {time: '09:00', minute: 0, title: 'Standup, joined', body: 'A minute before the call, the notch drops a Join button. One click and you’re in.', image: '/media/hood/drop-join.webp', app: 'Calendar', target: [0.678, 122], h: 284, alt: 'The notch showing a Zoom call starting in 58 seconds with a Join button', points: ['Zoom, Meet and Teams', 'Shows up a minute early', 'One click to join']},
    {time: '10:30', minute: 90, title: 'Windows, sorted', body: 'Drag a window up to the notch and drop it into halves, thirds or quarters.', image: '/media/hood/panel-snap.webp', app: 'Xcode', target: [0.105, 352], h: 720, alt: 'Hood’s snap layouts under the notch', points: ['Halves, thirds, quarters', 'Drag to the notch', 'No shortcuts to learn']},
    {time: '12:00', minute: 180, title: 'Claude asks first', body: 'Your agent wants to run a command. You read it in the notch and press Allow.', image: '/media/hood/drop-approval.webp', app: 'Terminal', dark: true, target: [0.776, 263], h: 444, alt: 'The notch asking to approve a command Claude Code wants to run, with Deny and Allow buttons', points: ['Claude Code hook', 'Allow, deny or always allow', 'See the exact command']},
    {time: '13:30', minute: 270, title: 'That link from Tuesday', body: '⌃⌥V, type two letters, click. Pasted straight into the app you’re in.', image: '/media/hood/panel-clipboard.webp', app: 'Mail', target: [0.3, 270], h: 720, alt: 'Hood’s clipboard history open under the notch', points: ['⌃⌥V from anywhere', 'Searchable history', 'Pins never expire']},
    {time: '15:00', minute: 360, title: 'Still under the limit', body: 'ChatGPT and Claude plan limits in one glance, with what’s left and when it resets.', image: '/media/hood/panel-usage.webp', app: 'Safari', target: [0.5, 300], h: 720, alt: 'Hood’s AI usage meters under the notch', points: ['Claude and ChatGPT', 'What’s left', 'When it resets']},
    {time: '16:30', minute: 450, title: 'One more focus block', body: 'A 25-minute timer ticks beside the notch while the music plays on.', image: '/media/hood/panel-focus.webp', app: 'Notes', target: [0.335, 357], h: 720, alt: 'Hood’s focus timer ring open under the notch', points: ['25-minute Pomodoro', 'Keeps ticking when closed', 'Music plays on']},
  ],
};

/** Why pay for Hood when free notch apps exist: only things Hood really does. */
export const why = {
  eyebrow: 'Why Hood',
  heading: 'There are free notch apps. Here’s what Hood does differently.',
  reasons: [
    {icon: '✓', title: 'Approve Claude Code in the notch', body: 'Not just a usage meter. See the exact command your agent wants to run and press Allow, Deny or Always allow without leaving what you’re doing.'},
    {icon: '▶', title: 'Join the call from the notch', body: 'A minute before a meeting, a Join button drops down. Zoom, Meet, Teams, Webex, FaceTime and more, found in the event for you.'},
    {icon: '⇡', title: 'The notch is the workspace', body: 'Drag a window onto it to snap into halves, thirds or quarters. Drop files on it to zip, convert, AirDrop or shelve them.'},
    {icon: '◎', title: 'Small, focused, private', body: 'One app for the notch, not a hundred system tweaks. No account, no analytics. Runs on Apple Silicon and Intel Macs.'},
  ],
  feedback: {
    heading: 'Got a feature in mind? Shoot it.',
    body: 'Hood is built by one developer, and every release comes from what people ask for. Tell us what you’d put in your notch, or what bugs you about it.',
    cta: 'Send your idea',
    subject: 'Hood feature idea',
  },
};

export const plans = {
  eyebrow: 'Plans',
  heading: 'Try everything. Pay once.',
  note: 'Prices in USD. Tax is added at checkout where it applies.',
  items: [
    {name: 'Free trial', value: '14', unit: 'days free', blurb: 'The full app, no strings.', lines: ['Every tool unlocked', 'No account, no card', 'Works offline'], cta: 'Download the trial', href: '#download'},
    {name: 'License', value: '$20', unit: 'one time', blurb: 'Keep Hood after the trial.', lines: ['Pay once, no subscription', 'Every tool included', 'One Mac per license, movable anytime', 'License key by email'], cta: 'Get Hood for $20', href: brand.buyUrl, featured: true},
  ],
};

export const download = {
  eyebrow: 'Download',
  heading: 'Wake up your notch.',
  body: 'A universal app for Apple Silicon and Intel Macs. Drag it to Applications, open it, and move your pointer to the top of the screen.',
  stats: [
    ['Days free', '14'],
    ['Tools', '19'],
    ['macOS', '14+'],
    ['MB', '5.3'],
  ] as [string, string][],
  firstOpen: [
    'Open Hood from Applications. macOS says it can’t verify the app the first time.',
    'Go to System Settings → Privacy & Security and click Open Anyway.',
    'Move your pointer to the notch. That’s it.',
  ],
};

/** /thanks: where Polar's checkout lands after a purchase. */
export const thanks = {
  eyebrow: 'Order complete',
  heading: 'Thanks for buying Hood.',
  body: 'Your license key is on its way from Polar to the email you used at checkout. It usually arrives within a minute; if it doesn’t, check your spam folder.',
  steps: [
    {title: 'Install Hood', body: 'Already using the trial? Skip this. Otherwise download Hood, drag it to Applications and open it.'},
    {title: 'Open Settings → License', body: 'Hover the notch and click the gear, then choose License in the sidebar.'},
    {title: 'Paste your key', body: 'Paste the key from the email and press Activate. That’s it, Hood is yours.'},
  ],
  notes: [
    'One license works on one Mac. Moving to a new Mac? Choose “Remove from this Mac” in Settings → License first.',
    'Lost your key or need help? Email hello@devbishal.com and include your order email.',
  ],
};

/** /impressum: legal notice required in Austria (§5 ECG, §25 MediaG). */
export const impressum = {
  rows: [
    ['Owner and publisher', 'Redwan Alam Bishal'],
    ['Address', 'Froschberg 7, 4020 Linz, Austria'],
    ['Email', 'hello@devbishal.com'],
    ['Business', 'Development and sale of the macOS app Hood'],
    ['VAT ID', 'ATU83893057'],
    ['Trade', 'Services in automatic data processing and information technology (free trade)'],
    ['Member of', 'Wirtschaftskammer Oberösterreich, Fachgruppe UBIT'],
    ['Trade authority', 'Magistrat der Stadt Linz'],
    ['Trade regulations', 'Gewerbeordnung, available at ris.bka.gv.at'],
  ] as [string, string][],
  purpose: 'This website informs about the macOS app Hood and offers it for download and purchase.',
  payments: 'Purchases are processed by Polar Software Inc. (polar.sh) as merchant of record.',
};

/** /privacy: the privacy policy (GDPR). Keep in step with what the site and the app actually send. */
export const privacy = {
  updated: '22 December 2026',
  sections: [
    {title: 'Who is responsible', body: [
      'Redwan Alam Bishal, Froschberg 7, 4020 Linz, Austria, hello@devbishal.com. Write to this address for anything about your data.',
    ]},
    {title: 'This website', body: [
      'The site runs on a server rented from Hostinger and is delivered through Cloudflare, which protects and speeds it up. Like any web server, they process your IP address and basic request details to deliver the pages. Cloudflare is a US company certified under the EU-US Data Privacy Framework.',
      'There are no cookies, no analytics and no tracking. When you download Hood, the server adds one to a counter for that day and version. It does not store your IP address or anything else about you.',
      'Fonts are loaded from Google Fonts, so your browser sends your IP address to Google when the page loads.',
      'Legal basis: our legitimate interest in running a secure, working website (Art. 6(1)(f) GDPR).',
    ]},
    {title: 'Buying Hood', body: [
      'Purchases are handled by Polar Software Inc. (polar.sh) as merchant of record. Polar collects your name, email, billing address and payment details and processes them under its own privacy policy. I receive your name, email and order details from Polar to issue your license and help you if something goes wrong.',
      'Legal basis: performing the purchase contract (Art. 6(1)(b) GDPR). Order records are kept for seven years, as Austrian tax law requires.',
    ]},
    {title: 'Email', body: [
      'If you email me, I use your address and message only to reply, and delete them once the conversation is done unless they belong to an order.',
    ]},
    {title: 'The Hood app', body: [
      'Hood works on your Mac. Your clipboard history, calendar, screenshots, Claude Code activity and settings stay on your Mac and are never sent to me. The app has no analytics and no crash reporting. It only goes online for the following:',
      'License: when you activate a key and about once a day after, Hood sends the key and your Mac’s name to Polar to confirm the activation.',
      'Updates: Hood checks hood.devbishal.com for new versions. This sends your IP address and nothing else.',
      'Weather: the city you enter is turned into coordinates by Apple, and those coordinates are sent to MET Norway (api.met.no) for the forecast.',
      'Lyrics: the title and artist of the song playing are sent to LRCLIB (lrclib.net) to find lyrics.',
      'Translation: on macOS 15 and later Apple translates on your Mac. If you add your own OpenAI key, the text you translate is sent to OpenAI. Ollama runs on your Mac.',
      'GitHub: only if you add a GitHub token, Hood asks the GitHub API for your issues and pull requests.',
    ]},
    {title: 'Your rights', body: [
      'You can ask for access to, correction or deletion of your data, restrict or object to its processing, and ask for a copy to take elsewhere. Write to hello@devbishal.com.',
      'You can also complain to the Austrian Data Protection Authority (Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna, dsb.gv.at).',
    ]},
  ],
};
