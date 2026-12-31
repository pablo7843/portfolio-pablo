<div align="center">
[English](README.md) · **Español**

<a href="https://pcliment.is-a.dev/es/"><img src=".github/banner.svg" alt="Una terminal en pixel art ejecuta neofetch para pcliment.is-a.dev" width="100%"></a>

# PC//SEC · La guarida de Pablo Climent

**Mi portfolio, contado como la guarida de un hacker en pixel art.**
Se explora, se juega y se puede auditar.

**[Entrar en la web](https://pcliment.is-a.dev/es/)** · [In English](https://pcliment.is-a.dev/en/) · [Sonsacarle la contraseña a una IA](https://pcliment.is-a.dev/es/guardian/)

</div>

<a href="https://pcliment.is-a.dev/es/"><img src=".github/portada.webp" alt="Portada: la guarida vista en sección, de noche. El encapuchado teclea y cada objeto lleva a una parte de la web" width="100%"></a>

Cada objeto de la guarida abre una sección: el tablón lleva a los proyectos, el rack a los conocimientos, el archivador a la trayectoria. Los dibujos de las escenas no son imágenes: los pinta el código, píxel a píxel.

## Qué hay dentro

| <img src=".github/proyectos.webp" alt="Una fila de disquetes precintados y las fichas de los proyectos con su carátula"> | <img src=".github/arcade.webp" alt="Sala recreativa con cinco máquinas y un marcador"> |
|---|---|
| **Proyectos clasificados.** Un disquete por proyecto. Pide acceso y la ficha se desclasifica. | **Sala arcade.** Cuatro minijuegos, un muro de grafitis y un jefe final que hay que despertar. |
| <img src=".github/auditoria.webp" alt="Una cámara acorazada abierta junto a la lista de comprobaciones superadas"> | <img src=".github/guardian.webp" alt="Chat en pixel art con Pulpi, un pulpo que guarda una contraseña"> |
| **Auditoría en vivo.** Tu navegador comprueba nueve protecciones de la web. Si pasan todas, se abre la cámara. | **Engaña al guardián.** Una IA guarda una contraseña y tienes cinco niveles para sacársela. |

También hay una terminal que funciona, un mapa con lo que cualquier web sabe de ti al abrirla, los certificados, un CV que sale de una impresora matricial y un formulario de contacto.

## Cosas que probar

- **Pulsa `º`** en cualquier sitio para abrir la terminal, y escribe `help`.
- **`ctf`** empieza un reto de cinco niveles con diploma. Las pistas están repartidas por la web; el código de este repositorio te lo destripa.
- **`clima noche`**, `lluvia` o `halloween` cambian el cielo. Sin tocar nada, va con la hora y la fecha de tu ordenador.
- **`modo gameboy`** cambia el monitor. También hay `verde` y `ambar`.
- **`cat`** llama a un gato que persigue el ratón.
- **Tira de la lámpara** para pasar del modo oscuro al claro.
- **Busca los ocho malware escondidos.** Son parte de los diez logros.

## Proyectos

Primero los tres principales y luego de más a menos complejo, como en la web:

| Proyecto | Qué es | Hecho con |
|---|---|---|
| [QRiatura](https://github.com/pablo7843/qriatura) | Lector de QR que convierte cada código en una criatura y avisa si muerde | Flutter, Android |
| [Star Wars Nexus](https://github.com/pablo7843/StarWarsNexus) | App para explorar el universo Star Wars, también sin conexión | Kotlin, Android |
| [Vigía](https://github.com/pablo7843/vigia) | Lee los logs de tu servidor y te dice si te han entrado | Rust, SQLite, Docker |
| [Byte Heist](https://github.com/pablo7843/byte-heist) | Juego en pixel art donde robas un programa por dentro ([demo](https://pablo7843.github.io/byte-heist/)) | Rust, WebAssembly, C, TypeScript |
| [Pixelator](https://github.com/pablo7843/pixelator) | Cuarto oscuro que revela tus fotos en pixel art ([demo](https://pablo7843.github.io/pixelator/)) | Blood, WebAssembly, JavaScript |
| [Oficina viva](https://github.com/pablo7843/oficina-viva) | Oficina en pixel art que reacciona a tu código | Rust, Tauri |
| [Shrtn.io](https://github.com/pablo7843/shrtn.io) | Acortador de URL con usuarios y estadísticas | Python, FastAPI |
| [Bot Discord](https://github.com/pablo7843/discord-bot) | Recordatorios que entienden fechas en español e inglés | Python, Supabase, Docker |
| [SecDash](https://github.com/pablo7843/SecDash) | Consulta la reputación de IP, dominios, URL y archivos | Node.js, Docker |
| [Code Security Reviewer](https://github.com/pablo7843/code-security-reviewer) | Busca vulnerabilidades siguiendo el dato, en el navegador ([demo](https://pablo7843.github.io/code-security-reviewer/)) | JavaScript, React, Python |
| [HarmoniQ](https://github.com/pablo7843/HarmoniQ) | Gramola en pixel art con los éxitos de cada país, vinilos y cintas para regalar ([demo](https://harmoni-q.vercel.app)) | React, TypeScript, Vite |
| [Engaña al guardián](https://pcliment.is-a.dev/es/guardian/) | El juego de la IA; su código está en este repositorio | Astro, TypeScript, Groq |

## Cómo está hecho

| Parte | Con qué |
|---|---|
| Web | [Astro 7](https://astro.build) y TypeScript, en español e inglés |
| Dibujos y juegos | Canvas 2D, sin librerías |
| Estilos | CSS y [Tailwind CSS 4](https://tailwindcss.com) |
| Correo | [Resend](https://resend.com) |
| Datos | Redis de [Upstash](https://upstash.com), por HTTP |
| IA del guardián | [Groq](https://groq.com), o cualquier servicio compatible con la API de OpenAI |
| Alojamiento | [Vercel](https://vercel.com) |

- **Un motor propio para todas las escenas.** Cada una se dibuja en un lienzo pequeño que se amplía sin perder nitidez, a 30 imágenes por segundo. Lo que no se ve en pantalla no se dibuja.
- **Los objetos son enlaces y botones de verdad**, colocados encima del dibujo. También se llega a ellos con el teclado.
- **Si pides menos movimiento** en tu sistema, las escenas se quedan quietas y solo se mueven los juegos.
- **Las reglas de los juegos están separadas del dibujo**, y unas pruebas comprueban, por ejemplo, que HUIDA.EXE siempre se puede superar y que al jefe final se le puede ganar.

## Seguridad y privacidad

- **Cabeceras de seguridad** en [`vercel.json`](vercel.json): CSP, HSTS y permisos cerrados. La auditoría las revisa delante de ti.
- **Sin cookies.** Los logros y las marcas se guardan solo en tu navegador.
- **Rutas trampa.** `/admin`, `/.env` y otras siete no llevan a nada: cuentan a los curiosos, sin guardar su IP.
- **El muro se modera.** Ningún grafiti sale hasta que lo apruebo desde un enlace firmado que me llega por correo.
- **Límites de uso** en el formulario, el muro y el guardián. En estos dos últimos, la IP se guarda cifrada y caduca.
- **La clave de la IA no sale del servidor**, y desde el nivel 3 se revisa cada respuesta antes de enviarla.

¿Has encontrado un fallo? Avísame por el [formulario](https://pcliment.is-a.dev/es/#contact).

## Ponerlo en marcha

Necesitas [Node.js 24](https://nodejs.org). No hace falta ninguna clave para verlo funcionar.

```bash
git clone https://github.com/pablo7843/portfolio-pablo.git
cd portfolio-pablo
npm install
npm run dev
```

Abre <http://localhost:4321>.

En tu ordenador, el muro guarda los dibujos en memoria y escribe en la consola el enlace para aprobarlos, y el guardián da respuestas fijas. La auditoría no llega a nueve de nueve, porque las cabeceras las pone Vercel.

Para pasar las comprobaciones de los juegos, el CTF y el guardián:

```bash
node --test "src/**/*.check.ts"
```

### Variables de entorno

Todas son opcionales. En local van en un archivo `.env.local`, que git ignora.

| Variable | Para qué sirve | Si falta |
|---|---|---|
| `RESEND_API_KEY` | Enviar correos y firmar los enlaces del muro | El formulario no envía. En Vercel, el muro y el guardián se cierran |
| `CONTACT_EMAIL` | Dirección que recibe los mensajes y los grafitis | No llega ningún correo |
| `KV_REST_API_URL` y `KV_REST_API_TOKEN` | Base de datos | En Vercel se cierran el muro, el guardián y el contador de las trampas |
| `GUARD_AI_KEY` | Clave de Groq para el guardián | En Vercel, el guardián se cierra |
| `GUARD_AI_URL` y `GUARD_AI_MODEL` | Usar otro servicio de IA | Usa Groq |

### Publicarlo en Vercel

1. Importa el repositorio en [Vercel](https://vercel.com/new).
2. En **Storage**, crea una base **Upstash for Redis** y conéctala: añade sola sus variables.
3. Añade las demás variables en **Settings → Environment Variables**.
4. Despliega. Las páginas se generan al compilar; solo `/api`, `/muro` y las rutas trampa se ejecutan en el servidor.

## Dónde está cada cosa

```
src/
├── components/       una sección o pieza de la web por archivo
├── i18n/ui.ts        todos los textos, en español e inglés
├── lib/              base de datos, reglas del guardián y rutas trampa
├── pages/
│   ├── [lang]/       portada y guardián
│   ├── api/          formulario, muro, trampas y guardián
│   └── muro.astro    aprobar grafitis
├── scripts/
│   ├── ctf.ts        el reto (con spoilers, igual que levels.ts)
│   └── pixel/        motor, dibujos y juegos: una escena por archivo
└── styles/
public/               CV, certificados, iconos e imágenes para compartir
```

Para añadir un proyecto: su ficha va en `Trabajos.astro`, los textos en `ui.ts` y la carátula en `scripts/pixel/cover.ts`. Los destacados tienen además página propia: textos en `lib/proyectos.ts`, capturas en `public/proyectos/` y sus URL en `public/sitemap.xml`.

## Licencia

El repositorio no tiene licencia abierta: contiene mi CV, mis fotos y mis certificados. Puedes leer el código y aprender de él; si quieres reutilizar algo, escríbeme por el [formulario](https://pcliment.is-a.dev/es/#contact).

La letra de los títulos deriva de Press Start 2P, con [licencia OFL](src/assets/fonts/pcsec-head-OFL.txt). La del resto es [VT323](https://fonts.google.com/specimen/VT323).
