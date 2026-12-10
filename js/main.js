/* ===================================================================
 * Studio Portfolio Interactions — 60fps Fluid Motion & 3D ID Card
 * =================================================================== */

(function () {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const PROJECTS = [
        {
            count: "01 / 04",
            badge: "Featured Flagship Project",
            title: "NetGit",
            summary: "Evolved across multiple releases (v5+) as a cross-platform desktop network diagnostic & security advisor tool—featuring Layer 1–7 diagnostics, live watch mode, multi-PC comparison, and Nmap/Wireshark telemetry connectors.",
            tags: ["Python", "Network Diagnostics", "Nmap", "Wireshark", "360° Watch Mode"],
            image: "images/works/netgit-preview.png",
            domain: "360° Network Security & Diagnostics",
            priority: "Featured Flagship #01",
            repo: "https://github.com/siyaskc/NetGit",
            liveUrl: "https://net-git.pages.dev/"
        },
        {
            count: "02 / 04",
            badge: "",
            title: "Enterprise Redundant Network Lab",
            summary: "High-availability enterprise network topology with dual ISP links (ISP-1/ISP-2), redundant routers, HA firewalls, distribution/access switches, and segmented VLAN 10/20/30 zones.",
            tags: ["Cisco", "Fortinet", "Sophos", "VLAN 10/20/30", "HA Failover"],
            image: "images/works/enterprise-network-lab.jpg",
            domain: "Network Architecture & Failover",
            priority: "Featured #02",
            repo: "https://github.com/siyaskc/enterprise-redundant-network-lab"
        },
        {
            count: "03 / 04",
            badge: "",
            title: "MQTT Splunk SIEM Security",
            summary: "Real-time IoT security monitoring pipeline integrating Mosquitto MQTT Publisher/Subscriber/Broker telemetry with Splunk SIEM, SPL detection rules, and alert dashboards.",
            tags: ["Splunk SIEM", "Mosquitto MQTT", "SPL Rules", "Threat Detection"],
            image: "images/works/mqtt-splunk-siem.png",
            domain: "IoT Telemetry & SIEM Operations",
            priority: "Featured #03",
            repo: "https://github.com/siyaskc/mqtt-splunk-siem-security"
        },
        {
            count: "04 / 04",
            badge: "",
            title: "SentinelAI",
            summary: "M.Sc. Dissertation Project — Multi-model confidence-aware network intrusion detection platform featuring NSL-KDD preprocessing, five ML/DL models (Logistic Regression, Random Forest, XGBoost, MLP, Feature Transformer), an Ensemble & Confidence Engine, a FastAPI backend, and a React/Vite dashboard.",
            tags: ["M.Sc. Dissertation", "NSL-KDD", "FastAPI", "React / Vite", "XGBoost", "MLP", "Feature Transformer"],
            image: "images/works/sentinel-ai.jpg",
            domain: "M.Sc. Dissertation · Multi-Model NIDS",
            priority: "Featured #04",
            repo: "https://github.com/siyaskc/sentinelai-nids-dashboard"
        }
    ];

    /* 1. Preloader
     * -------------------------------------------------- */
    const initPreloader = function () {
        const preloader = document.getElementById("preloader");
        if (!preloader) return;

        const dismiss = function () {
            preloader.classList.add("is-done");
        };

        if (document.readyState === "complete") {
            window.setTimeout(dismiss, 180);
        } else {
            window.addEventListener("load", function () {
                window.setTimeout(dismiss, 180);
            }, { once: true });
            window.setTimeout(dismiss, 900);
        }
    };

    /* Security Helpers: Safe URL & Selector Validation
     * -------------------------------------------------- */
    const safeExternalUrl = function (rawUrl) {
        try {
            const parsed = new URL(String(rawUrl), window.location.origin);
            return parsed.protocol === "https:" ? parsed.href : "https://github.com";
        } catch (err) {
            return "https://github.com";
        }
    };

    const safeLocalAsset = function (rawPath) {
        try {
            const parsed = new URL(String(rawPath), window.location.origin);
            return parsed.origin === window.location.origin ? parsed.pathname : "";
        } catch (err) {
            return "";
        }
    };

    /* 2. 3D Hanging Lanyard ID Card Flip (Gentle Slow Pendulum Sway via CSS)
     * -------------------------------------------------- */
    const initLanyardCard = function () {
        const card3d = document.getElementById("id-card-3d");
        const flipToBack = document.getElementById("flip-to-back");
        const flipToFront = document.getElementById("flip-to-front");

        if (!card3d) return;

        if (flipToBack) {
            flipToBack.addEventListener("click", function (e) {
                e.stopPropagation();
                card3d.classList.add("is-flipped");
            });
        }

        if (flipToFront) {
            flipToFront.addEventListener("click", function (e) {
                e.stopPropagation();
                card3d.classList.remove("is-flipped");
            });
        }
    };

    /* 2b. Hero Watermark Cursor Radial Spotlight Glow
     * -------------------------------------------------- */
    const initWatermarkSpotlight = function () {
        if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            return;
        }

        const hero = document.getElementById("home");
        const watermark = document.getElementById("hero-watermark");
        const glow = document.getElementById("hero-watermark-glow");
        if (!hero || !watermark || !glow) return;

        let rafId = null;
        let lastX = 0;
        let lastY = 0;

        const updateSpotlight = function () {
            rafId = null;
            const rect = watermark.getBoundingClientRect();
            const relX = lastX - rect.left;
            const relY = lastY - rect.top;
            const active =
                relX >= -90 &&
                relX <= rect.width + 90 &&
                relY >= -110 &&
                relY <= rect.height + 60;

            glow.style.setProperty("--wm-x", relX.toFixed(1) + "px");
            glow.style.setProperty("--wm-y", relY.toFixed(1) + "px");
            glow.style.setProperty("--wm-op", active ? "1" : "0");
        };

        hero.addEventListener("pointermove", function (e) {
            if (e.pointerType && e.pointerType !== "mouse") return;
            lastX = e.clientX;
            lastY = e.clientY;
            if (!rafId) {
                rafId = window.requestAnimationFrame(updateSpotlight);
            }
        });

        hero.addEventListener("pointerleave", function () {
            if (rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
            glow.style.setProperty("--wm-op", "0");
        });
    };

    /* 3. Smooth Scroll Engine (60fps rAF EaseInOutCubic)
     * -------------------------------------------------- */
    const smoothScrollTo = function (selector) {
        if (typeof selector !== "string" || !/^#[a-zA-Z0-9_-]+$/.test(selector)) return;
        const target = selector === "#top" ? document.body : document.querySelector(selector);
        if (!target) return;

        if (prefersReducedMotion) {
            target.scrollIntoView();
            return;
        }

        const startY = window.pageYOffset || document.documentElement.scrollTop || 0;
        const targetTop = selector === "#top" ? 0 : target.getBoundingClientRect().top + startY;
        const distance = targetTop - startY;
        const duration = 760;
        let startTime = null;

        const easeInOutCubic = function (t) {
            return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        };

        const step = function (timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(1, elapsed / duration);
            window.scrollTo(0, startY + distance * easeInOutCubic(progress));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        window.requestAnimationFrame(step);
    };

    const initSmoothLinks = function () {
        document.querySelectorAll("[data-scroll], .stn__btn[data-target]").forEach(function (el) {
            el.addEventListener("click", function (e) {
                const targetSel = el.getAttribute("data-scroll") || el.getAttribute("data-target");
                if (!targetSel) return;
                e.preventDefault();
                smoothScrollTo(targetSel);
            });
        });
    };

    /* 4. Selected Works Interactive Folder + Showcase Sync
     * -------------------------------------------------- */
    const initWorksShowcase = function () {
        const countEl = document.getElementById("showcase-count");
        const badgeEl = document.getElementById("showcase-badge");
        const titleEl = document.getElementById("showcase-title");
        const summaryEl = document.getElementById("showcase-summary");
        const tagsEl = document.getElementById("showcase-tags");
        const domainEl = document.getElementById("showcase-domain");
        const priorityEl = document.getElementById("showcase-priority");
        const imageEl = document.getElementById("showcase-image");
        const repoEl = document.getElementById("showcase-repo");
        const liveEl = document.getElementById("showcase-live");

        const folders = Array.from(document.querySelectorAll(".folder-card"));
        const dockItems = Array.from(document.querySelectorAll(".dock-item"));

        const selectProject = function (index, scrollToStage) {
            const proj = PROJECTS[index];
            if (!proj) return;

            folders.forEach(function (card, idx) {
                card.classList.toggle("is-selected", idx === index);
            });

            dockItems.forEach(function (btn, idx) {
                const active = idx === index;
                btn.classList.toggle("is-active", active);
                btn.setAttribute("aria-selected", active ? "true" : "false");
            });

            if (countEl) countEl.textContent = proj.count;
            if (badgeEl) {
                const badgeText = proj.badge || "";
                badgeEl.classList.toggle("is-hidden", !badgeText);
                const labelSpan = badgeEl.querySelector("span:last-child");
                if (labelSpan && badgeText) labelSpan.textContent = badgeText;
            }
            if (titleEl) titleEl.textContent = proj.title;
            if (summaryEl) summaryEl.textContent = proj.summary;
            if (domainEl) domainEl.textContent = proj.domain;
            if (priorityEl) priorityEl.textContent = proj.priority;
            if (repoEl) {
                repoEl.href = safeExternalUrl(proj.repo);
                repoEl.rel = "noopener noreferrer";
            }
            if (liveEl) {
                if (proj.liveUrl) {
                    liveEl.href = safeExternalUrl(proj.liveUrl);
                    liveEl.rel = "noopener noreferrer";
                    liveEl.classList.remove("is-hidden");
                } else {
                    liveEl.classList.add("is-hidden");
                }
            }

            if (tagsEl) {
                const tagNodes = proj.tags.map(function (tag) {
                    const li = document.createElement("li");
                    li.textContent = String(tag);
                    return li;
                });
                tagsEl.replaceChildren.apply(tagsEl, tagNodes);
            }

            if (imageEl) {
                const safeSrc = safeLocalAsset(proj.image);
                imageEl.style.opacity = "0.35";
                window.setTimeout(function () {
                    if (safeSrc) imageEl.src = safeSrc;
                    imageEl.alt = String(proj.title) + " architectural visual";
                    imageEl.style.opacity = "1";
                }, 120);
            }

            if (scrollToStage) {
                smoothScrollTo("#showcase");
            }
        };

        document.querySelectorAll(".folder-shell").forEach(function (shell) {
            const parent = shell.closest(".folder-card");
            const idx = parent ? parseInt(parent.getAttribute("data-work-index"), 10) : 0;

            shell.addEventListener("click", function () {
                selectProject(idx, true);
            });

            shell.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectProject(idx, true);
                }
            });
        });

        document.querySelectorAll("[data-select-work]").forEach(function (btn) {
            btn.addEventListener("click", function (e) {
                e.stopPropagation();
                const idx = parseInt(btn.getAttribute("data-select-work"), 10);
                const fromFolder = btn.classList.contains("folder-btn-inspect");
                selectProject(idx, fromFolder);
            });
        });
    };

    /* 5. Scroll Spy, Light/Dark Rail Polarity & Progress Bar
     * -------------------------------------------------- */
    const initScrollTracking = function () {
        const sections = Array.from(document.querySelectorAll(".target-section"));
        const allScenes = Array.from(document.querySelectorAll("section[data-theme]"));
        const rail = document.getElementById("section-rail");
        const railBtns = Array.from(document.querySelectorAll(".stn__btn"));
        const mobileLinks = Array.from(document.querySelectorAll("#mobile-nav a"));
        const progressBar = document.getElementById("scroll-progress-bar");

        let ticking = false;

        const update = function () {
            ticking = false;
            const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
            const vh = window.innerHeight;
            const docHeight = document.documentElement.scrollHeight - vh;

            if (progressBar && docHeight > 0) {
                const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
                progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
            }

            // Detect theme behind vertical center of right-edge rail
            const centerProbe = scrollY + vh * 0.5;
            let currentTheme = "dark";
            allScenes.forEach(function (sec) {
                const top = sec.offsetTop;
                const bottom = top + sec.offsetHeight;
                if (centerProbe >= top && centerProbe <= bottom) {
                    currentTheme = sec.getAttribute("data-theme") || "dark";
                }
            });

            if (rail) {
                rail.classList.toggle("stn--light", currentTheme === "light");
            }

            // Active navigation section
            const navProbe = scrollY + vh * 0.35;
            let activeId = sections[0] ? sections[0].id : "home";
            sections.forEach(function (sec) {
                if (navProbe >= sec.offsetTop) {
                    activeId = sec.id;
                }
            });

            if (docHeight > 0 && scrollY >= docHeight - 36 && sections.length) {
                activeId = sections[sections.length - 1].id;
            }

            railBtns.forEach(function (btn) {
                const sel = btn.getAttribute("data-target");
                btn.classList.toggle("is-active", sel === "#" + activeId);
            });

            mobileLinks.forEach(function (link) {
                const sel = link.getAttribute("data-scroll");
                link.classList.toggle("is-active", sel === "#" + activeId);
            });
        };

        window.addEventListener("scroll", function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }, { passive: true });

        update();
    };

    /* 6. Section Reveal Observer
     * -------------------------------------------------- */
    const initReveals = function () {
        const targets = Array.from(document.querySelectorAll("[data-reveal]"));
        if (!targets.length) return;

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            targets.forEach(function (el) { el.classList.add("is-visible"); });
            return;
        }

        const observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });

        targets.forEach(function (el) {
            observer.observe(el);
        });
    };

    /* 7. One-Click Clipboard Copy (Works on both ID Card Back & Contact Scene)
     * -------------------------------------------------- */
    const initCopyButtons = function () {
        const copyText = function (text) {
            if (navigator.clipboard && window.isSecureContext) {
                return navigator.clipboard.writeText(text);
            }
            return new Promise(function (resolve, reject) {
                const area = document.createElement("textarea");
                area.value = text;
                area.setAttribute("readonly", "");
                area.style.position = "fixed";
                area.style.left = "-9999px";
                document.body.appendChild(area);
                area.select();
                try {
                    document.execCommand("copy");
                    document.body.removeChild(area);
                    resolve();
                } catch (err) {
                    document.body.removeChild(area);
                    reject(err);
                }
            });
        };

        document.querySelectorAll("[data-copy]").forEach(function (btn) {
            const isCardRow = btn.classList.contains("id-crow");
            const valEl = isCardRow ? btn.querySelector(".id-crow__v") : btn;
            const originalText = valEl ? valEl.textContent : "";
            let timer = null;

            btn.addEventListener("click", function (e) {
                e.stopPropagation();
                const value = btn.getAttribute("data-copy");
                if (!value) return;

                copyText(value).then(function () {
                    if (valEl) valEl.textContent = isCardRow ? "Copied!" : "Copied!";
                    btn.classList.add("is-copied");
                    if (timer) window.clearTimeout(timer);
                    timer = window.setTimeout(function () {
                        if (valEl) valEl.textContent = originalText;
                        btn.classList.remove("is-copied");
                    }, 1600);
                });
            });
        });
    };

    /* Initialize All Modules
     * -------------------------------------------------- */
    initPreloader();
    initLanyardCard();
    initWatermarkSpotlight();
    initSmoothLinks();
    initWorksShowcase();
    initScrollTracking();
    initReveals();
    initCopyButtons();
})();
