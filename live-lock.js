function getActiveLiveProgram() {
  if (typeof window.getProgramaActivoVET === 'function') {
    const p = window.getProgramaActivoVET();
    if (!p) return null;
    return {
      title: p.nombre,
      subtitle: `Con ${p.dj}`,
      cover: p.img || 'img/caratula.png',
      start: p.horaInicio,
      end: p.horaFin
    };
  }
  return null;
}

window.getActiveLiveProgram = getActiveLiveProgram;
