'use client'

import './Registration.css'
import { useEffect, useRef } from 'react'

const FORM_ID = 'oo-embed-form-Tour-Leader-Academy-byHobiholidays-2-5841'

export default function RegistrationBlock() {
    const formContainerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (typeof window === 'undefined' || !formContainerRef.current) return
        if (document.getElementById('oo-registration-embed')) return

        const script = document.createElement('script')
        script.id = 'oo-registration-embed'
        script.textContent = `
            if (typeof xLogError != "function") {
                window.xLogError = function (error) {
                    var req = new XMLHttpRequest();
                    var payload = JSON.stringify({ url: document.location.href, line: error.line, stack: error.stack });
                    var params = "message=" + encodeURIComponent(error.name) + "&payload=" + encodeURIComponent(payload) + "&type=embed&level=error";
                    req.open("POST", "https://api.orderonline.id/log", true);
                    req.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
                    req.send(params);
                };
            }
            if (typeof xEmbedScript != "function") {
                window.xEmbedScript = function () {
                    if (document.getElementById("oo-embed-js")) return;
                    var t = document.createElement("script");
                    t.async = true;
                    t.src = "https://cdn.orderonline.id/js/embed-v2-slim.min.js?v=8.0.4";
                    t.id = "oo-embed-js";
                    document.body.appendChild(t);
                };
            }
            if (typeof xEmbedInit != "function") {
                window.xEmbedInit = function (w, n) {
                    if (w.ooe) return;
                    n = w.ooe = function () {
                        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
                    };
                    if (!w._ooe) w._ooe = n;
                    n.push = n;
                    n.loaded = true;
                    n.version = "8.0.4";
                    n.queue = [];
                };
            }
            xEmbedInit(window);
            ooe("setup", "redirect", "https://hobiholidays.orderonline.id");
            ooe("init", "681dd5eed28a8a543005e7a7", "690818131633c7519e046b2e", "6957a5fa844a4ab5cb07a528", "oo-embed-form-Tour-Leader-Academy-byHobiholidays-2-5841", {
                mode: "page",
                action: "Klik untuk pemesanan",
                title: "Form Pemesanan",
                triggerPixel: false,
                triggerGtm: false,
            });
            if (!window.jQuery) {
                var jq = document.createElement("script");
                jq.async = true;
                jq.src = "https://cdn.orderonline.id/js/vendor/jquery.min.js";
                jq.id = "oo-embed-jquery";
                jq.addEventListener("load", xEmbedScript);
                document.body.appendChild(jq);
            } else {
                xEmbedScript();
            }
        `
        document.body.appendChild(script)
        return () => {
            script.remove()
        }
    }, [])

    return (
        <section className="custom-form-section" id="regis-form">
            <div className="custom-form-container">
                <div className="custom-form-header">
                    <div className="custom-form-badge">
                        <i className="fas fa-edit" />
                        <span>Formulir Pendaftaran</span>
                    </div>
                    <h2 className="custom-form-title">
                        Wujudkan Mimpimu Jadi <span className="highlight">Tour Leader</span>
                    </h2>
                    <p className="custom-form-subtitle">
                        Isi data diri kamu dengan lengkap dan benar untuk memulai perjalanan kariermu di dunia travel
                    </p>
                </div>

                <div className="custom-form-card">
                    <div className="ooef" ref={formContainerRef}>
                        <form
                            className="orderonline-embed-form"
                            id={FORM_ID}
                            data-username="hobiholidays"
                            data-product-slug="Tour-Leader-Academy-byHobiholidays-2"
                            data-product-id="690818131633c7519e046b2e"
                            data-origin="orderonline"
                        >
                            <div className="ooef-loader" aria-live="polite" role="status">
                                <div>Loading...</div>
                            </div>
                        </form>
                    </div>

                    <div className="custom-form-footer">
                        <i className="fas fa-shield-alt" />
                        <div className="custom-form-footer-text">
                            <strong>Data Anda Aman!</strong> Semua informasi yang Anda berikan akan dijaga kerahasiaannya dan hanya digunakan untuk keperluan pendaftaran Academy Tour Leader.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
