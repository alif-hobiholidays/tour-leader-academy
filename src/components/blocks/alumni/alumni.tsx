"use client";

import { useState } from "react";
import Link from "next/link";
import alumniData, { Alumni } from "@/data/alumniData";
import './Alumni.css';

export default function AlumniBlock() {
  const [selected, setSelected] = useState<Alumni | null>(null);

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fa-star ${i < rating ? "fa-solid" : "fa-regular"}`}
        style={{ color: i < rating ? "#facc15" : "#d1d5db", fontSize: "13px" }}
      ></i>
    ));

  return (
    <>


    

      <div className="alumni-page">
        {/* Hero */}
        <div className="alumni-hero">
          <div className="alumni-hero-badge">
            <i className="fa-solid fa-users"></i>
            Alumni Kami
          </div>
          <h1>Mereka Sudah Buktikan<br />Impiannya!</h1>
          <p>Bergabung dengan ratusan alumni Tour Leader Academy yang kini keliling dunia sambil dapat cuan</p>
        </div>

        {/* Grid */}
        <div className="alumni-main">
          <div className="alumni-grid">
            {alumniData.map((alumni) => (
              <div className="alumni-card" key={alumni.id}>
                {/* Photo */}
                <div className="alumni-card-photo-placeholder">
                  <i className="fa-solid fa-user"></i>
                </div>

                {/* Body */}
                <div className="alumni-card-body">
                  <div className="alumni-card-header">
                    <h3 className="alumni-card-name">{alumni.name}</h3>
                    {alumni.verified && (
                      <span className="alumni-card-verified">
                        <i className="fa-solid fa-shield-check"></i> Verified
                      </span>
                    )}
                  </div>

                  <div className="alumni-card-stars">{renderStars(alumni.rating)}</div>

                  <p className="alumni-card-job">
                    <i className="fa-solid fa-briefcase"></i>
                    {alumni.currentJob}
                  </p>

                  <span className="alumni-card-batch">
                    <i className="fa-solid fa-graduation-cap" style={{ color: "#e85d04" }}></i>
                    {alumni.batch} · {alumni.class}
                  </span>

                  <div className="alumni-card-destinations">
                    {alumni.destinations.slice(0, 3).map((dest) => (
                      <span key={dest} className="alumni-dest-tag">
                        🌍 {dest}
                      </span>
                    ))}
                    {alumni.destinations.length > 3 && (
                      <span className="alumni-dest-tag">+{alumni.destinations.length - 3}</span>
                    )}
                  </div>

                  <p className="alumni-card-quote">"{alumni.testimonial}"</p>

                  <button
                    className="alumni-card-btn"
                    onClick={() => setSelected(alumni)}
                  >
                    <i className="fa-solid fa-circle-info"></i>
                    Lihat Detail
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="alumni-modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        >
          <div className="alumni-modal">
            {/* Modal Top */}
            <div className="alumni-modal-top">
              <div className="alumni-modal-photo-placeholder">
                <i className="fa-solid fa-user" style={{ color: "#fff" }}></i>
              </div>
              <div className="alumni-modal-identity">
                <h2>{selected.name}</h2>
                <p>{selected.currentJob} · {selected.company}</p>
                <div className="alumni-modal-stars">{renderStars(selected.rating)}</div>
              </div>
              <button className="alumni-modal-close" onClick={() => setSelected(null)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* Modal Body */}
            <div className="alumni-modal-body">
              {/* Info Grid */}
              <div className="alumni-modal-section">
                <h4>Informasi</h4>
                <div className="alumni-modal-info-grid">
                  <div className="alumni-modal-info-item">
                    <i className="fa-solid fa-graduation-cap"></i>
                    <div>
                      <span>Batch</span>
                      <p>{selected.batch}</p>
                    </div>
                  </div>
                  <div className="alumni-modal-info-item">
                    <i className="fa-solid fa-chalkboard-user"></i>
                    <div>
                      <span>Kelas</span>
                      <p>{selected.class}</p>
                    </div>
                  </div>
                  <div className="alumni-modal-info-item">
                    <i className="fa-solid fa-location-dot"></i>
                    <div>
                      <span>Asal</span>
                      <p>{selected.origin}</p>
                    </div>
                  </div>
                  <div className="alumni-modal-info-item">
                    <i className="fa-solid fa-building"></i>
                    <div>
                      <span>Perusahaan</span>
                      <p>{selected.company}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Destinations */}
              <div className="alumni-modal-section">
                <h4>Destinasi yang Pernah Dipimpin</h4>
                <div className="alumni-modal-destinations">
                  {selected.destinations.map((dest) => (
                    <span key={dest} className="alumni-modal-dest-tag">
                      <i className="fa-solid fa-plane"></i> {dest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div className="alumni-modal-section">
                <h4>Cerita Alumni</h4>
                <p className="alumni-modal-quote">{selected.testimonial}</p>
              </div>

              {/* Actions */}
              <div className="alumni-modal-actions">
                {selected.instagram && (
                  <Link
                    href={`https://instagram.com/${selected.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="alumni-modal-ig"
                  >
                    <i className="fa-brands fa-instagram"></i>
                    {selected.instagram}
                  </Link>
                )}
                <Link href="#daftar" className="alumni-modal-daftar" onClick={() => setSelected(null)}>
                  <i className="fa-solid fa-rocket"></i>
                  Daftar Sekarang
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}