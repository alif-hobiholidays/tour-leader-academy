import Link from 'next/link';
import './Benefit.css'
export default function BenefitBlock() {
    return (
        <>
            <section className="benefit">
                <div className="benefit-container">
                    <div className="benefit-header">
                        <div className="badge-primary">
                            <i className="fas fa-trophy"></i> PERTAMA DI INDONESIA
                        </div>
                        <h2 className="section-title-center">SEKOLAH TOUR LEADER DENGAN MATERI BELAJAR YANG KOMPREHENSIF</h2>
                        <p className="section-description">
                            Tour Leader Academy pertama yang memiliki kurikulum paling lengkap dengan titik berat pada praktek di lapangan dan analisa kasus yang akan mempercepat seorang tour leader menjadi profesional sehingga memungkinkan meraih pendapatan hingga tiga digit. Hanya di Tour Leader Academy!
                        </p>
                    </div>

                    <div className="benefit-content">
                        <h3 className="benefit-title">Apa yang Kamu Dapat di Program Ini?</h3>
                        <div className="benefit-grid">
                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <i className="fas fa-calendar-alt"></i>
                                </div>
                                <h4>Kelas Intensif 3 Bulan</h4>
                                <p>Program pembelajaran terstruktur dan menyeluruh</p>
                            </div>

                            <div className="benefit-card highlight">
                                <div className="benefit-icon">
                                    <i className="fas fa-chart-pie"></i>
                                </div>
                                <h4>40% Teori & 60% Praktek</h4>
                                <p>Fokus pada pengalaman lapangan nyata</p>
                            </div>

                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <i className="fas fa-tshirt"></i>
                                </div>
                                <h4>Jaket, T-shirt & Modul</h4>
                                <p>Perlengkapan lengkap untuk belajar</p>
                            </div>

                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <i className="fas fa-wifi"></i>
                                </div>
                                <h4>Ruang Nyaman & WiFi Gratis</h4>
                                <p>Fasilitas belajar yang mendukung</p>
                            </div>

                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <i className="fas fa-certificate"></i>
                                </div>
                                <h4>Sertifikat Resmi</h4>
                                <p>Pengakuan kompetensi Tour Leader</p>
                            </div>

                            <div className="benefit-card highlight">
                                <div className="benefit-icon">
                                    <i className="fas fa-users"></i>
                                </div>
                                <h4>Mentoring & Coaching</h4>
                                <p>Bimbingan gratis dari TL profesional</p>
                            </div>

                            <div className="benefit-card special">
                                <div className="benefit-icon">
                                    <i className="fas fa-briefcase"></i>
                                </div>
                                <h4>Kesempatan Kerja</h4>
                                <p>Jadi TL di Hobiholidays dan dibayar</p>
                            </div>

                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <i className="fas fa-redo"></i>
                                </div>
                                <h4>Mengulang Kelas 1X</h4>
                                <p>Kesempatan untuk memperdalam materi</p>
                            </div>

                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <i className="fas fa-credit-card"></i>
                                </div>
                                <h4>Cicilan 3X</h4>
                                <p>Pembayaran lebih fleksibel</p>
                            </div>

                            <div className="benefit-card special">
                                <div className="benefit-icon">
                                    <i className="fas fa-gift"></i>
                                </div>
                                <h4>Early Bird Bonus</h4>
                                <p>Gratis uang pendaftaran Rp 250.000</p>
                            </div>
                        </div>

                        <div className="cta-small">
                            <p className="cta-text">
                                <i className="fas fa-heart"></i>
                                Impian kamu semakin dekat, Kami bantu kamu agar semua segera terwujud
                            </p>
                            <Link href="#regis-form" className="cta-button-small">
                                Daftar Sekarang
                                <i className="fas fa-arrow-right"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}