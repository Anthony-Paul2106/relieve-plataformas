import Image from "next/image";
import { getExistingPublicImage } from "../lib/public-images";
import { whatsappLinks } from "./content";
import { WhatsAppOutlineIcon } from "./whatsapp-icon";

export function HeroSection() {
  const heroImage = getExistingPublicImage("/images/hero.webp");

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className={`hero-photo${heroImage ? " hero-photo--with-image" : ""}`}>
          {heroImage ? (
            <Image
              className="hero-image"
              src={heroImage}
              alt="Imagen ilustrativa de una plataforma elevadora articulada junto a una fachada."
              fill
              sizes="(min-width: 1601px) 1600px, 100vw"
              priority
            />
          ) : null}
        </div>
        <div className="hero-copy">
          <p className="hero-eyebrow">ALQUILER DE PLATAFORMAS ELEVADORAS</p>
          <h1 id="hero-title">
            <span>Alquiler de</span>
            <span>Plataformas</span>
            <span className="hero-title-accent">Elevadoras</span>
          </h1>
          <p className="hero-model">JLG 600 · Articulada</p>
          <span className="hero-accent-rule" aria-hidden="true" />
          <p className="hero-description">
            Opciones de acceso en altura para instalación, montaje y mantenimiento en Arequipa.
          </p>
          <a
            className="button hero-cta"
            href={whatsappLinks.project}
            aria-label="Consultar disponibilidad por WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppOutlineIcon />
            <span>Consultar disponibilidad</span>
            <span className="hero-cta-arrow" aria-hidden="true">→</span>
          </a>
          <p className="hero-availability">
            Comparte el tipo de trabajo, la ubicación y la fecha para revisar las opciones disponibles.
          </p>
        </div>
        <span className="hero-edge-accent" aria-hidden="true" />
      </div>
    </section>
  );
}
