import Link from "next/link";
import Image from "next/image";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* CTA Strip */}
      <div className="footer-cta-strip">
        <p>🌍 Impian kamu semakin dekat — Kami bantu kamu agar semua segera terwujud!</p>
        <Link href="/home#regis-form" className="footer-cta-btn">
          <i className="fa-solid fa-rocket"></i>
          Daftar Sekarang
        </Link>
      </div>

      {/* Main Top */}
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-brand">
          <h1>Tour Leader Academy</h1>
          <p className="footer-tagline">
            Sekolah Tour Leader pertama di Indonesia dengan kurikulum paling lengkap.
            Wujudkan mimpimu jalan-jalan gratis dan dapat cuan bersama kami!
          </p>
          <div className="footer-social">
            <Link
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
            >
              <i className="fa-brands fa-instagram"></i>
            </Link>
            <Link
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
            >
              <i className="fa-brands fa-tiktok"></i>
            </Link>
            <Link
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
            >
              <i className="fa-brands fa-youtube"></i>
            </Link>
            <Link
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
            >
              <i className="fa-brands fa-whatsapp"></i>
            </Link>
          </div>
        </div>

        {/* Nav: Menu */}
        <div className="footer-col">
          <h4>Menu</h4>
          <ul>
            <li><Link href="/home">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/alumni">Alumni</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Nav: Program */}
        <div className="footer-col">
          <h4>Program</h4>
          <ul>
            <li><Link href="/home#regis-form">Kelas Eksekutif</Link></li>
            <li><Link href="#program">Kelas Regular</Link></li>
            <li><Link href="#faq">FAQ</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4>Kontak</h4>
          <div className="footer-contact-item">
            <i className="fa-solid fa-location-dot"></i>
            <span>-</span>
          </div>
          <div className="footer-contact-item">
            <i className="fa-brands fa-whatsapp"></i>
            <span>-</span>
          </div>
          <div className="footer-contact-item">
            <i className="fa-solid fa-envelope"></i>
            <span>-</span>
          </div>
          <div className="footer-contact-item">
            <i className="fa-solid fa-clock"></i>
            <span>-</span>
          </div>
        </div>
      </div>

      <hr className="footer-divider" />

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          © {currentYear} <span>Tour Leader Academy</span>. All rights reserved.
        </p>
        <div className="footer-bottom-links">
          <Link href="">Privacy Policy</Link>
          <Link href="">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}