# Muhammed Siyas K C

**Network Security Engineer & SOC Analyst** · Kerala, India

Focused on enterprise network security, firewall and VLAN segmentation, SIEM operations, vulnerability assessment and penetration testing (VAPT), compliance audits, and security automation tooling.

- **Portfolio:** [siyas.vercel.app](https://siyas.vercel.app/)
- **Resume:** [Muhammed_Siyas_KC_Resume.pdf](assets/docs/Muhammed_Siyas_KC_Resume.pdf)
- **GitHub:** [github.com/siyaskc](https://github.com/siyaskc)
- **LinkedIn:** [linkedin.com/in/siyasanalyst](https://www.linkedin.com/in/siyasanalyst/)
- **TryHackMe:** [tryhackme.com/p/S1Y44S](https://tryhackme.com/p/S1Y44S)
- **Contact:** [siyaskc@proton.me](mailto:siyaskc@proton.me)

---

## Core Cybersecurity Capabilities

| Domain | Technologies & Focus Areas |
| :--- | :--- |
| **Network Security** | Fortinet, Cisco, Sophos, Firewall Management, VLAN Configuration, Network Segmentation, Network Troubleshooting, Proxy Analysis, MFA |
| **SOC & Monitoring** | Splunk, Wazuh, SIEM Operations, Threat Detection, Log Analysis, Log Correlation, Compliance Monitoring |
| **Security & VAPT Tools** | Nmap, Nessus, Burp Suite, Wireshark, OWASP ZAP, VAPT, Malware Analysis, DPDP Assessments, ICS/SCADA Exposure |
| **Scripting & Languages** | Python, Bash, PowerShell, Java, C |

---

## Featured Projects

### 01 · NetGit (`v5+`)
Cross-platform desktop network diagnostic and security advisor tool engineered for structured triage across enterprise and endpoint environments. Combines Layer 1–7 diagnostics, live watch mode, multi-PC configuration and state comparison, and telemetry connectors for Nmap and Wireshark.
- **Repository:** [github.com/siyaskc/NetGit](https://github.com/siyaskc/NetGit)
- **Downloads & Releases:** [net-git.pages.dev](https://net-git.pages.dev/)

### 02 · Enterprise Redundant Network Lab
High-availability enterprise network architecture designed for resiliency and segmented access control. Incorporates dual ISP uplinks (`ISP-1` / `ISP-2`), redundant edge routers, HA firewall pairs, distribution and access switching tiers, and isolated `VLAN 10 / 20 / 30` security zones.
- **Repository:** [github.com/siyaskc/enterprise-redundant-network-lab](https://github.com/siyaskc/enterprise-redundant-network-lab)

### 03 · MQTT Splunk SIEM Security
Real-time IoT security telemetry and monitoring pipeline ingesting Mosquitto MQTT Publisher, Subscriber, and Broker logs into Splunk SIEM, paired with SPL threat-detection correlation rules and alerting.
- **Repository:** [github.com/siyaskc/mqtt-splunk-siem-security](https://github.com/siyaskc/mqtt-splunk-siem-security)

### 04 · SentinelAI
Multi-model Network Intrusion Detection System (M.Sc. dissertation project) pairing NSL-KDD preprocessing with five ML/DL classifiers (Logistic Regression, Random Forest, XGBoost, MLP, and Feature Transformer), an Ensemble & Confidence Engine, and a FastAPI inference service.
- **Repository:** [github.com/siyaskc/sentinelai-nids-dashboard](https://github.com/siyaskc/sentinelai-nids-dashboard)

---

## Experience & Research

- **Junior Network Security Engineer — InfosecInfra LLP** (`Oct 2026 – Present`)  
  Implemented VLAN segmentation, firewall policies, and MFA; supported network security hardening, DPDP compliance assessments, VAPT, and security audits across healthcare, academic, and corporate environments.
- **Cyber Security Research Intern — Center for Cyber Security Studies & Research** (`Sep 2024 – Dec 2024`)  
  Executed web and network VAPT (remediating 10+ identified vulnerabilities), static and dynamic malware analysis covering ransomware encryption and C2 behavior, Wazuh endpoint log correlation, and ICS/SCADA security workflows.
- **Research Publication — AdComSys 2026 (Springer Proceedings, June 2026)**  
  *Sensor-Efficient Smartphone HAR under Heterogeneous IMU Conditions: Exhaustive Channel Pruning and Window-Length Analysis* — Author / Researcher, Department of Computer Science, Aligarh Muslim University.

---

## Certifications & Education

| Credential / Program | Issuer / Institution | Date | Verification / ID |
| :--- | :--- | :--- | :--- |
| **Fortinet NSE 3 Certified** | Fortinet | Dec 2026 | [Verify Badge](https://www.credly.com/badges/1e20e0a0-f040-4804-bd0d-0f2422a9840e/public_url) |
| **Google Network Security** | Google | Oct 2026 | [`TD7AXIXTKOGS`](https://www.coursera.org/account/accomplishments/specialization/certificate/TD7AXIXTKOGS) |
| **Certified IT Infrastructure & Cyber SOC Analyst** | RedTeam Hacker Academy | Feb 2025 | `RTXSTU185306037` |
| **Certified SOC Analyst v1 (CSA)** | EC-Council | Mar 2024 | [`ECC6325789104`](https://aspen.eccouncil.org/VerifyBadge?type=certification&a=aRaK/L6zNDxgEA8D3NcNBcLqtSoMotXPJf6Hnx2YyS4=) |
| **M.Sc. in Cyber Security & Digital Forensics** | Aligarh Muslim University | Aug 2024 – Jul 2026 | Postgraduate Program |
| **B.Sc. in Mathematics and Physics** | University of Calicut | Jun 2020 – Aug 2023 | Undergraduate Program |

---

## Security Hardening & Repository Controls

This portfolio is built as a static web application with zero server-side databases, zero exposed API keys or secrets, and explicit browser and deployment hardening:

- **Strict HTTP Security Headers ([vercel.json](vercel.json)):**
  - `Content-Security-Policy`: Enforces `default-src 'self'`, `script-src 'self'` (no `'unsafe-inline'`), `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `manifest-src 'self'`, and `upgrade-insecure-requests`, restricting external fonts solely to Google Fonts origins.
  - Transport & isolation headers: `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-*-Policy`.
- **Client-Side Safety ([js/main.js](js/main.js)):** External URL allowlist validation (`http:` / `https:`), relative asset sanitization, safe DOM node rendering (`textContent` / attribute setters without HTML injection), and `rel="noopener noreferrer"` across external links.
- **Deployment Surface Minimization ([.vercelignore](.vercelignore)):** Excludes non-runtime files (`README.md`, `server.js`, `.gitignore`, `.vercelignore`) from production static hosting on Vercel.

---

## Local Verification

Requires [Node.js](https://nodejs.org/). The repository includes a hardened zero-dependency local verification server (`server.js`) that mirrors production security headers and blocks dotfiles, `.md` documentation, configuration files (`server.js`, `vercel.json`), path traversal, and non-`GET`/`HEAD` requests.

```bash
# Run syntax checks
node --check js/main.js
node --check server.js

# Start local verification server (default: http://localhost:4175)
node server.js
```

Set `PORT=<number>` to bind to an alternate localhost port (`127.0.0.1`).

---

## Repository Structure

```text
├── index.html                          # Main portfolio document
├── css/
│   └── studio.css                      # Application stylesheet
├── js/
│   └── main.js                         # Client-side state and interaction logic
├── assets/
│   └── docs/
│       └── Muhammed_Siyas_KC_Resume.pdf
├── images/
│   ├── linkedin-qr.png
│   ├── siyas-profile.jpg
│   └── works/
│       ├── enterprise-network-lab.jpg
│       ├── mqtt-splunk-siem.png
│       ├── netgit-preview.png
│       └── sentinel-ai.jpg
├── site.webmanifest                    # Web app manifest and icon configuration
├── favicon.ico / *.png                 # Site icons across platforms
├── vercel.json                         # Production HTTP security header policy
├── .vercelignore                       # Deployment exclusion rules
└── server.js                           # Local verification static server
```
