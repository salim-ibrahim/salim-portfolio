import { useEffect, useState } from "react";
import "./PortfolioLoader.css";

export default function PortfolioLoader({ onComplete }) {
    const [revealing, setRevealing] = useState(false);

    useEffect(() => {
        let cancelled = false;
        let revealTimer;

        const pageReady =
            document.readyState === "complete"
                ? Promise.resolve()
                : new Promise((resolve) => {
                      window.addEventListener("load", resolve, { once: true });
                  });

        const fontsReady = document.fonts?.ready || Promise.resolve();

        const minimumDisplay = new Promise((resolve) =>
            window.setTimeout(resolve, 2200)
        );

        Promise.all([pageReady, fontsReady, minimumDisplay]).then(() => {
            if (cancelled) return;

            setRevealing(true);

            revealTimer = window.setTimeout(() => {
                if (!cancelled) onComplete();
            }, 1450);
        });

        return () => {
            cancelled = true;
            window.clearTimeout(revealTimer);
        };
    }, [onComplete]);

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
        <div className={`portfolio-loader ${revealing ? "is-revealing" : ""}`}>
            {/* Five independent full-screen reveal panels */}
            <div className="loader-panels" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((panel) => (
                    <div
                        className="loader-panel"
                        key={panel}
                        style={{ "--panel-index": panel }}
                    />
                ))}
            </div>

            {/* Independent logo overlay, synchronised with panel three */}
            <div className="loader-logo" aria-hidden="true">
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

                    {/* Initial purple silhouette */}
                    <g fill="#6a5acd">
                        <path d={logoPath} />
                        <circle cx="222" cy="84" r="36" />
                        <circle cx="68" cy="276" r="36" />
                    </g>

                    {/* Final deep-black S and gold circles */}
                    <g clipPath="url(#logo-fill-clip)">
                        <path d={logoPath} fill="#17100c" />
                        <circle cx="222" cy="84" r="36" fill="#d9b878" />
                        <circle cx="68" cy="276" r="36" fill="#d9b878" />
                    </g>
                </svg>
            </div>
        </div>
    );
}
