import { ImageWithFallback } from './ImageWithFallback';
import { Search} from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Hero({ searchQuery, onSearchChange }: HeroProps) {
  return (
    <div className="relative h-[40vh] w-full flex flex-col justify-end px-6 pb-12">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <ImageWithFallback
          src="/aues.jpeg"
          alt="aues"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#334155] via-[#334155]/70 to-black/40" />
      </div>

      <div className="relative z-10 space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <ImageWithFallback
              src="/qazBrend.png"
              alt="QazBrend"
              className="w-15 h-15 bg-white rounded-lg flex items-center justify-center shadow-lg"
          />
          <span className="font-serif text-white/95 font-bold tracking-wide text-xs uppercase bg-white/20 px-3 py-1 rounded-full border border-white/40 backdrop-blur-sm">
            QazBrend
          </span>
        </div>
        <h1 className="font-serif text-4xl text-white font-black leading-tight drop-shadow-md">
          AUES
        </h1>
        <p className="font-sans text-white/90 text-sm max-w-[280px] drop-shadow-sm">
          Бір қосымшада үздік топтамалар, стиль мен сапа бір жерде.
        </p>
      </div>

      <div className="absolute bottom-[-20px] left-0 w-full px-6 z-20">
        <div className="relative group">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по брендам..."
            className="w-full bg-white backdrop-blur-md border-2 border-white/50 rounded-2xl py-4 pl-12 pr-4 shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:border-white text-[#1e293b] placeholder-[#64748b]"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#475569] w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
