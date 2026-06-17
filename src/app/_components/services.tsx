"use client";

import { WhatsappLogoIcon } from "@phosphor-icons/react";
import useEmblaCarousel from "embla-carousel-react";
import { Scale } from "lucide-react";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

const services = [
  {
    title: "Direito Penal",
    description:
      "Defesa estratégica e firme, sempre respeitando os direitos fundamentais.",
    icon: <Scale />,
  },
];

export function Services() {
  const [emblaRef] = useEmblaCarousel({
    loop: false,
    align: "center",
    slidesToScroll: 1,
  });

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

  const whatsappMessage =
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE || "";

  const googleAdsId =
    process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";

  const handleWhatsappClick = (title: string) => {
    // Google Ads Conversion
    if (window.gtag) {
      window.gtag("event", "conversion", {
        send_to: `${googleAdsId}/COLE_AQUI_SEU_LABEL_DE_CONVERSAO`,
      });
    }

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `${whatsappMessage} (${title})`
    )}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="bg-[#dcd4c1] py-16">
      <div className="container mx-auto px-4">
        <h2
          id="Areas"
          className="text-4xl font-bold mb-12 text-center text-[#002B5B]"
        >
          Áreas de Atuação
        </h2>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex justify-center">
              {services.map((item, index) => (
                <div
                  key={index}
                  className="w-full max-w-xl px-3"
                >
                  <article className="bg-[#001F3F] text-white rounded-2xl p-6 space-y-4 h-full flex flex-col shadow-lg">
                    <div className="flex-1">
                      <div className="flex gap-3">
                        <span className="text-3xl">
                          {item.icon}
                        </span>

                        <div>
                          <h3 className="font-bold text-xl my-1">
                            {item.title}
                          </h3>

                          <p className="text-[#F0E68C] text-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-700 pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleWhatsappClick(item.title)
                        }
                        className="flex items-center justify-center gap-2 w-full hover:bg-[#F0E68C] hover:text-[#001F3F] px-4 py-2 rounded-md duration-300"
                      >
                        <WhatsappLogoIcon className="w-5 h-5" />
                        Entrar em contato
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}