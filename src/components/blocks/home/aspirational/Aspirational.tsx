import './Aspirational.css'
import Link from 'next/link';
import Image from 'next/image'

export default function AspirationalBlock() {
    return (
    <>
    <section className="aspirational">
    <div className="aspirational-container">
        <div className="aspirational-visual">
        <div className="aspirational-image">
            <Image src="https://kelilingeropa.id/wp-content/uploads/2025/10/8.png" alt="Tour Leader Academy Experience" width={600} height={400} />
        </div>
        </div>
        <div className="aspirational-content">
        <h2 className="section-title">Kenapa harus Jadi Tour Leader?</h2>
        <div className="highlight-text">
            <p>Pernah kepikiran nggak, kerja yang isinya jalan-jalan ke luar negeri — 
            <strong>semuanya gratis dan dibayar!</strong>
            </p>
            <p className="emphasis">INI REAL LHO!</p>
        </div>
        <p className="description">
            Itu bisa kamu rasakan dengan menjadi Tour Leader. Di Tour Leader Academy, kamu bakal belajar dan dibimbing langsung biar bisa ngerasain dunia travel dari sisi yang orang lain cuma bisa liat di sosial media.
        </p>
        <div className="checklist">
            <div className="checklist-item">
            <i className="fas fa-check-circle"></i>
            <span>Kalo kamu suka bermimpi kapan bisa ke luar negeri?</span>
            </div>
            <div className="checklist-item">
            <i className="fas fa-check-circle"></i>
            <span>Kalo kamu bosan dengan pekerjaanmu saat ini</span>
            </div>
            <div className="checklist-item">
            <i className="fas fa-check-circle"></i>
            <span>Kalo kamu suka tantangan lain dari yang lain</span>
            </div>
        </div>
        <div className="cta-box">
            <h3>KAMU HARUS JADI TOUR LEADER!</h3>
            <Link href="#regis-form" className="cta-button-secondary" style={{ textDecoration: 'none' }}>
            Mulai Perjalananmu Sekarang <i className="fas fa-arrow-right"></i>
            </Link>
        </div>
        </div>
    </div>
    </section>
    </>
    );
}