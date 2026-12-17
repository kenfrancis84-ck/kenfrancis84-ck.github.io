(() => {
  const toggle = document.getElementById('musicToggle');
  const present = document.getElementById('openGift');
  const replay = document.getElementById('replay');
  let musicOn = true;
  let opened = false;
  let audio = null;
  function stopMusic() {
    if (audio) { const old = audio; audio = null; old.close().catch(() => {}); }
  }
  function playMusic() {
    if (!musicOn) return;
    stopMusic();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) { toggle.textContent = 'Music unavailable'; toggle.disabled = true; return; }
    try {
      audio = new AudioContext();
      const ctx = audio;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const master = ctx.createGain();
      master.gain.value = .21;
      master.connect(ctx.destination);
      const song = [
        [67,.3],[67,.3],[69,.6],[67,.6],[72,.6],[71,1.2],
        [67,.3],[67,.3],[69,.6],[67,.6],[74,.6],[72,1.2],
        [67,.3],[67,.3],[79,.6],[76,.6],[72,.6],[71,.6],[69,1.2],
        [77,.3],[77,.3],[76,.6],[72,.6],[74,.6],[72,1.5]
      ];
      let at = ctx.currentTime + .35;
      for (const [midi, duration] of song) {
        const osc = ctx.createOscillator();
        const envelope = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
        envelope.gain.setValueAtTime(.0001, at);
        envelope.gain.exponentialRampToValueAtTime(.7, at + .025);
        envelope.gain.exponentialRampToValueAtTime(.0001, at + duration * .9);
        osc.connect(envelope); envelope.connect(master);
        osc.start(at); osc.stop(at + duration); at += duration;
      }
    } catch (_) { stopMusic(); toggle.textContent = 'Music unavailable'; toggle.disabled = true; }
  }
  present.addEventListener('click', () => { opened = true; playMusic(); });
  replay.addEventListener('click', () => { opened = false; stopMusic(); });
  toggle.addEventListener('click', () => {
    musicOn = !musicOn;
    toggle.setAttribute('aria-pressed', String(musicOn));
    toggle.textContent = musicOn ? 'Music on' : 'Music off';
    if (!musicOn) stopMusic(); else if (opened) playMusic();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopMusic(); });
})();
