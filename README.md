<div align="center">

```
 ██████╗██╗   ██╗██████╗ ███████╗██████╗      ██████╗ ███████╗
██╔════╝╚██╗ ██╔╝██╔══██╗██╔════╝██╔══██╗    ██╔═████╗╚════██║
██║      ╚████╔╝ ██████╔╝█████╗  ██████╔╝    ██║██╔██║    ██╔╝
██║       ╚██╔╝  ██╔══██╗██╔══╝  ██╔══██╗    ████╔╝██║   ██╔╝
╚██████╗   ██║   ██████╔╝███████╗██║  ██║    ╚██████╔╝   ██║
 ╚═════╝   ╚═╝   ╚═════╝ ╚══════╝╚═╝  ╚═╝     ╚═════╝    ╚═╝

              P O R T F O L I O . E X E
```

### `> not a template. a 3D operating picture of who I am.`

The personal portfolio of **Samir Raja (CYBER07)** - Cyber Crime Investigator & Offensive Security Researcher.
A 3D, animation-heavy single-page site: a real-time character scene, GSAP-driven timelines,
and the work, career and weapons of a security operator - rendered in the browser.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=for-the-badge&logo=greensock&logoColor=black)

![Portfolio Preview](https://github.com/user-attachments/assets/3c4557e7-6392-4928-b8a9-7b2476ef4edd)

</div>

---

## `$ whoami`

```console
$ ./portfolio --identify
> Samir Raja - BCA Cyber Security, Noida International University.
> I build OSINT and digital-forensics tools, and I train with the people
> who hunt cyber criminals for a living. This site is the interactive
> version of that story - scroll it, don't just read it.
```

---

## `$ ls ./sections`

| Section | What's inside |
|---|---|
| **Landing** | A full 3D character scene (React Three Fiber + Three.js) - GSAP timelines drive the camera and the character as you arrive. |
| **About** | The short version of the operator: security student, tool builder, LEA collaborator. |
| **What I Do** | Two arsenals - Cyber Security (Kali Linux, Nmap, Burp Suite, Wireshark) and Automation & Dev (Python, Flask, FastAPI). |
| **Tech Stack** | The stack, shown visually - not a boring logo wall. |
| **Career** | Timeline: X Cyber Squad - CareerCounselor - UP Police, Amroha Cyber Cell (internship) - Cybethix. |
| **Work** | Featured builds: NetWatch OSINT Suite, Shafiyabad Portal (Panther.OS), Project Ghost-Calc, Net-Admin v1.2, Payload-Recon. |
| **Contact** | GitHub, email, LinkedIn, X, Instagram - one click each. |

Wrapped in a custom cursor, a loading screen, Lenis smooth scrolling and Vercel Analytics - because a security portfolio should *feel* like entering a system, not opening a document.

---

## `$ cat stack.json`

```json
{
  "ui":        "React 18 + TypeScript",
  "build":     "Vite 5  (tsc -b && vite build)",
  "3d":        "Three.js via React Three Fiber + drei + postprocessing, cannon & rapier physics",
  "animation": "GSAP 3 - timelines drive the 3D scene and the scroll effects",
  "ux":        "Lenis smooth scroll · react-fast-marquee · react-icons",
  "lint":      "ESLint 9 with TypeScript support"
}
```

Every entry above is read from this repo's own `package.json` - no decoration, no borrowed stack.

---

## `$ ./run_it_locally.sh`

```bash
npm install
npm run dev       # dev server (host exposed)
npm run build     # type-check + production build
npm run preview   # preview the production build
npm run lint      # eslint
```

> **One honest note on GSAP:** a few animations lean on GSAP Club plugins in trial form. Trial plugins cannot be self-hosted - for a full production deployment, plug in your own GSAP Club membership and follow the [official installation docs](https://gsap.com/docs/v3/Installation/). Everything else in this repo runs exactly as-is.

---

## `$ ./author --verify`

**Samir Raja (CYBER07)** - Cyber Crime Investigator & Offensive Security Researcher
Founder, CyberHiveX Technologies - building India's autonomous AI defense ecosystem.
More systems: [Cyber-Sentry-Hub](https://github.com/samir07niu/Cyber-Sentry-Hub) - [CCC Training Manual](https://github.com/samir07niu/ccc-training-manual) - [CCC Study Notes](https://github.com/samir07niu/ccc-study-notes)

Licensed under the [MIT License](LICENSE).

<div align="center">

`> you scrolled this far. the terminal likes you.`

</div>
