import React, { useState, useEffect } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import { Container, Row, Col } from "react-bootstrap";
import { useLocation, Link } from "react-router-dom";
import {
  introdata,
  meta,
  worktimeline,
  dataabout,
  skills,
  services,
  contactConfig,
  socialprofils,
  codingactivity,
} from "../../content_option";
import { PortfolioGrid } from "../portfolio";
import { CertificateGrid } from "../certificate";

export const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredPanel, setHoveredPanel] = useState(null);
  const [isGalleryHovered, setIsGalleryHovered] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const location = useLocation();

  const slides = introdata.hero_slides || [];

  useEffect(() => {
    if (slides.length <= 1 || isGalleryHovered || lightboxPhoto) return;

    const intervalId = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setHoveredPanel(null);
    }, 4500);

    return () => clearInterval(intervalId);
  }, [slides.length, isGalleryHovered, lightboxPhoto]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  const handleSlideChange = (nextIndex) => {
    setCurrentSlide((nextIndex + slides.length) % slides.length);
    setHoveredPanel(null);
  };

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;

    const timer = setTimeout(() => {
      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [location.state]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activePhotos = slides[currentSlide] || [];

  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title> {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <div className="intro_sec d-block d-lg-flex align-items-center ">
          <div
            className="hero_gallery_wrap order-1 order-lg-2"
            onMouseEnter={() => setIsGalleryHovered(true)}
            onMouseLeave={() => {
              setIsGalleryHovered(false);
              setHoveredPanel(null);
            }}
          >
            <div className="hero_puzzle_grid">
              {activePhotos.map((photo, idx) => {
                const isExpanded = hoveredPanel === idx;
                const isDimmed = hoveredPanel !== null && hoveredPanel !== idx;
                return (
                  <div
                    key={photo.src}
                    className={`hero_puzzle_tile span-${photo.span || 6} ${
                      isExpanded ? "is-expanded" : ""
                    } ${isDimmed ? "is-dimmed" : ""}`}
                    onMouseEnter={() => setHoveredPanel(idx)}
                    onMouseLeave={() => setHoveredPanel(null)}
                    onClick={() => setLightboxPhoto(photo)}
                  >
                    <img src={photo.src} alt={photo.caption} />
                    <div className="hero_panel_overlay">
                      <span className="hero_panel_caption">{photo.caption}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {slides.length > 1 && (
              <div className="hero_gallery_controls">
                <div className="hero_gallery_nav">
                  <button
                    type="button"
                    className="hero_nav_btn"
                    onClick={() => handleSlideChange(currentSlide - 1)}
                    aria-label="Previous slide"
                  >
                    &#8249;
                  </button>
                  <div className="hero_slide_dots">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`hero_slide_dot ${
                          idx === currentSlide ? "active" : ""
                        }`}
                        onClick={() => handleSlideChange(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="hero_nav_btn"
                    onClick={() => handleSlideChange(currentSlide + 1)}
                    aria-label="Next slide"
                  >
                    &#8250;
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="text order-2 order-lg-1 d-lg-flex justify-content-center">
            <div className="align-self-center ">
              <div className="intro mx-auto">
                {introdata.badges && introdata.badges.length > 0 && (
                  <div className="hero_role_badges">
                    {introdata.badges.map((badge, idx) => (
                      <span key={idx} className="hero_role_badge">
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
                <h2 className="mb-1x">{introdata.title}</h2>
                <h1 className="fluidz-48 mb-1x">
                  <Typewriter
                    options={{
                      strings: [
                        introdata.animated.first,
                        introdata.animated.second,
                        introdata.animated.third,
                        introdata.animated.fourth,
                      ],
                      autoStart: true,
                      loop: true,
                      deleteSpeed: 10,
                    }}
                  />
                </h1>
                <p className="hero_desc">{introdata.description}</p>
                {introdata.highlights && introdata.highlights.length > 0 && (
                  <div className="hero_highlights">
                    {introdata.highlights.map((item, idx) => (
                      <div key={idx} className="hero_highlight_item">
                        <span className="hero_highlight_val">{item.value}</span>
                        <span className="hero_highlight_lbl">{item.label}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="intro_btn-action pb-4">
                  <button
                    type="button"
                    id="button_p"
                    className="ac_btn btn"
                    onClick={() => scrollToSection("home-portfolio")}
                  >
                    My Portfolio
                    <div className="ring one"></div>
                    <div className="ring two"></div>
                    <div className="ring three"></div>
                  </button>
                  <button
                    type="button"
                    id="button_h"
                    className="ac_btn btn"
                    onClick={() => scrollToSection("home-experience")}
                  >
                    Work Experience
                    <div className="ring one"></div>
                    <div className="ring two"></div>
                    <div className="ring three"></div>
                  </button>
                  <a href="assets/file/cv_yunif_revamp.pdf" download="CV_Yunif_Putra_Pradeka.pdf">
                    <div id="button_h" className="ac_btn btn">
                      Download My CV
                      <div className="ring one"></div>
                      <div className="ring two"></div>
                      <div className="ring three"></div>
                    </div>
                  </a>
                  <button
                    type="button"
                    id="button_h"
                    className="ac_btn btn"
                    onClick={() => scrollToSection("home-contact")}
                  >
                    Contact Me
                    <div className="ring one"></div>
                    <div className="ring two"></div>
                    <div className="ring three"></div>
                  </button>
                  <Link to="/motorcycles">
                    <div id="button_h" className="ac_btn btn">
                      My Motorcycles
                      <div className="ring one"></div>
                      <div className="ring two"></div>
                      <div className="ring three"></div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Container className="home_section home_activity_sec" id="home-activity">
          <Row className="mb-4 align-items-end">
            <Col lg="8">
              <h2 className="display-5 mb-2">Coding Activity</h2>
              <p className="activity_subtitle mb-3">{codingactivity.subtitle}</p>
              <hr className="t_border my-3 ml-0 text-left" />
            </Col>
            <Col lg="4" className="d-flex flex-wrap justify-content-lg-end gap-2 mb-3">
              <a
                href={socialprofils.github}
                target="_blank"
                rel="noopener noreferrer"
                className="activity_profile_pill"
              >
                GitHub @yunifp &rarr;
              </a>
              <a
                href={socialprofils.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="activity_profile_pill"
              >
                GitLab @darrenarmani &rarr;
              </a>
            </Col>
          </Row>

          <div className="activity_featured_card">
            <div className="activity_card_top">
              <div>
                <span className="activity_platform_tag">
                  {codingactivity.featured.platform}
                </span>
                <h3 className="activity_card_title">
                  {codingactivity.featured.title}
                </h3>
              </div>
              <a
                href={codingactivity.featured.link}
                target="_blank"
                rel="noopener noreferrer"
                className="activity_handle_link"
              >
                {codingactivity.featured.handle} &#8599;
              </a>
            </div>
            <div
              className="activity_img_wrap"
              onClick={() =>
                setLightboxPhoto({
                  src: codingactivity.featured.img,
                  caption: `${codingactivity.featured.platform} — ${codingactivity.featured.title}`,
                })
              }
            >
              <img
                src={codingactivity.featured.img}
                alt={codingactivity.featured.title}
              />
            </div>
            <p className="activity_card_caption">
              {codingactivity.featured.caption}
            </p>
          </div>

          <div className="activity_sub_grid">
            {codingactivity.cards.map((card, idx) => (
              <div key={idx} className="activity_sub_card">
                <div className="activity_card_top">
                  <div>
                    <span className="activity_platform_tag">
                      {card.platform}
                    </span>
                    <h3 className="activity_card_title">{card.title}</h3>
                  </div>
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="activity_handle_link"
                  >
                    {card.handle} &#8599;
                  </a>
                </div>
                <div
                  className="activity_img_wrap"
                  onClick={() =>
                    setLightboxPhoto({
                      src: card.img,
                      caption: `${card.platform} — ${card.title}`,
                    })
                  }
                >
                  <img src={card.img} alt={card.title} />
                </div>
                <p className="activity_card_caption">{card.caption}</p>
              </div>
            ))}
          </div>
        </Container>

        <Container className="home_section" id="home-portfolio">
          <Row className="mb-4">
            <Col lg="8">
              <h2 className="display-5 mb-3">Portfolio</h2>
              <hr className="t_border my-3 ml-0 text-left" />
            </Col>
          </Row>
          <PortfolioGrid />
        </Container>

        <Container className="home_section" id="home-experience">
          <Row className="mb-4">
            <Col lg="8">
              <h2 className="display-5 mb-3">Work Experience</h2>
              <hr className="t_border my-3 ml-0 text-left" />
            </Col>
          </Row>
          <div className="exp_timeline">
            {worktimeline.map((item, i) => (
              <div key={i} className="exp_card">
                <div className="exp_card_header">
                  <div>
                    <h3 className="exp_role">{item.role || item.jobtitle}</h3>
                    {item.company && (
                      <p className="exp_company">
                        {item.company}
                        {item.type && <span className="exp_type_badge">{item.type}</span>}
                      </p>
                    )}
                  </div>
                  <div className="exp_meta">
                    <span className="exp_date">{item.date}</span>
                    {item.where && <span className="exp_where">{item.where}</span>}
                  </div>
                </div>
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="exp_highlights">
                    {item.highlights.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Container>

        <Container className="home_section" id="home-certificate">
          <Row className="mb-4">
            <Col lg="8">
              <h2 className="display-5 mb-3">Certificates</h2>
              <hr className="t_border my-3 ml-0 text-left" />
            </Col>
          </Row>
          <CertificateGrid />
        </Container>

        <Container className="home_section" id="home-about">
          <Row className="mb-4">
            <Col lg="8">
              <h2 className="display-5 mb-3">About & Skills</h2>
              <hr className="t_border my-3 ml-0 text-left" />
            </Col>
          </Row>
          <Row className="mb-5">
            <Col lg="5">
              <h3 className="color_sec py-2">{dataabout.title}</h3>
            </Col>
            <Col lg="7" className="d-flex align-items-center">
              <p className="mb-0">{dataabout.aboutme}</p>
            </Col>
          </Row>
          <Row className="mb-5">
            <Col lg="5">
              <h3 className="color_sec py-2">Skills</h3>
            </Col>
            <Col lg="7">
              {skills.map((data, i) => (
                <div key={i}>
                  <h3 className="progress-title">{data.name}</h3>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      style={{ width: `${data.value}%` }}
                    >
                      <div className="progress-value">{data.value}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </Col>
          </Row>
          <Row>
            <Col lg="5">
              <h3 className="color_sec py-2">Services</h3>
            </Col>
            <Col lg="7">
              {services.map((data, i) => (
                <div className="service_ py-3" key={i}>
                  <h5 className="service__title">{data.title}</h5>
                  <p className="service_desc">{data.description}</p>
                </div>
              ))}
            </Col>
          </Row>
        </Container>

        <Container className="home_section home_contact_sec" id="home-contact">
          <Row className="mb-4">
            <Col lg="8">
              <h2 className="display-5 mb-3">Contact Me</h2>
              <hr className="t_border my-3 ml-0 text-left" />
            </Col>
          </Row>
          <div className="home_contact_grid">
            <a
              href={`mailto:${contactConfig.YOUR_EMAIL}`}
              className="home_contact_card"
            >
              <span className="home_contact_label">Email</span>
              <span className="home_contact_value">{contactConfig.YOUR_EMAIL}</span>
            </a>
            {contactConfig.YOUR_FONE && (
              <a
                href={`https://wa.me/62${contactConfig.YOUR_FONE.replace(/^0/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="home_contact_card"
              >
                <span className="home_contact_label">Phone / WhatsApp</span>
                <span className="home_contact_value">{contactConfig.YOUR_FONE}</span>
              </a>
            )}
            {socialprofils.linkedin && (
              <a
                href={socialprofils.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="home_contact_card"
              >
                <span className="home_contact_label">LinkedIn</span>
                <span className="home_contact_value">linkedin.com/in/yunifp</span>
              </a>
            )}
            {socialprofils.github && (
              <a
                href={socialprofils.github}
                target="_blank"
                rel="noopener noreferrer"
                className="home_contact_card"
              >
                <span className="home_contact_label">GitHub</span>
                <span className="home_contact_value">github.com/yunifp</span>
              </a>
            )}
          </div>
        </Container>

        {lightboxPhoto && (
          <div
            className="hero_lightbox"
            onClick={() => setLightboxPhoto(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="hero_lightbox_inner"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="hero_lightbox_close"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close preview"
              >
                &times;
              </button>
              <img src={lightboxPhoto.src} alt={lightboxPhoto.caption} />
              <p className="hero_lightbox_caption">{lightboxPhoto.caption}</p>
            </div>
          </div>
        )}
      </section>
    </HelmetProvider>
  );
};