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

    window.RADIO_PARRILLA_VET = PARRILLA_RADIOFE418;
    window.getProgramaActivoVET = getProgramaActivoVET;

function aplicarProgramaEnVivoUI(prog) {
        const titulo = prog.nombre;
        const artista = `Con ${prog.dj}`;
        const cover = prog.img || CARATULA_DEFAULT;

        if ($("sonic_title") && $("sonic_title").textContent !== titulo) $("sonic_title").textContent = titulo;
        if ($("dock-title") && $("dock-title").textContent !== titulo) $("dock-title").textContent = titulo;
        if ($("sonic_artist") && $("sonic_artist").textContent !== artista) $("sonic_artist").textContent = artista;
        if ($("dock-artist") && $("dock-artist").textContent !== artista) $("dock-artist").textContent = artista;

        if ($("track-cover") && !$("track-cover").src.endsWith(cover)) $("track-cover").src = cover;
        if ($("dock-cover") && !$("dock-cover").src.endsWith(cover)) $("dock-cover").src = cover;
        if ($("ambient-background")) $("ambient-background").style.backgroundImage = `url('${cover}')`;

        if ("mediaSession" in navigator && navigator.mediaSession.metadata) {
            navigator.mediaSession.metadata.title = titulo;
            navigator.mediaSession.metadata.artist = artista;
            navigator.mediaSession.metadata.artwork = [{ src: cover, sizes: "512x512", type: "image/png" }];
        }
    }

    function setTrackUI(titulo, artista) {
        const prog = state.programaEnVivo || getProgramaActivoVET();
        if (prog) return aplicarProgramaEnVivoUI(prog);
        if ($("sonic_title")) $("sonic_title").textContent = titulo;
        if ($("sonic_artist")) $("sonic_artist").textContent = artista;
        if ($("dock-title")) $("dock-title").textContent = titulo;
        if ($("dock-artist")) $("dock-artist").textContent = artista;
    }

    function setCoverUI(url, allowFallback = true) {
        const prog = state.programaEnVivo || getProgramaActivoVET();
        const finalUrl = prog ? (prog.img || CARATULA_DEFAULT) : url;
        const probe = new Image();
        probe.onload = () => {
            if ($("track-cover")) $("track-cover").src = finalUrl;
            if ($("dock-cover")) $("dock-cover").src = finalUrl;
            if ($("ambient-background")) $("ambient-background").style.backgroundImage = `url('${finalUrl}')`;
            adaptPaletteFromUrl(finalUrl);
            if ("mediaSession" in navigator) {
                const active = state.programaEnVivo || getProgramaActivoVET();
                navigator.mediaSession.metadata = new MediaMetadata({
                    title: active ? active.nombre : ($("sonic_title")?.textContent || "Radio FE 4:18"),
                    artist: active ? `Con ${active.dj}` : ($("sonic_artist")?.textContent || "Sonando por todo lo alto"),
                    album: "Radio FE 4:18 | Barinas",
                    artwork: [{ src: finalUrl, sizes: "512x512", type: "image/png" }]
                });
            }
        };
        probe.onerror = () => {
            if (allowFallback && finalUrl !== CARATULA_DEFAULT) {
                if ($("track-cover")) $("track-cover").src = CARATULA_DEFAULT;
                if ($("dock-cover")) $("dock-cover").src = CARATULA_DEFAULT;
                if ($("ambient-background")) $("ambient-background").style.backgroundImage = `url('${CARATULA_DEFAULT}')`;
            }
        };
        probe.src = finalUrl;
    }