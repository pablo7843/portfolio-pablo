// Fechas especiales según el calendario de quien visita la web.
export type Party = 'xmas' | 'halloween' | 'newyear' | '';
export function partyOn(d: Date): Party { const k = (d.getMonth() + 1) * 100 + d.getDate(); return k === 1231 || k === 101 ? 'newyear' : k >= 1208 || k <= 106 ? 'xmas' : k >= 1025 && k <= 1101 ? 'halloween' : ''; }
