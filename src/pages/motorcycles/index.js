import React, { useState, useEffect } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { meta, motorcycledata } from "../../content_option";

export const Motorcycles = () => {
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  return (
    <HelmetProvider>
      <Container className="moto_page">
        <Helmet>
          <meta charSet="utf-8" />
          <title>My Motorcycles | {meta.title}</title>
          <meta name="description" content={motorcycledata.subtitle} />
        </Helmet>

        {/* Magazine Masthead */}
        <header className="moto_masthead">
          <div className="moto_masthead_bar">
            <span>{motorcycledata.issue}</span>
            <span>{motorcycledata.edition}</span>
          </div>
          <div className="moto_masthead_title_wrap">
            <h1 className="moto_masthead_title">{motorcycledata.title}</h1>
            <p className="moto_masthead_sub">{motorcycledata.subtitle}</p>
          </div>
          <div className="moto_masthead_bar moto_masthead_bar--bottom">
            <span>CUSTOM GARAGE EDITORIAL</span>
            <Link to="/" className="moto_back_link">
              &larr; Back to Home
            </Link>
          </div>
        </header>

        {/* Highlight Pillars */}
        <section className="moto_pillars">
          {motorcycledata.badges.map((badge, i) => (
            <div key={i} className="moto_pillar_card">
              <span className="moto_pillar_tag">{badge.tag}</span>
              <h2 className="moto_pillar_value">{badge.value}</h2>
            </div>
          ))}
        </section>

        {/* Editorial Story + Spec Sheet Card */}
        <Row className="moto_editorial_spread g-4">
          <Col lg="6" className="d-flex flex-column justify-content-between">
            <div className="moto_story_box">
              <span className="moto_kicker">THE BUILD STORY</span>
              <blockquote className="moto_pullquote">
                {motorcycledata.quote}
              </blockquote>
              <p className="moto_story_text">{motorcycledata.story}</p>
            </div>
          </Col>

          <Col lg="6">
            <div className="moto_spec_card">
              <div className="moto_spec_header">
                <span className="moto_kicker">TECHNICAL SPECIFICATION</span>
                <span className="moto_spec_stamp">GARAGE BUILT ’96</span>
              </div>
              <dl className="moto_spec_list">
                {motorcycledata.specs.map((spec, idx) => (
                  <div key={idx} className="moto_spec_row">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Col>
        </Row>

        {/* Automotive Magazine Gallery */}
        <section className="moto_gallery_section">
          <div className="moto_section_head">
            <div>
              <span className="moto_kicker">PHOTOGRAPHIC FEATURE</span>
              <h2 className="moto_section_title">Gallery Spread</h2>
            </div>
            <span className="moto_plate_count">
              {String(motorcycledata.gallery.length).padStart(2, "0")} PLATES
            </span>
          </div>

          <div className="moto_mag_grid">
            {motorcycledata.gallery.map((item, idx) => (
              <figure
                key={idx}
                className={`moto_plate moto_plate--${item.layout || "half"} ${
                  item.img ? "has-img" : "no-img"
                }`}
                onClick={() => item.img && setLightboxItem(item)}
              >
                <div className="moto_plate_frame">
                  <span className="moto_plate_fig">{item.fig}</span>
                  {item.img ? (
                    <img src={item.img} alt={item.title} />
                  ) : (
                    <div className="moto_plate_placeholder">
                      <span className="moto_placeholder_label">PHOTO PLATE READY</span>
                      <p className="moto_placeholder_hint">
                        Menunggu foto motor untuk {item.fig}
                      </p>
                    </div>
                  )}
                </div>
                <figcaption className="moto_plate_caption">
                  <h3 className="moto_plate_title">{item.title}</h3>
                  <p className="moto_plate_desc">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {lightboxItem && (
          <div
            className="moto_lightbox"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="moto_lightbox_inner"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="moto_lightbox_close"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image"
              >
                &times;
              </button>
              <img src={lightboxItem.img} alt={lightboxItem.title} />
              <div className="moto_lightbox_meta">
                <span>{lightboxItem.fig}</span>
                <strong>{lightboxItem.title}</strong>
                <p>{lightboxItem.caption}</p>
              </div>
            </div>
          </div>
        )}
      </Container>
    </HelmetProvider>
  );
};
