// Sonido de 8 bits con osciladores del navegador, sin archivos. Apagado hasta que se pulse el altavoz.
let ac: AudioContext | undefined, on = false;
try { on = localStorage.getItem('sfx') === '1'; } catch { /* sin almacenamiento */ }
// Cada efecto es una lista de [frecuencia, segundos]
const S: Record<string, [number, number][]> = {
  blip: [[880, .03]], lamp: [[320, .03], [520, .05]], coin: [[988, .07], [1319, .22]], jump: [[330, .04], [440, .04], [587, .06]], zap: [[1200, .03], [700, .03], [300, .05]],
  bad: [[200, .1], [150, .14]], hit: [[160, .06], [110, .08], [70, .16]], alarm: [[620, .14], [440, .14], [620, .14], [440, .14]], happy: [[523, .08], [659, .08], [784, .14]],
  meow: [[620, .07], [840, .1], [560, .16]], purr: [[70, .06], [55, .06], [70, .06], [55, .06], [70, .06], [55, .08]], dot: [[1700, .012]],
  win: [[523, .09], [659, .09], [784, .09], [1047, .1], [784, .07], [1047, .28]],
};
export const sfxOn = () => on;
export function sfx(name: string) {
  if (!on || !navigator.userActivation?.hasBeenActive) return; // el navegador no deja sonar sin un gesto previo
  const c = ac ??= new AudioContext();
  const play = () => {
    let t = c.currentTime;
    for (const [f, d] of S[name]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(.045, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d); t += d * .9; }
  };
  if (c.state === 'running') play(); else void c.resume().then(play);
}
export function toggleSfx() { on = !on; try { localStorage.setItem('sfx', on ? '1' : '0'); } catch { /* sin almacenamiento */ } sfx('coin'); return on; }
