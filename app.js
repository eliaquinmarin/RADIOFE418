(() => {
    const RADIO_URL = "https://radiofe418.vercel.app/";
    const WA_CABINA = "584225183677";
    const SONIC_INFO_URL = "https://guri.tepuyserver.net/cp/get_info.php?p=8032";
    const STREAM_64 = "https://guri.tepuyserver.net/8032/64kbps.acc";
    const CARATULA_DEFAULT = "img/caratula.png";
    const LASTFM_API_KEY = "b25b959554ed76058ac220b7b2e0a026";
    const WP_API = "https://www.contextomediagroup.com/wp-json/wp/v2";

    const PARRILLA_RADIOFE418 = [
        { dia: 0, horaInicio: "14:00", horaFin: "14:55", nombre: "TOP 5 MUSICAL", dj: "Andrea Moreno", img: "img/programas/andreatop.png" },
        { dia: 1, horaInicio: "09:00", horaFin: "09:55", nombre: "NACIDO PARA SERVIR", dj: "Aleixer Pereira", img: "img/programas/nacidoparaservir.png", youtube: "https://www.youtube.com/@PastorAleixerPereira" },
        { dia: 1, horaInicio: "10:00", horaFin: "11:55", nombre: "MUJERES CON PROPOSITO", dj: "Mujeres con Propósito", img: "img/programas/mujeresconproposito.png", youtube: "https://www.youtube.com/@Mujeresconproposito-pv" },
        { dia: 1, horaInicio: "12:00", horaFin: "12:55", nombre: "CONEXION 4:18", dj: "Eliaquin Marín", img: "img/programas/COEXION418.png", youtube: "https://www.youtube.com/@EliaquinMarin" },
        { dia: 1, horaInicio: "14:00", horaFin: "14:55", nombre: "TOP 5 MUSICAL", dj: "Andrea Moreno", img: "img/programas/andreatop.png" },
        { dia: 2, horaInicio: "08:00", horaFin: "08:55", nombre: "LAZOS DE VIDA", dj: "Eliaquin & Damiana", img: "img/programas/lazosdevida.png", youtube: "https://youtube.com/playlist?list=PL8-D_cKVzYmKQtD4a05_xoAi1A5NtOa4O&si=NESRaFB_JlR6_fWJ" },
        { dia: 2, horaInicio: "10:00", horaFin: "11:55", nombre: "ESCUELA DE ENSEÑANZA PALABRA DE VIDA", dj: "Elio Franco", img: "img/programas/eliofranco.png", youtube: "https://www.youtube.com/@Ap%C3%B3stolElioFranco" },
        { dia: 2, horaInicio: "14:00", horaFin: "14:55", nombre: "TOP 5 MUSICAL", dj: "Andrea Moreno", img: "img/programas/andreatop.png" },
        { dia: 3, horaInicio: "08:00", horaFin: "08:55", nombre: "ESTRUCTURAS DIVINAS", dj: "Johana Camacho de Guiza", img: "img/programas/johanacamacho.jpg" },
        { dia: 3, horaInicio: "14:00", horaFin: "14:55", nombre: "TOP 5 MUSICAL", dj: "Andrea Moreno", img: "img/programas/andreatop.png" },
        { dia: 3, horaInicio: "17:00", horaFin: "17:55", nombre: "EN SINTONIA CON TU PROPOSITO", dj: "Damiana Meza", img: "img/programas/ENSINTONIA.jpg", youtube: "https://www.youtube.com/@EliaquinMarin" },
        { dia: 4, horaInicio: "10:00", horaFin: "11:55", nombre: "HOMBRES DE VALOR", dj: "Hombres de Valor", img: "img/programas/hombresdevalor.png", youtube: "https://www.youtube.com/@HombresDevalorpv" },
        { dia: 4, horaInicio: "14:00", horaFin: "14:55", nombre: "TOP 5 MUSICAL", dj: "Andrea Moreno", img: "img/programas/andreatop.png" },
        { dia: 5, horaInicio: "08:00", horaFin: "08:55", nombre: "ESTRUCTURAS DIVINAS", dj: "Johana Camacho de Guiza", img: "img/programas/johanacamacho.jpg" },
        { dia: 5, horaInicio: "10:00", horaFin: "10:55", nombre: "NACIDO PARA SERVIR", dj: "Aleixer Pereira", img: "img/programas/nacidoparaservir.png", youtube: "https://www.youtube.com/@PastorAleixerPereira" },
        { dia: 5, horaInicio: "14:00", horaFin: "14:55", nombre: "TOP 5 MUSICAL", dj: "Andrea Moreno", img: "img/programas/andreatop.png" },
        { dia: 5, horaInicio: "20:00", horaFin: "20:55", nombre: "ENTREVISTAS 4:18", dj: "Eliaquin Marín", img: "img/programas/ENTREVISTAS418.png", youtube: "https://youtube.com/playlist?list=PLIjqDRnaTRqM&si=wGD5GWgJqvX-tDBm" },
        { dia: 6, horaInicio: "14:00", horaFin: "14:55", nombre: "TOP 5 MUSICAL", dj: "Andrea Moreno", img: "img/programas/andreatop.png" }
    ];

    const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
    const fmt12 = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; return `${String(h % 12 || 12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ap}`; };

    const getVetNow = () => {
        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone: "America/Caracas",
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }).formatToParts(new Date());
        const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
        const day = dayMap[parts.find(p => p.type === "weekday")?.value] ?? 0;
        const h = Number(parts.find(p => p.type === "hour")?.value ?? 0);
        const m = Number(parts.find(p => p.type === "minute")?.value ?? 0);
        return { day, nowMin: h * 60 + m };
    };

    const getProgramaActivoVET = () => {
        const { day, nowMin } = getVetNow();
        return PARRILLA_RADIOFE418.find(p =>
            p.dia === day && nowMin >= toMin(p.horaInicio) && nowMin < toMin(p.horaFin)
        ) || null;
    };

    // Exponer para live-lock.js y depuración
    window.RADIO_PARRILLA_VET = PARRILLA_RADIOFE418;
    window.getProgramaActivoVET = getProgramaActivoVET;

    const MAPA_AUDIOS = {
        "CONTEXTO MEDIA GROUP": "img/contexto.jpg",
        "DIRECTORIO UNISALUD": "img/unisalud.jpg",
        "MICRO": "img/diaadia.jpg",
        "DIA A DIA CON SAMUEL BALAUSTRE": "img/diaadia.jpg",
        "SAMUEL BALAUSTRE": "img/diaadia.jpg",
        "SERVIAUTOS RORAIMA": "img/roraima.jpg",
        "6AM": "img/oracion.jpg",
        "3PM": "img/oracion.jpg",
        "9PM": "img/oracion.jpg",
        "PLAN DE ORACION": "img/oracion.jpg",
        "PLAN NACIONAL DE ORACION": "img/oracion.jpg",
        "ORAR POR LAS FAMILIAS": "img/oracion.jpg",
        "ORAR POR VENEZUELA": "img/oracion.jpg",
        "ORAR POR LOS PASTORES Y LIDERES": "img/oracion.jpg",
        "CONCIENCIA": "img/conciencia.jpg",
        "CONCIENTIZACION": "img/conciencia.jpg",
        "IDENTIFICACION": "img/caratula.png",
        "IDENTIFICACION RADIAL": "img/caratula.png"
    };

    const IDENTIFICACIONES_EXACTAS = [
        "24 HORAS AL AIRE",
        "BUENA VIBRA",
        "CONECTANDO CON TU RITMO",
        "IDE SUAVE",
        "SOMOS FE 418",
        "SOMOS FE 4:18",
        "IDENTIFICACION",
        "IDENTIFICACION RADIAL",
        "TU ESTACION DIGITAL",
        "SWEEPERS",
        "SWEEPER",
        "REPORTA SINTONIA",
        "SITIO WEB",
        "LA SENAL QUE NO SE DETIENE",
        "AL RITMO DE TU JORNADA",
        "IDE1",
        "IDE2",
        "IDE3",
        "IDE4",
        "IDE5",
        "IDE6"
    ];

    const AUDIOS_INSTITUCIONALES = [...IDENTIFICACIONES_EXACTAS];
    const IDE_PATRON = /^IDE\s*\d+$/i;

    const ALIADOS = [
        { nombre: "CONTEXTO MEDIA GROUP", imagen: "img/partners/contexto.png", enlace: "https://www.contextomediagroup.com/" },
        { nombre: "SERVI AUTOS RORAIMA", imagen: "img/partners/roraima.png", enlace: "https://www.instagram.com/serviautosroraima/" },
        { nombre: "TATIHANA POZO", imagen: "img/partners/tatihana.png", enlace: "https://www.tatihanapozopuccini.com/" },
        { nombre: "IGLESIA FE 4:18", imagen: "img/partners/iglesia.png", enlace: "https://ib-fe418.vercel.app/" },
        { nombre: "CRT WORLD SOLUTION", imagen: "img/partners/DISPONIBLE1.png", enlace: "https://www.crtworldsolution.com/" },
        { nombre: "ESPACIO DISPONIBLE", imagen: "img/partners/DISPONIBLE2.png", enlace: "" },
        { nombre: "ESPACIO DISPONIBLE", imagen: "img/partners/DISPONIBLE2.png", enlace: "" },
        { nombre: "ESPACIO DISPONIBLE", imagen: "img/partners/DISPONIBLE2.png", enlace: "" }
    ];

    const state = {
        programaEnVivo: null,
        currentStreamUrl: STREAM_64,
        ultimaCancion: "",
        cacheCaratulas: {},
        historyCoverCache: new Map(),
        paletteCache: new Map(),
        lastPaletteSrc: "",
        deferredPrompt: null,
        audioCtx: null,
        analyser: null,
        dataArray: null,
        audioReady: false,
        lastVolume: 0.8,
        userPaused: false,
        trackSeq: 0,
        ultimaMetaAplicada: { title: "Radio FE 4:18", artist: "Sonando por todo lo alto", cover: CARATULA_DEFAULT },
        lastProgramLockTs: 0
    };

    const $ = (id) => document.getElementById(id);
    const audio = $("audio-player");

    const getProgramaEnEmision = () => state.programaEnVivo || getProgramaActivoVET();
    let _lockingProgramUI = false;

    const escapeHtml = (s = "") => String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const safeUrl = (u = "") => /^https?:\/\//i.test(u) ? u : "#";

    const showToast = (msg) => {
        const el = $("toast-msg");
        if (!el) return;
        el.textContent = msg;
        el.classList.add("show");
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
    };

    const normalizar = (txt = "") => String(txt)
        .replace(/\.(mp3|wav|aac|ogg|m4a|flac)$/gi, "")
        .replace(/[_-]+/g, " ")
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toUpperCase().replace(/[^A-Z0-9\s]/g, " ")
        .replace(/\s+/g, " ").trim();

    const esIdentificacionRadio = (raw = "") => {
        const n = normalizar(raw);
        if (!n) return false;
        const tokens = n.split(/\s+/);
        if (tokens.some((t) => IDE_PATRON.test(t))) return true;
        return IDENTIFICACIONES_EXACTAS.some((frase) => {
            const nf = normalizar(frase);
            return n === nf || n.includes(nf);
        });
    };

    const esInstitucional = (raw = "") => esIdentificacionRadio(raw);

    const buscarProgramaEnTexto = (entradaNorm = "") => {
        if (!entradaNorm) return null;
        return PARRILLA_RADIOFE418.find(p => {
            const pn = normalizar(p.nombre);
            const dj = normalizar(p.dj);
            return (pn && entradaNorm.includes(pn)) || (dj && dj.length >= 6 && entradaNorm.includes(dj));
        }) || null;
    };

    const resolverMetaAudio = ({ titulo = "", artista = "", archivo = "" } = {}) => {
        const entrada = normalizar(`${titulo} ${artista} ${archivo}`);
        if (!entrada) {
            return { categoria: "MUSICA", esInstitucional: false, cover: null };
        }

        // 1. Programas de la parrilla (muestran su propia carátula)
        const prog = buscarProgramaEnTexto(entrada);
        if (prog) {
            return {
                categoria: "PROGRAMA",
                programa: prog,
                esInstitucional: false,
                cover: prog.img || CARATULA_DEFAULT
            };
        }

        // 2. Plan de Oración
        if (/\b6\s*AM\b/.test(entrada) || entrada.includes("PASTORES Y LIDERES")) {
            return { categoria: "ORACION", franja: "6AM", esInstitucional: false, cover: MAPA_AUDIOS["6AM"] };
        }
        if (/\b3\s*PM\b/.test(entrada) || entrada.includes("ORAR POR VENEZUELA")) {
            return { categoria: "ORACION", franja: "3PM", esInstitucional: false, cover: MAPA_AUDIOS["3PM"] };
        }
        if (/\b9\s*PM\b/.test(entrada) || entrada.includes("9 00 PM") || entrada.includes("ORAR POR LAS FAMILIAS")) {
            return { categoria: "ORACION", franja: "9PM", esInstitucional: false, cover: MAPA_AUDIOS["9PM"] };
        }
        if (entrada.includes("PLAN DE ORACION") || entrada.includes("PLAN NACIONAL DE ORACION")) {
            return { categoria: "ORACION", franja: null, esInstitucional: false, cover: MAPA_AUDIOS["PLAN DE ORACION"] };
        }

        // 3. Micros
        if (entrada.includes("MICRO") || entrada.includes("SAMUEL BALAUSTRE") || entrada.includes("DIA A DIA")) {
            return { categoria: "MICRO", esInstitucional: false, cover: MAPA_AUDIOS["MICRO"] };
        }

        // 4. Concientización / Conciencia
        if (entrada.includes("CONCIENCIA") || entrada.includes("CONCIENTIZACION")) {
            return { categoria: "CONCIENCIA", esInstitucional: false, cover: MAPA_AUDIOS["CONCIENCIA"] };
        }

        // 5. Pautas y patrocinios mapeados
        for (const [clave, cover] of Object.entries(MAPA_AUDIOS)) {
            const cn = normalizar(clave);
            if (cn && !cn.startsWith("IDENTIFICACION") && entrada.includes(cn)) {
                return { categoria: "PAUTA", esInstitucional: false, cover };
            }
        }

        // 6. Identificaciones de la radio
        if (esIdentificacionRadio(titulo) || esIdentificacionRadio(archivo) || esIdentificacionRadio(entrada)) {
            return { categoria: "ID_RADIAL", esInstitucional: true, cover: CARATULA_DEFAULT };
        }

        if (esInstitucional(entrada)) {
            return { categoria: "INSTITUCIONAL", esInstitucional: true, cover: CARATULA_DEFAULT };
        }

        return { categoria: "MUSICA", esInstitucional: false, cover: null };
    };

    // EXTRACCIÓN CROMÁTICA UNIFICADA
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const hex = ([r, g, b]) => "#" + [r, g, b].map(x => clamp(x).toString(16).padStart(2, "0")).join("");
    const rgba = ([r, g, b], a) => `rgba(${clamp(r)}, ${clamp(g)}, ${clamp(b)}, ${a})`;
    const luma = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

    function ensureContrast(rgb, minL, maxL) {
        let out = [...rgb];
        const cur = luma(out);
        if (cur < minL) out = mix(out, [255, 255, 255], Math.min(0.85, (minL - cur) / 180));
        if (cur > maxL) out = mix(out, [0, 0, 0], Math.min(0.85, (cur - maxL) / 180));
        return out;
    }

    function sampleCover(img) {
        const c = document.createElement("canvas");
        const ctx = c.getContext("2d", { willReadFrequently: true });
        c.width = 40; c.height = 40;
        ctx.drawImage(img, 0, 0, 40, 40);
        const d = ctx.getImageData(0, 0, 40, 40).data;
        const bins = new Map();
        for (let i = 0; i < d.length; i += 16) {
            if (d[i + 3] < 100) continue;
            const rgb = [d[i], d[i + 1], d[i + 2]];
            const k = rgb.map(n => Math.round(n / 24)).join(",");
            const slot = bins.get(k) || { n: 0, sum: [0, 0, 0] };
            const max = Math.max(...rgb), min = Math.min(...rgb);
            const sat = max === 0 ? 0 : (max - min) / max;
            slot.n += 1 + sat * 1.6;
            slot.sum[0] += rgb[0]; slot.sum[1] += rgb[1]; slot.sum[2] += rgb[2];
            bins.set(k, slot);
        }
        const palette = [...bins.values()].sort((a, b) => b.n - a.n).map(b => b.sum.map(v => v / (b.n / 1.4)));
        if (!palette.length) return null;
        const c1 = palette[0];
        const c2 = palette.find(x => dist(x, c1) > 55) || palette[1] || c1;
        const c3 = palette.find(x => dist(x, c1) > 35 && dist(x, c2) > 35) || c2;
        const byLuma = [...palette].sort((a, b) => luma(a) - luma(b));
        return { c1, c2, c3, darkest: byLuma[0], lightest: byLuma[byLuma.length - 1] };
    }

    function applyPalette(pal) {
        if (!pal) return;
        const root = document.documentElement.style;
        const isDark = document.documentElement.classList.contains("dark");
        const v1 = ensureContrast(pal.c1, isDark ? 95 : 40, isDark ? 235 : 190);
        const v2 = ensureContrast(pal.c2, isDark ? 95 : 40, isDark ? 235 : 190);
        const v3 = ensureContrast(pal.c3, isDark ? 120 : 50, isDark ? 245 : 210);
        const bgDark = mix(pal.darkest, [0, 0, 0], 0.45);
        const surfDark = mix(pal.darkest, pal.c1, 0.25);
        const bgLight = mix(pal.lightest, pal.c1, 0.22);
        const surfLight = mix(pal.lightest, pal.c2, 0.14);

        root.setProperty("--art-1", hex(v1));
        root.setProperty("--art-2", hex(v2));
        root.setProperty("--art-3", hex(v3));
        root.setProperty("--art-bg", hex(isDark ? bgDark : bgLight));
        root.setProperty("--art-surface", hex(isDark ? surfDark : surfLight));
        root.setProperty("--art-border", rgba(v1, 0.42));
        root.setProperty("--art-glow", rgba(v2, 0.35));
        root.setProperty("--art-ink-1", luma(v1) > 145 ? "#09090b" : "#ffffff");

        const viz = $("visualizer");
        if (viz) viz.dataset.coverColor = hex(v3);

        const meta = $("meta-theme-color");
        if (meta) meta.setAttribute("content", hex(isDark ? bgDark : bgLight));
    }

    function adaptPaletteFromUrl(src) {
        if (!src) return;
        state.lastPaletteSrc = src;
        if (state.paletteCache.has(src)) return applyPalette(state.paletteCache.get(src));

        const runProbe = (url, triedProxy) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => {
                try {
                    const pal = sampleCover(img);
                    if (pal) { state.paletteCache.set(src, pal); applyPalette(pal); }
                } catch (_) {
                    if (!triedProxy && /^https?:\/\//i.test(url)) {
                        runProbe(`https://wsrv.nl/?url=${encodeURIComponent(url)}&w=160&output=png`, true);
                    }
                }
            };
            img.onerror = () => {
                if (!triedProxy && /^https?:\/\//i.test(url) && !url.includes("wsrv.nl")) {
                    runProbe(`https://wsrv.nl/?url=${encodeURIComponent(url)}&w=160&output=png`, true);
                }
            };
            img.src = url;
        };
        runProbe(src, false);
    }

    const sameUrl = (currentSrc, targetUrl) => {
        if (!currentSrc || !targetUrl) return false;
        try {
            return new URL(currentSrc, window.location.href).href === new URL(targetUrl, window.location.href).href;
        } catch (_) {
            return currentSrc.endsWith(targetUrl);
        }
    };

    function aplicarProgramaEnVivoUI(prog) {
        if (!prog || _lockingProgramUI) return;
        _lockingProgramUI = true;
        try {
            const titulo = prog.nombre;
            const artista = `Con ${prog.dj}`;
            const cover = prog.img || CARATULA_DEFAULT;
            state.ultimaMetaAplicada = { title: titulo, artist: artista, cover };

            if ($("sonic_title") && $("sonic_title").textContent !== titulo) $("sonic_title").textContent = titulo;
            if ($("dock-title") && $("dock-title").textContent !== titulo) $("dock-title").textContent = titulo;
            if ($("sonic_artist") && $("sonic_artist").textContent !== artista) $("sonic_artist").textContent = artista;
            if ($("dock-artist") && $("dock-artist").textContent !== artista) $("dock-artist").textContent = artista;

            if ($("track-cover") && !sameUrl($("track-cover").src, cover)) $("track-cover").src = cover;
            if ($("dock-cover") && !sameUrl($("dock-cover").src, cover)) $("dock-cover").src = cover;
            if ($("ambient-background")) $("ambient-background").style.backgroundImage = `url('${cover}')`;

            if ("mediaSession" in navigator) {
                navigator.mediaSession.metadata = new MediaMetadata({
                    title: titulo,
                    artist: artista,
                    album: "Radio FE 4:18 | Barinas",
                    artwork: [{ src: cover, sizes: "512x512", type: "image/png" }]
                });
            }
        } finally {
            _lockingProgramUI = false;
        }
    }

    function initProgramTitleLock() {
        const targets = ["sonic_title", "dock-title", "sonic_artist", "dock-artist"]
            .map(id => $(id))
            .filter(Boolean);
        if (!targets.length) return;

        const obs = new MutationObserver(() => {
            if (_lockingProgramUI) return;
            const now = Date.now();
            if (now - state.lastProgramLockTs < 120) return;

            const prog = getProgramaEnEmision();
            if (prog) {
                state.lastProgramLockTs = now;
                aplicarProgramaEnVivoUI(prog);
                return;
            }

            // Re-aplica si un widget externo (ej. widgets.js) pisa el texto con un valor distinto al esperado
            const expected = state.ultimaMetaAplicada;
            if (!expected) return;
            const curTitle = $("sonic_title")?.textContent;
            const curArtist = $("sonic_artist")?.textContent;
            if (curTitle && curArtist && (curTitle !== expected.title || curArtist !== expected.artist)) {
                state.lastProgramLockTs = now;
                _lockingProgramUI = true;
                try {
                    if ($("sonic_title")) $("sonic_title").textContent = expected.title;
                    if ($("dock-title")) $("dock-title").textContent = expected.title;
                    if ($("sonic_artist")) $("sonic_artist").textContent = expected.artist;
                    if ($("dock-artist")) $("dock-artist").textContent = expected.artist;
                } finally {
                    _lockingProgramUI = false;
                }
            }
        });

        targets.forEach(el => obs.observe(el, { childList: true, characterData: true, subtree: true }));
    }

    function separarArtistaYTitulo(rawTitle, rawArtist) {
        let title = String(rawTitle || "Radio FE 4:18")
            .replace(/\.(mp3|wav|aac|ogg|m4a|flac)$/gi, "")
            .replace(/[_]+/g, " ")
            .trim();

        let artist = String(rawArtist || "").trim();
        const esArtistaGenerico = !artist || normalizar(artist) === "RADIO FE 4 18";

        const sepMatch = title.match(/^(.+?)\s+(?:-+|–|—)\s+(.+)$/);
        if (sepMatch) {
            const izq = sepMatch[1].trim();
            const der = sepMatch[2].trim();

            if (esArtistaGenerico) {
                artist = izq;
                title = der;
            } else if (normalizar(izq) === normalizar(artist) || tokensCoinciden(normalizar(izq), normalizar(artist))) {
                // Evita que quede "Artista - Canción" arriba cuando ya tienes artist
                title = der;
            }
        }

        // Si el título empieza con el nombre del artista (sin guion o tras limpiar), lo quita
        if (artist && normalizar(artist) !== "SONANDO POR TODO LO ALTO") {
            const artNorm = normalizar(artist);
            const titleNorm = normalizar(title);
            if (artNorm.length >= 4 && titleNorm.startsWith(artNorm + " ")) {
                const escapedArt = artist.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const sinArt = title.replace(new RegExp("^" + escapedArt + "\\s*(?:-+|–|—|:|·)?\\s*", "i"), "").trim();
                if (sinArt) title = sinArt;
            }
        }

        if (!artist) artist = "Sonando por todo lo alto";
        return { title, artist };
    }

    function formatNowPlaying(rawTitle, rawArtist) {
        const meta = resolverMetaAudio({ titulo: rawTitle, artista: rawArtist });
        if (meta.esInstitucional || esIdentificacionRadio(`${rawArtist || ""} ${rawTitle || ""}`)) {
            return { title: "Radio FE 4:18", artist: "Sonando por todo lo alto" };
        }

        if (meta.categoria === "MICRO") {
            const limpia = String(rawTitle || "Micro")
                .replace(/\s*-\s*MICRO\b/gi, "")
                .replace(/\bMICRO\s*-\s*/gi, "")
                .trim();
            const tieneSamuel = /SAMUEL BALAUSTRE/i.test(limpia);
            return {
                title: tieneSamuel ? "Día a Día" : (limpia || "Micro"),
                artist: tieneSamuel ? "Samuel Balaustre" : "Micro • Radio FE 4:18"
            };
        }

        if (meta.categoria === "ORACION") {
            const franja = meta.franja ? `Plan de Oración ${meta.franja}` : "Plan de Oración";
            const sub = meta.franja === "6AM"
                ? "Pastores y Líderes"
                : meta.franja === "3PM"
                    ? "Venezuela"
                    : meta.franja === "9PM"
                        ? "Las Familias"
                        : "Radio FE 4:18";
            return { title: franja, artist: sub };
        }

        if (meta.categoria === "CONCIENCIA") {
            return { title: "Concientización", artist: "Radio FE 4:18" };
        }

        if (meta.categoria === "PAUTA") {
            const limpia = String(rawTitle || "Pauta").replace(/[_-]+/g, " ").trim();
            return { title: limpia || "Pauta / Patrocinio", artist: "Aliado • Radio FE 4:18" };
        }

        let { title, artist } = separarArtistaYTitulo(rawTitle, rawArtist);

        // Quita coletillas comunes de tags
        title = title
            .replace(/\s*\((en vivo|live|oficial|official|audio|video)\)/gi, "")
            .replace(/\s*-\s*(en vivo|live)$/i, "")
            .replace(/\s*[\[\(](?:prod\.?|remix|edit|radio edit|visualizer|lyrics?|hd|hq|4k)[^\)\]]*[\]\)]/gi, "")
            .replace(/\s*[|•/]+\s*/g, " · ")
            .replace(/\s{2,}/g, " ")
            .trim();

        // Si artist está vacío o es igual al título, evita duplicar
        if (!artist || normalizar(artist) === normalizar(title)) {
            artist = "Radio FE 4:18";
        }

        // Evita repetir el artista entero dentro del título si es larguísimo
        if (artist && title.length > 65) {
            title = title.replace(/\s*\(feat\..*?\)/gi, "").trim();
        }

        if (artist && normalizar(artist) !== "RADIO FE 4 18" && normalizar(artist) !== "SONANDO POR TODO LO ALTO") {
            const artNorm = normalizar(artist);
            const titleNorm = normalizar(title);
            if (artNorm.length >= 4 && titleNorm.startsWith(artNorm + " ")) {
                const escapedArt = artist.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const sinArt = title.replace(new RegExp("^" + escapedArt + "\\s*(?:-+|–|—|:|·)?\\s*", "i"), "").trim();
                if (sinArt) title = sinArt;
            }
        }

        if (title.length > 90) {
            title = `${title.slice(0, 87).trim()}…`;
        }

        return { title, artist };
    }

    function setTrackUI(rawTitle, rawArtist) {
        const prog = getProgramaEnEmision();
        if (prog) {
            aplicarProgramaEnVivoUI(prog);
            return;
        }

        const { title, artist } = formatNowPlaying(rawTitle, rawArtist);
        const fullLabel = artist ? `${title} — ${artist}` : title;

        const heroTitle = $("sonic_title");
        if (heroTitle) {
            heroTitle.textContent = title;
            heroTitle.title = fullLabel;
            heroTitle.dataset.len = title.length > 55 ? "long" : "normal";
        }
        const dockTitle = $("dock-title");
        if (dockTitle) {
            dockTitle.textContent = title;
            dockTitle.title = fullLabel;
            dockTitle.classList.remove("is-overflow");
            requestAnimationFrame(() => {
                if (dockTitle.scrollWidth > dockTitle.clientWidth + 2) {
                    dockTitle.classList.add("is-overflow");
                }
            });
        }
        const finalArtist = (artist && normalizar(artist) !== normalizar(title))
            ? artist
            : "Radio FE 4:18";
        state.ultimaMetaAplicada = {
            title,
            artist: finalArtist,
            cover: state.ultimaMetaAplicada?.cover || CARATULA_DEFAULT
        };
        _lockingProgramUI = true;
        try {
            if ($("sonic_artist")) {
                $("sonic_artist").textContent = finalArtist;
            }
            if ($("dock-artist")) {
                $("dock-artist").textContent = finalArtist;
            }
        } finally {
            _lockingProgramUI = false;
        }
    }

    function setCoverUI(url, allowFallback = true, seq = state.trackSeq) {
        const prog = getProgramaEnEmision();
        const finalUrl = prog ? (prog.img || CARATULA_DEFAULT) : url;
        const probe = new Image();
        probe.onload = () => {
            if (!prog && seq !== state.trackSeq) return;
            if (getProgramaEnEmision() && !prog) return;
            state.ultimaMetaAplicada.cover = finalUrl;
            _lockingProgramUI = true;
            try {
                if ($("track-cover") && !sameUrl($("track-cover").src, finalUrl)) $("track-cover").src = finalUrl;
                if ($("dock-cover") && !sameUrl($("dock-cover").src, finalUrl)) $("dock-cover").src = finalUrl;
                if ($("ambient-background")) $("ambient-background").style.backgroundImage = `url('${finalUrl}')`;
            } finally {
                _lockingProgramUI = false;
            }
            adaptPaletteFromUrl(finalUrl);
            if ("mediaSession" in navigator) {
                const active = getProgramaEnEmision();
                navigator.mediaSession.metadata = new MediaMetadata({
                    title: active ? active.nombre : ($("sonic_title")?.textContent || "Radio FE 4:18"),
                    artist: active ? `Con ${active.dj}` : ($("sonic_artist")?.textContent || "Sonando por todo lo alto"),
                    album: "Radio FE 4:18 | Barinas",
                    artwork: [{ src: finalUrl, sizes: "512x512", type: "image/png" }]
                });
            }
        };
        probe.onerror = () => {
            if (!prog && seq !== state.trackSeq) return;
            if (allowFallback && finalUrl !== CARATULA_DEFAULT) {
                state.ultimaMetaAplicada.cover = CARATULA_DEFAULT;
                if ($("track-cover")) $("track-cover").src = CARATULA_DEFAULT;
                if ($("dock-cover")) $("dock-cover").src = CARATULA_DEFAULT;
                if ($("ambient-background")) $("ambient-background").style.backgroundImage = `url('${CARATULA_DEFAULT}')`;
            }
        };
        probe.src = finalUrl;
    }

    function updateThemeUI(isDark) {
        document.documentElement.classList.toggle("dark", isDark);
        if ($("theme-icon")) $("theme-icon").className = isDark ? "fa-solid fa-sun text-yellow-400 text-sm" : "fa-solid fa-moon text-zinc-700 text-sm";
        localStorage.setItem("theme", isDark ? "dark" : "light");
        if (state.lastPaletteSrc && state.paletteCache.has(state.lastPaletteSrc)) {
            applyPalette(state.paletteCache.get(state.lastPaletteSrc));
        }
    }

    function updateVolumeUI(val) {
        const pct = `${Math.round(val * 100)}%`;
        document.documentElement.style.setProperty("--vol-pct", pct);
        const icon = $("mute-icon");
        if (icon) {
            icon.className = val === 0
                ? "fa-solid fa-volume-xmark text-xs text-brand-neonPink"
                : val < 0.5 ? "fa-solid fa-volume-low text-xs" : "fa-solid fa-volume-high text-xs";
        }
    }

    // AUDIO, AUTOPLAY INTELIGENTE Y VISUALIZADOR
    function initVisualizer() {
        if (!audio || state.audioReady) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            state.audioCtx = new AudioCtx();
            state.analyser = state.audioCtx.createAnalyser();
            state.analyser.fftSize = 64;
            state.analyser.smoothingTimeConstant = 0.78;
            const src = state.audioCtx.createMediaElementSource(audio);
            src.connect(state.analyser);
            state.analyser.connect(state.audioCtx.destination);
            state.dataArray = new Uint8Array(state.analyser.frequencyBinCount);
            state.audioReady = true;
        } catch (_) {}
    }

    function setPlayIcon(playing) {
        if ($("play-icon")) $("play-icon").className = playing ? "fa-solid fa-pause text-base" : "fa-solid fa-play text-base ml-0.5";
        if ($("hero-play-icon")) $("hero-play-icon").className = playing ? "fa-solid fa-pause" : "fa-solid fa-play";
        if ($("hero-play-label")) $("hero-play-label").textContent = playing ? "Pausar Señal" : "Escuchar en Vivo";
    }

    async function startStream(forceReload = false) {
        if (!audio) return false;
        initVisualizer();
        if (state.audioCtx?.state === "suspended") await state.audioCtx.resume().catch(() => {});
        if (forceReload || !audio.currentSrc) audio.src = state.currentStreamUrl;
        try {
            await audio.play();
            state.userPaused = false;
            setPlayIcon(true);
            return true;
        } catch (_) {
            setPlayIcon(false);
            return false;
        }
    }

    async function togglePlayback() {
        if (!audio) return;
        if (audio.paused) {
            state.userPaused = false;
            await startStream(true);
        } else {
            state.userPaused = true;
            audio.pause();
            setPlayIcon(false);
        }
    }

    async function tryAutoPlay() {
        if (!audio || state.userPaused) return;
        const ok = await startStream(true);
        if (!ok) {
            showToast("Toca cualquier parte para activar el audio en vivo");
            const unlock = async () => {
                if (audio.paused && !state.userPaused) {
                    await startStream(true);
                }
            };
            document.addEventListener("pointerdown", unlock, { once: true });
            document.addEventListener("keydown", unlock, { once: true });
        }
    }

    function drawVisualizer() {
        requestAnimationFrame(drawVisualizer);
        if (document.hidden) return;
        const canvas = $("visualizer");
        if (!canvas) return;

        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (w === 0 || h === 0) return;
        if (canvas.width !== w) canvas.width = w;
        if (canvas.height !== h) canvas.height = h;

        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, w, h);

        const isPlaying = audio && !audio.paused;
        let hasSignal = false;
        if (isPlaying && state.audioReady && state.analyser && state.dataArray) {
            state.analyser.getByteFrequencyData(state.dataArray);
            for (let i = 0; i < state.dataArray.length; i++) {
                if (state.dataArray[i] > 2) { hasSignal = true; break; }
            }
        }

        const bars = w < 80 ? 8 : 14;
        const gap = w < 80 ? 2 : 3;
        const barW = Math.max(2, (w - (bars - 1) * gap) / bars);
        const color = canvas.dataset.coverColor
            || getComputedStyle(document.documentElement).getPropertyValue("--art-3").trim()
            || "#06b6d4";

        ctx.fillStyle = color;
        const t = performance.now() / 1000;

        for (let i = 0; i < bars; i++) {
            let ratio = 0.14;
            if (isPlaying) {
                if (hasSignal) {
                    const idx = Math.floor((i / bars) * (state.dataArray.length * 0.7));
                    ratio = Math.max(0.18, state.dataArray[idx] / 255);
                } else {
                    const wave = Math.sin(t * 7 + i * 0.9) * 0.35 + Math.cos(t * 4.3 + i * 1.4) * 0.25;
                    ratio = Math.max(0.18, Math.min(0.95, 0.5 + wave));
                }
            }
            const bh = Math.max(4, ratio * h);
            const x = i * (barW + gap);
            const y = (h - bh) / 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x, y, barW, bh, 99);
            else ctx.rect(x, y, barW, bh);
            ctx.fill();
        }
    }

    const COVER_TTL_OK_MS = 7 * 24 * 60 * 60 * 1000;
    const COVER_TTL_MISS_MS = 12 * 60 * 60 * 1000;
    const COVER_STORAGE_KEY = "radiofe418_cover_cache_v1";

    const limpiarTextoMatch = (txt = "") => String(txt)
        .replace(/\b(feat\.?|ft\.?|con|y)\b.*$/i, "")
        .replace(/[\(\[\{].*?[\)\]\}]/g, " ")
        .replace(/\b(official|video|audio|lyric|lyrics|live|en vivo|remix|version|acustico|acústico|hd|4k)\b/gi, " ")
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const tokensCoinciden = (a, b) => {
        if (!a || !b) return false;
        if (a === b || a.includes(b) || b.includes(a)) return true;
        const ta = new Set(a.split(" ").filter(t => t.length > 1));
        const tb = new Set(b.split(" ").filter(t => t.length > 1));
        if (!ta.size || !tb.size) return false;
        let inter = 0;
        ta.forEach(t => { if (tb.has(t)) inter++; });
        return inter / Math.min(ta.size, tb.size) >= 0.75;
    };

    const esRuidoDeCatalogo = (tituloCandidato, tituloBuscado) => {
        const t = String(tituloCandidato || "").toLowerCase();
        const b = String(tituloBuscado || "").toLowerCase();
        const prohibidos = ["karaoke", "tribute", "instrumental", "backing track", "cover version"];
        return prohibidos.some(p => t.includes(p) && !b.includes(p));
    };

    const leerCacheCaratula = (key) => {
        const now = Date.now();
        const mem = state.cacheCaratulas?.[key];
        if (mem && typeof mem === "object" && mem.exp > now) return mem.url;

        try {
            const raw = JSON.parse(localStorage.getItem(COVER_STORAGE_KEY) || "{}");
            const entry = raw[key];
            if (entry && entry.exp > now) {
                state.cacheCaratulas[key] = entry;
                return entry.url;
            }
        } catch (_) {}
        return undefined;
    };

    const guardarCacheCaratula = (key, url, isMiss = false) => {
        const entry = { url: isMiss ? null : url, exp: Date.now() + (isMiss ? COVER_TTL_MISS_MS : COVER_TTL_OK_MS) };
        state.cacheCaratulas[key] = entry;
        try {
            const raw = JSON.parse(localStorage.getItem(COVER_STORAGE_KEY) || "{}");
            raw[key] = entry;
            const keys = Object.keys(raw);
            if (keys.length > 150) keys.slice(0, keys.length - 150).forEach(k => delete raw[k]);
            localStorage.setItem(COVER_STORAGE_KEY, JSON.stringify(raw));
        } catch (_) {}
    };

    async function buscarCaratulaExacta(titulo, artista) {
        const meta = resolverMetaAudio({ titulo, artista });
        if (meta.cover) return meta.cover;
        if (meta.esInstitucional) return CARATULA_DEFAULT;

        const artNorm = limpiarTextoMatch(artista);
        const titleNorm = limpiarTextoMatch(titulo);
        if (!artNorm || !titleNorm || artNorm === "radio fe 4 18") {
            return CARATULA_DEFAULT;
        }

        const cacheKey = `${artNorm}|${titleNorm}`;
        const cached = leerCacheCaratula(cacheKey);
        if (cached !== undefined) {
            return cached || CARATULA_DEFAULT;
        }

        try {
            const q = encodeURIComponent(`${artista} ${titulo}`.trim());
            const res = await fetch(`https://itunes.apple.com/search?term=${q}&media=music&entity=song&limit=6`);
            if (res.ok) {
                const data = await res.json();
                const match = (data.results || []).find(item => {
                    const itemArt = limpiarTextoMatch(item.artistName);
                    const itemTrack = limpiarTextoMatch(item.trackName);
                    if (esRuidoDeCatalogo(item.trackName, titulo)) return false;
                    return tokensCoinciden(artNorm, itemArt) && tokensCoinciden(titleNorm, itemTrack);
                });
                const art = match?.artworkUrl100?.replace("100x100bb", "600x600bb");
                if (art) {
                    guardarCacheCaratula(cacheKey, art, false);
                    return art;
                }
            }
        } catch (_) {}

        try {
            const res = await fetch(
                `https://ws.audioscrobbler.com/2.0/?method=track.getInfo&api_key=${LASTFM_API_KEY}&artist=${encodeURIComponent(artista)}&track=${encodeURIComponent(titulo)}&format=json`
            );
            if (res.ok) {
                const data = await res.json();
                const apiArtist = limpiarTextoMatch(data.track?.artist?.name || "");
                const img = data.track?.album?.image?.at(-1)?.["#text"];
                if (
                    img &&
                    tokensCoinciden(artNorm, apiArtist) &&
                    !/2a96cbd8b46e442fc41c2b86b821562f/i.test(img)
                ) {
                    guardarCacheCaratula(cacheKey, img, false);
                    return img;
                }
            }
        } catch (_) {}

        guardarCacheCaratula(cacheKey, null, true);
        return CARATULA_DEFAULT;
    }

    // CARÁTULAS Y SONICPANEL
    async function resolverCaratula(titulo, artista, seq = state.trackSeq) {
        const prog = getProgramaEnEmision();
        if (prog) return setCoverUI(prog.img || CARATULA_DEFAULT, true, seq);
        const url = await buscarCaratulaExacta(titulo, artista);
        if (seq !== state.trackSeq || getProgramaEnEmision()) return;
        setCoverUI(url, true, seq);
    }

    async function pollSonicPanel() {
        if (document.hidden) return;
        const progActivo = getProgramaEnEmision();
        if (progActivo) {
            state.programaEnVivo = progActivo;
            aplicarProgramaEnVivoUI(progActivo);
            return;
        }
        try {
            const res = await fetch(SONIC_INFO_URL, { cache: "no-store" });
            if (!res.ok) return;
            const data = await res.json();

            const listeners = parseInt(data.listeners ?? data.unique_listeners ?? 0, 10);
            const badge = $("live-listeners-icon"), span = $("sonic_listeners");
            if (badge && span) {
                const show = Number.isFinite(listeners) && listeners >= 5;
                badge.classList.toggle("hidden", !show);
                badge.classList.toggle("inline-flex", show);
                span.textContent = show ? String(listeners) : "";
            }

            // Re-verificar después del fetch por si el programa inició mientras respondía la API
            const progPostFetch = getProgramaEnEmision();
            if (progPostFetch) {
                state.programaEnVivo = progPostFetch;
                aplicarProgramaEnVivoUI(progPostFetch);
                return;
            }

            const rawTitle = (data.title || "").trim();
            const rawArtist = (data.artist || "").trim();
            const firmaActual = `${rawTitle}|||${rawArtist}`;
            if (!rawTitle || firmaActual === state.ultimaCancion) return;
            state.ultimaCancion = firmaActual;
            const seq = ++state.trackSeq;

            const metaRaw = resolverMetaAudio({ titulo: rawTitle, artista: rawArtist });
            if (metaRaw.esInstitucional || esIdentificacionRadio(`${rawArtist} ${rawTitle}`)) {
                setTrackUI("Radio FE 4:18", "Sonando por todo lo alto");
                setCoverUI(CARATULA_DEFAULT, true, seq);
                return;
            }

            const clean = formatNowPlaying(rawTitle, rawArtist);
            setTrackUI(clean.title, clean.artist);
            resolverCaratula(clean.title, clean.artist, seq);
        } catch (_) {}
    }

    // HISTORIAL COMPLETO EN ORDEN REAL (Canciones, Programas, Micros, Plan de Oración, Concientización)
    function initHistoryObserver() {
        const raw = $("sonic_history"), out = $("historial-canciones-display");
        if (!raw || !out) return;
        const render = () => {
            const txt = raw.innerText || raw.textContent || "";
            if (!txt.trim()) return;

            const items = txt
                .split(/\s*(?:\d+[\.\)]+)\s*/g)
                .map(s => s.trim())
                .filter(s => s.length > 1)
                .slice(0, 6);
            if (!items.length) return;

            const parsedItems = items.map((c, idx) => {
                const limpio = c.replace(/\.(mp3|wav|aac|ogg|m4a|flac)$/gi, "").trim();
                const meta = resolverMetaAudio({ titulo: limpio });
                const esId = meta.categoria === "ID_RADIAL" || meta.categoria === "INSTITUCIONAL";

                let artista = "Radio FE 4:18";
                let titulo = limpio;

                if (meta.categoria === "PROGRAMA" && meta.programa) {
                    titulo = meta.programa.nombre;
                    artista = `Con ${meta.programa.dj}`;
                } else if (!esId && limpio.includes(" - ")) {
                    const [a, ...rest] = limpio.split(" - ");
                    artista = a.trim() || "Radio FE 4:18";
                    titulo = rest.join(" - ").trim() || limpio;
                }

                const etiquetaTipo = esId
                    ? "Identificación de la radio"
                    : meta.categoria === "PROGRAMA"
                        ? (meta.programa ? `Programa • ${meta.programa.dj}` : "Programa")
                        : meta.categoria === "MICRO"
                            ? "Micro"
                            : meta.categoria === "CONCIENCIA"
                                ? "Concientización"
                                : meta.categoria === "ORACION"
                                    ? "Plan de Oración"
                                    : meta.categoria === "PAUTA"
                                        ? "Pauta / Patrocinio"
                                        : artista;

                const wa = `https://wa.me/${WA_CABINA}?text=${encodeURIComponent(`Hola Radio FE 4:18, quiero pedir: ${titulo} - ${artista}`)}`;
                const key = `${limpiarTextoMatch(artista)}|${limpiarTextoMatch(titulo)}`;
                const coverInicial = meta.cover
                    ? meta.cover
                    : (esId ? CARATULA_DEFAULT : (state.historyCoverCache.get(key) || CARATULA_DEFAULT));

                return {
                    idx,
                    artista: etiquetaTipo,
                    artistaReal: artista,
                    titulo,
                    wa,
                    key,
                    esId,
                    esEspecial: Boolean(meta.cover),
                    coverFija: Boolean(esId || meta.cover),
                    cover: coverInicial
                };
            });

            out.innerHTML = parsedItems.map(({ idx, artista, titulo, wa, cover, esId }) => `
                    <div class="flex items-center justify-between p-2.5 rounded-xl ${idx === 0 ? "bg-brand-neon/10 border border-brand-neon/30" : "bg-zinc-100/50 dark:bg-zinc-800/40"}">
                        <div class="flex items-center gap-3 min-w-0">
                            <span class="text-xs font-black w-5 text-center ${idx === 0 ? "text-brand-neon" : "text-zinc-400"}">${String(idx + 1).padStart(2, "0")}</span>
                            <img src="${escapeHtml(cover)}" alt="${escapeHtml(titulo)}" class="w-9 h-9 rounded-lg object-cover shrink-0 bg-zinc-200 dark:bg-zinc-800" loading="lazy" onerror="this.src='${CARATULA_DEFAULT}'">
                            <div class="min-w-0">
                                <p class="font-bold text-xs truncate" title="${escapeHtml(titulo)}">${escapeHtml(titulo)}</p>
                                <p class="text-[10px] text-zinc-500 uppercase truncate" title="${escapeHtml(artista)}">${escapeHtml(artista)}</p>
                            </div>
                        </div>
                        ${esId ? "" : `<a href="${safeUrl(wa)}" target="_blank" rel="noopener noreferrer" class="w-7 h-7 flex items-center justify-center rounded-full bg-green-500/15 text-green-500 hover:bg-green-500 hover:text-white shrink-0 transition-colors"><i class="fa-brands fa-whatsapp text-xs"></i></a>`}
                    </div>`).join("");

            const pendientes = parsedItems.filter(it => !it.coverFija && !state.historyCoverCache.has(it.key));
            if (!pendientes.length) return;

            Promise.all(pendientes.map(async (it) => {
                const url = await buscarCaratulaExacta(it.titulo, it.artistaReal);
                state.historyCoverCache.set(it.key, url || CARATULA_DEFAULT);
                return true;
            })).then(() => {
                const imgs = out.querySelectorAll("img");
                parsedItems.forEach((it, i) => {
                    if (it.coverFija) return;
                    const nextSrc = state.historyCoverCache.get(it.key) || CARATULA_DEFAULT;
                    if (imgs[i] && imgs[i].getAttribute("src") !== nextSrc) {
                        imgs[i].src = nextSrc;
                    }
                });
            }).catch(() => {});
        };
        new MutationObserver(render).observe(raw, { childList: true, characterData: true, subtree: true });
        setTimeout(render, 1200);
    }

    // PARRILLA (HORA VET)
    function renderSchedule(dayIndex) {
        const box = $("schedule-container");
        if (!box) return;
        const { day: vetDay, nowMin } = getVetNow();
        const list = PARRILLA_RADIOFE418.filter(p => p.dia === dayIndex).sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));
        if (!list.length) {
            box.innerHTML = `<div class="h-28 flex items-center justify-center text-xs font-bold uppercase text-zinc-400">Sin programas asignados</div>`;
            return;
        }
        box.innerHTML = list.map(p => {
            const live = vetDay === dayIndex && nowMin >= toMin(p.horaInicio) && nowMin < toMin(p.horaFin);
            const wa = `https://wa.me/${WA_CABINA}?text=${encodeURIComponent(`Hola! Estoy en sintonía de ${p.nombre}`)}`;
            const yt = p.youtube ? `<a href="${safeUrl(p.youtube)}" target="_blank" rel="noopener noreferrer" class="w-8 h-8 flex items-center justify-center rounded-full bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white transition-colors"><i class="fa-brands fa-youtube text-xs"></i></a>` : "";
            return `
                <div class="p-2.5 rounded-2xl border ${live ? "bg-brand-neonPink/10 border-brand-neonPink" : "bg-zinc-100/50 dark:bg-zinc-800/40 border-transparent"} flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                        <img src="${escapeHtml(p.img || CARATULA_DEFAULT)}" alt="${escapeHtml(p.nombre)}" class="w-11 h-11 rounded-xl object-cover shrink-0" loading="lazy" onerror="this.src='${CARATULA_DEFAULT}'">
                        <div class="min-w-0">
                            <div class="text-[10px] font-mono text-zinc-500">${fmt12(p.horaInicio)} - ${fmt12(p.horaFin)} ${live ? '<span class="ml-1 px-1.5 py-0.5 rounded bg-brand-neonPink text-white text-[8px] font-black">AL AIRE</span>' : ""}</div>
                            <div class="text-xs sm:text-sm font-bold truncate">${escapeHtml(p.nombre)}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">${yt}<a href="${safeUrl(wa)}" target="_blank" rel="noopener noreferrer" class="w-8 h-8 flex items-center justify-center rounded-full bg-green-600/10 text-green-500 hover:bg-green-600 hover:text-white transition-colors"><i class="fa-brands fa-whatsapp text-xs"></i></a></div>
                </div>`;
        }).join("");
    }

    function syncLiveProgram() {
        const anterior = state.programaEnVivo;
        const actual = getProgramaActivoVET();
        state.programaEnVivo = actual;

        if (actual) {
            aplicarProgramaEnVivoUI(actual);
            if (!anterior || anterior.nombre !== actual.nombre) {
                setCoverUI(actual.img || CARATULA_DEFAULT);
                adaptPaletteFromUrl(actual.img || CARATULA_DEFAULT);
            }
        } else if (anterior) {
            state.ultimaCancion = "";
            pollSonicPanel();
        }
    }

    // ALIADOS
    function renderAliados() {
        const grid = $("aliados-grid");
        if ($("btn-pedir-info")) $("btn-pedir-info").href = `https://wa.me/${WA_CABINA}?text=${encodeURIComponent("Hola, quiero información para anunciar mi marca en Radio FE 4:18.")}`;
        if (!grid) return;
        grid.innerHTML = ALIADOS.map(a => {
            const hasUrl = Boolean(a.enlace);
            const ctaUrl = hasUrl ? safeUrl(a.enlace) : `https://wa.me/${WA_CABINA}?text=${encodeURIComponent("Hola, quiero reservar un espacio publicitario en Radio FE 4:18.")}`;
            return `
                <a href="${ctaUrl}" target="_blank" rel="noopener noreferrer" class="group flex flex-col p-2.5 bg-zinc-100/60 dark:bg-zinc-800/40 rounded-2xl hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-all">
                    <img src="${escapeHtml(a.imagen)}" alt="${escapeHtml(a.nombre)}" class="w-full h-24 object-cover rounded-xl mb-2" loading="lazy" onerror="this.src='${CARATULA_DEFAULT}'">
                    <h5 class="font-bold text-xs truncate">${escapeHtml(a.nombre)}</h5>
                    <span class="text-[10px] font-black uppercase text-brand-neon mt-0.5">${hasUrl ? "Visitar →" : "Cotizar →"}</span>
                </a>`;
        }).join("");
    }

    // ROTADOR
    function initRotator() {
        const el = $("dynamic-message"), link = $("dynamic-link");
        if (!el || !link) return;
        const items = [
            { text: "📲 ¡ÚNETE A NUESTRO CANAL DE WHATSAPP!", href: "https://whatsapp.com/channel/0029VbDlCzrC6ZvqHt1Yzd0Q", action: null },
            { text: "❤️ ¡APOYA EL MINISTERIO DE RADIO FE 4:18!", href: "#donate", action: () => $("donate-btn")?.click() },
            { text: "🚀 ¡COMPARTE LA SEÑAL CON TUS AMIGOS!", href: "#share", action: () => $("share-btn")?.click() }
        ];
        let i = 0;
        const tick = () => {
            el.classList.add("opacity-0");
            setTimeout(() => {
                const cur = items[i++ % items.length];
                el.textContent = cur.text;
                link.href = cur.href;
                link.onclick = cur.action ? (e) => { e.preventDefault(); cur.action(); } : null;
                if (!cur.action) link.target = "_blank";
                el.classList.remove("opacity-0");
            }, 300);
        };
        tick();
        setInterval(tick, 6000);
    }

    // NOTICIAS SANITIZADAS Y TICKERS
    async function loadNotas() {
        const box = $("contenedor-noticia"), ticker = $("rss-ticker");
        try {
            let items = [];
            const catRes = await fetch(`${WP_API}/categories?slug=lanzamientos`);
            if (catRes.ok) {
                const catId = (await catRes.json())?.[0]?.id;
                if (catId) {
                    const postsRes = await fetch(`${WP_API}/posts?categories=${catId}&per_page=8&_embed=1`);
                    if (postsRes.ok) {
                        items = (await postsRes.json()).map(p => ({
                            title: (p.title?.rendered || "Sin título").replace(/<[^>]*>/g, ""),
                            link: safeUrl(p.link),
                            img: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url || ""
                        }));
                    }
                }
            }
            if (box && items.length) {
                box.innerHTML = items.slice(0, 4).map(p => {
                    const img = p.img ? `https://wsrv.nl/?url=${encodeURIComponent(p.img)}` : "";
                    return `
                        <article class="group p-3 rounded-2xl bg-zinc-100/60 dark:bg-zinc-800/40 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors">
                            ${img ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="block overflow-hidden rounded-xl mb-2.5 aspect-video"><img src="${escapeHtml(img)}" alt="" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy"></a>` : ""}
                            <h4 class="font-bold text-sm leading-snug group-hover:text-brand-neonPink transition-colors"><a href="${p.link}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.title)}</a></h4>
                        </article>`;
                }).join("");
            }
            if (ticker && items.length) {
                const html = items.map(p => `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold hover:text-brand-neon whitespace-nowrap">${escapeHtml(p.title)} <span class="mx-3 text-zinc-400">✦</span></a>`).join("");
                ticker.innerHTML = html + html;
            }
        } catch (_) {
            if (box) box.innerHTML = `<div class="text-xs text-zinc-500 text-center py-4">Lanzamientos no disponibles en este momento.</div>`;
        }
    }

    async function loadMusica2026Ticker() {
        const ticker = $("ticker-content");
        if (!ticker) return;
        const fallback = [
            { source: "Altar7", title: "Novedades 2026", link: "https://altar7.com/" },
            { source: "ZonaVertical", title: "Lanzamientos 2026", link: "https://zonavertical.com/" },
            { source: "Reactivoz", title: "Estrenos 2026", link: "https://reactivoz.com/" },
            { source: "HeavenTurn", title: "Música 2026", link: "https://heaventurn.com/" }
        ];
        const paint = (items) => {
            const list = items?.length ? items : fallback;
            const chunk = list.map(it => `<a href="${safeUrl(it.link)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 whitespace-nowrap hover:text-brand-neon transition-colors"><i class="fa-solid fa-music text-[11px] text-brand-neonPink"></i><span class="text-brand-neonPink font-extrabold">${escapeHtml(it.source)}:</span> <span>${escapeHtml(it.title)}</span></a>`).join("");
            ticker.innerHTML = chunk + chunk;
        };
        try {
            const res = await fetch("/api/musica2026", { cache: "no-store" });
            if (!res.ok) throw new Error("HTTP");
            paint((await res.json()).items);
        } catch (_) { paint(fallback); }
    }

    // FORMULARIOS
    function initForms() {
        const form = $("whatsapp-contact-form");
        let sb = null;
        try {
            if (window.supabase) {
                sb = window.supabase.createClient(
                    "https://uwqsmleddwtoxqlbadka.supabase.co",
                    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV3cXNtbGVkZHd0b3hxbGJhZGthIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwODY1MjcsImV4cCI6MjA5NjY2MjUyN30.DNHIx60lyoqwW1NNb7XZYSAwrhJQT8pSS2JujkbS6a8"
                );
            }
        } catch (_) {}

        form?.addEventListener("submit", (e) => {
            e.preventDefault();
            const type = document.querySelector('input[name="msg_type"]:checked')?.value || "saludo";
            const name = $("form-name").value.trim() || "Anónimo";
            const message = $("form-message").value.trim();
            if (sb) sb.rpc("incrementar_contador", { row_id: type }).catch(() => {});
            const text = `📻 *RADIO FE 4:18*\n📌 *${type.toUpperCase()}*\n👤 *${name}*\n\n"${message}"`;
            $("success-message")?.classList.remove("hidden");
            window.open(`https://wa.me/${WA_CABINA}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
            form.reset();
            setTimeout(() => $("success-message")?.classList.add("hidden"), 2500);
        });

        $("demo-submit-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const artist = $("demo-artist")?.value.trim() || "";
            const track = $("demo-track")?.value.trim() || "";
            const link = $("demo-link")?.value.trim() || "";
            const text = `🎵 *DEMO / PROPUESTA MUSICAL - RADIO FE 4:18*\n🎤 *Artista/Banda:* ${artist}\n💿 *Tema/Género:* ${track}\n🔗 *Enlace:* ${link}`;
            window.open(`https://wa.me/${WA_CABINA}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
            e.target.reset();
        });
    }

    // PWA
    function initPWA() {
        const modal = $("install-modal");
        window.addEventListener("beforeinstallprompt", (e) => {
            e.preventDefault();
            state.deferredPrompt = e;
            if (modal && localStorage.getItem("pwa-rejected") !== "true") {
                modal.classList.remove("hidden"); modal.classList.add("flex");
            }
        });
        $("cancel-install")?.addEventListener("click", () => {
            localStorage.setItem("pwa-rejected", "true");
            modal?.classList.add("hidden"); modal?.classList.remove("flex");
        });
        $("confirm-install")?.addEventListener("click", async () => {
            if (!state.deferredPrompt) return;
            state.deferredPrompt.prompt();
            await state.deferredPrompt.userChoice.catch(() => {});
            state.deferredPrompt = null;
            modal?.classList.add("hidden"); modal?.classList.remove("flex");
        });
        if ("serviceWorker" in navigator) {
            window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
        }
    }

    // SLEEP TIMER & RECONEXIÓN
    function initSignalAndSleep() {
        const statusEl = $("signal-status"), dot = $("signal-dot"), reconBtn = $("reconnect-btn");
        const countdownEl = $("sleep-countdown"), cancelBtn = $("sleep-cancel");
        let retryTimer = null, retries = 0, sleepInterval = null, sleepEndAt = 0;

        const setSignal = (label, colorClass, showRetry = false) => {
            if (statusEl) statusEl.textContent = label;
            if (dot) dot.className = `h-2 w-2 rounded-full ${colorClass}`;
            if (reconBtn) reconBtn.classList.toggle("hidden", !showRetry);
        };
        const reconnectStream = () => {
            if (!audio || state.userPaused) return;
            clearTimeout(retryTimer);
            setSignal("Reconectando", "bg-amber-400 animate-pulse", false);
            audio.src = state.currentStreamUrl;
            audio.play().catch(() => scheduleRetry());
        };
        const scheduleRetry = () => {
            if (state.userPaused) return;
            if (!navigator.onLine) return setSignal("Sin red", "bg-red-500", true);
            retries = Math.min(retries + 1, 5);
            setSignal("Reconectando", "bg-amber-400 animate-pulse", true);
            clearTimeout(retryTimer);
            retryTimer = setTimeout(reconnectStream, retries * 2500);
        };

        if (audio) {
            audio.addEventListener("waiting", () => setSignal("Conectando", "bg-amber-400 animate-pulse", false));
            audio.addEventListener("playing", () => { retries = 0; setPlayIcon(true); setSignal("Al Aire", "bg-emerald-500 animate-pulse", false); });
            audio.addEventListener("pause", () => { setPlayIcon(false); setSignal("Pausado", "bg-zinc-400", false); });
            audio.addEventListener("error", scheduleRetry);
            audio.addEventListener("stalled", scheduleRetry);
        }
        window.addEventListener("online", reconnectStream);
        window.addEventListener("offline", () => setSignal("Sin red", "bg-red-500", true));
        reconBtn?.addEventListener("click", () => { retries = 0; state.userPaused = false; reconnectStream(); });

        const stopSleep = () => {
            clearInterval(sleepInterval); sleepInterval = null; sleepEndAt = 0;
            if (countdownEl) countdownEl.textContent = "";
            cancelBtn?.classList.add("hidden");
            document.querySelectorAll(".sleep-btn").forEach(b => b.classList.remove("ring-2", "ring-brand-neonPink"));
        };
        document.querySelectorAll(".sleep-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const mins = Number(btn.dataset.sleep || 0);
                if (!mins) return;
                stopSleep();
                btn.classList.add("ring-2", "ring-brand-neonPink");
                cancelBtn?.classList.remove("hidden");
                sleepEndAt = Date.now() + mins * 60 * 1000;
                const tick = () => {
                    const left = Math.max(0, Math.floor((sleepEndAt - Date.now()) / 1000));
                    if (left <= 0) { state.userPaused = true; audio?.pause(); stopSleep(); return; }
                    if (countdownEl) countdownEl.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
                };
                tick();
                sleepInterval = setInterval(tick, 1000);
            });
        });
        cancelBtn?.addEventListener("click", stopSleep);
    }

    // GLOBALES ORACIÓN
    window.enviarOracionWhatsapp = (horaBloque) => {
        window.open(`https://wa.me/${WA_CABINA}?text=${encodeURIComponent(`¡Hola Radio FE 4:18! Me uno al Plan de Oración 6-3-9 (${horaBloque}). Sintonizo en vivo: ${RADIO_URL}`)}`, "_blank", "noopener,noreferrer");
    };
    window.descargarRecordatorio = (hora, titulo) => {
        const d = new Date();
        const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
        const hh = String(hora).padStart(2, "0");
        const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RadioFE418//PlanOracion//ES", "BEGIN:VEVENT", `SUMMARY:🙏 ${titulo} - Radio FE 4:18`, `DTSTART;TZID=America/Caracas:${ymd}T${hh}0000`, `DTEND;TZID=America/Caracas:${ymd}T${hh}1500`, "RRULE:FREQ=DAILY", "BEGIN:VALARM", "TRIGGER:-PT0M", "ACTION:DISPLAY", "DESCRIPTION:Hora de orar", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
        a.download = `alarma_oracion_${hora}.ics`;
        a.click();
        showToast("Recordatorio descargado");
    };

    // INIT
    document.addEventListener("DOMContentLoaded", () => {
        updateThemeUI(document.documentElement.classList.contains("dark"));
        setCoverUI(CARATULA_DEFAULT);

        $("theme-toggle")?.addEventListener("click", () => updateThemeUI(!document.documentElement.classList.contains("dark")));

        const sharePayload = async (customText) => {
            try {
                if (navigator.share) await navigator.share({ title: "Radio FE 4:18", text: customText, url: RADIO_URL });
                else { await navigator.clipboard.writeText(`${customText} ${RADIO_URL}`); showToast("¡Enlace copiado!"); }
            } catch (_) {}
        };

        $("share-btn")?.addEventListener("click", () =>
            sharePayload("¡Estoy escuchando Radio FE 4:18 desde Barinas, Venezuela! Sonando por todo lo alto.")
        );

        $("share-track-btn")?.addEventListener("click", () => {
            const title = $("sonic_title")?.textContent || "Radio FE 4:18";
            const artist = $("sonic_artist")?.textContent || "En Vivo";
            sharePayload(`Estoy escuchando "${title}" - ${artist} en Radio FE 4:18.`);
        });

        $("donate-btn")?.addEventListener("click", () => { $("donate-modal")?.classList.remove("hidden"); $("donate-modal")?.classList.add("flex"); });
        $("close-donate")?.addEventListener("click", () => { $("donate-modal")?.classList.add("hidden"); $("donate-modal")?.classList.remove("flex"); });
        if ($("footer-year")) $("footer-year").textContent = String(new Date().getFullYear());

        const volSlider = $("volume-slider");
        if (audio && volSlider) {
            audio.volume = Number(volSlider.value);
            state.lastVolume = audio.volume || 0.8;
            updateVolumeUI(audio.volume);
        }
        $("play-btn")?.addEventListener("click", togglePlayback);
        $("hero-play-btn")?.addEventListener("click", togglePlayback);
        volSlider?.addEventListener("input", (e) => {
            const v = Number(e.target.value);
            if (audio) { audio.volume = v; audio.muted = v === 0; }
            if (v > 0) state.lastVolume = v;
            updateVolumeUI(v);
        });
        $("mute-btn")?.addEventListener("click", () => {
            if (!audio || !volSlider) return;
            if (audio.volume > 0) {
                state.lastVolume = audio.volume;
                audio.volume = 0;
                volSlider.value = "0";
            } else {
                const restore = state.lastVolume || 0.8;
                audio.volume = restore;
                volSlider.value = String(restore);
            }
            updateVolumeUI(audio.volume);
        });

        const tabs = $("tabs-container"), dias = ["DO", "LU", "MA", "MI", "JU", "VI", "SA"], today = getVetNow().day;
        if (tabs) {
            tabs.className = "flex sm:grid sm:grid-cols-7 items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar px-1 py-1";
            const applyTabClasses = (btn, active) => {
                btn.setAttribute("aria-selected", String(active));
                btn.className = `px-3.5 sm:px-2 py-1.5 text-xs font-extrabold rounded-full transition-all shrink-0 sm:shrink sm:w-full text-center snap-start ${
                    active
                        ? "bg-brand-neon text-black shadow-sm"
                        : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700"
                }`;
            };

            dias.forEach((lbl, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.setAttribute("role", "tab");
                btn.textContent = lbl;
                applyTabClasses(btn, idx === today);
                btn.onclick = () => {
                    [...tabs.children].forEach((b, i) => applyTabClasses(b, i === idx));
                    renderSchedule(idx);
                };
                tabs.appendChild(btn);
            });
        }

        loadMusica2026Ticker();
        setInterval(loadMusica2026Ticker, 30 * 60 * 1000);
        renderSchedule(today);
        renderAliados();
        syncLiveProgram();
        initProgramTitleLock();
        setInterval(syncLiveProgram, 15000);
        pollSonicPanel();
        setInterval(pollSonicPanel, 15000);
        document.addEventListener("visibilitychange", () => { if (!document.hidden) pollSonicPanel(); });

        initHistoryObserver();
        initRotator();
        initForms();
        initPWA();
        initSignalAndSleep();
        loadNotas();
        drawVisualizer();

        // Intentar autoplay al abrir
        tryAutoPlay();
    });
})();
