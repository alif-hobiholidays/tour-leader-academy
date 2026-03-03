import Link from "next/link";
import './Enrollment.css'
export default function EnrollmentBlock() {
    return (
        <>
            <section className="enrollment" id="daftar">
                <div className="enrollment-container">
   
                    <div className="enrollment-banner">
                        <div className="banner-content">
                            <span className="banner-badge">🔥 HOT</span>
                            <h2>Batch Terbaru Sudah Dibuka!</h2>
                            <p className="banner-date">Pendaftaran dibuka: <strong>15 November 2025</strong></p>
                        </div>
                        <div className="limited-seats">
                            <div className="seats-icon">⚠️</div>
                            <div className="seats-text">
                                <span className="seats-title">KELAS SANGAT TERBATAS</span>
                                <span className="seats-count">Hanya 15 Peserta!</span>
                            </div>
                        </div>
                    </div>


                    <div className="pricing-grid">

                        <div className="pricing-card premium">
                            <div className="pricing-header premium-header">
                                <div className="header-icon">
                                    <i className="fas fa-crown"></i>
                                </div>
                                <h3>KELAS EKSEKUTIF</h3>
                                <p className="header-subtitle">Sabtu & Minggu</p>
                            </div>

                            <div className="pricing-body">
                                <div className="price-main">
                                    <div className="discount-badge premium-discount">
                                        <span className="discount-icon">⭐</span>
                                        <span>EARLY BIRD</span>
                                    </div>
                                    <div className="price-display">
                                        <div className="price-original">
                                            <span>Rp 14.900.000</span>
                                        </div>
                                        <div className="price-current">
                                            <span className="currency">Rp</span>
                                            <span className="amount">13.900.000</span>
                                        </div>
                                        <div className="save-amount">
                                            Hemat Rp 1.000.000
                                        </div>
                                    </div>
                                </div>

                                <div className="schedule-info">
                                    <div className="schedule-item">
                                        <i className="fas fa-calendar-alt"></i>
                                        <span>Mulai: 28 Maret 2026</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fas fa-calendar-check"></i>
                                        <span>Sabtu & Minggu</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fas fa-clock"></i>
                                        <span>Jam: 09:00 - 16:00 WIB</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fa-solid fa-book-open"></i>
                                        <span>Jumlah Pertemuan: 33</span>
                                    </div>
                                </div>

                                <Link href="#regis-form" className="btn-select">
                                    Pilih Kelas
                                    <i className="fas fa-arrow-right"></i>
                                </Link>
                            </div>
                        </div>

                        <div className="pricing-card">
                            <div className="pricing-header">
                                <div className="header-icon">
                                    <i className="fas fa-graduation-cap"></i>
                                </div>
                                <h3>KELAS REGULAR</h3>
                                <p className="header-subtitle">Senin, Rabu, Jumat</p>
                            </div>

                            <div className="pricing-body">
                                <div className="price-main">
                                    <div className="discount-badge">
                                        <span className="discount-icon">🔥</span>
                                        <span>EARLY BIRD</span>
                                    </div>
                                    <div className="price-display">
                                        <div className="price-original">
                                            <span>Rp 13.900.000</span>
                                        </div>
                                        <div className="price-current">
                                            <span className="currency">Rp</span>
                                            <span className="amount">12.900.000</span>
                                        </div>
                                        <div className="save-amount">
                                            Hemat Rp 1.000.000
                                        </div>
                                    </div>
                                </div>

                                <div className="schedule-info">
                                    <div className="schedule-item">
                                        <i className="fas fa-calendar-alt"></i>
                                        <span>Mulai: 30 Maret 2026</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fas fa-calendar-check"></i>
                                        <span>Kelas: Senin, Rabu, Jumat</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fas fa-clock"></i>
                                        <span>Waktu: 13:00 - 16:00 WIB</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fa-solid fa-book-open"></i>
                                        <span>Jumlah Pertemuan: 33</span>
                                    </div>
                                </div>

                                <Link href="#regis-form" className="btn-select">
                                    Pilih Kelas
                                    <i className="fas fa-arrow-right"></i>
                                </Link>
                            </div>
                        </div>

                        <div className="pricing-card">
                            <div className="pricing-header">
                                <div className="header-icon">
                                    <i className="fas fa-graduation-cap"></i>
                                </div>
                                <h3>KELAS REGULAR</h3>
                                <p className="header-subtitle">Selasa, Kamis, Sabtu</p>
                            </div>

                            <div className="pricing-body">
                                <div className="price-main">
                                    <div className="discount-badge">
                                        <span className="discount-icon">🔥</span>
                                        <span>EARLY BIRD</span>
                                    </div>
                                    <div className="price-display">
                                        <div className="price-original">
                                            <span>Rp 13.900.000</span>
                                        </div>
                                        <div className="price-current">
                                            <span className="currency">Rp</span>
                                            <span className="amount">12.900.000</span>
                                        </div>
                                        <div className="save-amount">
                                            Hemat Rp 1.000.000
                                        </div>
                                    </div>
                                </div>

                                <div className="schedule-info">
                                    <div className="schedule-item">
                                        <i className="fas fa-calendar-alt"></i>
                                        <span>Mulai: 31 Maret 2026</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fas fa-calendar-check"></i>
                                        <span>Kelas: Selasa, Kamis, Sabtu</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fas fa-clock"></i>
                                        <span>Jam: 13:00 - 16:00 WIB</span>
                                    </div>
                                    <div className="schedule-item">
                                        <i className="fa-solid fa-book-open"></i>
                                        <span>Jumlah Pertemuan: 33</span>
                                    </div>
                                </div>

                                <Link href="#regis-form" className="btn-select">
                                    Pilih Kelas
                                    <i className="fas fa-arrow-right"></i>
                                </Link>
                            </div>
                        </div>

                    </div>

                    <div className="enrollment-details">
                        <div className="detail-item">
                            <div className="detail-icon calendar">
                                <i className="fas fa-calendar-check"></i>
                            </div>
                            <div className="detail-content">
                                <h4>Kelas Dimulai</h4>
                                <p>28,30 & 31 Maret 2026</p>
                            </div>
                        </div>

                        <div className="detail-item">
                            <div className="detail-icon location">
                                <i className="fas fa-map-marker-alt"></i>
                            </div>
                            <div className="detail-content">
                                <h4>Lokasi</h4>
                                <p>Graha Hobiholidays, Jakarta Timur</p>
                            </div>
                        </div>

                        <div className="detail-item">
                            <div className="detail-icon register">
                                <i className="fas fa-clipboard-list"></i>
                            </div>
                            <div className="detail-content">
                                <h4>Cara Pendaftaran</h4>
                                <p>Isi form dibawah untuk mendaftar sekarang</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}