"use client";

import './Contact.css';
import { useState } from "react";
import Link from "next/link";

// Ganti dengan nomor WA tujuan (format: 628xxxxxxxxx)
const WA_NUMBER = "628120000000";

export default function ContactBlock() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const text = `Halo, saya ingin bertanya seputar Tour Leader Academy 🎓

*Nama:* ${formData.name}
*No. WhatsApp:* ${formData.phone}
*Email:* ${formData.email}

*Pesan:*
${formData.message}`;

        const encoded = encodeURIComponent(text);
        window.open(`https://wa.me/${WA_NUMBER}?text=${encoded}`, "_blank");
    };

    return (
        <>

            <div className="contact-page">
                {/* Hero */}
                <div className="contact-hero">
                    <div className="contact-hero-badge">
                        <i className="fa-solid fa-headset"></i>
                        Hubungi Kami
                    </div>
                    <h1>Ada Pertanyaan?<br />Kami Siap Membantu!</h1>
                    <p>Tim kami siap menjawab semua pertanyaanmu seputar program Tour Leader Academy</p>
                </div>

                <div className="contact-main">
                    {/* Left: Info */}
                    <div className="contact-info">
                        <div className="contact-info-card">
                            <h3>Informasi Kontak</h3>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <i className="fa-solid fa-location-dot"></i>
                                </div>
                                <div className="contact-info-text">
                                    <span>Lokasi</span>
                                    <p>-</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <i className="fa-brands fa-whatsapp"></i>
                                </div>
                                <div className="contact-info-text">
                                    <span>WhatsApp</span>
                                    <p>-</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <i className="fa-solid fa-envelope"></i>
                                </div>
                                <div className="contact-info-text">
                                    <span>Email</span>
                                    <p>-</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <i className="fa-solid fa-clock"></i>
                                </div>
                                <div className="contact-info-text">
                                    <span>Jam Operasional</span>
                                    <p>-</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="contact-social-card">
                            <h3>Ikuti Kami di Sosial Media</h3>
                            <div className="social-links">
                                <Link href="" target="_blank" rel="noopener noreferrer" className="social-link">
                                    <i className="fa-brands fa-instagram"></i>
                                    -
                                </Link>
                                <Link href="" target="_blank" rel="noopener noreferrer" className="social-link">
                                    <i className="fa-brands fa-tiktok"></i>
                                    -
                                </Link>
                                <Link href="" target="_blank" rel="noopener noreferrer" className="social-link">
                                    <i className="fa-brands fa-youtube"></i>
                                    -
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="contact-form-card">
                        <h2>Kirim Pesan via WhatsApp</h2>
                        <p>Isi form di bawah, kamu akan langsung diarahkan ke WhatsApp kami</p>

                        <div className="wa-notice">
                            <i className="fa-brands fa-whatsapp"></i>
                            Setelah submit, WhatsApp akan terbuka otomatis dengan pesan yang sudah terisi
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>
                                        <i className="fa-solid fa-user"></i>
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Nama kamu"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>
                                        <i className="fa-brands fa-whatsapp"></i>
                                        No. WhatsApp
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="08xxxxxxxxxx"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>
                                    <i className="fa-solid fa-envelope"></i>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="email@kamu.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>
                                    <i className="fa-solid fa-message"></i>
                                    Pesan
                                </label>
                                <textarea
                                    name="message"
                                    placeholder="Tulis pertanyaan atau pesanmu di sini..."
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button type="submit" className="form-submit-btn">
                                <i className="fa-brands fa-whatsapp"></i>
                                Kirim via WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </div>

        </>
    );
}
