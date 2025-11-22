"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SectionOne() {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!heroRef.current || !imageRef.current || !contentRef.current) return;

    // Parallax effect para a imagem com mais intensidade
    gsap.to(imageRef.current, {
      yPercent: 50,
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // Animação de entrada do título com split
    if (titleRef.current) {
      const titleLines = titleRef.current.querySelectorAll(".title-line");
      gsap.fromTo(
        titleLines,
        {
          opacity: 0,
          y: 100,
          rotationX: -90,
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }

    // Animação do contador de 0 a 18
    if (counterRef.current) {
      const counter = { value: 0 };
      gsap.to(counter, {
        value: 18,
        duration: 2,
        delay: 0.6,
        ease: "power2.out",
        onUpdate: function() {
          setCount(Math.round(counter.value));
        }
      });
    }

    // Animação do subtítulo
    if (subtitleRef.current) {
      gsap.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          delay: 0.4,
          ease: "back.out(1.7)",
        }
      );
    }

    // Animação dos botões com stagger
    if (buttonsRef.current) {
      const buttons = buttonsRef.current.querySelectorAll("button, a");
      gsap.fromTo(
        buttons,
        {
          opacity: 0,
          scale: 0.8,
          y: 30,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          delay: 0.7,
          stagger: 0.15,
          ease: "back.out(1.7)",
        }
      );
    }

    // Animação do scroll indicator
    const scrollIndicator = heroRef.current.querySelector(".scroll-indicator");
    if (scrollIndicator) {
      gsap.to(scrollIndicator, {
        y: 10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }

    // Efeito de fade out do conteúdo ao fazer scroll
    gsap.to(contentRef.current, {
      opacity: 0,
      y: -50,
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá! Estava navegando pelo site da VM Tech e tenho interesse em conhecer mais sobre os serviços de instalação de ar condicionado split. Gostaria de receber mais informações e um orçamento personalizado.");
    window.open(`https://wa.me/5547984851442?text=${message}`, "_blank");
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute("href");
    if (targetId) {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden"
      style={{ backgroundColor: '#12192A' }}
    >
      {/* Imagem de fundo com parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-0"
      >
        <div
          className="w-full h-[150%] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/dvsuu8wc3/image/upload/v1763833533/homem-de-tiro-completo-trabalhando-com-equipamento_kkje4w.jpg')",
          }}
        >
          {/* Overlay semi-transparente para manter a imagem visível */}
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(18, 25, 42, 0.7)' }} />
        </div>
      </div>

      {/* Conteúdo */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex items-center justify-center px-4"
      >
        <div className="max-w-5xl mx-auto text-center text-white">
          <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="title-line block">VM Tech</span>
            <span className="title-line block" style={{
              background: 'linear-gradient(to right, #2563eb, #0e7490)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              +<span ref={counterRef}>{count}</span> anos no Mercado
            </span>
          </h1>
          <p ref={subtitleRef} className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Instalação profissional de ar condicionado split. 
            Equipe especializada, garantia total e os melhores equipamentos do mercado.
          </p>
          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleWhatsApp}
              className="liquid-button text-white w-64 rounded-full text-lg font-semibold shadow-2xl flex items-center justify-center"
              style={{ backgroundColor: '#0a0e1a', fontFamily: '"Momo Trust Display", sans-serif' }}
            >
              <span>Fale com um Vendedor</span>
            </button>
            <a
              href="#servicos"
              onClick={handleSmoothScroll}
              className="text-white w-64 h-14 rounded-full text-lg font-semibold border-2 border-gray-400/50 hover:border-gray-300 transition-all duration-300 backdrop-blur-sm bg-gray-800/30 flex items-center justify-center"
              style={{ fontFamily: '"Momo Trust Display", sans-serif' }}
            >
              Nossos Serviços
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-gray-400/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400/50 rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
}