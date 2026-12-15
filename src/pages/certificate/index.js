import React, { useState } from "react";
import "../portfolio/style.css";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { datacertificate, meta } from "../../content_option";

const CertificateItem = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = (e) => {
    if (e.target.closest("a")) return;
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="po_card">
      <div
        className={`po_item ${isOpen ? "is-open" : ""}`}
        onClick={handleToggle}
      >
        <img src={data.img} alt={data.description} />
        <div className="content">
          <p>{data.description}</p>
          <a href={data.link} download>
            See Certificate
          </a>
        </div>
      </div>
      <div className="po_card_meta">
        <h3 className="po_card_title">{data.description}</h3>
      </div>
    </div>
  );
};

export const CertificateGrid = () => {
  return (
    <div className="mb-5 po_items_ho">
      {datacertificate.map((data, i) => (
        <CertificateItem key={i} data={data} />
      ))}
    </div>
  );
};

export const Certificate = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Certificate | {meta.title} </title>{" "}
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4"> Certificate </h1>{" "}
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <CertificateGrid />
      </Container>
    </HelmetProvider>
  );
};
