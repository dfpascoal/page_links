import { useState } from "react";
import { MapPin, ChevronDown, Gift } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./components/ui/dialog";
import { Button } from "./components/ui/button";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const WhatsAppIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path d="M23.498 6.186a3.01 3.01 0 0 0-2.12-2.13C19.52 3.545 12 3.545 12 3.545s-7.52 0-9.378.511a3.01 3.01 0 0 0-2.12 2.13C0 8.07 0 12 0 12s0 3.93.502 5.814a3.01 3.01 0 0 0 2.12 2.13C4.48 20.455 12 20.455 12 20.455s7.52 0 9.378-.511a3.01 3.01 0 0 0 2.12-2.13C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
  </svg>
);

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white shadow-[0_10px_25px_rgba(0,0,0,0.12)] ${className}`}>
      {children}
    </div>
  );
}

function RowCTA({
  title,
  subtitle,
  onClick,
}: {
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <Card className="px-4 py-4 hover:shadow-xl transition-all">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[#7D26CD] font-bold">
            <MapPin className="w-5 h-5 shrink-0" />
            <span className="truncate">{title}</span>
          </div>
          <div className="text-sm text-gray-600 mt-0.5">{subtitle}</div>
        </div>

        <Button
          onClick={onClick}
          className="shrink-0 h-10 rounded-md bg-[#1DB954] hover:bg-[#17A44B] text-white font-bold px-5 shadow-md hover:shadow-lg transition-all"
        >
          <span className="flex items-center gap-2">
            <WhatsAppIcon className="w-4 h-4" />
            Falar
          </span>
        </Button>
      </div>
    </Card>
  );
}

export default function App() {
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  const waLoja1 = "https://wa.me/558699391222";
  const waLoja2 = "https://wa.me/5586995956868";

  const abrir = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#7D26CD] to-[#5C1EA0] flex items-center justify-center px-4 py-6 sm:py-8">
      <div className="w-full max-w-md">
        <Card className="overflow-hidden rounded-[32px] shadow-2xl">
          <div className="bg-gradient-to-br from-[#7D26CD] to-[#6B1FB5] px-6 pt-6 pb-5 text-center relative">
            <img
              src="/images/logo_otica.png"
              alt="Ótica Popular"
              className="mx-auto w-16 h-16 rounded-full object-cover shadow-lg ring-4 ring-white/20"
            />

            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Ótica <span className="text-[#FFD44D]">Popular</span>
            </h1>

            <p className="mt-2 text-base font-semibold text-white/95">
              Sua visão é a nossa missão
            </p>

            <p className="mt-1 text-sm text-white/80 font-medium">
              <span className="text-[#FFD44D] font-bold">18 anos</span> cuidando de você em Parnaíba
            </p>

            <div className="mt-4 flex justify-center gap-3 sm:gap-4">
              <a
                href={waLoja1}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-md bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#7D26CD] transition-all hover:scale-110 shadow-lg"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>

              <a
                href="https://www.tiktok.com/@oticaspopular.pi?_r=1&_t=ZS-92vm1RbEhq3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-md bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#7D26CD] transition-all hover:scale-110 shadow-lg"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>

              <a
                href="https://www.facebook.com/oticapopularphb/?locale=pt_BR"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-md bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#7D26CD] transition-all hover:scale-110 shadow-lg"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>

              <a
                href="https://youtube.com/@oticapopularphb?si=jiunZcmOjGBbISu4"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-md bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#7D26CD] transition-all hover:scale-110 shadow-lg"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
              <div className="w-10 h-10 rounded-md bg-white shadow-lg flex items-center justify-center">
                <ChevronDown className="w-5 h-5 text-[#7D26CD] animate-bounce" />
              </div>
            </div>
          </div>

          <div className="px-4 pb-5 pt-7 space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/banner.jpg"
                alt="Banner Promocional"
                className="w-full h-28 sm:h-32 object-cover"
              />
            </div>

            <Button
              onClick={() => abrir(waLoja1)}
              className="w-full h-16 sm:h-[68px] rounded-2xl bg-[#1DB954] hover:bg-[#17A44B] text-white shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="flex items-center gap-3">
                <WhatsAppIcon className="w-8 h-8" />
                <div className="text-left leading-tight">
                  <div className="text-sm sm:text-base font-extrabold tracking-wide">
                    Traga sua receita e
                  </div>
                  <div className="text-sm sm:text-base font-extrabold tracking-wide">
                    fale agora no <span className="text-[#FFD44D]">WhatsApp</span>
                  </div>
                </div>
              </div>
            </Button>

            <Card className="px-4 py-4 bg-gradient-to-br from-[#FFD44D]/20 to-[#FFF2CC]/30 border-2 border-[#FFD44D]/50">
              <div className="flex items-start gap-3">
                <div className="text-3xl">🎁</div>
                <div className="flex-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#7D26CD]">
                    Até <span className="text-[#FFD44D]">R$250</span> OFF
                  </div>
                  <div className="text-sm text-[#7D26CD]/90 font-medium">
                    na compra do seu óculos
                  </div>

                  <Button
                    onClick={() => setIsLocationModalOpen(true)}
                    className="mt-3 w-full h-12 rounded-md bg-[#FFD700] hover:bg-[#FFC700] text-[#7D26CD] font-extrabold shadow-lg hover:shadow-xl transition-all"
                  >
                    QUERO MEU DESCONTO
                  </Button>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              <RowCTA
                title="Ótica Popular – Centro"
                subtitle="Falar no WhatsApp"
                onClick={() => abrir(waLoja1)}
              />
              <RowCTA
                title="Ótica Popular – Loja 02"
                subtitle="Falar no WhatsApp"
                onClick={() => abrir(waLoja2)}
              />
            </div>

            <Card className="px-4 py-4 bg-gradient-to-br from-[#7D26CD] to-[#6B1FB5] text-white">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  <Gift className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="font-extrabold text-lg">Indicou, comprou, ganhou!</div>
                  <div className="text-sm text-white/95">
                    Ganhe <span className="text-[#FFD44D] font-bold">R$50</span> indicando um amigo
                  </div>

                  <Button
                    onClick={() => abrir("https://indiqueganhemasi.com.br")}
                    className="mt-3 w-full h-12 rounded-md bg-[#FFD700] hover:bg-[#FFC700] text-[#7D26CD] font-extrabold shadow-lg hover:shadow-xl transition-all"
                  >
                    QUERO INDICAR E GANHAR
                  </Button>
                </div>
              </div>
            </Card>

            <div className="text-center text-xs text-gray-500 pt-2">
              Ótica Popular © Parnaíba-PI | Desde 2008
            </div>
          </div>
        </Card>

        <Dialog open={isLocationModalOpen} onOpenChange={setIsLocationModalOpen}>
          <DialogContent className="bg-white rounded-3xl max-w-sm mx-4 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-[#7D26CD] text-2xl text-center mb-2 font-extrabold">
                Veja como chegar
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-3">
              <Button
                onClick={() => {
                  abrir(
                    "https://www.google.com/maps?q=R.+Riachuelo,+510+-+SL-02,+Centro,+Parna%C3%ADba+-+PI"
                  );
                  setIsLocationModalOpen(false);
                }}
                className="w-full bg-[#7D26CD] hover:bg-[#6B1FB5] text-white h-14 text-base font-bold rounded-2xl shadow-md"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Loja 1 — <span className="text-[#FFD44D]">Centro</span>
              </Button>

              <Button
                onClick={() => {
                  abrir(
                    "https://www.google.com/maps?q=Av.+Jo%C3%A3o+Silva+Filho,+2078+-+Parna%C3%ADba,+PI"
                  );
                  setIsLocationModalOpen(false);
                }}
                className="w-full bg-[#7D26CD] hover:bg-[#6B1FB5] text-white h-14 text-base font-bold rounded-2xl shadow-md"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Loja 2 — <span className="text-[#FFD44D]">Av. João Silva</span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}