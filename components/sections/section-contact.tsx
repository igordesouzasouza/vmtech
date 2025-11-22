"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Send, CheckCircle } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SectionContact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const formContainerRef = useRef<HTMLDivElement>(null);
  const inputsRef = useRef<HTMLInputElement[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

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

    // Animação do container do formulário
    if (formContainerRef.current) {
      gsap.fromTo(
        formContainerRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          delay: 0.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Animação dos inputs com stagger
    inputsRef.current.forEach((input, index) => {
      if (!input) return;
      gsap.fromTo(
        input,
        {
          opacity: 0,
          x: index % 2 === 0 ? -30 : 30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: 0.6 + index * 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    });

    // Animação do botão de submit
    const submitButton = formContainerRef.current?.querySelector("button[type='submit']");
    if (submitButton) {
      gsap.fromTo(
        submitButton,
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
          delay: 1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const service = formData.get('service') as string;
    const message = formData.get('message') as string;

    // Criar corpo do email
    const emailBody = `
Nome: ${name}
Email: ${email}
Telefone: ${phone}
Tipo de Serviço: ${service}

Mensagem:
${message}
    `.trim();

    // Enviar via mailto como fallback
    const mailtoLink = `mailto:arcondicionadovmtech@gmail.com?subject=Contato do Site VM Tech&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;

    setSubmitted(true);
    
    // Animação de sucesso
    if (formContainerRef.current) {
      gsap.fromTo(
        formContainerRef.current,
        {
          scale: 0.9,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
        }
      );
    }

    setTimeout(() => {
      setSubmitted(false);
      if (formRef.current) {
        formRef.current.reset();
      }
    }, 3000);
  };

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: '#12192A' }}
    >
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white">
            <span className="inline-block">Entre em</span>{" "}
            <span className="inline-block bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">
              Contato
            </span>
          </h2>
          <p ref={subtitleRef} className="text-xl text-gray-300 max-w-2xl mx-auto">
            Preencha o formulário abaixo e nossa equipe entrará em contato em breve
          </p>
        </div>

        <div ref={formContainerRef} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-700/50">
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
              <h3 className="text-2xl font-bold text-white mb-2">
                Mensagem enviada!
              </h3>
              <p className="text-gray-300">
                Entraremos em contato em breve.
              </p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                    Nome completo
                  </label>
                  <input
                    ref={(el) => {
                      if (el) inputsRef.current[0] = el;
                    }}
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-900/50 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    ref={(el) => {
                      if (el) inputsRef.current[1] = el;
                    }}
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-900/50 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-300 mb-2">
                    Telefone
                  </label>
                  <input
                    ref={(el) => {
                      if (el) inputsRef.current[2] = el;
                    }}
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-900/50 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    placeholder="(47) 98485-1442"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-300 mb-2">
                    Tipo de Serviço
                  </label>
                  <select
                    ref={(el) => {
                      if (el) inputsRef.current[3] = el as any;
                    }}
                    id="service"
                    name="service"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-900/50 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  >
                    <option value="">Selecione...</option>
                    <option value="instalacao">Instalação</option>
                    <option value="manutencao">Manutenção</option>
                    <option value="projeto">Projeto</option>
                    <option value="orcamento">Orçamento</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                  Mensagem
                </label>
                <textarea
                  ref={(el) => {
                    if (el) inputsRef.current[4] = el as any;
                  }}
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-900/50 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none"
                  placeholder="Conte-nos sobre sua necessidade..."
                />
              </div>
              <button
                type="submit"
                className="liquid-button w-full text-white rounded-lg text-lg font-semibold shadow-lg flex items-center justify-center gap-3"
                style={{ backgroundColor: '#0a0e1a', fontFamily: '"Momo Trust Display", sans-serif' }}
              >
                <Send className="w-5 h-5" />
                <span>Enviar Mensagem</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
