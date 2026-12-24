<div align="center">
<a href="https://pcliment.is-a.dev/"><img src=".github/banner.svg" alt="portfolio-pablo: una terminal pixel-art ejecutando neofetch para pcliment.is-a.dev" width="100%"></a>
</div>

# Pablo Climent — Portfolio

Portfolio personal desarrollado con **Astro 7** y desplegado en **Vercel**. Diseño con estética terminal/hacker, soporte bilingüe (ES/EN) y formulario de contacto funcional.

---

## Características

- **Modo oscuro / claro** con persistencia en `localStorage`
- **Internacionalización (i18n)** — Español e Inglés (`/es/`, `/en/`)
- **Terminal interactiva** con sistema de ficheros simulado, historial de comandos y autocompletado con `Tab`
- **Animaciones** con AOS (Animate On Scroll) y efecto typewriter en el héroe
- **Escenas en pixel art** dibujadas por código en `<canvas>`, sin imágenes ni librerías: guarida, rack, disquetes, archivador, mapa, cámara acorazada, pesca, persecución, sellado de certificados y celda del 404
- **Rastreo del visitante** y **auditoría de seguridad en vivo** con datos reales, calculados en el navegador
- **Proyectos** con carátulas pixeladas y ficha que se desclasifica
- **Intro animada**: el encapuchado se cuela en el sistema (una vez por sesión, se puede saltar)
- **Sala arcade** con cuatro minijuegos en la misma pantalla: **FIREWALL.EXE** (bloquear malware), **HUIDA.EXE** (escapar de la policía), **PHISHING.EXE** (correo real o estafa) y **VÓLEY.EXE** (partido contra un robot)
- **Jefe final**: despierta con los diez logros (o con `sudo jefe`) y, al ganarle, el encapuchado viste de oro en toda la web
- **Historia al bajar**: cinco viñetas entre secciones que avanzan con el scroll
- **Modo hacker**: código Konami (↑↑↓↓←→←→BA) o `modo verde|ambar|gameboy|normal`
- **Gato** que sigue al ratón, se deja acariciar y se sienta en el teclado de la terminal (`cat` / `cat fuera`)
- **CV en impresora matricial**, con el PDF descargable en todo momento
- **Fechas especiales**: Halloween, Navidad y Nochevieja (`clima halloween|navidad|nochevieja`)
- **Ocho malware escondidos** por la web
- **Diez logros** guardados en el navegador y **sonido de 8 bits** (apagado por defecto), sin archivos de audio
- **CTF de cinco niveles** (`ctf` en la terminal) con diploma descargable: Base64, César, análisis de un registro, honeypot y un mensaje cifrado con AES-GCM
- **Honeypot**: rutas trampa (`/admin`, `/wp-login.php`, `/.env`…; lista en `src/lib/traps.ts`) con contador de visitas, sin guardar IP
- **Muro de grafitis**: dibujos de 24×24 que solo se publican cuando los apruebas desde el enlace firmado que llega por email
- **Guarida según la hora** del visitante: amanecer, día, atardecer, noche y lluvia (`clima` en la terminal)
- **Imagen para compartir** en pixel art (`public/og-es.png` y `og-en.png`)
- **Formulario de contacto** con envío real via Resend, rate limiting, honeypot y sanitización de inputs
- **Diseño responsive** adaptado a móvil, tablet y escritorio

---

## Stack

| Capa | Tecnología |
|---|---|
| Framework | [Astro 7](https://astro.build) — output `hybrid` |
| Pixel art | Canvas 2D nativo |
| Estilos | [Tailwind CSS 4](https://tailwindcss.com) |
| Email | [Resend](https://resend.com) |
| Hosting | [Vercel](https://vercel.com) |
| Tipografías | VT323 y PC Sec Head (Press Start 2P con las tildes redibujadas, licencia OFL) |

---

## Secciones

1. **Portada** — Guarida en sección: cada objeto lleva a una sección
2. **Expediente** — Bio, redes sociales y descarga del CV
3. **Terminal interactiva** — `help`, `neofetch`, `nmap`, `goto`, `trace`, `audit`, `play`… (tecla `º` para abrirla)
4. **Conocimientos** — Rack con 5 categorías: Frontend, Backend, .NET/Microsoft, Infraestructura, Seguridad
5. **Proyectos** — Disquetes y fichas que se abren y desclasifican con animación pixelada
6. **Trayectoria** — Archivador con experiencia y formación
7. **Rastreo** — Mapa con la ruta de la visita y tiempos reales de carga
8. **Auditoría** — 9 comprobaciones de seguridad contra el propio servidor, y el honeypot
9. **Sala arcade** — FIREWALL.EXE, HUIDA.EXE, PHISHING.EXE, VÓLEY.EXE y el jefe final en la misma pantalla, y tus marcas
10. **Muro de grafitis**
11. **Certificados** y **Contacto**

---

## Proyectos incluidos

| Proyecto | Stack | Estado |
|---|---|---|
| [Star Wars Nexus](https://github.com/pablo7843/StarWarsNexus) | Kotlin | ✅ Publicado |
| [Qr-Shield](https://github.com/pablo7843/qr_shield) | Flutter, Supabase | ✅ Publicado |
| [HarmoniQ](https://github.com/pablo7843/HarmoniQ) | React, Supabase | ✅ Publicado |
| [Oficina viva](https://github.com/pablo7843/oficina-viva) | Rust, Tauri | ✅ Publicado |
| [Vigía](https://github.com/pablo7843/vigia) | Rust, SQLite, Docker | ✅ Publicado |
| HarmoniQ v2 | React, Supabase | 🚧 En desarrollo |

---

## Instalación local

```bash
# 1. Clonar el repositorio
git clone https://github.com/pablo7843/portfolio-pablo.git
cd portfolio-pablo

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus valores

# 4. Arrancar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:4321](http://localhost:4321) en el navegador.

---

## Variables de entorno

Crea un archivo `.env.local` en la raíz con:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL=tu@email.com
```

| Variable | Descripción |
|---|---|
| `RESEND_API_KEY` | API key de [Resend](https://resend.com) para el envío de emails |
| `CONTACT_EMAIL` | Dirección donde recibirás los mensajes del formulario y los grafitis por aprobar |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Base Redis del contador y del muro. Las crea Vercel sola al añadir la base |

En local no hace falta base de datos: todo queda en memoria y el enlace de aprobación sale por la consola. En Vercel, sin base de datos, el contador no aparece y el muro se queda cerrado; el resto funciona igual.

> En producción, añade estas variables en **Vercel → Settings → Environment Variables**.

---

## Comandos

| Comando | Acción |
|---|---|
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Build de producción en `./dist/` |
| `npm run preview` | Preview del build en local |
| `node src/scripts/pixel/firewall.check.ts` | Comprueba las reglas de FIREWALL.EXE |
| `node src/scripts/pixel/runner.check.ts` | Comprueba que HUIDA.EXE siempre se puede superar |
| `node src/scripts/pixel/extras.check.ts` | Comprueba que el jefe se puede ganar, los correos de PHISHING.EXE y las fechas especiales |
| `node src/scripts/pixel/volley.check.ts` | Juega partidos de VÓLEY.EXE para comprobar que son ganables y terminan |
| `node src/scripts/ctf.check.ts` | Resuelve los cinco niveles desde sus pistas y comprueba que el mensaje no lleva ningún correo |

---

## Despliegue en Vercel

El proyecto está configurado con `@astrojs/vercel` en modo `hybrid`: las páginas se generan de forma estática y las rutas dinámicas (`/api/*`, `/muro` y las trampas del honeypot) se despliegan como funciones serverless.

Para desplegar tu propia instancia:

1. Conecta el repositorio en [vercel.com](https://vercel.com)
2. Añade `RESEND_API_KEY` y `CONTACT_EMAIL` en las variables de entorno del proyecto
3. En **Storage**, crea una base **Upstash for Redis** (plan gratuito) y conéctala al proyecto
4. Despliega — Vercel detecta Astro automáticamente

---

## Estructura del proyecto

```
/
├── public/               # Assets estáticos (CV, fotos, favicon)
├── src/
│   ├── components/       # Componentes Astro (Header, Footer, ContactForm…)
│   ├── i18n/             # Traducciones ES/EN
│   ├── layouts/          # Layout principal
│   ├── lib/              # Base de datos (db), honeypot (trap, traps) y formato de los grafitis (tag)
│   ├── pages/
│   │   ├── [lang]/       # Rutas dinámicas /es/ y /en/
│   │   └── api/
│   │       ├── contact.ts  # Formulario
│   │       ├── trap.ts     # Contador del honeypot
│   │       └── wall.ts     # Muro: ver, enviar y aprobar
│   ├── scripts/pixel/    # Motor (engine), pincel (kit), sprites y una escena por archivo
│   └── styles/           # CSS global y estilos del terminal
├── astro.config.mjs
└── package.json
```
