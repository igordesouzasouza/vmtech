"use client";

import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const testimonials = [
  {
    name: "Carlos Silva",
    content: "A VM Tech transformou nosso escritório. O ambiente ficou muito mais confortável e a conta de energia diminuiu significativamente. Recomendo!",
    rating: 5,
  },
  {
    name: "Maria Santos",
    content: "Serviço impecável desde o projeto até a instalação. Equipe profissional e atenciosa. Nossos clientes elogiam o conforto térmico constantemente.",
    rating: 5,
  },
  {
    name: "Roberto Oliveira",
    content: "Melhor investimento que fizemos. A VM Tech entregou exatamente o que prometeu, com qualidade superior e dentro do prazo estabelecido.",
    rating: 5,
  },
  {
    name: "Ana Paula Costa",
    content: "Trabalho em parceria com a VM Tech há anos. Sempre entregam projetos inovadores e soluções personalizadas para cada cliente.",
    rating: 5,
  },
  {
    name: "Fernando Alves",
    content: "A manutenção preventiva da VM Tech mantém nossos sistemas sempre em perfeito funcionamento. Equipe técnica de primeira linha!",
    rating: 5,
  },
  {
    name: "Juliana Martins",
    content: "Instalação rápida, limpa e profissional. O ambiente do escritório ficou perfeito e a equipe está muito mais produtiva agora.",
    rating: 5,
  },
  {
    name: "Ricardo Pereira",
    content: "Sistema de climatização central instalado em todo o hotel. Nossos hóspedes elogiam o conforto e a eficiência energética é impressionante.",
    rating: 5,
  },
  {
    name: "Patricia Lima",
    content: "Projeto completo de climatização para todas as salas. Crianças e professores muito mais confortáveis. Excelente trabalho!",
    rating: 5,
  },
];

export default function SectionTestimonials() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden" style={{ backgroundColor: '#12192A' }}>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="mb-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              O que nossos{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">
                clientes dizem
              </span>
            </h2>
          </div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Mais de 1000 projetos realizados com satisfação garantida
          </p>
        </div>

        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            loopAdditionalSlides={2}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={600}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 200,
              modifier: 1,
              slideShadows: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 0,
                  depth: 150,
                  modifier: 1,
                },
              },
              1024: {
                slidesPerView: 2.5,
                spaceBetween: 40,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 0,
                  depth: 200,
                  modifier: 1,
                },
              },
            }}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-700 relative w-full h-full flex flex-col hover:border-blue-500/50">
                  <Quote className="w-12 h-12 text-blue-400/20 absolute top-6 right-6" />
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div>
                      <p className="font-bold text-white">{testimonial.name}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed italic flex-grow">
                    "{testimonial.content}"
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-500 transition-all duration-300 hover:scale-110 hidden md:flex border border-gray-700">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-500 transition-all duration-300 hover:scale-110 hidden md:flex border border-gray-700">
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      <style jsx global>{`
        .testimonials-swiper {
          padding: 20px 0 60px 0;
        }
        .testimonials-swiper .swiper-wrapper {
          transition-timing-function: ease-in-out;
        }
        .testimonials-swiper .swiper-slide {
          height: auto;
          transition: all 0.3s ease-in-out;
        }
        .testimonials-swiper .swiper-pagination {
          position: relative;
          margin-top: 2rem;
        }
        .testimonials-swiper .swiper-pagination-bullet {
          background: #60a5fa;
          opacity: 0.3;
          width: 12px;
          height: 12px;
        }
        .testimonials-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: #60a5fa;
          width: 24px;
          border-radius: 6px;
        }
      `}</style>
    </section>
  );
}