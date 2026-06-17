"use client";

import Image from "next/image";
import erickimg from "../../../public/fotos-perfil/WhatsApp Image 2025-05-28 at 14.22.00 (1).jpeg";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export function Hero() {
  const handleContactClick = () => {
    if (window.gtag) {
      window.gtag("event", "conversion", {
        send_to: "AW-388573301/u3bWCNeQxsAcEPXQpLkB",
      });
    }

    window.open(
      "https://wa.me/558199144073?text=Olá vim pelo site gostaria de mais informações.",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="bg-[#dcd4c1] relative overflow-hidden pt-40 md:pt-16">
      <div className="absolute inset-0 md:hidden">
        <Image
          src={erickimg}
          alt="Foto de Erick Heráclio"
          fill
          className="object-cover object-center opacity-15"
          priority
        />
      </div>

      <div className="container mx-auto relative z-10 px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-[#002B5B] text-4xl md:text-5xl lg:text-6xl font-serif leading-tight font-bold">
              Defendendo
              <br />
              Seus Direitos
              <br />
              com Excelência
              <br />e Ética
            </h1>

            <p className="text-[#1f2937] text-lg max-w-xl mx-auto md:mx-0">
              Atendimento jurídico especializado, com compromisso,
              transparência e dedicação para proteger os seus direitos.
            </p>

            <button
              type="button"
              onClick={handleContactClick}
              className="bg-[#c8a96a] text-white font-semibold px-8 py-3 rounded-md hover:bg-[#b28a52] transition duration-300 shadow-md"
            >
              Entre em Contato
            </button>
          </div>

          <div className="hidden md:flex justify-center">
            <div className="relative w-[320px] lg:w-[420px] h-[420px]">
              <Image
                src={erickimg}
                alt="Foto de Erick Heráclio"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}