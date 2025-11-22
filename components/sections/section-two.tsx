"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AirVent, Wrench, Shield, Zap, Users, Award } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    icon: AirVent,
    title: "Instalação de Split",
    description: "Instalação profissional de ar condicionado split com equipe especializada e garantia de qualidade.",
    color: "from-blue-600 to-blue-700",
  },
  {
    icon: Wrench,
    title: "Manutenção Preventiva",
    description: "Manutenção regular para garantir eficiência e durabilidade dos seus equipamentos split.",
    color: "from-cyan-600 to-cyan-700",
  },
  {
    icon: Shield,
    title: "Garantia Total",
    description: "Todos os nossos serviços vêm com garantia completa e suporte técnico especializado.",
    color: "from-green-600 to-green-700",
  },
  {
    icon: Zap,
    title: "Eficiência Energética",
    description: "Equipamentos split que reduzem consumo de energia e custos operacionais.",
    color: "from-yellow-600 to-yellow-700",
  },
  {
    icon: Users,
    title: "Atendimento Personalizado",
    description: "Projetos sob medida para atender suas necessidades específicas de climatização.",
    color: "from-purple-600 to-purple-700",
  },
  {
    icon: Award,
    title: "Qualidade Certificada",
    description: "Trabalhamos apenas com as melhores marcas de ar condicionado split do mercado.",
    color: "from-pink-600 to-pink-700",
  },
];

export default function SectionTwo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Animação do título com split
    if (titleRef.current) {
      const titleWords = titleRef.current.querySelectorAll("span");
      gsap.fromTo(
        titleWords,
        {
          opacity: 0,
          y: 50,
          rotationX: -45,
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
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

    // Animação dos cards com efeito mais elaborado
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      
      const icon = card.querySelector(".service-icon");
      const title = card.querySelector(".service-title");
      const description = card.querySelector(".service-description");

      // Animação do card
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 80,
          scale: 0.8,
          rotationY: -15,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationY: 0,
          duration: 0.4,
          delay: index * 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );

      // Animação do ícone
      if (icon) {
        gsap.fromTo(
          icon,
          {
            scale: 0,
            rotation: -180,
          },
          {
            scale: 1,
            rotation: 0,
            duration: 0.6,
            delay: index * 0.1 + 0.2,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      }

      // Animação do título
      if (title) {
        gsap.fromTo(
          title,
          {
            opacity: 0,
            x: -20,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: index * 0.1 + 0.3,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      }

      // Animação da descrição
      if (description) {
        gsap.fromTo(
          description,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1 + 0.4,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      }

      // Efeito hover com GSAP
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -10,
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out",
        });
        if (icon) {
          gsap.to(icon, {
            rotation: 360,
            scale: 1.1,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
        if (icon) {
          gsap.to(icon, {
            rotation: 0,
            scale: 1,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      });
    });
  }, []);

  return (
    <section
      id="servicos"
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: '#12192A' }}
    >
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white">
            <span className="inline-block">Por que escolher a</span>{" "}
            <span className="inline-block bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">
              VM Tech?
            </span>
          </h2>
          <p ref={subtitleRef} className="text-xl text-gray-300 max-w-2xl mx-auto">
            Especialistas em instalação de ar condicionado split com tecnologia de ponta e atendimento de excelência
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700/50 cursor-pointer"
              >
                <div className={`service-icon w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="service-title text-2xl font-bold mb-4 text-white">
                  {service.title}
                </h3>
                <p className="service-description text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
