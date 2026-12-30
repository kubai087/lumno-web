import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const workspaceRoot = path.resolve(import.meta.dirname, "..");

function readSource(file) {
  return fs.readFileSync(path.join(workspaceRoot, file), "utf8");
}

test("homepage places the onboarding browser skeleton directly below the hero copy", () => {
  const source = readSource("src/pages/index.astro");

  assert.match(
    source,
    /<div class="hero-copy">[\s\S]*?<p class="hero-description">[\s\S]*?<CopyLines text=\{content\.heroDescription\} \/>[\s\S]*?<div class="hero-actions">[\s\S]*?<\/div>\s*<\/div>\s*<div class="hero-demo-slot">\s*<HeroSafariDemo/,
  );
  assert.match(source, /ariaLabel=\{content\.heroDemoAria\}/);
  assert.match(source, /locale=\{uiLocale\}/);
  assert.match(source, /client:load/);
});

test("hero title sits under an open source pill that links to the source in every language", () => {
  const source = readSource("src/pages/index.astro");
  const content = readSource("src/lib/home-content.ts");

  assert.match(
    source,
    /<div class="hero-copy">\s*<a\s+class="hero-open-source"\s+href=\{GITHUB_URL\}[\s\S]*?aria-label=\{heroOpenSourceAria\}[\s\S]*?\{content\.heroOpenSource\.label\}[\s\S]*?<\/a>\s*<h1/,
  );
  const pills = [
    ...content.matchAll(/heroOpenSource: \{\s*label: "([^"]+)",\s*aria: "[^"]+",\s*ariaWithStars: "([^"]+)",\s*\}/g),
  ];
  assert.equal(pills.length, 10);
  for (const [, label, ariaWithStars] of pills) {
    assert.match(label, /GPL 3\.0/);
    assert.match(ariaWithStars, /\{count\}/);
  }
});

test("hero star count comes from the build and disappears when GitHub can't be reached", () => {
  const source = readSource("src/pages/index.astro");
  const stars = readSource("src/lib/github-stars.ts");

  assert.match(source, /const githubStars = await fetchGitHubStars\(\);/);
  assert.match(source, /\{githubStars !== null && \(\s*<span class="hero-open-source-stars">/);
  assert.match(source, /githubStars === null\s*\? content\.heroOpenSource\.aria/);
  assert.match(stars, /GITHUB_RELEASES_TOKEN/);
  assert.match(stars, /AbortSignal\.timeout\(/);
  assert.match(stars, /catch \{\s*return null;/);
});

test("hero star count reads short in each language", async () => {
  const { formatStarCount } = await import("../src/lib/github-stars.ts");

  assert.equal(formatStarCount(286, "zh-CN"), "286");
  assert.equal(formatStarCount(1234, "en"), "1.2K");
  assert.equal(formatStarCount(12345, "zh-CN"), "1.2万");
});

test("homepage opens with a full-screen Search All demo and can settle early on click or scroll", () => {
  const source = readSource("src/pages/index.astro");
  const component = readSource("src/components/home/HeroSafariDemo.tsx");
  const styles = readSource("src/components/home/hero-safari-demo.css");
  const dither = readSource("src/components/home/DitherShader.tsx");

  assert.match(source, /<body data-home-intro="pending" data-locale=\{uiLocale\} data-script=\{localeScript\}>/);
  assert.match(component, /const HERO_INTRO_SEQUENCE = \[\s*\{ id: "browser-search"/);
  assert.match(component, /copy\.scenes\.findIndex\(\(item\) => item\.id === "browser-search"\)/);
  assert.match(component, /target\.classList\.contains\("lumno-overlay-results"\)/);
  assert.match(component, /event\.animationName !== "onboarding-overlay-results-reveal"/);
  assert.match(component, /onAnimationEndCapture=\{handleDemoAnimationEnd\}/);
  assert.doesNotMatch(component, /onAnimationStartCapture=\{handleDemoAnimationStart\}/);
  assert.match(component, /document\.body\.dataset\.homeIntro = introState/);
  assert.match(component, /introState === "complete" && previousIntroState !== "complete"/);
  assert.match(component, /const syncHomeIntroTargetGeometry = useCallback/);
  assert.match(component, /document\.body\.dataset\.homeIntro === "complete"[\s\S]*?return null;/);
  assert.match(component, /introResultsSignaledRef\.current = true;\s*syncHomeIntroTargetGeometry\(\)/);
  assert.match(component, /document\.body\.dataset\.homeIntro !== "pending"[\s\S]*?!isBrowserSearch/);
  assert.match(component, /const toDocumentHomeIntroRect = \([\s\S]*?scrollY: number[\s\S]*?\};/);
  assert.match(component, /const syncHomeIntroTargetGeometry = useCallback\(\s*\(\{ preserveDocumentPosition = false \}[^)]*\) => \{[\s\S]*?const viewportTargetRect = toHomeIntroRect\(slot\.getBoundingClientRect\(\)\);[\s\S]*?preserveDocumentPosition[\s\S]*?toDocumentHomeIntroRect\(viewportTargetRect, window\.scrollX, window\.scrollY\)/);
  assert.match(component, /const completeHomeIntroForScroll = useCallback\(\(\) => \{[\s\S]*?syncHomeIntroTargetGeometry\(\{ preserveDocumentPosition: true \}\);[\s\S]*?completeHomeIntro\(\);/);
  assert.match(component, /const introScrollSkipRequestedRef = useRef\(false\)/);
  assert.match(component, /if \(introScrollSkipRequestedRef\.current\) \{\s*return;\s*\}[\s\S]*?introScrollSkipRequestedRef\.current = true;/);
  assert.match(component, /if \(window\.scrollY > 1\) \{\s*completeHomeIntroForScroll\(\);/);
  assert.match(component, /window\.addEventListener\("scroll", handleHomeIntroScroll, \{ passive: true \}\)/);
  assert.match(component, /window\.removeEventListener\("scroll", handleHomeIntroScroll\)/);
  assert.match(component, /const handleHomeIntroSkip = useCallback\(\(\) => \{[\s\S]*?document\.body\.dataset\.homeIntro !== "pending"[\s\S]*?revealHomeIntro\(\)/);
  // The reveal waits for fonts and a stable card, never the window load event (images and third-party scripts).
  assert.doesNotMatch(component, /addEventListener\("load"/);
  // Before hydration the intro paints the artwork from the server HTML, with the demo hidden and its CSS paused.
  assert.match(styles, /html\[data-home-intro-js\] \.hero-safari-demo\[data-home-intro="pending"\]:not\(\[data-intro-ready\]\) \.hero-safari-visual \{[\s\S]*?visibility: visible;/);
  assert.match(styles, /:not\(\[data-intro-ready\]\) \.hero-safari-screen \*,[\s\S]*?animation-play-state: paused !important;/);
  assert.match(source, /--hero-intro-art-height/);
  assert.match(source, /<link rel="preload" as="image" href="\/assets\/settings-bg-light-monet-newtab\.webp" type="image\/webp" fetchpriority="high" \/>/);
  // Paintings further down load when they come near instead of competing with the hero's.
  assert.match(readSource("src/components/home/AiIntentDemo.tsx"), /className="ai-intent-demo__wallpaper"\s+decoding="async"\s+height=\{1152\}\s+loading="lazy"/);
  assert.match(readSource("src/components/home/UtilityArt.astro"), /<img class="ua-lp__picture"[^\n]*loading="lazy"/);
  // A hidden Russian label must not pull the Cyrillic Open Sans cut onto other locales.
  assert.match(readSource("src/styles/locale-fonts.css"), /:root:not\(:lang\(ru\)\) :is\(\.lang-select \[data-lang-value="ru"\], \.site-footer__languages \[data-lang-value="ru"\]\)/);
  // The intro replays only after the homepage has gone unseen for a while; refreshes inside that window skip it.
  assert.match(source, /const HOME_INTRO_QUIET_MS = 30 \* 60 \* 1000;/);
  assert.match(source, /playHomeIntro = forced \|\| Date\.now\(\) - seenAt > HOME_INTRO_QUIET_MS;\s*localStorage\.setItem\(HOME_INTRO_SEEN_KEY, String\(Date\.now\(\)\)\);/);
  assert.doesNotMatch(source, /navigation\.type === "reload"/);
  // Scrolling ends the intro within the same event and replays that wheel's scroll on the unlocked page.
  assert.match(component, /flushSync\(completeHomeIntroForScroll\)/);
  assert.match(component, /const handleWheel = \(event: WheelEvent\) => \{[\s\S]*?event\.preventDefault\(\);[\s\S]*?unlock\(\);[\s\S]*?window\.scrollBy\(/);
  assert.match(component, /window\.addEventListener\("wheel", handleWheel, \{ passive: false \}\)/);
  assert.match(component, /window\.addEventListener\("keydown", handleKeyDown\)/);
  assert.match(component, /className="hero-intro-skip-hint"[\s\S]*?onClick=\{handleHomeIntroSkip\}[\s\S]*?\{siteCopy\.skipIntroLabel\}/);
  assert.match(component, /skipIntroLabel: "点击任意处跳过"/);
  assert.match(component, /skipIntroLabel: "Click anywhere to skip"/);
  assert.match(component, /className="hero-safari-visual home-media"\s*onClick=\{handleHomeIntroSkip\}/);
  assert.match(component, /const HOME_INTRO_MOVE_MS = 960/);
  // The intro's first Search All playthrough runs on a brisker clock that later scene visits don't share.
  assert.match(component, /setIntroPaced\(true\);\s*demo\.dataset\.introReady = "true";/);
  assert.match(component, /data-intro-pace=\{introPaced \? "brisk" : undefined\}/);
  assert.match(component, /scene\.id !== pacedSceneIdRef\.current\) setIntroPaced\(false\)/);
  assert.match(styles, /\.hero-safari-demo\[data-intro-pace\] #_x_extension_onboarding_overlay_demo_2026_unique_ \.lumno-overlay-results \{\s*animation-duration: 760ms;\s*animation-delay: 760ms;/);
  assert.match(styles, /animation: hero-demo-stage-settle 960ms/);
  assert.match(component, /HOME_INTRO_COMPLETION_FALLBACK_MS = HOME_INTRO_MOVE_MS \+ 240/);
  assert.match(component, /const visualRef = useRef<HTMLDivElement>\(null\)/);
  assert.match(component, /const sourceWidth = window\.innerWidth/);
  assert.match(component, /const sourceHeight = window\.innerHeight/);
  assert.match(component, /const viewportTargetRect = toHomeIntroRect\(slot\.getBoundingClientRect\(\)\)/);
  assert.match(component, /visual\.style\.setProperty\("--hero-intro-target-left"/);
  assert.match(component, /HOME_INTRO_STABLE_FRAME_COUNT = 8/);
  assert.match(component, /document\.fonts\?\.ready/);
  // A skip waits for less: two settled frames, and fonts for a bounded time.
  assert.match(component, /HOME_INTRO_SKIP_STABLE_FRAME_COUNT = 2/);
  assert.match(component, /HOME_INTRO_SKIP_FONT_WAIT_MS = 200/);
  assert.match(component, /introResizeObserverRef\.current = new ResizeObserver/);
  assert.match(component, /stableFrameCount < requiredStableFrames/);
  assert.match(component, /const maskKeyframes: Keyframe\[\] = \[\]/);
  assert.match(component, /const contentKeyframes: Keyframe\[\] = \[\]/);
  assert.match(component, /const contentTranslateX = -\(targetRect\.left \* progress\) \/ scaleX/);
  assert.match(component, /const maskAnimation = visual\.animate\(maskKeyframes, timing\)/);
  assert.match(component, /const contentAnimation = content\.animate\(contentKeyframes, timing\)/);
  assert.match(component, /getPropertyValue\("--home-radius-xl"\)[\s\S]*?const radiusAnimation = visual\.animate\([\s\S]*?borderRadius: "0px"[\s\S]*?borderRadius: settledRadius/);
  assert.match(component, /maskAnimation\.onfinish = \(\) => reconcileHomeIntroEnd\(\)/);
  assert.doesNotMatch(component, /handleHomeIntroMaskAnimationEnd/);
  assert.doesNotMatch(component, /--hero-intro-switcher-/);
  assert.equal((component.match(/<DitherShader/g) || []).length, 1);
  assert.match(component, /className="hero-safari-dither--continuous"/);
  assert.match(component, /--hero-intro-source-width/);
  assert.match(component, /--hero-intro-source-height/);
  assert.match(source, /\.hero-demo-slot \{[\s\S]*?height: max\(300px, calc\(100svh - 546px\)\);/);
  assert.match(component, /const HOME_INTRO_DESKTOP_SCALE_MAX = 1\.32/);
  assert.match(component, /const HOME_INTRO_MOBILE_SCALE_MIN = 0\.94/);
  assert.match(component, /const HOME_INTRO_MOBILE_SCALE_MAX = 1\.02/);
  assert.match(component, /demoHeight \* \(mobile \? 0\.24 : 0\.26\)/);
  assert.match(styles, /\.hero-safari-demo \{[\s\S]*?position: relative;[\s\S]*?overflow: visible;/);
  assert.match(styles, /\.hero-safari-visual \{[\s\S]*?filter: none;/);
  assert.doesNotMatch(styles, /drop-shadow\(0 28px 50px/);
  // iOS 26 Safari tints its toolbars with fixed elements at the screen edges, so the
  // full-screen intro layer stays absolute in the card and a transform lifts it.
  assert.doesNotMatch(styles, /position: fixed/);
  assert.match(styles, /\.hero-safari-demo\[data-home-intro="pending"\] \.hero-safari-visual,[\s\S]*?z-index: var\(--home-z-intro/);
  assert.match(styles, /\.hero-safari-demo\[data-home-intro="pending"\] \.hero-safari-visual \{[\s\S]*?scale\([\s\S]*?--hero-intro-mask-scale-x/);
  assert.match(styles, /\.hero-safari-demo\[data-home-intro="pending"\] \.hero-safari-mask-content,[\s\S]*?--hero-intro-content-scale-x/);
  assert.match(styles, /\.hero-safari-demo\[data-home-intro="complete"\] \.hero-safari-mask-content \{[\s\S]*?--hero-intro-target-left/);
  assert.doesNotMatch(styles, /hero-demo-mask-shrink|will-change:\s*clip-path/);
  assert.doesNotMatch(styles, /@keyframes hero-demo-window-settle/);
  assert.match(styles, /@keyframes hero-demo-stage-settle[\s\S]*?transform: var\(--hero-intro-stage-transform, none\);[\s\S]*?transform: none;/);
  assert.doesNotMatch(
    styles.match(/@keyframes hero-demo-stage-settle[\s\S]*?\n\}/)?.[0] || "",
    /scale\([^)]*,[^)]*\)/,
  );
  assert.match(styles, /\.hero-safari-demo\[data-home-intro="pending"\] \.hero-demo-page-switcher,[\s\S]*?visibility: hidden;[\s\S]*?opacity: 0;/);
  assert.match(styles, /\.hero-safari-demo\[data-home-intro="complete"\] \.hero-demo-page-switcher \{[\s\S]*?hero-demo-switcher-enter 240ms/);
  assert.doesNotMatch(styles, /hero-demo-switcher-settle|--hero-intro-switcher-/);
  assert.match(styles, /\.hero-safari-demo\[data-home-intro="pending"\] \.hero-safari-mask-content,[\s\S]*?width: var\(--hero-intro-source-width, 100%\);[\s\S]*?height: var\(--hero-intro-source-height, 100%\);/);
  assert.doesNotMatch(styles, /hero-intro-dither-out|hero-settled-dither-in|hero-safari-dither--intro|hero-safari-dither--settled/);
  // Cells keep a fixed size: a wider box gets more of them, never bigger ones.
  const ditherPaint = readSource("src/lib/ordered-dither.ts");
  assert.match(ditherPaint, /columns: Math\.max\(1, Math\.ceil\(width \/ cell\)\)/);
  assert.doesNotMatch(ditherPaint, /MAX_DITHER_WIDTH|qualityScale/);
  // The canvas painted during the intro carries on through the handoff to the resting size.
  assert.match(dither, /let introSize: Size \| null = null;/);
  assert.match(dither, /intro === "pending" \|\| intro === "revealing"/);
  assert.match(dither, /intro === "complete" && introSize/);
  assert.match(dither, /"lumno:home-intro-complete"/);
  assert.match(readSource("src/styles/site.css"), /html \{[\s\S]*?scrollbar-gutter: stable;/);
  assert.doesNotMatch(styles, /hero-safari-enter/);
  assert.doesNotMatch(source, /hero-copy-in/);
});

test("homepage hero exposes install and community actions below the subtitle", () => {
  const source = readSource("src/pages/index.astro");
  const installTooltip = readSource("src/components/home/HeroInstallTooltip.tsx");
  const trigger = readSource("src/components/home/CommunityTrigger.tsx");
  const content = readSource("src/lib/home-content.ts");

  assert.match(
    source,
    /<p class="hero-description">[\s\S]*?<CopyLines text=\{content\.heroDescription\} \/>[\s\S]*?<div class="hero-actions">[\s\S]*?content\.heroInstallLabel[\s\S]*?community\.kind === "group"/,
  );
  // The tooltip only matters on hover, so it hydrates once the page is idle instead of competing with the demo.
  assert.match(source, /<HeroInstallTooltip[^/]*?hrefs=\{installStoreUrls\}[^/]*?client:idle/);
  // Edge goes to Edge Add-ons, Firefox and its forks to Firefox Add-ons once listed, the rest (Safari too) to Chrome.
  assert.match(source, /const installStoreUrls = \{ chrome: CHROME_STORE_URL, edge: EDGE_STORE_URL, firefox: FIREFOX_STORE_URL \}/);
  assert.match(source, /define:vars=\{\{ firefoxListed \}\}[\s\S]*?"data-install-store"[\s\S]*?Edg\(\?:e\|A\|iOS\)[\s\S]*?"edge"[\s\S]*?firefoxListed && [\s\S]*?Firefox\|FxiOS[\s\S]*?"firefox"[\s\S]*?"chrome"/);
  assert.match(installTooltip, /dataset\.installStore[\s\S]*?setStore\(picked\)/);
  assert.match(installTooltip, /aria-label=\{ariaLabels\[store\]\}[\s\S]*?data-analytics-event=\{STORE_ANALYTICS_EVENTS\[store\]\}/);
  assert.match(installTooltip, /hero-install-store-icon[\s\S]*?\{label\}/);
  assert.match(installTooltip, /<TooltipTrigger asChild>[\s\S]*?<SettingsButton[\s\S]*?variant="primary"/);
  assert.match(installTooltip, /<SettingsButton[\s\S]*?\{label\}[\s\S]*?\{HERO_BUTTERFLY_MARK\}/);
  // Chinese: join the group (the community panel). Elsewhere: the source on GitHub.
  assert.match(source, /<CommunityTrigger[\s\S]*?label=\{community\.cta\}[\s\S]*?variant="hero"[\s\S]*?analyticsLabel="home_hero_community"/);
  assert.match(source, /href=\{GITHUB_URL\}[\s\S]*?data-analytics-label="home_hero_github"[\s\S]*?\{community\.heroLabel\}/);
  // The community triggers are static HTML; the panel loads on first use (src/scripts/community-panel.ts).
  assert.doesNotMatch(source, /<CommunityTrigger\b[^>]*?client:/);
  assert.match(trigger, /<SettingsButton[\s\S]*?variant="secondary"[\s\S]*?hero-community-button/);
  assert.match(trigger, /"data-analytics-event": "open_community_panel"/);
  assert.match(installTooltip, /const HERO_BUTTERFLY_MARK = \([\s\S]*?className="hero-install-butterfly"/);
  assert.match(installTooltip, /className="hero-install-butterfly-wing hero-install-butterfly-wing-back"/);
  assert.match(installTooltip, /className="hero-install-butterfly-wing hero-install-butterfly-wing-front"/);
  assert.match(installTooltip, /attributeName="d"[\s\S]*?dur="2800ms"[\s\S]*?repeatCount="indefinite"/);
  assert.match(installTooltip, /<animateTransform[\s\S]*?type="rotate"/);
  assert.doesNotMatch(installTooltip, /lumno-selection-mark\.png/);
  assert.doesNotMatch(installTooltip, /iconClass=|ri-external-link-line/);
  // The closing CTA is the install button alone; the hero keeps the community entry.
  assert.match(installTooltip, /analyticsLabel = "home_hero_install"[\s\S]*?href=\{hrefs\[store\]\}[\s\S]*?data-analytics-label=\{analyticsLabel\}/);
  assert.match(source, /<FinalCta[\s\S]*?<HeroInstallTooltip[\s\S]*?id="final-install-primary"[\s\S]*?analyticsLabel="home_final_install"[\s\S]*?<\/FinalCta>/);
  assert.doesNotMatch(source.slice(source.indexOf("<FinalCta"), source.indexOf("</FinalCta>")), /CommunityTrigger/);
  assert.match(source, /\.hero-actions-button \{[\s\S]*?padding: 8px 16px;[\s\S]*?font-size: 14px;/);
  assert.match(source, /\.hero-actions-button \{[\s\S]*?padding: 7px 14px;[\s\S]*?font-size: 13px;/);
  assert.match(content, /heroInstallLabel: "免费安装 Lumno"/);
  assert.match(content, /cta: "反馈与功能许愿"/);
  assert.doesNotMatch(content, /heroReviewLabel|heroReviewAria|heroCommunityLabel/);
});

test("community entries open one accessible drawer", () => {
  const source = readSource("src/pages/index.astro");
  const trigger = readSource("src/components/home/CommunityTrigger.tsx");
  const drawer = readSource("src/components/ui/drawer.tsx");
  const drawerStyles = readSource("src/styles/drawer.css");

  assert.match(source, /import "\.\.\/styles\/globals\.css"/);
  const panel = readSource("src/components/home/CommunityPanel.tsx");
  const panelRoot = readSource("src/components/home/community-panel-root.tsx");
  const triggerScript = readSource("src/scripts/community-panel.ts");

  assert.match(panel, /export function CommunityPanel\([\s\S]*?<DrawerContent/);
  assert.match(panel, /title=\{title\}/);
  assert.match(drawer, /<DialogPrimitive\.Title className="site-drawer__title">\{title\}/);
  assert.doesNotMatch(panel, /DialogDescription/);
  // Chinese: the GitHub note sits right under the QR, then the follow row.
  assert.match(panel, /\{qr && \([\s\S]*?\{note && \([\s\S]*?\{followLabel \? \(/);
  assert.match(panel, /closeLabel=\{closeLabel\}/);
  assert.match(panel, /width="866"[\s\S]*?height="1280"/);
  // WeChat can't join a group from a link: phones get a hint for reading the QR on the same screen.
  assert.match(panel, /matchMedia\("\(pointer: coarse\)"\)[\s\S]*?\/MicroMessenger\/i\.test\(navigator\.userAgent\) \? qr\.wechatHint : qr\.phoneHint/);
  assert.match(panel, /\{qr && \([\s\S]*?\{hint && <p[\s\S]*?\{note && \(/);
  assert.doesNotMatch(panel, /from "[^"]*SettingsKit"/, "the lazily loaded panel must not pull the settings kit stylesheet onto every page");
  assert.match(trigger, /"aria-haspopup": "dialog" as const[\s\S]*?\.\.\.communityTriggerAttributes\(panel\)/);
  assert.match(panelRoot, /<Drawer open=\{open\} onOpenChange=\{setOpen\}>[\s\S]*?<CommunityPanel/);
  assert.match(triggerScript, /\[data-community-trigger\]/);
  assert.match(triggerScript, /import\("\.\.\/components\/home\/community-panel-root"\)/);
  // From the right on wide screens, from the bottom edge on phones, in place with reduced motion.
  assert.match(drawerStyles, /--drawer-from: translateX\(100%\);/);
  assert.match(drawerStyles, /@media \(max-width: 760px\) \{\s*\.site-drawer \{[\s\S]*?--drawer-from: translateY\(100%\);/);
  assert.match(drawerStyles, /@media \(prefers-reduced-motion: reduce\) \{\s*\.site-drawer \{\s*--drawer-from: none;/);
  assert.match(
    readSource("src/styles/site.css"),
    /body\[data-scroll-locked\] \{[\s\S]*?--removed-body-scroll-bar-size: 0px !important;[\s\S]*?margin-right: 0 !important;/,
  );
  assert.doesNotMatch(source, /id="community-qrcode-modal"|const openModal|qrcode-modal-panel/);
});

test("the footer opens the community panel and lists the right profiles per language", () => {
  const source = readSource("src/components/site/PageFooter.astro");

  assert.match(readSource("src/pages/index.astro"), /<PageFooter locale=\{uiLocale\} routeLanguageMap=\{routeLanguageMap\} \/>/);
  assert.match(source, /community=\{\{ label: community\.label, panel: getCommunityPanel\(locale\)/);
  assert.match(
    readSource("src/components/home/sections/SiteFooter.astro"),
    /<CommunityTrigger[\s\S]*?panel=\{community\.panel\}[\s\S]*?variant="footer"/,
  );
  // GitHub and X everywhere; Xiaohongshu only for Chinese readers.
  assert.match(source, /ri-github-line[\s\S]*?community\.kind === "group"[\s\S]*?COMMUNITY_LINKS\.xiaohongshuUrl[\s\S]*?ri-twitter-x-line/);
});

test("homepage install tooltip communicates broad Chromium browser support", () => {
  const source = readSource("src/pages/index.astro");
  const installTooltip = readSource("src/components/home/HeroInstallTooltip.tsx");
  const installTooltipStyles = readSource("src/components/home/hero-install-tooltip.css");
  const sharedTooltip = readSource("src/components/ui/tooltip.tsx");
  const sharedTooltipStyles = readSource("src/components/ui/tooltip.css");
  const content = readSource("src/lib/home-content.ts");

  assert.match(source, /tooltipLabel=\{content\.heroBrowserTooltipLabel\}/);
  assert.match(installTooltip, /<TooltipProvider delayDuration=\{180\}/);
  assert.match(installTooltip, /<TooltipTrigger asChild>/);
  assert.match(installTooltip, /side="bottom"[\s\S]*?align="start"/);
  assert.match(installTooltip, /name: "Chrome"/);
  assert.match(installTooltip, /name: "Edge"/);
  assert.match(installTooltip, /name: "Perplexity Comet"/);
  assert.match(installTooltip, /name: "Dia"/);
  assert.match(installTooltip, /name: "Brave"/);
  assert.match(installTooltip, /name: "Opera"/);
  assert.doesNotMatch(installTooltip, /name: "Helium"/);
  assert.match(installTooltip, /className="hero-browser-tooltip-more"[\s\S]*?…/);
  assert.match(installTooltip, /assets\/browser-logos\/chrome\.webp/);
  assert.match(installTooltip, /assets\/browser-logos\/dia\.webp/);
  assert.match(
    installTooltipStyles,
    /\.hero-browser-tooltip-logo img\s*\{[\s\S]*?border-radius:\s*6px/,
  );
  assert.match(
    installTooltipStyles,
    /\.hero-install-butterfly\s*\{[\s\S]*?width:\s*18px;[\s\S]*?height:\s*18px;[\s\S]*?flex:\s*0 0 18px;[\s\S]*?margin-inline-end:\s*-6px;[\s\S]*?color:\s*var\(--ui-primary-text\);[\s\S]*?contain:\s*layout size style;/,
  );
  assert.match(installTooltipStyles, /\.hero-install-butterfly-wing-back\s*\{[\s\S]*?opacity:\s*0\.38;/);
  assert.match(installTooltipStyles, /\.hero-install-butterfly-wing-front\s*\{[\s\S]*?opacity:\s*0\.86;/);
  assert.match(installTooltipStyles, /@media \(prefers-reduced-motion: reduce\)/);
  assert.doesNotMatch(installTooltipStyles, /(?:sepia|saturate|hue-rotate)\(/);
  assert.doesNotMatch(installTooltip, /className="hero-browser-tooltip"/);
  assert.doesNotMatch(installTooltipStyles, /\.hero-browser-tooltip\s*\{/);
  assert.doesNotMatch(installTooltipStyles, /background:\s*#fff|box-shadow:/);
  assert.match(sharedTooltip, /className=\{cn\(\s*"lumno-tooltip-content"/);
  assert.doesNotMatch(sharedTooltip, /bg-foreground|text-background|TooltipPrimitive\.Arrow/);
  assert.match(sharedTooltipStyles, /--lumno-tooltip-bg-top:\s*var\(--ui-surface\)/);
  assert.match(sharedTooltipStyles, /--lumno-tooltip-bg-bottom:\s*var\(--ui-50\)/);
  assert.match(sharedTooltipStyles, /--lumno-tooltip-text:\s*var\(--ui-600\)/);
  assert.match(sharedTooltipStyles, /border-radius:\s*10px/);
  assert.match(sharedTooltipStyles, /0 16px 36px rgba\(var\(--ui-shade\), 0\.08\)/);
  assert.doesNotMatch(installTooltip, /function (Chrome|Edge|Comet|Brave|Opera|Helium)Logo/);
  assert.match(content, /基于 GPL-3\.0 开源，支持大多数 Chromium 内核浏览器/);
  assert.match(content, /以 GPL-3\.0 授權開源，支援大多數 Chromium 核心瀏覽器/);
  assert.match(content, /Open source under GPL-3\.0\. Works in most Chromium-based browsers\./);
});

test("homepage moves the open-source note into the install tooltip", () => {
  const source = readSource("src/pages/index.astro");
  const content = readSource("src/lib/home-content.ts");

  assert.match(source, /tooltipLabel=\{content\.heroBrowserTooltipLabel\}/);
  assert.doesNotMatch(source, /GITHUB_LICENSE_URL|hero-open-source-note|hero-license-link/);
  assert.doesNotMatch(content, /heroOpenSourceNote|heroLicenseLabel|heroLicenseAria/);
  assert.match(
    content,
    /heroBrowserTooltipLabel: "基于 GPL-3\.0 开源，支持大多数 Chromium 内核浏览器"/,
  );
  assert.doesNotMatch(content, /隐私边界透明|隱私界線透明|transparent privacy boundaries/);
});

test("hero demo restores the dithered background behind the search overlay", () => {
  const component = readSource("src/components/home/HeroSafariDemo.tsx");
  const styles = readSource("src/components/home/hero-safari-demo.css");

  assert.match(component, /BookmarkFocusDemo key=\{animationKey\} model=\{model\}/);
  assert.doesNotMatch(component, /components\/ui\/safari|<Safari/);
  assert.match(component, /<DitherShader/);
  assert.match(component, /src="\/assets\/settings-bg-light-monet-newtab\.webp"/);
  assert.match(styles, /\.hero-safari-dither/);
  assert.doesNotMatch(component, /BrowserWindow|browser-window/);
  assert.doesNotMatch(styles, /browser-window|browser-bar|browser-address/);
  assert.match(styles, /background:\s*url\("\/assets\/settings-bg-light-monet-newtab\.webp"\) center \/ cover no-repeat,\s*var\(--hero-art-placeholder, none\)/);
  // The dithered canvas fades in over that plain painting once drawn.
  assert.match(styles, /\.hero-safari-dither\[data-dither-ready\] canvas \{\s*opacity: 1;/);
  // Once the opaque canvas has faded in, the painting under it is no longer drawn.
  assert.match(styles, /\.hero-safari-dither\[data-dither-settled\] \{\s*background: none;/);
});

test("dither rendering is throttled and paints a single low-resolution buffer", () => {
  const dither = readSource("src/components/home/DitherShader.tsx");
  const styles = readSource("src/components/home/hero-safari-demo.css");

  const ditherPaint = readSource("src/lib/ordered-dither.ts");

  assert.match(dither, /RESIZE_DEBOUNCE_MS = 90/);
  assert.match(dither, /ResizeObserver/);
  assert.match(dither, /requestAnimationFrame\(paint\)/);
  assert.doesNotMatch(dither, /useState|setDimensions/);
  // One canvas, painted in place from a lookup table built once per setting.
  assert.match(dither, /const table = buildDitherTable\(\{ brightness, contrast, grain \}\)/);
  assert.match(ditherPaint, /new Uint8ClampedArray\(16 \* 256\)/);
  assert.match(ditherPaint, /context\.putImageData\(frame, 0, 0\)/);
  assert.doesNotMatch(ditherPaint, /createElement\("canvas"\)|fillRect\(/);
  assert.match(styles, /image-rendering: pixelated/);
});

test("hero demo keeps the background free of browser chrome and page blocks", () => {
  const component = readSource(
    "src/components/home/onboarding-source/bookmark-focus-demo.tsx",
  );
  const styles = readSource("src/components/home/hero-safari-demo.css");
  assert.doesNotMatch(component, /BrowserWindow|BrowserBar|SurfaceRail|browser-page-skeleton|browser-page-row/);
  assert.doesNotMatch(styles, /browser-window|browser-bar|browser-page-skeleton|browser-page-row|browser-page-hero-media/);
  assert.match(component, /<OverlayPanel activeIndex=\{activeIndex\} model=\{model\} \/>/);
});

test("hero demo exposes three replayable plugin-consistent search scenes", () => {
  const component = readSource("src/components/home/HeroSafariDemo.tsx");
  const onboardingComponent = readSource(
    "src/components/home/onboarding-source/bookmark-focus-demo.tsx",
  );
  const onboardingStyles = readSource(
    "src/components/home/onboarding-source/suggestions-view.css",
  );
  const siteSearchComponent = readSource(
    "src/components/home/onboarding-source/site-search-demo.tsx",
  );
  const styles = readSource("src/components/home/hero-safari-demo.css");
  const switcherStyles =
    styles.match(/\.hero-demo-page-switcher \{[\s\S]*?\n\}/)?.[0] || "";
  const providerSource = readSource("src/lib/lumno-search-providers.ts");
  const homepage = readSource("src/pages/index.astro");

  assert.match(component, /BookmarkFocusDemo key=\{animationKey\} model=\{model\}/);
  assert.match(component, /SiteSearchDemoSurface model=\{siteSearchDemoModel\}/);
  assert.match(component, /id: "browser-search"/);
  assert.match(component, /id: "site-search"/);
  assert.match(component, /id: "commands"/);
  assert.match(component, /label: "搜全部"/);
  assert.match(component, /label: "搜站内"/);
  assert.match(component, /label: "搜站內"/);
  assert.match(component, /label: "下指令"/);
  assert.match(component, /label: "Search All"/);
  assert.match(component, /label: "Search Sites"/);
  assert.match(component, /label: "Run Commands"/);
  assert.match(component, /label: "打指令"/);
  assert.match(component, /query: "lumno"/);
  assert.match(component, /triggerQuery: "github"/);
  assert.match(component, /promptQuery: "lumno extension"/);
  assert.match(component, /scopeMenu: createScopeMenu/);
  assert.match(component, /active: provider\.key === "gh"/);
  assert.match(component, /id: `provider:\$\{provider\.key\}`/);
  assert.match(component, /providerItems\.filter\(isSearchEngine\)/);
  assert.match(component, /providerItems\.filter\(isAiProvider\)/);
  assert.match(providerSource, /assets\/data\/site-search\.json/);
  assert.match(providerSource, /assets\/images\/site-search/);
  assert.match(homepage, /await getLumnoBuiltinSiteSearchProviders\(\)/);
  assert.match(homepage, /builtinSiteSearchProviders=\{builtinSiteSearchProviders\}/);
  assert.match(component, /type: "commandOpenTabs"/);
  // Three browser-page followups per extension language (zh-CN, zh-TW, en, ja).
  assert.equal((component.match(/type: "browserPage"/g) || []).length, 12);
  assert.match(component, /query: "扩展"/);
  assert.match(component, /query: "历史记录"/);
  assert.match(component, /query: "下载记录"/);
  assert.match(component, /query: "擴充功能"/);
  assert.match(component, /query: "歷史紀錄"/);
  assert.match(component, /query: "下載紀錄"/);
  assert.match(component, /query: "extensions"/);
  assert.match(component, /query: "history"/);
  assert.match(component, /query: "downloads"/);
  assert.match(component, /title: "打开 Google Chrome：chrome:\/\/extensions\/"/);
  assert.match(component, /title: "開啟 Google Chrome：chrome:\/\/history"/);
  assert.match(component, /title: "Open Google Chrome: chrome:\/\/downloads"/);
  assert.match(component, /url: "chrome:\/\/extensions\/"/);
  assert.match(component, /url: "chrome:\/\/history"/);
  assert.match(component, /url: "chrome:\/\/downloads"/);
  assert.match(component, /browserPageIconClass: "ri-puzzle-fill"/);
  assert.match(component, /browserPageIconClass: "ri-history-fill"/);
  assert.match(component, /browserPageIconClass: "ri-download-fill"/);
  assert.doesNotMatch(component, /CHROME_BROWSER_FAVICON|chrome\.webp/);
  assert.match(component, /actionTagLabel: "新开"/);
  assert.match(component, /actionTagLabel: "新開"/);
  assert.match(component, /actionTagLabel: "New Tab"/);
  assert.match(component, /COMMAND_BROWSER_PAGE_START_MS = 4_680/);
  assert.match(component, /COMMAND_BROWSER_PAGE_HOLD_MS = 1_800/);
  assert.match(component, /presentation: "complete"/);
  assert.match(component, /setPhaseIndex\(index \+ 1\)/);
  assert.match(component, /data-command-demo-phase=\{phaseId\}/);
  assert.match(component, /userHasSelectedSceneRef\.current = true/);
  assert.match(component, /if \(userHasSelectedSceneRef\.current\) \{[\s\S]*?setIsAutoPlaying\(false\)/);
  assert.match(styles, /\.bookmark-focus-demo-phase \{[\s\S]*?position: absolute;[\s\S]*?inset: 0;/);
  assert.match(styles, /\.lumno-overlay-panel\[data-presentation="complete"\][\s\S]*?animation: none;/);
  assert.match(styles, /#_x_extension_onboarding_overlay_demo_2026_unique_\[data-presentation="complete"\] \.lumno-overlay-result \{[\s\S]*?visibility: visible;[\s\S]*?animation: none;/);
  assert.match(component, /sourceTagKind: "open-tab"/);
  assert.match(component, /actionTagLabel: "切换"/);
  assert.doesNotMatch(component, /setInterval/);
  assert.match(component, /hero-demo-page-switcher/);
  assert.match(component, /<SettingsTabs[\s\S]*?className="lumno-settings-kit home-switch home-switch--on-art hero-demo-page-switcher"/);
  assert.match(component, /value=\{copy\.scenes\[sceneIndex\]\.id\}/);
  assert.match(component, /setReplayKey\(\(currentKey\) => currentKey \+ 1\)/);
  assert.match(component, /HERO_INTRO_SEQUENCE = \[/);
  assert.match(component, /\{ id: "site-search", durationMs: 7_200 \}/);
  assert.match(component, /\{ id: "commands", durationMs: 10_280 \}/);
  assert.match(component, /\{ id: "browser-search", durationMs: 5_680 \}/);
  assert.match(component, /setIsAutoPlaying\(false\)/);
  assert.match(component, /data-auto-playing=\{isAutoPlaying \? "true" : "false"\}/);
  assert.match(component, /AnimatePresence custom=\{sceneDirection\} mode="wait"/);
  assert.match(component, /exit=\{reducedMotion \? undefined : "exit"\}/);
  // Each blur radius is a separate GPU program to compile on a first visit.
  assert.doesNotMatch(component, /filter: "blur\(/);
  assert.match(component, /duration: 0\.2/);
  assert.match(component, /duration: 0\.32/);
  assert.match(component, /highlightBg: "rgb\(236, 236, 237\)"/);
  assert.match(component, /highlightBg: "rgb\(223, 238, 249\)"/);
  assert.match(component, /highlightBg: "rgb\(228, 237, 250\)"/);
  assert.equal((component.match(/theme: LUMNO_THEME/g) || []).length, 8);
  assert.equal((component.match(/theme: CHROME_THEME/g) || []).length, 4);
  assert.match(styles, /--x-ov-hover-bg: rgba\(200, 208, 218, 0\.45\);/);
  assert.match(component, /brandAccentRgb: \[36, 41, 46\]/);
  assert.match(component, /accentRgb: \[156, 159, 161\]/);
  assert.match(component, /hoverLeadMs: 0/);
  assert.match(component, /default: \{ delayMs: 1_120, durationMs: 2_600, syncMs: \[600, 2_480, 3_780\] \}/);
  // The intro's brisk clock moves the cursor with its faster typing and results (hero-safari-demo.css).
  assert.match(component, /brisk: \{ delayMs: 560, durationMs: 1_560, syncMs: \[300, 1_560, 2_240\] \}/);
  assert.match(component, /const SEARCH_RESULT_HIGHLIGHT_LAG_MS = 120/);
  assert.match(component, /hoverStartMs: cursorTiming\.delayMs \+ cursorTiming\.durationMs \+ SEARCH_RESULT_HIGHLIGHT_LAG_MS/);
  assert.match(component, /timing=\{cursorTiming\}/);
  assert.match(component, /hoverStepMs: 0/);
  assert.match(component, /hoverWrapStepMs: 0/);
  assert.match(component, /scene\.id !== "commands" \? \(/);
  assert.match(component, /data-cursor-mode=\{mode\}/);
  assert.match(component, /mode=\{isBrowserSearch \? "search-result" : "site-search"\}/);
  assert.match(component, /CURSOR_TIP_OFFSET_X = 5/);
  assert.match(component, /CURSOR_TIP_OFFSET_Y = 5/);
  assert.match(component, /--\$\{name\}-cursor-left/);
  assert.match(component, /--\$\{name\}-cursor-top/);
  // The cursor measures the query once per sync (its corners and width), never tracks the caret frame by frame.
  assert.doesNotMatch(component, /lumno-overlay-query-caret|queryTrackingFrame|trackQueryCaret/);
  assert.match(component, /const stageScaleX = stageRect\.width \/ Math\.max\(stage\.offsetWidth, 1\)/);
  assert.match(component, /const stageScaleY = stageRect\.height \/ Math\.max\(stage\.offsetHeight, 1\)/);
  assert.match(component, /renderedLeft \/ Math\.max\(stageScaleX, Number\.EPSILON\)/);
  assert.match(component, /renderedTop \/ Math\.max\(stageScaleY, Number\.EPSILON\)/);
  assert.match(component, /document\.addEventListener\("lumno:home-intro-complete", scheduleCursorSync\)/);
  assert.match(component, /document\.removeEventListener\("lumno:home-intro-complete", scheduleCursorSync\)/);
  assert.match(component, /"search-result",[\s\S]*?data-demo-index="0"/);
  assert.match(component, /"site-search-tag",[\s\S]*?data-demo-cursor-target="site-search-tag"/);
  assert.match(component, /"site-search-menu",[\s\S]*?data-demo-cursor-target="site-search-menu"/);
  assert.match(
    component,
    /_x_extension_onboarding_overlay_demo_2026_unique_/,
  );
  assert.match(onboardingComponent, /const stepMs = 1040 \/ Math\.max/);
  assert.match(onboardingComponent, /BROWSER_INTERNAL_URL_PATTERN/);
  assert.match(onboardingComponent, /hasBrowserPageIcon/);
  assert.match(onboardingComponent, /x-ov-suggestion-favicon--browser-page-icon/);
  assert.match(onboardingComponent, /data-fallback-icon-name=\{/);
  assert.match(onboardingComponent, /data-object-fit="contain"/);
  assert.match(onboardingComponent, /model\.presentation === 'complete'/);
  assert.match(onboardingComponent, /className="x-ov-close-other-tabs"/);
  assert.match(onboardingComponent, /ri-brush-2-line ri-size-16/);
  assert.match(component, /closeOtherTabsLabel: "关闭其他标签页"/);
  assert.match(component, /closeOtherTabsLabel: "關閉其他分頁"/);
  assert.match(component, /closeOtherTabsLabel: "Close other tabs"/);
  assert.match(styles, /\.lumno-overlay-panel \.x-lumno-search-input__field \{[\s\S]*?padding-right: 92px;/);
  assert.doesNotMatch(onboardingComponent, /'googleSuggest',\s*'browserPage'/);
  assert.match(onboardingStyles, /\.x-ov-suggestion-favicon--browser-page-icon \{[\s\S]*?color: #1a73e8;/);
  assert.match(onboardingStyles, /\.x-ov-close-other-tabs \.ri-icon \{[\s\S]*?font-size: 16px;/);
  assert.match(onboardingComponent, /data-row-state=\{active \? 'active' : undefined\}/);
  assert.match(onboardingComponent, /x-ov-action-tag__label/);
  assert.match(onboardingComponent, /if \(model\.hoverStepMs <= 0\)/);
  assert.match(onboardingComponent, /model\.sceneId/);
  assert.match(onboardingComponent, /theme\?\.highlightBg \|\| 'var\(--x-ov-hover-bg, #f3f4f6\)'/);
  assert.match(siteSearchComponent, /x-lumno-search-input-mode__menu _x_extension_menu_surface_2024_unique_/);
  assert.match(siteSearchComponent, /role="menuitemradio"/);
  assert.match(siteSearchComponent, /aria-checked=\{item\.active \? 'true' : 'false'\}/);
  assert.match(siteSearchComponent, /data-mode-menu-open="true"/);
  assert.match(siteSearchComponent, /data-demo-cursor-target="site-search-tag"/);
  assert.match(siteSearchComponent, /data-demo-cursor-target="site-search-menu"/);
  assert.match(siteSearchComponent, /content\.scrollTop = maxScroll \* scrollProgress/);
  assert.match(siteSearchComponent, /window\.requestAnimationFrame\(animateScroll\)/);
  assert.match(styles, /onboarding-overlay-input-shell-expand 980ms/);
  assert.match(styles, /onboarding-overlay-results-reveal 980ms/);
  assert.match(component, /--search-result-cursor-delay/);
  assert.match(component, /--search-result-cursor-duration/);
  assert.match(styles, /onboarding-cursor-type[\s\S]*?--search-result-cursor-duration/);
  assert.match(styles, /\[data-cursor-mode="search-result"\][\s\S]*?--search-result-cursor-delay/);
  assert.match(styles, /--search-result-cursor-left/);
  assert.match(styles, /--search-result-cursor-top/);
  // The input point is measured from the drawn field, like the result point.
  // It sets off from the typed query's bottom-left corner and travels its measured width to the bottom-right.
  assert.match(component, /const queryText = stage\.querySelector\("\.lumno-overlay-query-text"\);\s*setCursorPoint\("search-result-input", queryText, 0, 1\);/);
  assert.match(component, /layer\.style\.setProperty\("--search-result-input-cursor-travel"/);
  assert.match(styles, /var\(--search-result-input-cursor-left, 29%\)/);
  assert.match(styles, /var\(--search-result-input-cursor-top, 22%\)/);
  assert.doesNotMatch(styles, /--search-result-input-cursor-(left|top):/);
  assert.match(styles, /--search-result-input-cursor-travel: 48px;/);
  assert.match(styles, /8% \{[\s\S]*?animation-timing-function: linear;[\s\S]*?40%,\s*72% \{[\s\S]*?--search-result-input-cursor-travel/);
  assert.match(styles, /@media \(max-width: 760px\)[\s\S]*?\.cursor-layer \{[\s\S]*?--search-result-input-cursor-travel: 36px;/);
  assert.doesNotMatch(styles, /onboarding-cursor-type-mobile/);
  assert.doesNotMatch(styles, /onboarding-cursor-hover-loop/);
  assert.doesNotMatch(styles, /onboarding-command-cursor-hide/);
  assert.match(styles, /site-search-demo-tab-hint-cycle 1120ms/);
  assert.match(styles, /site-search-demo-mode-prefix[\s\S]*?height: 32px;/);
  assert.match(styles, /site-search-demo-mode-prefix[\s\S]*?gap: 6px;/);
  assert.match(styles, /site-search-demo-mode-prefix[\s\S]*?border-radius: 10px;/);
  assert.match(styles, /site-search-demo-mode-prefix[\s\S]*?background: rgba\(var\(--site-search-demo-brand-accent-rgb/);
  assert.doesNotMatch(styles, /\.site-search-demo-mode-prefix__chevron\s*\{[^}]*margin-left:/);
  assert.match(siteSearchComponent, /<button[\s\S]*?className="x-lumno-search-input-mode__prefix site-search-demo-mode-prefix"[\s\S]*?type="button"/);
  assert.match(siteSearchComponent, /const prefixWidth = Math\.ceil\(prefix\.offsetWidth\)/);
  assert.match(siteSearchComponent, /basePadding \+ prefixWidth \+ prefixGap/);
  assert.match(styles, /site-search-demo-mode-prefix[\s\S]*?padding: 0 6px;/);
  assert.match(styles, /site-search-demo-mode-prefix__icon[\s\S]*?width: 20px;[\s\S]*?height: 20px;/);
  assert.match(styles, /site-search-demo-prefix-enter 180ms cubic-bezier\(0\.16, 1, 0\.3, 1\)/);
  assert.match(styles, /site-search-demo-prefix-icon-pop 180ms linear/);
  assert.match(styles, /translateY\(-50%\) translateX\(-4px\) scaleX\(0\.92\)/);
  assert.doesNotMatch(styles, /site-search-demo-prefix-press|site-search-demo-prefix-click-ring/);
  assert.match(styles, /site-search-demo-scope-menu-open 260ms/);
  assert.match(styles, /height: min\(220px, 36vh\);/);
  assert.match(styles, /onboarding-cursor-site-search-open 6600ms/);
  assert.match(styles, /--site-search-tag-cursor-left/);
  assert.match(styles, /--site-search-tag-cursor-top/);
  assert.match(styles, /--site-search-menu-cursor-left/);
  assert.match(styles, /--site-search-menu-cursor-top/);
  assert.match(styles, /\.site-search-demo-stack \{[\s\S]*?top: 18%;/);
  assert.match(styles, /@media \(max-width: 760px\)[\s\S]*?\.lumno-overlay-panel \{[\s\S]*?top: 16px;[\s\S]*?\.site-search-demo-stack \{[\s\S]*?top: 16px;/);
  assert.match(component, /data-scene-direction=\{sceneDirection\}/);
  assert.match(component, /x: direction === "forward" \? 42 : -42/);
  assert.doesNotMatch(component, /hero-demo-page-indicator/);
  assert.doesNotMatch(styles, /hero-demo-page-indicator/);
  assert.doesNotMatch(switcherStyles, /backdrop-filter/);
  assert.match(styles, /hero-demo-page-button:focus-visible/);
  assert.match(homepage, /height: max\(300px, calc\(100svh - 546px\)\);/);
  assert.match(homepage, /\.hero-demo-slot \{\s*height: 320px;\s*max-height: none;/);
  assert.match(
    styles,
    /@media \(max-width: 760px\)[\s\S]*?\.lumno-settings-tabs\.hero-demo-page-switcher \{[\s\S]*?top: calc\(100% \+ 16px\);[\s\S]*?width: max-content;[\s\S]*?max-width: calc\(100vw - 32px\);/,
  );
  // Touch screens get an invisible 44px-tall hit area around the 32px tabs.
  assert.match(
    styles,
    /@media \(pointer: coarse\)[\s\S]*?\.hero-demo-page-button::after \{[\s\S]*?inset: -6px -1px;/,
  );
  // Phones share the AI intent demo's compact tab bar; tabs keep a 76px minimum width.
  assert.match(styles, /\.hero-demo-page-switcher \.hero-demo-page-button \{[\s\S]*?min-height: 32px;/);
  assert.match(
    styles,
    /@media \(max-width: 760px\)[\s\S]*?\.hero-demo-page-switcher \.hero-demo-page-button \{[\s\S]*?min-width: 76px;/,
  );
  assert.match(
    styles,
    /\.lumno-overlay-result\[data-active="true"\][\s\S]*?box-shadow: none;/,
  );
  assert.match(
    styles,
    /\.site-search-demo-result\[data-active="true"\][\s\S]*?box-shadow: none;/,
  );
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});
