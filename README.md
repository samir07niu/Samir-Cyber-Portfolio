# Samir Raja - Cyber Portfolio

> Personal portfolio of **Samir Raja** — Cyber Security & OSINT Tool Developer. A 3D, animation-heavy single-page site showcasing who he is, what he builds, and where he's worked.

![Portfolio Preview](https://github.com/user-attachments/assets/3c4557e7-6392-4928-b8a9-7b2476ef4edd)

## What's inside

- **Landing** - 3D character scene (React Three Fiber + Three.js) with GSAP-driven camera and character timelines
- **About** - short bio of Samir: BCA Cyber Security student (NIU), building OSINT and forensics tools
- **What I Do** - Cyber Security and Automation & Dev skill blocks (tools: Kali Linux, Nmap, Burp Suite, Wireshark, Python, Flask, FastAPI)
- **Tech Stack** - visual stack section
- **Career** - experience timeline (X Cyber Squad, CareerCounselor, UP Police Amroha cyber cell internship, Cybethix)
- **Work** - featured projects: NetWatch OSINT Suite, Shafiyabad Portal (Panther.OS), Project Ghost-Calc, Net-Admin v1.2, Payload-Recon
- **Contact** - GitHub, email, LinkedIn, X, Instagram links
- Custom cursor, loading screen, smooth scrolling (Lenis), Vercel Analytics

## Tech stack (from `package.json`)

| Layer | Tech |
|---|---|
| UI | React 18 + TypeScript |
| Build | Vite 5 (`tsc -b && vite build`) |
| 3D | Three.js via React Three Fiber, drei, postprocessing, cannon + rapier physics |
| Animation | GSAP 3 (timelines drive the 3D scene and scroll effects) |
| UX | Lenis smooth scroll, react-fast-marquee, react-icons |
| Lint | ESLint 9 with TypeScript support |

## Run it locally

```bash
npm install
npm run dev      # dev server (host exposed)
npm run build    # type-check + production build
npm run preview  # preview the build
npm run lint     # eslint
```

> Note: this project uses GSAP. If you run into anything referencing GSAP Club plugins, install them from the official docs: https://gsap.com/docs/v3/Installation/

## License

Open source under the [MIT License](LICENSE).
