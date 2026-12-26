// Módulo de bloqueo de metadatos durante programas en vivo (Hora Venezuela: America/Caracas)
const LIVE_SCHEDULE_VET = [
  // Programas en vivo / bloques especiales (ajustar días y horas según parrilla cargada en app.js)
  {
    days: [1, 2, 3, 4, 5],
    start: '12:00',
    end: '13:00',
    title: 'Conexión 4:18',
    subtitle: 'En Vivo • Eliaquin Marín',
    cover: 'img/caratula.png'
  },
  {
    days: [1, 2, 3, 4, 5],
    start: '18:00',
    end: '19:00',
    title: 'Lazos de Vida',
    subtitle: 'En Vivo • Eliaquin y Damiana Meza',
    cover: 'img/caratula.png'
  },
  {
    days: [3],
    start: '20:00',
    end: '21:00',
    title: 'Entrevistas 4:18',
    subtitle: 'En Vivo • Radio FE 4:18',
    cover: 'img/caratula.png'
  },
  {
    days: [1, 2, 3, 4, 5, 6, 0],
    start: '06:00',
    end: '06:15',
    title: 'Plan de Oración 6-3-9',
    subtitle: 'Pastores y Líderes • 1 Tes. 5:17',
    cover: 'img/caratula.png'
  },
  {
    days: [1, 2, 3, 4, 5, 6, 0],
    start: '15:00',
    end: '15:15',
    title: 'Plan de Oración 6-3-9',
    subtitle: 'Nuestra Nación, Venezuela • 1 Tes. 5:17',
    cover: 'img/caratula.png'
  },
  {
    days: [1, 2, 3, 4, 5, 6, 0],
    start: '21:00',
    end: '21:15',
    title: 'Plan de Oración 6-3-9',
    subtitle: 'Las Familias • 1 Tes. 5:17',
    cover: 'img/caratula.png'
  }
];

function getVenezuelaMinutes() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Caracas',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(new Date());

  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = dayMap[parts.find((p) => p.type === 'weekday')?.value] ?? 0;
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  return { day, minutes: hour * 60 + minute };
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function getActiveLiveProgram() {
  const { day, minutes } = getVenezuelaMinutes();
  return LIVE_SCHEDULE_VET.find((prog) => {
    const start = toMinutes(prog.start);
    const end = toMinutes(prog.end);
    const dayOk = !Array.isArray(prog.days) || prog.days.includes(day);
    if (!dayOk) return false;
    return end >= start ? minutes >= start && minutes < end : minutes >= start || minutes < end;
  }) || null;
}

let activeLiveProgramKey = null;
let titleObserver = null;

function setTextIfChanged(id, val) {
  const el = document.getElementById(id);
  if (el && el.textContent !== val) el.textContent = val;
}

function startTitleObserver(titleText) {
  const target = document.getElementById('sonic_title');
  if (!target || titleObserver) return;

  titleObserver = new MutationObserver(() => {
    if (window.__RADIO_LIVE_LOCK__ && target.textContent !== titleText) {
      target.textContent = titleText;
    }
  });
  titleObserver.observe(target, { childList: true, characterData: true, subtree: true });
}

function stopTitleObserver() {
  if (titleObserver) {
    titleObserver.disconnect();
    titleObserver = null;
  }
}

function applyLiveProgramLock() {
  const prog = getActiveLiveProgram();
  const nextKey = prog ? `${prog.title}|${prog.start}|${prog.end}` : null;
  const wasLocked = activeLiveProgramKey !== null;
  activeLiveProgramKey = nextKey;

  window.__RADIO_LIVE_LOCK__ = Boolean(prog);

  if (!prog) {
    stopTitleObserver();
    if (wasLocked && typeof window.syncRadioMetadata === 'function') {
      window.syncRadioMetadata();
    }
    return;
  }

  const subtitle = prog.subtitle || 'Programa en Vivo';
  setTextIfChanged('sonic_title', prog.title);
  setTextIfChanged('dock-title', prog.title);
  setTextIfChanged('sonic_artist', subtitle);
  setTextIfChanged('dock-artist', subtitle);

  if (prog.cover) {
    ['track-cover', 'dock-cover'].forEach((id) => {
      const img = document.getElementById(id);
      if (img && !img.src.endsWith(prog.cover)) img.src = prog.cover;
    });
  }

  if ('mediaSession' in navigator && navigator.mediaSession.metadata) {
    navigator.mediaSession.metadata.title = prog.title;
    navigator.mediaSession.metadata.artist = subtitle;
  }

  startTitleObserver(prog.title);
}

document.addEventListener('DOMContentLoaded', () => {
  applyLiveProgramLock();
  setInterval(applyLiveProgramLock, 30000);
});
