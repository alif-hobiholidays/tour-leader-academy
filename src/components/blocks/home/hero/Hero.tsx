import Link from 'next/link';
import './Hero.css'

export default function HeroBlock() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <i className="fas fa-star"></i> Professional Tour Leader Training
            </div>
            <h1 className="hero-headline">
              Ini profesi Yang Bikin Kamu Jalan-Jalan Gratis dan Dapat Cuan!
            </h1>
            <p className="hero-subheadline">
              Wujudkan mimpimu jadi Tour Leader di Tour Leader Academy. Belajar langsung dari praktisi dunia travel dan mulai petualangan kariermu di sini.
            </p>
            <Link href="#regis-form" className="cta-button">
              DAFTAR SEKARANG - New Class: 28,30 & 31 Maret 2026
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          <div className="hero-visual">
            <div className="hero-image-container">
              <img src="https://kelilingeropa.id/wp-content/uploads/2025/10/Cutout.png" alt="Tour Leader Academy" id="heroImage" />
            </div>

            <div className="floating-badge badge-1">
              <i className="fas fa-globe"></i> Travel Worldwide
            </div>
            <div className="floating-badge badge-2">
              <i className="fas fa-certificate"></i> Certified Program
            </div>
          </div>
        </div>
      </section>
    </>
  );
}