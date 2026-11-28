/**
 * Telegram's Mini App script, on the app's pages only, and the one loading screen
 * the app shows inside Telegram while it opens.
 *
 * The bot opens every Mini App under `/{locale}/app` (see the platform's
 * `telegram/delivery.py` `app_url`), and the sign-in hand-off is under
 * `/{locale}/auth`. The public pages never needed it, and it is a third-party
 * script on every visit. It goes first in the head: deferred scripts run in
 * document order, so `window.Telegram.WebApp` exists before the app mounts and
 * reads `initData` to sign the customer in.
 *
 * Opening takes a few steps (this page from the server, the frame inside Telegram,
 * signing in, the account's language), and each would draw a screen of its own. So
 * inside Telegram one screen stands over them all: Telegram's own placeholder, as
 * the app calls `ready()` only once its first screen is in place (layouts/default.vue
 * `finishBoot`), and this splash, for a client that shows the page sooner. It is
 * decided before the first paint, from what Telegram adds to the address (`#tgWebApp…`,
 * kept in sessionStorage across a reload) or the keyboard button's sign-in (`tg_launch`),
 * and drawn in Telegram's own background colour when the address carries it.
 */
const APP_PAGE = /^\/(en|uz|ru)\/(app|auth)(\/|\?|#|$)/
const APP_SCREEN = /^\/(en|uz|ru)\/app(\/|\?|#|$)/
const SCRIPT = '<script src="https://telegram.org/js/telegram-web-app.js" defer></script>'

const BOOT_STYLE = `<style>
.tg-splash{display:none}
html.tg-boot body{overflow:hidden}
html.tg-boot .tg-splash{display:flex;position:fixed;inset:0;z-index:2147483647;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:var(--tg-boot-bg,#ffffff)}
@media (prefers-color-scheme:dark){html.tg-boot .tg-splash{background:var(--tg-boot-bg,#000000)}}
.tg-splash img{width:64px;height:64px;border-radius:16px}
.tg-splash i{width:26px;height:26px;border-radius:50%;border:3px solid rgba(127,127,127,.25);border-top-color:var(--tg-boot-accent,#2481cc);animation:tg-boot-spin .8s linear infinite}
@keyframes tg-boot-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.tg-splash i{animation-duration:2.4s}}
</style>`

const BOOT_SCRIPT = `<script>try{var d=document.documentElement,h=location.hash,p=h;
try{p=h||sessionStorage.getItem('__telegram__initParams')||''}catch(e){}
var w=window.Telegram&&window.Telegram.WebApp;
if(/tgWebApp(Data|Platform|Version)/.test(p)||/[?&]tg_launch=/.test(location.search)||(w&&(w.initData||(w.platform&&w.platform!=='unknown')))){
d.classList.add('tg-boot');
var m=/tgWebAppThemeParams=([^&"]*)/.exec(h);
if(m){var t=JSON.parse(decodeURIComponent(m[1]));
if(t.bg_color)d.style.setProperty('--tg-boot-bg',t.bg_color);
if(t.button_color)d.style.setProperty('--tg-boot-accent',t.button_color)}}}catch(e){}</script>`

const SPLASH =
  '<div class="tg-splash" data-testid="tg-splash" aria-hidden="true"><img src="/brand/docmaster-icon.svg" alt=""><i></i></div>'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html, { event }) => {
    if (!APP_PAGE.test(event.path)) return
    html.head.unshift(SCRIPT)
    // Only the app's screens: their layout ends the loading screen (layouts/default.vue finishBoot).
    if (!APP_SCREEN.test(event.path)) return
    html.head.unshift(BOOT_STYLE + BOOT_SCRIPT)
    html.bodyPrepend.unshift(SPLASH)
  })
})
