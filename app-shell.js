// Gemeinsam für die Apps: Zoom nur im Inhalt, Anleitung zum Ablegen je Gerät und Browser, Info-Fenster.
(() => {
    // Beides muss schon beim Laden stimmen: iOS übernimmt Name und Manifest nicht mehr, wenn sie sich später ändern
    const names = document.currentScript.dataset;
    const english = new URLSearchParams(location.search).get('lang') === 'en';
    const title = english ? names.titleEn : names.titleDe;
    document.title = title;
    document.head.append(
        Object.assign(document.createElement('meta'), { name: 'apple-mobile-web-app-title', content: title }),
        Object.assign(document.createElement('link'), { rel: 'manifest', href: english ? 'manifest.en.webmanifest' : 'manifest.webmanifest' }));

    const icon = (paths) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    const ICONS = {
        page: icon('<path d="M4 6h16M4 12h16M4 18h10"/>'),
        share: icon('<path d="M8 10H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1"/><path d="M12 15V3"/><path d="m8 7 4-4 4 4"/>'),
        menu: icon('<path d="M4 6h16M4 12h16M4 18h16"/>'),
        dots: icon('<path d="M12 5h.01M12 12h.01M12 19h.01"/>'),
        more: icon('<path d="M5 12h.01M12 12h.01M19 12h.01"/>'),
        plus: icon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
        down: icon('<path d="m6 9 6 6 6-6"/>')
    };

    const TEXT = {
        de: {
            title: 'Zum Home-Bildschirm hinzufügen', close: 'Schließen',
            iosHome: `${ICONS.plus} „Zum Home-Bildschirm“ wählen`,
            androidHome: `${ICONS.plus} „Zum Startbildschirm hinzufügen“ oder „App installieren“ wählen`,
            safariNew: [`Links in der Adresszeile auf ${ICONS.page} tippen (je nach Einstellung ${ICONS.more})`,
                `${ICONS.share} „Teilen“ wählen`, `${ICONS.down} „Mehr anzeigen“ antippen`],
            safariOld: [`Unten auf ${ICONS.share} „Teilen“ tippen`],
            safariPad: [`Oben rechts auf ${ICONS.share} „Teilen“ tippen`],
            iosChrome: [`Oben rechts in der Adresszeile auf ${ICONS.share} „Teilen“ tippen`],
            iosMenu: [`Unten auf ${ICONS.menu} (Menü) tippen`, `${ICONS.share} „Teilen“ wählen`],
            iosInApp: ['Diese Seite in Safari öffnen (Menü oder Kompass-Symbol)', `In Safari ${ICONS.share} „Teilen“ wählen`],
            chrome: [`Oben rechts auf ${ICONS.dots} tippen`],
            samsung: [`Unten rechts auf ${ICONS.menu} tippen`, `${ICONS.plus} „Seite hinzufügen zu“ wählen`, '„Startbildschirm“ wählen'],
            firefox: [`Auf ${ICONS.dots} tippen`],
            edge: [`Unten auf ${ICONS.more} tippen`, `${ICONS.plus} „Zum Smartphone hinzufügen“ wählen`],
            androidInApp: ['Diese Seite in Chrome öffnen (Menü „Im Browser öffnen“)', `In Chrome auf ${ICONS.dots} tippen`],
            desktop: ['Chrome oder Edge: Symbol „Installieren“ rechts in der Adresszeile', 'Safari am Mac: Ablage › „Zum Dock hinzufügen“']
        },
        en: {
            title: 'Add to Home Screen', close: 'Close',
            iosHome: `${ICONS.plus} Choose “Add to Home Screen”`,
            androidHome: `${ICONS.plus} Choose “Add to Home screen” or “Install app”`,
            safariNew: [`Tap ${ICONS.page} on the left of the address bar (or ${ICONS.more}, depending on your settings)`,
                `Choose ${ICONS.share} “Share”`, `Tap ${ICONS.down} “View More”`],
            safariOld: [`Tap ${ICONS.share} “Share” at the bottom`],
            safariPad: [`Tap ${ICONS.share} “Share” at the top right`],
            iosChrome: [`Tap ${ICONS.share} “Share” on the right of the address bar`],
            iosMenu: [`Tap ${ICONS.menu} (menu) at the bottom`, `Choose ${ICONS.share} “Share”`],
            iosInApp: ['Open this page in Safari (menu or compass icon)', `In Safari, choose ${ICONS.share} “Share”`],
            chrome: [`Tap ${ICONS.dots} at the top right`],
            samsung: [`Tap ${ICONS.menu} at the bottom right`, `Choose ${ICONS.plus} “Add page to”`, 'Choose “Home screen”'],
            firefox: [`Tap ${ICONS.dots}`],
            edge: [`Tap ${ICONS.more} at the bottom`, `Choose ${ICONS.plus} “Add to phone”`],
            androidInApp: ['Open this page in Chrome (menu “Open in browser”)', `In Chrome, tap ${ICONS.dots}`],
            desktop: ['Chrome or Edge: “Install” icon on the right of the address bar', 'Safari on Mac: File › “Add to Dock”']
        }
    };

    function detect(ua, touchPoints) {
        const iPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1);
        const inApp = /Instagram|FBAN|FBAV|Line\/|Snapchat|WhatsApp|; wv\)/.test(ua);
        if (iPad || /iPhone|iPod/.test(ua)) {
            if (inApp || !/Safari/.test(ua)) return 'iosInApp';
            if (/CriOS/.test(ua)) return 'iosChrome';
            if (/FxiOS|EdgiOS/.test(ua)) return 'iosMenu';
            if (iPad) return 'safariPad';
            // Safari 26 meldet eine alte iOS-Nummer, aber seine eigene Version
            return Number((ua.match(/Version\/(\d+)/) || [])[1]) >= 26 ? 'safariNew' : 'safariOld';
        }
        if (/Android/.test(ua)) {
            if (inApp) return 'androidInApp';
            if (/SamsungBrowser/.test(ua)) return 'samsung';
            if (/Firefox/.test(ua)) return 'firefox';
            if (/EdgA/.test(ua)) return 'edge';
            return 'chrome';
        }
        return 'desktop';
    }

    function steps(platform, lang) {
        const text = TEXT[lang];
        const list = [...text[platform]];
        if (platform.startsWith('safari') || platform.startsWith('ios')) list.push(text.iosHome);
        else if (['chrome', 'firefox', 'androidInApp'].includes(platform)) list.push(text.androidHome);
        return list;
    }

    const platform = detect(navigator.userAgent, navigator.maxTouchPoints);
    const installed = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    let prompt;
    document.documentElement.classList.toggle('standalone', Boolean(installed));

    function render() {
        const lang = document.documentElement.lang === 'en' ? 'en' : 'de';
        const items = steps(platform, lang).map((step) => `<li>${step}</li>`).join('');
        document.querySelectorAll('[data-install-steps]').forEach((list) => { list.innerHTML = items; });
        if (prompt) {
            prompt.querySelector('h2').textContent = TEXT[lang].title;
            prompt.querySelector('button').textContent = TEXT[lang].close;
        }
    }

    // Zwei Finger vergrößern nur den Inhalt, Kopf und Fußleiste bleiben stehen
    function contentZoom(box) {
        const sizer = document.createElement('div');
        const stage = document.createElement('div');
        sizer.className = 'zoom-sizer';
        stage.className = 'zoom-stage';
        stage.append(...box.children);
        sizer.append(stage);
        box.append(sizer);

        let scale = 1;
        let start = null;

        function apply() {
            const zoomed = scale > 1.01;
            sizer.classList.toggle('zoomed', zoomed);
            if (!zoomed) {
                scale = 1;
                sizer.style.width = sizer.style.height = stage.style.width = stage.style.transform = '';
                return;
            }
            const width = box.clientWidth;
            stage.style.width = `${width}px`;
            stage.style.transform = `scale(${scale})`;
            sizer.style.width = `${width * scale}px`;
            sizer.style.height = `${stage.offsetHeight * scale}px`;
        }

        const fingers = (event) => {
            const [a, b] = event.touches;
            const rect = box.getBoundingClientRect();
            return {
                distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
                x: (a.clientX + b.clientX) / 2 - rect.left,
                y: (a.clientY + b.clientY) / 2 - rect.top
            };
        };

        box.addEventListener('touchstart', (event) => {
            if (event.touches.length !== 2) return;
            const now = fingers(event);
            // Punkt unter den Fingern merken, er bleibt beim Zoomen dort
            start = { distance: now.distance, scale, x: (box.scrollLeft + now.x) / scale, y: (box.scrollTop + now.y) / scale };
        }, { passive: true });

        box.addEventListener('touchmove', (event) => {
            if (event.touches.length !== 2 || !start) return;
            const now = fingers(event);
            scale = Math.min(3, Math.max(1, start.scale * now.distance / start.distance));
            apply();
            box.scrollLeft = start.x * scale - now.x;
            box.scrollTop = start.y * scale - now.y;
        }, { passive: true });

        box.addEventListener('touchend', (event) => { if (event.touches.length < 2) start = null; });
        new ResizeObserver(() => { if (scale > 1) apply(); }).observe(stage);
        window.addEventListener('resize', () => { scale = 1; apply(); });
    }

    // Den Zoom der ganzen Seite verhindern (iOS beachtet "user-scalable=no" nicht)
    for (const type of ['gesturestart', 'gesturechange']) {
        document.addEventListener(type, (event) => event.preventDefault(), { passive: false });
    }
    document.addEventListener('touchmove', (event) => { if (event.touches.length > 1) event.preventDefault(); }, { passive: false });

    // Tipp neben das Info-Fenster schließt es
    document.addEventListener('click', (event) => { if (event.target.id === 'infoModal') event.target.classList.add('hidden'); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') document.getElementById('infoModal')?.classList.add('hidden'); });

    document.addEventListener('DOMContentLoaded', () => {
        contentZoom(document.querySelector('.app-scroll'));
        if (installed) document.querySelectorAll('[data-install-block]').forEach((block) => { block.hidden = true; });
        render();
        new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

        if (installed || platform === 'desktop') return;
        setTimeout(() => {
            prompt = document.createElement('div');
            prompt.id = 'installPrompt';
            prompt.className = 'install-prompt';
            prompt.innerHTML = '<h2></h2><ol class="install-steps" data-install-steps></ol><button type="button"></button>';
            prompt.querySelector('button').addEventListener('click', () => { prompt.remove(); prompt = null; });
            document.body.append(prompt);
            render();
        }, 2000);
    });

    // Sprachwechsel lädt neu; die Eingaben reisen im Verlaufseintrag mit und werden danach gelöscht
    function switchLanguage(lang, state) {
        history.replaceState({ app: state }, '', lang === 'en' ? '?lang=en' : location.pathname);
        location.reload();
    }

    function takeState() {
        const state = history.state?.app;
        if (state) history.replaceState(null, '');
        return state;
    }

    window.appShell = { detect, platform, switchLanguage, takeState };
})();
