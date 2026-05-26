import { BusinessCard } from "../types";
import { Cpu, Settings2, ShieldAlert, Check } from "lucide-react";

interface BusinessProps {
  cards: BusinessCard[];
}

export default function Business({ cards }: BusinessProps) {
  // Return icon specifically suited for the core cards
  const getCardIcon = (id: string) => {
    switch (id) {
      case "precision_machining":
        return <Cpu className="h-5 w-5 text-cyan-400" />;
      case "industrial_equipment":
        return <Settings2 className="h-5 w-5 text-cyan-400" />;
      case "oem_supply":
        return <ShieldAlert className="h-5 w-5 text-cyan-400" />;
      default:
        return <Cpu className="h-5 w-5 text-cyan-400" />;
    }
  };

  return (
    <section id="business" className="py-24 bg-slate-950 border-b border-slate-900 relative">
      <div className="absolute left-0 top-1/3 w-80 h-80 bg-cyan-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border-l-4 border-cyan-500 pl-4 mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
            02. Operations & Services
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans mt-2">
            사업영역 (LOB)
          </h2>
        </div>

        {/* 3 cards layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-slate-900/60 rounded border border-slate-800/90 overflow-hidden hover:border-cyan-500/40 transition-all duration-300 group flex flex-col justify-between shadow-xl"
            >
              {/* Card Image Banner */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-85 group-hover:brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating Technical Tech Badge */}
                <span className="absolute top-4 right-4 bg-slate-950/80 border border-slate-800/80 rounded px-2 py-1 font-mono text-[9px] tracking-wider text-cyan-400 font-bold uppercase">
                  {card.id.replace("_", " ")}
                </span>
              </div>

              {/* Card Contents */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="p-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400">
                      {getCardIcon(card.id)}
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mt-4">
                    {card.description}
                  </p>
                </div>

                {/* Sub Highlights items */}
                <div className="mt-6 pt-5 border-t border-slate-800/80">
                  <span className="font-mono text-[10px] tracking-widest text-slate-500 uppercase font-bold block mb-3">
                    주요 생산 가치 및 역량
                  </span>
                  <ul className="space-y-2">
                    {card.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-400">
                        <Check className="h-3 w-3 text-cyan-400 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
