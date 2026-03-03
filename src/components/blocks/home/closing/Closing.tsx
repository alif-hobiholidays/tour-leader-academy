import Link from "next/link";
import Image from "next/image";
import './Closing.css'
export default function ClosingBlock() {
    return (
        <>
            <section className="closing">
                <div className="closing-container">
                    <div className="closing-content">
                        <div className="closing-text">
                            <p className="closing-statement">
                                Dunia terlalu luas untuk hanya dilihat lewat layar atau cerita orang.
                            </p>
                            <h2 className="closing-headline">
                                Yuk, mulai ceritamu tentang dunia dengan menjadi <span className="highlight">Tour Leader</span> — dan wujudkan mimpi keliling dunia sambil dibayar.
                            </h2>
                            <p className="closing-cta-text">
                                👇 Klik tombol di bawah ini untuk daftar batch Januari 2026!
                            </p>
                            <Link href="#regis-form" className="btn-final-cta">
                                JOIN TOUR LEADER ACADEMY SEKARANG
                                <i className="fas fa-arrow-right"></i>
                            </Link>
                        </div>
                        <div className="closing-visual">
                            <div className="closing-image">
                                <Image width={500} height={500} src="https://kelilingeropa.id/wp-content/uploads/2025/10/Cutout.png" alt="Join Tour Leader Academy"/>

                                    </div>
                                    <p className="closing-last">
                                        Academy Tour Leader is part of Hobiholidays Tour
                                    </p>
                                    <div className="floating-elements">
                                        <div className="float-item globe">
                                            <i className="fas fa-globe-americas"></i>
                                        </div>
                                        <div className="float-item plane">
                                            <i className="fas fa-plane"></i>
                                        </div>
                                        <div className="float-item star">
                                            <i className="fas fa-star"></i>
                                        </div>
                                    </div>
                            </div>
                        </div>
                    </div>
            </section>
        </>
    );
}