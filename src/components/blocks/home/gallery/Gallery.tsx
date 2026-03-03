'use client'

import Image from 'next/image'
import './Gallery.css'
import Link from 'next/link'
import { useState, useRef, useEffect, useCallback } from 'react'

const GALLERY_ITEMS = [
    { src: 'https://kelilingeropa.id/wp-content/uploads/2026/01/1-scaled.jpg', alt: 'Kelas Tour Leader' },
    { src: 'https://kelilingeropa.id/wp-content/uploads/2026/01/2-scaled.jpg', alt: 'Tour Bersama' },
    { src: 'https://kelilingeropa.id/wp-content/uploads/2026/01/3-scaled.jpg', alt: 'Sertifikasi' },
    { src: 'https://kelilingeropa.id/wp-content/uploads/2026/01/4-scaled.jpg', alt: 'Alumni Story' },
    { src: 'https://kelilingeropa.id/wp-content/uploads/2026/01/6-scaled.jpg', alt: 'Kelas Tour Leader' },
    { src: 'https://kelilingeropa.id/wp-content/uploads/2026/01/5-scaled.jpg', alt: 'Tour Bersama' },
]

export default function GalleryBlock() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [slideWidth, setSlideWidth] = useState(0)
    const trackRef = useRef<HTMLDivElement>(null)
    const sliderRef = useRef<HTMLDivElement>(null)
    const touchStartX = useRef(0)

    const totalSlides = GALLERY_ITEMS.length

    const updateSlideWidth = useCallback(() => {
        if (sliderRef.current) {
            setSlideWidth(sliderRef.current.clientWidth)
        }
    }, [])

    useEffect(() => {
        updateSlideWidth()
        const ro = new ResizeObserver(updateSlideWidth)
        if (sliderRef.current) ro.observe(sliderRef.current)
        return () => ro.disconnect()
    }, [updateSlideWidth])

    useEffect(() => {
        if (!trackRef.current || slideWidth <= 0) return
        trackRef.current.style.transform = `translateX(-${currentIndex * slideWidth}px)`
    }, [currentIndex, slideWidth])

    const goToSlide = useCallback((index: number) => {
        setCurrentIndex(Math.max(0, Math.min(index, totalSlides - 1)))
    }, [totalSlides])

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev))
    }, [totalSlides])

    const prevSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev))
    }, [])

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.changedTouches[0].screenX
    }

    const handleTouchEnd = (e: React.TouchEvent) => {
        const diff = touchStartX.current - e.changedTouches[0].screenX
        if (Math.abs(diff) > 50) {
            diff > 0 ? nextSlide() : prevSlide()
        }
    }

    return (
        <>
            <section className="gallery-section">
                <div className="gallery-container">
                    <div className="gallery-header">
                        <h2 className="gallery-title">
                            Lihat <span className="highlight">Momen Berharga</span><br />
                            Para Tour Leader
                        </h2>
                        <p className="gallery-subtitle">
                            Jelajahi pengalaman seru para alumni Tour Leader Academy yang sudah memandu wisatawan ke berbagai destinasi dunia
                        </p>
                    </div>

                    <div className="gallery-slider-wrapper">
                        <button
                            type="button"
                            className="slider-nav prev"
                            onClick={prevSlide}
                            disabled={currentIndex === 0}
                            aria-label="Slide sebelumnya"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            className="slider-nav next"
                            onClick={nextSlide}
                            disabled={currentIndex >= totalSlides - 1}
                            aria-label="Slide berikutnya"
                        >
                            ›
                        </button>

                        <div className="gallery-slider" ref={sliderRef}>
                            <div
                                className="gallery-track"
                                ref={trackRef}
                                onTouchStart={handleTouchStart}
                                onTouchEnd={handleTouchEnd}
                                role="list"
                            >
                                {GALLERY_ITEMS.map((item, index) => (
                                    <div key={index} className="gallery-slide" role="listitem">
                                        <div className="gallery-img-wrapper">
                                            <Image
                                                src={item.src}
                                                alt={item.alt}
                                                className="gallery-img"
                                                width={600}
                                                height={400}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="slider-dots" role="tablist" aria-label="Pilih slide">
                            {GALLERY_ITEMS.map((_, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    className={`dot ${index === currentIndex ? 'active' : ''}`}
                                    onClick={() => goToSlide(index)}
                                    aria-label={`Slide ${index + 1}`}
                                    aria-selected={index === currentIndex}
                                    role="tab"
                                />
                            ))}
                        </div>
                    </div>

                    <div className="gallery-cta">
                        <h3 className="gallery-cta-title">Siap Memulai Petualanganmu?</h3>
                        <p className="gallery-cta-text">
                            Bergabunglah dengan ribuan alumni Tour Leader Academy dan wujudkan impianmu jadi Tour Leader profesional!
                        </p>
                        <Link href="#regis-form" className="gallery-cta-btn">Daftar Sekarang</Link>
                    </div>
                </div>
            </section>
        </>
    )
}
