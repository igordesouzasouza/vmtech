"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, Phone, Mail } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SectionCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    // Animação do ícone com rotação
    if (iconRef.current) {
      gsap.fromTo(
        iconRef.current,
        {
          opacity: 0,
          scale: 0,
          rotation: -180,
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Animação do título
    if (titleRef.current) {
      const titleWords = titleRef.current.querySelectorAll("span");
      gsap.fromTo(
        titleWords,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Animação do subtítulo
    if (subtitleRef.current) {
      gsap.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          x: -30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Animação dos botões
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
          delay: 0.4,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }


    // Animação dos cards de contato
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 50,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay: 0.6 + index * 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Efeito hover
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -5,
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });

    // Animação do background
    const bgPattern = sectionRef.current.querySelector(".bg-pattern");
    if (bgPattern) {
      gsap.to(bgPattern, {
        x: "100%",
        duration: 20,
        repeat: -1,
        ease: "none",
      });
    }
  }, []);

  const handleContact = () => {
    const message = encodeURIComponent("Olá! Estava navegando pelo site da VM Tech e tenho interesse em conhecer mais sobre os serviços de instalação de ar condicionado split. Gostaria de receber mais informações e um orçamento personalizado.");
    window.open(`https://wa.me/5547984851442?text=${message}`, "_blank");
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#12192A' }}
    >
      {/* Background uniforme */}
      <div className="absolute inset-0" style={{ backgroundColor: '#12192A' }}></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <div ref={contentRef} className="text-center text-white">
          <div ref={iconRef}>
            <MessageCircle className="w-16 h-16 mx-auto mb-6 opacity-90 text-blue-500" />
          </div>
          <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="inline-block">Pronto para instalar</span>{" "}
            <span className="inline-block">seu ar condicionado?</span>
          </h2>
          <p ref={subtitleRef} className="text-xl md:text-2xl mb-10 text-gray-300 max-w-2xl mx-auto">
            Fale com um de nossos especialistas e descubra a melhor solução em ar condicionado split para você
          </p>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={handleContact}
              className="liquid-button main-cta-button text-white w-64 rounded-full text-lg font-bold shadow-2xl flex items-center justify-center gap-3"
              style={{ backgroundColor: '#0a0e1a', fontFamily: '"Momo Trust Display", sans-serif' }}
            >
              <Phone className="w-5 h-5" />
              <span className="!text-[15px]">Falar com Vendedor Agora</span>
            </button>
            <a
              href="mailto:arcondicionadovmtech@gmail.com"
              className="bg-gray-800/50 backdrop-blur-sm text-white w-64 h-14 rounded-full text-lg font-semibold border-2 border-gray-600/50 hover:bg-gray-700/50 transition-all duration-300 flex items-center justify-center gap-3"
              style={{ fontFamily: '"Momo Trust Display", sans-serif' }}
            >
              <Mail className="w-5 h-5" />
              Enviar Email
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div
              ref={(el) => {
                if (el) cardsRef.current[0] = el;
              }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50"
            >
              <Phone className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
              <p className="font-semibold mb-1 text-white">Telefone</p>
              <p className="text-gray-300">(47) 98485-1442</p>
            </div>
            <div
              ref={(el) => {
                if (el) cardsRef.current[1] = el;
              }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50"
            >
              <Mail className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
              <p className="font-semibold mb-1 text-white">Email</p>
              <p className="text-gray-300">arcondicionadovmtech@gmail.com</p>
            </div>
            <div
              ref={(el) => {
                if (el) cardsRef.current[2] = el;
              }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50"
            >
              <MessageCircle className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
              <p className="font-semibold mb-1 text-white">WhatsApp</p>
              <p className="text-gray-300">Atendimento 24/7</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
