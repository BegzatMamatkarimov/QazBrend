import { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuCard } from './components/MenuCard';
import { Bell, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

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
      { name: 'Куртка', price: 4500, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss1.jpeg' },
      { name: 'Костюм', price: 4500, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss2.jpeg' },
      { name: 'Костюм', price: 4500, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss3.jpeg' },
      { name: 'Стеганый жилет', price: 4500, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss4.jpeg' },
      { name: 'Костюм', price: 4500, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss5.jpeg' },
      { name: 'Костюм', price: 4500, description: 'S, M, L, XL', ingredients: 'Shoqan', image: 'ss6.jpeg' },
    ]
  },
  shashlyk: {
    label: 'Shoqai',
    logo: 'shoqai.jpeg',
    items: [
      { name: 'Кусковой', price: 780, description: 'Мясо кусочками на углях', ingredients: 'Мясо, маринад, специи', image: 'shashlik-iz-govyadini-7.jpg' },
      { name: 'Фарш (люля)', price: 720, description: 'Сочный люля-кебаб', ingredients: 'Фарш, лук, специи', image: 'cjd2asc5vr57rffrjymqyvuzzo46bjdx.jpg' },
      { name: 'Утка', price: 700, description: 'Нежная утка, приготовленная на углях', ingredients: 'Утка, фирменный маринад, специи', image: 'shashlik_iz_utki-268247.jpg' },
    ]
  },
  steaks: {
    label: 'Zulfiqar',
    logo: 'zul.jpeg',
    items: [
      { name: 'T-bone стейк', price: 4500, weight: '500 г', description: 'Сочный стейк премиум-класса', ingredients: 'Говядина', image: 'Ti-boun-stejk.jpg' },
    ]
  },
  snacks: {
    label: 'Taqiya Abaya',
    logo: 'taqi.jpeg',
    items: [
      { name: 'Картофель фри', price: 700, weight: '200 г', description: 'Хрустящий картофель фри', ingredients: 'Картофель, соль, масло', image: 'kartofel-fry.jpg' },
      { name: 'Кириешки и чипсы', price: 0, description: 'Цена уточняется', ingredients: 'Крылышки, чипсы', image: '215945_or.jpg' },
      { name: 'Курт', price: 150, weight: '1 шт', description: 'Традиционная закуска', ingredients: 'Курт', image: '60f55679-7a25-4743-85b9-5fbadb3c2b24.webp' },
      { name: 'Чечель', price: 700,weight: '1 пачка', description: '1 пачка', ingredients: 'Чечель', image: 'cheezu-chechil.jpg.webp' },
    ]
  },
  hot_drinks: {
    label: 'Qadam',
    logo: 'qadam.jpeg',
    items: [
      { name: 'Чёрный чай', price: 450, weight: 'чайник', description: 'Классический чёрный чай', ingredients: 'Чай', image: 'images.jpeg' },
      { name: 'Зелёный чай', price: 450, weight: 'чайник', description: 'Классический зелёный чай', ingredients: 'Чай', image: 'images2.jpeg' },
      { name: 'Ташкентский чай', price: 700, weight: 'чайник', description: 'Ароматный ташкентский чай', ingredients: 'Чай, лимон, мята', image: 'tashketskiy-chai.jpg' },
      { name: 'Ташкентский чай (большой чайник)', price: 1200, description: 'Большой чайник ташкентского чая', ingredients: 'Чай, лимон, мята', image: 'tashketskiy-chai.jpg' },
    ]
  },
  drinks: {
    label: 'Kasym',
    logo: 'kasym.jpeg',
    items: [
      { name: 'Coca-Cola', price: 800, weight: '1 л', description: 'Газированный напиток', ingredients: 'Охлажденный напиток', image: '05946053681acf7401f6e79ef83e617c.jpg' },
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
          <path d="M0,50 Q25,40 50,50 T100,50 V100 H0 Z" fill="#fff" />
          <path d="M0,60 Q25,50 50,60 T100,60 V100 H0 Z" fill="#fff" />
          <path d="M0,70 Q25,60 50,70 T100,70 V100 H0 Z" fill="#fff" />
        </svg>
      </div>

      <Hero searchQuery={searchQuery} onSearchChange={setSearchQuery} />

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
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
          <Bell className="text-[#475569] w-6 h-6" />
        </div>
        <p className="font-serif text-white font-bold text-2xl italic mb-1">Fish Resort Karnak</p>
        <p className="text-white/70 text-[10px] uppercase tracking-[0.2em]">Luxury Nature Experience</p>
      </footer>

      <div className="fixed bottom-6 right-6 flex flex-col items-end gap-4 z-[60]">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-12 h-12 bg-white text-[#475569] rounded-full shadow-2xl flex items-center justify-center border-2 border-white"
            >
              <ChevronUp size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}
