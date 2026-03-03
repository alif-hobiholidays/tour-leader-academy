'use client'

import './FAQ.css'
import Link from 'next/link'
import { useState } from 'react'

export default function FAQBlock() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    function toggleFAQ(index: number) {
        setOpenIndex((prev) => (prev === index ? null : index))
    }

    const faqItems = [
        {
            question: 'Apakah harus bisa bahasa Inggris?',
            answer: 'Tidak wajib mahir, namun kemampuan dasar bahasa Inggris akan sangat membantu dalam komunikasi dengan tamu internasional. Selama pelatihan, peserta juga akan dibimbing untuk meningkatkan kemampuan komunikasi dasar yang relevan dengan profesi Tour Leader.',
        },
        {
            question: 'Siapa saja yang bisa join akademi tour leader?',
            answer: 'Program ini terbuka untuk siapa saja yang memiliki minat Traveling. Baik mahasiswa, profesional, maupun masyarakat umum.',
        },
        {
            question: 'Apakah kelasnya berbahasa inggris atau berbahasa Indonesia?',
            answer: 'Seluruh materi utama disampaikan dalam bahasa Indonesia, agar mudah dipahami oleh seluruh peserta. Namun beberapa sesi latihan akan menggunakan bahasa Inggris dasar sebagai simulasi situasi di lapangan.',
        },
        {
            question: 'Apakah ada biaya pendaftaran?',
            answer: 'Ya, terdapat biaya pelatihan yang mencakup seluruh modul, praktik lapangan, dan sesi mentoring. Biaya dapat dibayarkan secara bertahap, dengan nilai investasi yang sepadan dengan manfaat dan peluang karier yang diperoleh.',
        },
        {
            question: 'Apakah peserta dapat sertifikat?',
            answer: 'Ya, setiap peserta yang menyelesaikan program akan memperoleh Sertifikat Resmi Tour Leader Academy sebagai bukti kompetensi dan kelulusan. Sertifikat ini juga dapat menjadi nilai tambah dalam proses rekrutmen di dunia travel.',
        },
        {
            question: 'Apakah garansi/otomatis bisa dapat kerja?',
            answer: 'Tour Leader Academy adalah Lembaga Pendidikan bukan penyalur tenaga kerja. Kami memberikan pengetahuan secara komprehensif. Apabila anda berbakat dan memiliki kualitas bagus maka kesempatan untuk bekerja sebagai tour leader semakin besar. Banyak travel agent yang saat ini membutuhkan tour leader baru yang muda,dinamis dan bisa diandalkan sehingga peluang anda semakin besar.',
        },
    ]

    return (
        <>
            <section className="faq">
                <div className="faq-container">
                    <div className="faq-header">
                        <h2 className="section-title-center">Pertanyaan yang Sering Ditanyakan</h2>
                        <p className="section-subtitle">Temukan jawaban untuk pertanyaan Anda tentang Tour Leader Academy</p>
                    </div>

                    <div className="faq-list">
                        {faqItems.map((item, index) => (
                            <div
                                key={index}
                                className={`faq-item ${openIndex === index ? 'active' : ''}`}
                            >
                                <button
                                    type="button"
                                    className="faq-question"
                                    onClick={() => toggleFAQ(index)}
                                    aria-expanded={openIndex === index}
                                    aria-controls={`faq-answer-${index}`}
                                    id={`faq-question-${index}`}
                                >
                                    <span>{item.question}</span>
                                    <i className="fas fa-chevron-down" aria-hidden />
                                </button>
                                <div
                                    className="faq-answer"
                                    id={`faq-answer-${index}`}
                                    role="region"
                                    aria-labelledby={`faq-question-${index}`}
                                >
                                    <p>{item.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="faq-footer">
                        <p>Masih ada pertanyaan lain?</p>
                        <Link href="#regis-form" className="btn-contact">
                            <i className="fas fa-comments"></i>
                            Hubungi Kami
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}