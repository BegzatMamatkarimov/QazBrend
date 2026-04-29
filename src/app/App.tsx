import { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuCard } from './components/MenuCard';
import { ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {ImageWithFallback} from "./components/ImageWithFallback.tsx";

const MENU_DATA = {
  salads: {
    label: 'Qazaq Republic',
    logo: 'qrr.jpeg',
    items: [
      { name: 'Шорты', price: 20990, description: 'S, M, L, XL', ingredients: 'Qazaq Republic', image: 'qr1.jpeg' },
      { name: 'Футболка', price: 21000, description: 'S, M, L, XL', ingredients: 'Qazaq Republic', image: 'qr2.jpeg' },
      { name: 'Кеңжейде overfit', price: 21990, description: 'S, M, L, XL', ingredients: 'Qazaq Republic', image: 'qr3.jpeg' },
      { name: 'Күрте', price: 32990, description: 'S, M, L, XL', ingredients: 'Qazaq Republic', image: 'qr4.jpeg' },
      { name: 'Футболка', price: 21000, description: 'S, M, L, XL', ingredients: 'Qazaq Republic', image: 'qr5.jpeg' },
      { name: 'Джинсы', price: 25990, description: 'S, M, L, XL', ingredients: 'Qazaq Republic', image: 'qr6.jpeg' },
      { name: 'Кепка', price: 12000, description: 'S, M, L, XL', ingredients: 'Qazaq Republic', image: 'qr7.jpeg' }
    ],
  },
  main: {
    label: 'Qoima',
    logo: 'qoi.jpeg',
    items: [
      { name: 'Рубашка', price: 18000, description: 'S, M, L, XL', ingredients: 'Qoima', image: 'qoi1.jpeg' },
      { name: 'Футболка', price: 14000, description: 'S, M, L, XL', ingredients: 'Qoima', image: 'qoi2.jpeg' },
      { name: 'Рубашка', price: 18000, description: 'S, M, L, XL', ingredients: 'Qoima', image: 'qoi3.jpeg' },
      { name: 'Лонгслив', price: 17000, description: 'S, M, L, XL', ingredients: 'Qoima', image: 'qoi4.jpeg' },
      { name: 'Худи', price: 22000, description: 'S, M, L, XL', ingredients: 'Qoima', image: 'qoi5.jpeg' },
    ]
  },
  fish: {
    label: 'Shoqan',
    logo: 'shoqan.jpeg',
    items: [
      { name: 'Куртка', price: 25000, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss1.jpeg' },
      { name: 'Костюм', price: 32000, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss2.jpeg' },
      { name: 'Костюм', price: 34000, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss3.jpeg' },
      { name: 'Стеганый жилет', price: 23000, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss4.jpeg' },
      { name: 'Костюм', price: 32000, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss5.jpeg' },
      { name: 'Костюм', price: 36000, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss6.jpeg' },
    ]
  },
  shashlyk: {
    label: 'Shoqai',
    logo: 'shoqai.jpeg',
    items: [
      { name: 'Красовки', price: 21000, description: 'От 30 до 45', ingredients: 'Shoqai', image: 'shoq1.jpeg' },
    ]
  },
  steaks: {
    label: 'Zulfiqar',
    logo: 'zul.jpeg',
    items: [
      { name: 'Сумка', price: 25000, description: '', ingredients: 'Zulfiqar', image: 'zul1.jpeg' },
    ]
  },
  snacks: {
    label: 'Taqiya Abaya',
    logo: 'taqi.jpeg',
    items: [
      { name: 'Тақия', price: 17000, description: 'S, M, L, XL', ingredients: 'Taqiya Abaya', image: 'taq1.jpeg' },
    ]
  },
  hot_drinks: {
    label: 'Qadam',
    logo: 'qadam.jpeg',
    items: [
      { name: 'Носки', price: 17000, description: 'S, M, L, XL', ingredients: 'Qadam', image: 'qad1.jpeg' },
    ]
  },
  drinks: {
    label: 'Kasym',
    logo: 'kasym.jpeg',
    items: [
      { name: 'Национальный костюм', price: 17000, description: 'S, M, L, XL', ingredients: 'Kasym', image: 'kas1.jpeg' },
          ]
  },
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('salads');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const categoryRefs = useRef<Record<string, HTMLElement | null>>({});

  type MenuCategory = { label: string;logo: string; items: Array<{ name: string; price: number; weight?: string; description: string; ingredients: string; image: string }> };
  const filteredMenu = Object.entries(MENU_DATA).reduce<Record<string, MenuCategory>>((acc, [id, data]) => {
    const filteredItems = data.items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ingredients.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filteredItems.length > 0) {
      acc[id] = {...data, items: filteredItems };
    }
    return acc;
  }, {});

  const visibleCategories = Object.entries(filteredMenu).map(([id, data]) => ({
    id,
    label: data.label
  }));

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
      const scrollPos = window.scrollY + 250;
      const current = Object.keys(filteredMenu).find(id => {
        const ref = categoryRefs.current[id];
        if (ref) {
          const top = ref.offsetTop;
          const bottom = top + ref.offsetHeight;
          return scrollPos >= top && scrollPos < bottom;
        }
        return false;
      });
      if (current) setActiveCategory(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filteredMenu]);

  const scrollToCategory = (id: string) => {
    const ref = categoryRefs.current[id];
    if (ref) {
      const top = ref.offsetTop - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
      <div className="min-h-screen bg-[#334155] font-sans text-white">
        <div className="fixed inset-0 pointer-events-none opacity-[0.06] z-0 overflow-hidden">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 Q25,40 50,50 T100,50 V100 H0 Z" fill="#fff"/>
            <path d="M0,60 Q25,50 50,60 T100,60 V100 H0 Z" fill="#fff"/>
            <path d="M0,70 Q25,60 50,70 T100,70 V100 H0 Z" fill="#fff"/>
          </svg>
        </div>

        <Hero searchQuery={searchQuery} onSearchChange={setSearchQuery}/>

        {visibleCategories.length > 0 && (
            <Navbar
                categories={visibleCategories}
                activeCategory={activeCategory}
                onCategoryChange={scrollToCategory}
            />
        )}

        <main className="relative z-10 px-4 pt-12 pb-32 max-w-lg mx-auto">
          <AnimatePresence mode="popLayout">
            {Object.entries(filteredMenu).length > 0 ? (
                Object.entries(filteredMenu).map(([id, data]) => (
                    <motion.section
                        key={id}
                        layout
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        ref={el => (categoryRefs.current[id] = el)}
                        className="mb-12"
                    >
                      <div className="flex flex-col items-center mb-6">
                        {/* Лого + текст */}
                        <div className="flex items-center gap-3 justify-center">
                          <img
                              src={data.logo}
                              alt="logo"
                              className="w-12 h-12 object-cover rounded-full"
                          />

                          <h2 className="font-serif text-2xl font-black text-white">
                            {data.label}
                          </h2>
                        </div>

                        {/* Линия снизу */}
                        <div className="mt-4 h-[1px] bg-white/30 w-full max-w-xs"/>
                      </div>
                      <div className="grid gap-4">
                        {data.items.map((item) => (
                            <MenuCard key={`${id}-${item.name}`} {...item} />
                        ))}
                      </div>
                    </motion.section>
                ))
            ) : (
                <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    className="py-20 text-center"
                >
                  <p className="font-serif text-xl italic text-white/80">Ничего не найдено...</p>
                </motion.div>
            )}
          </AnimatePresence>
        </main>
        <footer className="relative z-10 py-16 text-center bg-black/10 border-t border-white/20">
          <div className="w-20 h-20 mx-auto mb-4 rounded-xl overflow-hidden shadow-xl">
            <ImageWithFallback
                src="/qazBrend.png"
                alt="QazBrend"
                className="w-full h-full object-cover"
            />
          </div>
          <p className="font-serif text-white font-bold text-2xl italic mb-1">QazBrend</p>
          <p className="text-white/70 text-[10px] uppercase tracking-[0.2em]">ҚАЗАҚСТАН БРЕНДТЕРІ БІР ЖЕРДЕ</p>


        </footer>

        <div className="fixed bottom-6 right-6 flex flex-col items-end gap-4 z-[60]">
          <AnimatePresence>
            {showScrollTop && (
                <motion.button
                    initial={{scale: 0, opacity: 0}}
                    animate={{scale: 1, opacity: 1}}
                    exit={{scale: 0, opacity: 0}}
                    onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
                    className="w-12 h-12 bg-white text-[#475569] rounded-full shadow-2xl flex items-center justify-center border-2 border-white"
                >
                  <ChevronUp size={24}/>
                </motion.button>
            )}
          </AnimatePresence>
        </div>

        <style dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `
        }}/>
      </div>
  );
}
