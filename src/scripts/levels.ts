// CTF por niveles. Las respuestas no están aquí: solo su huella SHA-256 (ver levels en ctf.ts).
const shift = 'MSHN{CLUP_CPKP_CPJP}';
export const LOG = `10:02:11 192.0.2.14    GET  /             200
10:03:40 198.51.100.7  POST /entrar pablo 401
10:03:52 198.51.100.7  POST /entrar pablo 200
10:07:01 203.0.113.99  GET  /robots.txt   200
10:07:05 203.0.113.99  GET  /admin        403
10:09:30 203.0.113.66  POST /entrar root  401
10:09:31 203.0.113.66  POST /entrar root  401
10:09:31 203.0.113.80  GET  /favicon.svg  200
10:09:32 203.0.113.66  POST /entrar root  401
10:09:33 203.0.113.66  POST /entrar root  401
10:09:34 203.0.113.66  POST /entrar root  200
10:09:58 203.0.113.66  GET  /copia.zip    200
10:12:20 192.0.2.14    GET  /contacto     200`;
export const LEVELS = {
  es: [
    ['Disfraz', `Un mensaje interceptado:\n\n  RkxBR3tIT0xBX01VTkRPfQ==\n\nParece cifrado, pero solo está disfrazado: es Base64, y cualquiera le da la vuelta.\nHerramienta: base64 -d <texto>`],
    ['El emperador', `Otro mensaje, del mismo remitente:\n\n  ${shift}\n\nJulio César adelantaba cada letra unas cuantas posiciones. Esta vez no son 13.\nHerramienta: cesar <posiciones> <texto>. Solo hay 25 posibles.`],
    ['El registro', `Alguien ha entrado en el servidor probando contraseñas. El registro está en accesos.log.\n¿Desde qué IP entró?\nHerramientas: cat accesos.log, grep 401 accesos.log`],
    ['La puerta trasera', `robots.txt pide a los buscadores que no miren en ciertos sitios. Es una lista de pistas gratis.\nHay una ruta de administración que no debería estar ahí. Ábrela en el navegador.\nHerramienta: curl /robots.txt`],
    ['Captura la bandera', `Hay un mensaje cifrado de verdad (AES-GCM) en esta web. La clave son cuatro palabras, cada una en un sitio donde miraría un auditor:\n\n  1/4  En el código fuente de la página.\n       curl /es/\n  2/4  Donde se pide a los buscadores que no miren.\n       curl /robots.txt\n  3/4  En un archivo oculto de esta terminal.\n       ls -a\n  4/4  En las cabeceras que envía el servidor.\n       curl -I /\n\nAlgún fragmento va disfrazado: te servirán base64 -d y rot13.\nCuando tengas las cuatro, en orden: flag <las cuatro palabras>`],
  ],
  en: [
    ['Disguise', `An intercepted message:\n\n  RkxBR3tIT0xBX01VTkRPfQ==\n\nIt looks encrypted, but it is only wearing a disguise: Base64, which anyone can reverse.\nTool: base64 -d <text>`],
    ['The emperor', `Another message, same sender:\n\n  ${shift}\n\nJulius Caesar moved every letter forward a few places. This time it is not 13.\nTool: caesar <places> <text>. There are only 25 options.`],
    ['The log', `Someone got into the server by guessing passwords. The log is in accesos.log.\nWhich IP did they get in from?\nTools: cat accesos.log, grep 401 accesos.log`],
    ['The back door', `robots.txt asks search engines not to look in certain places. That makes it a free list of clues.\nThere is an admin path that should not be there. Open it in your browser.\nTool: curl /robots.txt`],
    ['Capture the flag', `There is a properly encrypted message (AES-GCM) on this site. The key is four words (in Spanish), each in a place an auditor would check:\n\n  1/4  In the page source code.\n       curl /en/\n  2/4  Where search engines are asked not to look.\n       curl /robots.txt\n  3/4  In a hidden file in this terminal.\n       ls -a\n  4/4  In the headers the server sends.\n       curl -I /\n\nSome fragments are disguised: base64 -d and rot13 will help.\nOnce you have all four, in order: flag <the four words>`],
  ],
} as const;
export const caesar = (n: number, s: string) => s.replace(/[a-z]/gi, c => { const a = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - a - n % 26 + 26) % 26 + a); });
