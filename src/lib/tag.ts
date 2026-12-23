// Un grafiti son 24×24 celdas; cada una es un número de color (0 = pared).
export const SIZE = 24, INKS = ['', '#f4fff2', '#ff4057', '#ffe66d', '#2bff6a', '#66ccff', '#a074ff', '#050a07'], MIN = 12;
export const valid = (d: unknown): d is string => typeof d === 'string' && /^[0-7]{576}$/.test(d) && d.replace(/0/g, '').length >= MIN;
