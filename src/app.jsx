
import { useEffect, useState } from "react";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import About from "./pages/about";
import Skills from "./pages/skills";
import Experience from "./pages/experience";
import Projects from "./pages/projects";
import Education from "./pages/education";
import Certifications from "./pages/certifications";
import Contact from "./pages/contact";
import { footerData } from "./data/footer";
import { supabase } from "./lib/supabase";

function App() {
    const [footer, setFooter] = useState(footerData);
    const [isLoading, setIsLoading] = useState(true);
    const [revealing, setRevealing] = useState(false);

    useEffect(() => {
        let cancelled = false;

        async function loadFooter() {
            try {
                const { data, error } = await supabase
                    .from("portfolio_sections")
                    .select("content")
                    .eq("section_key", "footer")
                    .eq("is_published", true)
                    .maybeSingle();

                if (error) throw error;
                console.log("FOOTER DATA FROM SUPABASE:", data);

                if (data?.content && !cancelled) {
                    setFooter({
                        ...footerData,
                        ...data.content,
                    });
                }
            } catch (error) {
                console.error("Unable to load footer settings:", error);
            }
        }

        loadFooter();

        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        let cancelled = false;
        let revealTimer;
        let minimumTimer;
        let handlePageLoad;

        const pageReady = new Promise((resolve) => {
            if (document.readyState === "complete") {
                resolve();
            } else {
                handlePageLoad = () => resolve();
                window.addEventListener("load", handlePageLoad, {
                    once: true,
                });
            }
        });

        const fontsReady = document.fonts?.ready || Promise.resolve();

        const minimumDisplay = new Promise((resolve) => {
            minimumTimer = window.setTimeout(resolve, 2200);
        });

        Promise.all([pageReady, fontsReady, minimumDisplay]).then(() => {
            if (cancelled) return;

            setRevealing(true);

            revealTimer = window.setTimeout(() => {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }, 1450);
        });

        return () => {
            cancelled = true;

            if (handlePageLoad) {
                window.removeEventListener("load", handlePageLoad);
            }

            window.clearTimeout(minimumTimer);
            window.clearTimeout(revealTimer);
        };
    }, []);

    const logoPath = `
        M 236 20
        C 172 20, 112 37, 78 76
        C 39 120, 53 163, 103 195
        C 129 212, 164 228, 196 247
        C 228 266, 230 292, 202 313
        C 181 329, 149 339, 116 342
        C 176 342, 232 326, 264 289
        C 302 244, 286 201, 237 171
        C 207 153, 170 133, 137 114
        C 103 95, 98 70, 123 51
        C 147 32, 191 23, 236 20
        Z
    `;

    return (
        <>
            <div className="min-h-screen overflow-hidden bg-[#080c14] text-slate-100">
                <Navbar />

                <main>
                    <Home />
                    <About />
                    <Skills />
                    <Experience />
                    <Projects />
                    <Education />
                    <Certifications />
                    <Contact />
                </main>

                <footer className="border-t border-white/5 py-8">
                    <div className="container flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
                        <p>
                            © {new Date().getFullYear()} {footer.name}. {footer.rights}
                        </p>

                        <a
                            href={footer.backToTopLink}
                            className="transition hover:text-white"
                        >
                            {footer.backToTop}
                        </a>
                    </div>
                </footer>
            </div>

            {isLoading && (
                <div
                    className={`portfolio-loader ${revealing ? "is-revealing" : ""}`}
                    aria-hidden="true"
                >
                    <style>{`
                        .portfolio-loader {
                            position: fixed;
                            inset: 0;
                            z-index: 9999;
                            overflow: hidden;
                            background: transparent;
                            isolation: isolate;
                            pointer-events: auto;
                        }

                        .loader-panels {
                            position: absolute;
                            inset: 0;
                            z-index: 1;
                            display: grid;
                            grid-template-columns: repeat(5, minmax(0, 1fr));
                            pointer-events: none;
                        }

                        .loader-panel {
                            min-width: 0;
                            height: 100%;
                            background:
                                radial-gradient(
                                    ellipse at 50% 45%,
                                    rgba(151, 111, 83, 0.18),
                                    transparent 65%
                                ),
                                linear-gradient(145deg, #70503e, #654533 70%, #604130);
                            transform: translateY(0);
                            will-change: transform;
                        }

                        .loader-stage {
                            position: absolute;
                            z-index: 2;
                            top: 50%;
                            left: 50%;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            transform: translate(-50%, -50%);
                            pointer-events: none;
                            animation: stage-arrive 800ms cubic-bezier(.2, .8, .2, 1) both;
                        }

                        .loader-emblem {
                            position: relative;
                            display: grid;
                            place-items: center;
                            width: clamp(166px, 39vw, 218px);
                            height: clamp(190px, 44vw, 250px);
                            border-radius: 46px;
                            background: linear-gradient(145deg, #73513e, #654432);
                            box-shadow:
                                16px 16px 34px rgba(54, 34, 25, 0.42),
                                -16px -16px 34px rgba(143, 103, 77, 0.34),
                                inset 1px 1px 2px rgba(255, 225, 194, 0.12),
                                inset -1px -1px 2px rgba(45, 27, 19, 0.18);
                        }

                        .loader-emblem-inner {
                            position: absolute;
                            inset: 12px;
                            border-radius: 36px;
                            background: linear-gradient(145deg, #684735, #6d4b39);
                            box-shadow:
                                inset 7px 7px 15px rgba(49, 29, 21, 0.34),
                                inset -7px -7px 15px rgba(143, 103, 77, 0.20);
                        }

                        .loader-logo {
                            position: relative;
                            z-index: 2;
                            display: grid;
                            place-items: center;
                            width: clamp(76px, 17vw, 104px);
                            height: clamp(91px, 20.4vw, 125px);
                            filter:
                                drop-shadow(3px 4px 5px rgba(34, 20, 14, 0.34))
                                drop-shadow(-1px -1px 1px rgba(255, 221, 177, 0.10));
                        }

                        .loader-symbol {
                            display: block;
                            width: 100%;
                            height: 100%;
                            overflow: visible;
                        }

                        .logo-fill-mask {
                            transform-box: fill-box;
                            transform-origin: center bottom;
                            animation: logo-fill 1800ms cubic-bezier(.65, 0, .35, 1) 250ms both;
                        }

                        .loader-progress {
                            width: 112px;
                            margin-top: 39px;
                        }

                        .loader-progress-track {
                            height: 5px;
                            overflow: hidden;
                            border-radius: 20px;
                            background: #593b2e;
                            box-shadow:
                                inset 3px 3px 6px rgba(46, 28, 21, 0.48),
                                inset -2px -2px 5px rgba(143, 102, 76, 0.25);
                        }

                        .loader-progress-fill {
                            width: 35%;
                            height: 100%;
                            border-radius: inherit;
                            background: linear-gradient(90deg, #b9955e, #e0c58d);
                            box-shadow: 0 0 8px rgba(217, 184, 120, 0.34);
                            animation: progress-flow 1.8s ease-in-out infinite;
                        }

                        .loader-caption {
                            margin-top: 15px;
                            color: rgba(238, 211, 179, 0.75);
                            font-family: inherit;
                            font-size: 9px;
                            font-weight: 500;
                            letter-spacing: 3px;
                            text-align: center;
                        }

                        .is-revealing .loader-panel {
                            animation: panel-rise 900ms cubic-bezier(.76, 0, .24, 1) both;
                            animation-delay: calc(var(--panel-index) * 130ms);
                        }

                        .is-revealing .loader-stage {
                            animation: stage-panel-rise 900ms cubic-bezier(.76, 0, .24, 1) 260ms both;
                        }

                        @keyframes stage-arrive {
                            from {
                                opacity: 0;
                                transform: translate(-50%, -50%) scale(.90);
                            }
                            to {
                                opacity: 1;
                                transform: translate(-50%, -50%) scale(1);
                            }
                        }

                        @keyframes logo-fill {
                            from {
                                transform: scaleY(0);
                            }
                            to {
                                transform: scaleY(1);
                            }
                        }

                        @keyframes progress-flow {
                            0% {
                                transform: translateX(-110%);
                            }
                            50% {
                                transform: translateX(100%);
                            }
                            100% {
                                transform: translateX(310%);
                            }
                        }

                        @keyframes panel-rise {
                            from {
                                transform: translateY(0);
                            }
                            to {
                                transform: translateY(-101%);
                            }
                        }

                        @keyframes stage-panel-rise {
                            from {
                                transform: translate(-50%, -50%);
                            }
                            to {
                                transform: translate(-50%, calc(-50% - 101vh));
                            }
                        }

                        @media (max-width: 480px) {
                            .loader-emblem {
                                border-radius: 38px;
                            }

                            .loader-emblem-inner {
                                border-radius: 29px;
                            }

                            .loader-progress {
                                margin-top: 32px;
                            }

                            .loader-caption {
                                font-size: 8px;
                                letter-spacing: 2.5px;
                            }
                        }

                        @media (prefers-reduced-motion: reduce) {
                            .loader-stage,
                            .loader-logo,
                            .logo-fill-mask,
                            .loader-panel,
                            .loader-progress-fill {
                                animation-duration: 1ms !important;
                                animation-delay: 0ms !important;
                            }
                        }
                    `}</style>

                    <div className="loader-panels">
                        {[0, 1, 2, 3, 4].map((panel) => (
                            <div
                                className="loader-panel"
                                key={panel}
                                style={{ "--panel-index": panel }}
                            />
                        ))}
                    </div>

                    <div className="loader-stage">
                        <div className="loader-emblem">
                            <div className="loader-emblem-inner" />

                            <div className="loader-logo">
                                <svg
                                    viewBox="0 0 300 360"
                                    className="loader-symbol"
                                >
                                    <defs>
                                        <clipPath id="logo-fill-clip">
                                            <rect
                                                className="logo-fill-mask"
                                                x="0"
                                                y="0"
                                                width="300"
                                                height="360"
                                            />
                                        </clipPath>
                                    </defs>

                                    <g fill="#3a271f">
                                        <path d={logoPath} />
                                        <circle cx="222" cy="84" r="36" />
                                        <circle cx="68" cy="276" r="36" />
                                    </g>

                                    <g clipPath="url(#logo-fill-clip)">
                                        <path d={logoPath} fill="#17100c" />
                                        <circle cx="222" cy="84" r="36" fill="#d9b878" />
                                        <circle cx="68" cy="276" r="36" fill="#d9b878" />
                                    </g>
                                </svg>
                            </div>
                        </div>

                        <div className="loader-progress">
                            <div className="loader-progress-track">
                                <div className="loader-progress-fill" />
                            </div>
                        </div>

                        <div className="loader-caption">
                            <span>PREPARING YOUR EXPERIENCE</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default App;
