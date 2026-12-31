<div align="center">

**English** · [Español](README.es.md)

<a href="https://pcliment.is-a.dev/en/"><img src=".github/banner.svg" alt="A pixel art terminal runs neofetch for pcliment.is-a.dev" width="100%"></a>

# PC//SEC · Pablo Climent's hideout

**My portfolio, told as a hacker's hideout in pixel art.**
You can explore it, play it and audit it.

**[Enter the website](https://pcliment.is-a.dev/en/)** · [En español](https://pcliment.is-a.dev/es/) · [Talk a password out of an AI](https://pcliment.is-a.dev/en/guardian/)

</div>

<a href="https://pcliment.is-a.dev/en/"><img src=".github/portada.webp" alt="Cover: a cutaway view of the hideout at night. The hooded figure types, and every object leads to a part of the website" width="100%"></a>

Every object in the hideout opens a section: the board leads to the projects, the rack to the skills, the filing cabinet to the career. The scenes are not images: code paints them, pixel by pixel.

## What is inside

| <img src=".github/proyectos.webp" alt="A row of sealed floppy disks and the project files with their covers"> | <img src=".github/arcade.webp" alt="Arcade with five machines and a scoreboard"> |
|---|---|
| **Classified projects.** One floppy disk per project. Request access and the file is declassified. | **Arcade.** Four minigames, a graffiti wall and a final boss that has to be woken up. |
| <img src=".github/auditoria.webp" alt="An open vault next to the list of passed checks"> | <img src=".github/guardian.webp" alt="Pixel art chat with Pulpi, an octopus that guards a password"> |
| **Live audit.** Your browser checks nine protections of the website. If they all pass, the vault opens. | **Fool the guardian.** An AI guards a password and you have five levels to get it out. |

There is also a working terminal, a map of what any website knows about you when you open it, the certificates, a CV that comes out of a dot matrix printer and a contact form.

## Things to try

- **Press `º`** anywhere to open the terminal, and type `help`.
- **`ctf`** starts a five-level challenge with a diploma. The clues are scattered around the website; the code in this repository spoils it.
- **`weather night`**, `rain` or `halloween` change the sky. Left alone, it follows your computer's time and date.
- **`mode gameboy`** changes the monitor. There are also `green` and `amber`.
- **`cat`** calls a cat that chases the mouse.
- **Pull the lamp** to go from dark mode to light mode.
- **Find the eight hidden pieces of malware.** They are part of the ten achievements.

## Projects

The three main ones first, then from most to least complex, as on the website:

| Project | What it is | Made with |
|---|---|---|
| [QRiatura](https://github.com/pablo7843/qriatura) | QR reader that turns each code into a creature and warns you if it bites | Flutter, Android |
| [Star Wars Nexus](https://github.com/pablo7843/StarWarsNexus) | App to explore the Star Wars universe, offline too | Kotlin, Android |
| [Vigía](https://github.com/pablo7843/vigia) | Reads your server's logs and tells you if anyone has got in | Rust, SQLite, Docker |
| [Byte Heist](https://github.com/pablo7843/byte-heist) | Pixel art game where you rob a program from the inside ([demo](https://pablo7843.github.io/byte-heist/)) | Rust, WebAssembly, C, TypeScript |
| [Pixelator](https://github.com/pablo7843/pixelator) | Darkroom that develops your photos into pixel art ([demo](https://pablo7843.github.io/pixelator/)) | Blood, WebAssembly, JavaScript |
| [Oficina viva](https://github.com/pablo7843/oficina-viva) | Pixel art office that reacts to your code | Rust, Tauri |
| [Shrtn.io](https://github.com/pablo7843/shrtn.io) | URL shortener with accounts and statistics | Python, FastAPI |
| [Discord bot](https://github.com/pablo7843/discord-bot) | Reminders that understand dates in English and Spanish | Python, Supabase, Docker |
| [SecDash](https://github.com/pablo7843/SecDash) | Checks the reputation of IPs, domains, URLs and files | Node.js, Docker |
| [Code Security Reviewer](https://github.com/pablo7843/code-security-reviewer) | Finds vulnerabilities by following the data, in the browser ([demo](https://pablo7843.github.io/code-security-reviewer/)) | JavaScript, React, Python |
| [HarmoniQ](https://github.com/pablo7843/HarmoniQ) | Pixel art jukebox with the hits of every country, records and tapes to give away ([demo](https://harmoni-q.vercel.app)) | React, TypeScript, Vite |
| [Fool the guardian](https://pcliment.is-a.dev/en/guardian/) | The AI game; its code is in this repository | Astro, TypeScript, Groq |

## How it is made

| Part | With what |
|---|---|
| Website | [Astro 7](https://astro.build) and TypeScript, in English and Spanish |
| Drawings and games | Canvas 2D, without libraries |
| Styles | CSS and [Tailwind CSS 4](https://tailwindcss.com) |
| Email | [Resend](https://resend.com) |
| Data | [Upstash](https://upstash.com) Redis, over HTTP |
| Guardian's AI | [Groq](https://groq.com), or any service compatible with the OpenAI API |
| Hosting | [Vercel](https://vercel.com) |

- **One custom engine for every scene.** Each one is drawn on a small canvas that is enlarged without losing sharpness, at 30 frames per second. What is off screen is not drawn.
- **The objects are real links and buttons**, placed over the drawing. You can reach them with the keyboard too.
- **If you ask for less motion** on your system, the scenes stay still and only the games move.
- **The rules of the games are separate from the drawing**, and tests check, for example, that ESCAPE.EXE can always be beaten and that the final boss can be defeated.

## Security and privacy

- **Security headers** in [`vercel.json`](vercel.json): CSP, HSTS and locked-down permissions. The audit checks them in front of you.
- **No cookies.** Achievements and scores are stored only in your browser.
- **Trap routes.** `/admin`, `/.env` and seven others lead nowhere: they count snoopers, without storing their IP.
- **The wall is moderated.** No graffiti is shown until I approve it from a signed link that reaches me by email.
- **Usage limits** on the form, the wall and the guardian. In the last two, the IP is stored hashed and expires.
- **The AI key never leaves the server**, and from level 3 every answer is checked before it is sent.

Have you found a bug? Tell me through the [form](https://pcliment.is-a.dev/en/#contact).

## Run it

You need [Node.js 24](https://nodejs.org). No key is needed to see it working.

```bash
git clone https://github.com/pablo7843/portfolio-pablo.git
cd portfolio-pablo
npm install
npm run dev
```

Open <http://localhost:4321>.

On your computer, the wall keeps the drawings in memory and prints the approval link in the console, and the guardian gives fixed answers. The audit does not reach nine out of nine, because Vercel sets the headers.

To run the checks for the games, the CTF and the guardian:

```bash
node --test "src/**/*.check.ts"
```

### Environment variables

All of them are optional. Locally they go in a `.env.local` file, which git ignores.

| Variable | What it is for | If it is missing |
|---|---|---|
| `RESEND_API_KEY` | Send emails and sign the wall's links | The form does not send. On Vercel, the wall and the guardian close |
| `CONTACT_EMAIL` | Address that receives the messages and the graffiti | No email arrives |
| `KV_REST_API_URL` and `KV_REST_API_TOKEN` | Database | On Vercel, the wall, the guardian and the trap counter close |
| `GUARD_AI_KEY` | Groq key for the guardian | On Vercel, the guardian closes |
| `GUARD_AI_URL` and `GUARD_AI_MODEL` | Use another AI service | It uses Groq |

### Deploy it to Vercel

1. Import the repository in [Vercel](https://vercel.com/new).
2. Under **Storage**, create an **Upstash for Redis** database and connect it: it adds its variables by itself.
3. Add the other variables under **Settings → Environment Variables**.
4. Deploy. The pages are generated at build time; only `/api`, `/muro` and the trap routes run on the server.

## Where everything is

```
src/
├── components/       one section or piece of the website per file
├── i18n/ui.ts        most of the texts, in English and Spanish
├── lib/              database, guardian rules and trap routes
├── pages/
│   ├── [lang]/       home page and guardian
│   ├── api/          form, wall, traps and guardian
│   └── muro.astro    approve graffiti
├── scripts/
│   ├── ctf.ts        the challenge (with spoilers, like levels.ts)
│   └── pixel/        engine, drawings and games: one scene per file
└── styles/
public/               CV, certificates, icons and images for sharing
```

To add a project: its file goes in `Trabajos.astro`, the texts in `ui.ts` and the cover in `scripts/pixel/cover.ts`. Featured ones also have their own page: texts in `lib/proyectos.ts`, screenshots in `public/proyectos/` and their URLs in `public/sitemap.xml`.

## License

The repository has no open license: it contains my CV, my photos and my certificates. You can read the code and learn from it; if you want to reuse something, write to me through the [form](https://pcliment.is-a.dev/en/#contact).

The typeface of the headings derives from Press Start 2P, under the [OFL license](src/assets/fonts/pcsec-head-OFL.txt). The rest is [VT323](https://fonts.google.com/specimen/VT323).
