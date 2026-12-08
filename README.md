<div align="center">
  <img src="./assets/banner.svg" width="100%" alt="Siyas K C banner"/>
</div>

<div align="center">
  <a href="https://siyas.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-siyas.vercel.app-0F172A?style=for-the-badge&labelColor=0F172A&logo=vercel&logoColor=22D3EE" alt="Live demo"/></a>
  <img src="https://img.shields.io/badge/Stack-HTML_·_CSS_·_JavaScript-0F172A?style=for-the-badge&labelColor=0F172A&logo=html5&logoColor=22D3EE" alt="Tech stack"/>
  <a href="./assets/docs/Muhammed_Siyas_KC_Resume.pdf"><img src="https://img.shields.io/badge/Resume-PDF-0F172A?style=for-the-badge&labelColor=0F172A&logo=adobeacrobatreader&logoColor=22D3EE" alt="Resume"/></a>
</div>

<img align="right" src="./assets/readme-hero.svg" width="300" alt="Minimal monochrome ID badge hanging from a lanyard with cyan accents"/>

Hey, I'm **Muhammed Siyas K C**, a **Network Security Engineer & SOC Analyst** from **Kerala, India**.
This repo is my portfolio site: a single-page, scroll-through story with a lanyard ID card, a flagship project stage, and my work, credentials and contact details in one place.

<br clear="all"/>

---

<h2 align="center">Features</h2>

- **Now:** Junior Network Security Engineer at InfosecInfra LLP
- **Studied:** M.Sc. Cyber Security & Digital Forensics
- **Focus:** Network security · SOC ops · VAPT · security audits
- **Proof of work:** four featured projects, each one linked below

<h2 align="center">Architecture</h2>

A visitor hits the host, which sets strict security headers, and gets a dependency-free static page that presents selected works and credentials.

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#0f172a','primaryTextColor':'#e5e7eb','primaryBorderColor':'#22d3ee','secondaryColor':'#0f172a','tertiaryColor':'#0b1220','lineColor':'#64748b','edgeLabelBackground':'#0b1220','clusterBkg':'#0b1220','clusterBorder':'#1f2937','fontFamily':'monospace'}}}%%
flowchart TB
    V["Visitor"] --> H["Security headers<br/>CSP · HSTS · X-Frame-Options"]
    V --> U["Static UI<br/>HTML · CSS · JavaScript"]
    H --> U
    U --> W["Selected works<br/>four featured projects"]
    U --> C["Credentials<br/>resume · certifications · contact"]
    classDef core fill:#0f172a,stroke:#22d3ee,stroke-width:2px,color:#e5e7eb;
    classDef edge fill:#0b1220,stroke:#334155,stroke-width:1.5px,color:#cbd5e1;
    class H,U core;
    class V,W,C edge;
```

Headers are defined in `vercel.json` for production and `server.js` for the local preview server. The site is plain static HTML, CSS and JavaScript, with no framework or build step.

---

<br/>

<h2 align="center">Results / Specs</h2>

## Featured Projects

| # | Project | What it is | Stack |
|---|---|---|---|
| 01 | [**NetGit**](https://github.com/siyaskc/NetGit) | 360° network security advisor and diagnostics dashboard with live watch mode, multi-PC comparison and Nmap / Wireshark connectors | `Python` `Nmap` `Wireshark` |
| 02 | [**Enterprise Redundant Network Lab**](https://github.com/siyaskc/enterprise-redundant-network-lab) | Dual-ISP network with HA firewalls, redundant switches and VLAN 10/20/30 segmentation | `Cisco` `Fortinet` `Sophos` |
| 03 | [**MQTT Splunk SIEM Security**](https://github.com/siyaskc/mqtt-splunk-siem-security) | Mosquitto MQTT broker logs flowing into Splunk with SPL threat-detection rules and alerting | `Splunk` `Mosquitto` `SPL` |
| 04 | [**SentinelAI**](https://github.com/siyaskc/sentinelai-nids-dashboard) | M.Sc. dissertation: multi-model NIDS on NSL-KDD with five ML/DL models, a FastAPI backend and a React/Vite dashboard | `FastAPI` `React` `XGBoost` |

## Tech Stack

**Security & Networking**

![Fortinet](https://img.shields.io/badge/Fortinet-EE3124?style=for-the-badge&logo=fortinet&logoColor=white)
![Cisco](https://img.shields.io/badge/Cisco-1BA0D7?style=for-the-badge&logo=cisco&logoColor=white)
![Sophos](https://img.shields.io/badge/Sophos-0072C6?style=for-the-badge)
![Splunk](https://img.shields.io/badge/Splunk-000000?style=for-the-badge&logo=splunk&logoColor=white)
![Wazuh](https://img.shields.io/badge/Wazuh-3EBEF0?style=for-the-badge&logo=wazuh&logoColor=white)
![Wireshark](https://img.shields.io/badge/Wireshark-1679A7?style=for-the-badge&logo=wireshark&logoColor=white)
![Nmap](https://img.shields.io/badge/Nmap-4682B4?style=for-the-badge)
![Nessus](https://img.shields.io/badge/Nessus-00C1DE?style=for-the-badge)
![Burp Suite](https://img.shields.io/badge/Burp_Suite-FF6633?style=for-the-badge&logo=burpsuite&logoColor=white)
![OWASP ZAP](https://img.shields.io/badge/OWASP_ZAP-00549E?style=for-the-badge&logo=owasp&logoColor=white)

**Languages**

![Python](https://img.shields.io/badge/Python-7B2FF7?style=for-the-badge&logo=python&logoColor=white)
![Bash](https://img.shields.io/badge/Bash-FF2E97?style=for-the-badge&logo=gnubash&logoColor=white)
![PowerShell](https://img.shields.io/badge/PowerShell-5391FE?style=for-the-badge&logo=powershell&logoColor=white)
![Java](https://img.shields.io/badge/Java-C77DFF?style=for-the-badge&logo=openjdk&logoColor=14052e)
![C](https://img.shields.io/badge/C-A8B9CC?style=for-the-badge&logo=c&logoColor=14052e)

**This site is built with**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

---

## Security Headers

The site ships with locked-down headers on both Vercel (`vercel.json`) and the local preview server (`server.js`):

| Header | Why |
|---|---|
| `Content-Security-Policy` | Only same-origin scripts, plus Google Fonts for type |
| `Strict-Transport-Security` | HTTPS only, preload-ready (Vercel config) |
| `X-Frame-Options: DENY` | Nobody iframes this site |
| `X-Content-Type-Options: nosniff` | No MIME guessing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | Camera, microphone, geolocation, payment and USB all switched off |
| `Cross-Origin-*-Policy` | Same-origin opener and resource policies |

The local server also refuses non-GET requests, path traversal, dotfiles, and `server.js` / `vercel.json` themselves.

<br/>

<h2 align="center">Setup & Usage</h2>

## Run It Locally

No build step, no dependencies. Just Node.

```bash
git clone https://github.com/siyaskc/myportfolio.git
cd myportfolio
node server.js
```

Then open the address it prints (default `http://localhost:4175`; if that port is busy it tries the next one up). Set a custom port with `PORT=3000 node server.js`.

**Deploy:** push to GitHub and import the repo in Vercel. `vercel.json` already turns on clean URLs and the security headers.

## Project Structure

```text
myportfolio/
├── index.html            # the whole single-page site
├── css/                  # styles, studio and portfolio themes, vendor
├── js/                   # main.js (interactions) and plugins.js
├── images/               # profile, project covers, icons, LinkedIn QR
├── assets/
│   ├── docs/             # resume PDF
│   └── readme-hero.svg   # README illustration
├── server.js             # hardened local preview server
├── vercel.json           # clean URLs + security headers
└── site.webmanifest      # PWA metadata + icons
```

## Connect

[![GitHub](https://img.shields.io/badge/GitHub-siyaskc-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/siyaskc)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-siyasanalyst-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/siyasanalyst/)
[![TryHackMe](https://img.shields.io/badge/TryHackMe-S1Y44S-212C42?style=for-the-badge&logo=tryhackme&logoColor=white)](https://tryhackme.com/p/S1Y44S)
[![Website](https://img.shields.io/badge/Website-kyzor.online-FF2E97?style=for-the-badge&logo=googlechrome&logoColor=white)](https://kyzor.online)
