import React, { useState, useEffect } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataportfolio, meta } from "../../content_option";

const PortfolioItem = ({ data }) => {
  const images = Array.isArray(data.img)
    ? data.img.filter(Boolean)
    : data.img
    ? [data.img]
    : [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  useEffect(() => {
    if (images.length <= 1) return;

    const intervalId = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(intervalId);
  }, [images.length]);

  const handleCardToggle = (e) => {
    if (e.target.closest("a")) return;
    setIsOverlayOpen((prev) => !prev);
  };

  return (
    <div className="po_card">
      <div
        className={`po_item ${images.length === 0 ? "po_item--no-img" : ""} ${
          isOverlayOpen ? "is-open" : ""
        }`}
        onClick={handleCardToggle}
      >
        {images.length > 1 ? (
          <div className="po_slider">
            <div
              className="po_slider_track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {images.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={`${data.title || data.description} - ${idx + 1}`}
                  className="po_slider_slide"
                />
              ))}
            </div>
            <div className="po_slider_dots" aria-hidden="true">
              {images.map((src, idx) => (
                <span
                  key={src}
                  className={`po_slider_dot ${idx === currentIndex ? "active" : ""}`}
                />
              ))}
            </div>
          </div>
        ) : images.length === 1 ? (
          <img src={images[0]} alt={data.title || data.description} />
        ) : (
          <div className="po_placeholder">
            <span className="po_placeholder_badge">Image Coming Soon</span>
            {data.tech && <p className="po_placeholder_tech">{data.tech}</p>}
          </div>
        )}
        <div className="content">
          {data.title && <h4 className="po_content_title">{data.title}</h4>}
          <p>{data.description}</p>
          {data.link && (
            <a href={data.link} target="_blank" rel="noopener noreferrer">
              view project
            </a>
          )}
        </div>
      </div>
      <div className="po_card_meta">
        <h3 className="po_card_title">{data.title || data.description}</h3>
        {data.role && <p className="po_card_role">{data.role}</p>}
      </div>
    </div>
  );
};

export const PortfolioGrid = () => {
  return (
    <div className="mb-5 po_items_ho">
      {dataportfolio.map((data, i) => (
        <PortfolioItem key={i} data={data} />
      ))}
    </div>
  );
};

export const Portfolio = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Portfolio | {meta.title} </title>{" "}
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4"> Portfolio </h1>{" "}
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <PortfolioGrid />
      </Container>
    </HelmetProvider>
  );
};
