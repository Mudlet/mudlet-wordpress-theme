import { createRoot } from 'react-dom/client';
import { MudletWebApp, type BrandConfig, type BrandPackage } from '@mudlet/mudlet-web';
import '@mudlet/mudlet-web/styles.css';
import './embed.css';
import { AutoLanding } from './AutoLanding';
import demoPackageUrl from './assets/mudlet-demo.mpackage?url';
import runLuaCodeUrl from './assets/run-lua-code.mpackage?url';
import { DEMO_PACKAGE_VERSION } from './assets/mudlet-demo.version';

// seed.lua asks the site that frames the demo about itself, and getHTTP needs
// an absolute URL for that (it reads a bare "/path" as a file in the profile).
// The library has no way to hand Lua a value, so the origin rides in as a
// one-script package. A file:// copy has no origin and so no site to ask.
function siteOriginPackage(): BrandPackage[] {
    const { protocol, origin } = window.location;
    if (protocol !== 'http:' && protocol !== 'https:') return [];
    // init.lua does `demo = demo or {}`, so the two scripts may run in either order.
    const lua = `demo = demo or {} demo.siteOrigin = ${JSON.stringify(origin)}`;
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE MudletPackage>
<MudletPackage version="1.001"><ScriptPackage><Script isActive="yes" isFolder="no">
<name>site origin</name><packageName>mudlet-demo-origin</packageName>
<script>${lua.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</script><eventHandlerList />
</Script></ScriptPackage></MudletPackage>`;
    return [{
        name: 'mudlet-demo-origin',
        filename: 'mudlet-demo-origin.xml',
        url: `data:text/xml;charset=utf-8,${encodeURIComponent(xml)}`,
        // No version: a bare .xml package has no config.lua to store one, so
        // the client reinstalls it on every load whatever is passed here.
        removable: false,
    }];
}

const brand: BrandConfig = {
    appName: 'Mudlet',
    // Branded mode (one profile, no picker, nothing persisted) is switched on
    // by pinning a MUD — so the embed pins one it never dials. AutoLanding
    // always opens offline; the world is Lua inside the demo package.
    mud: { mode: 'websocket', url: 'wss://demo.invalid/', name: 'Mudlet demo', autoConnect: false },
    // One profile per tab, not one shared: a profile can only be open in a
    // single tab, and a second homepage tab must not land on the resulting
    // "open in another tab" screen. AutoLanding supplies the account name that
    // picks the profile.
    profileMode: 'perLogin',
    // Exact, not additive: the stock defaults bring a mapper too, which is
    // only noise in a four-room demo — but run-lua-code earns its place, so
    // it is listed explicitly.
    packages: [
        {
            name: 'mudlet-demo',
            filename: 'mudlet-demo.mpackage',
            url: demoPackageUrl,
            // Generated beside the .mpackage from a hash of its Lua, so an edit
            // to the world reaches returning visitors without anyone having to
            // remember to bump a number here as well.
            version: DEMO_PACKAGE_VERSION,
            removable: false,
        },
        {
            name: 'run-lua-code',
            filename: 'run-lua-code.mpackage',
            url: runLuaCodeUrl,
            version: '6',
            removable: false,
        },
        ...siteOriginPackage(),
    ],
    // Matches the hero's terminal palette, so the swap from the static poster
    // to the live client isn't a colour change.
    themes: [
        {
            id: 'mudlet-site',
            label: 'Mudlet',
            colorScheme: 'dark',
            variables: {
                '--bg': '#13201a',
                '--bg-surface': '#1a2a21',
                '--bg-input': '#0f1a14',
                '--bg-glass': 'rgba(19, 32, 26, 0.72)',
                '--border': '#2b3d31',
                '--text': '#d3e9cc',
                '--text-dim': '#81a088',
                '--accent': '#f0dc78',
                '--accent-dim': '#c9b860',
                '--accent-glow': 'rgba(240, 220, 120, 0.18)',
                '--accent-focus': 'rgba(240, 220, 120, 0.28)',
                '--console-bg': '#13201a',
                '--console-text': '#d3e9cc',
                '--btn-primary-text': '#13201a',
            },
        },
    ],
    availableThemes: ['mudlet-site'],
    defaultTheme: 'mudlet-site',
    // The world is rebuilt from the package on every visit and nothing in it
    // is the visitor's to lose, so there is no reason to ask the browser to
    // exempt it from eviction — and Firefox would show that request as a
    // permission prompt over the front page's hero.
    requestPersistentStorage: false,
    Landing: AutoLanding,
};

// The client autofocuses its command line, and from inside an iframe that
// scrolls the host page down to the hero, so hold still until the visitor acts.
const focus = HTMLElement.prototype.focus;
let still = true;
for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { still = false; }, { capture: true, once: true });
HTMLElement.prototype.focus = function (options?: FocusOptions) {
    focus.call(this, still ? { ...options, preventScroll: true } : options);
};

createRoot(document.getElementById('root')!).render(<MudletWebApp brand={brand} />);

// The page keeps its static terminal on screen until the world has printed its
// first room. Not the boot line: the page may already have given up and be
// playing its scripted session, and only a room can replace that without
// looking like a step backwards - and a console that stalls after its boot
// line would otherwise be uncovered as a dead "connecting...".
// Polling beats an event here: nothing in the library announces "first line
// rendered", and the DOM is the thing the visitor is waiting for.
(function announceReady() {
    // The page swaps in a late report rather than ignoring it, so giving up
    // early only throws away a client that was about to work on a slow phone.
    const GIVE_UP_MS = 60000;
    // Long enough to outlast a lock that is merely changing hands.
    const BLOCKED_MS = 2000;
    const started = Date.now();
    let blockedSince = 0;
    const tick = window.setInterval(() => {
        const out = document.querySelector('.output-container');
        // boot.lua swaps its connecting line for this one and prints the room
        // under it in the same call.
        const ready = out?.textContent?.includes('*** connected ***') ?? false;
        // A profile is single-owner across tabs, and a tab that cannot have
        // one gets ProfileBusyScreen's "open in another tab". Every boot also
        // passes through that component's "Opening…" state, under the same
        // .profile-busy class, while the lock and the profile's storage come
        // up - only the screens that wait on somebody else carry a message.
        const blocked = !ready && document.querySelector('.profile-busy-msg') !== null;
        blockedSince = blocked ? blockedSince || Date.now() : 0;
        const busy = blocked && Date.now() - blockedSince >= BLOCKED_MS;
        if (!ready && !busy && Date.now() - started < GIVE_UP_MS) return;
        window.clearInterval(tick);
        window.parent?.postMessage({ type: 'mudlet-demo:ready', ok: ready }, '*');
    }, 120);
})();

