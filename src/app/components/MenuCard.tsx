import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './ImageWithFallback';

interface MenuCardProps {
  name: string;
  price: number;
  weight?: string;
  description: string;
  ingredients: string;
  image: string;
}

export function MenuCard({
                           name,
                           price,
                           weight,
                           description,
                           ingredients,
                           image,
                         }: MenuCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
      <div className="mb-4">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-white/80 flex gap-4 p-3 cursor-pointer"
            onClick={() => setIsExpanded((prev) => !prev)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setIsExpanded((prev) => !prev);
              }
            }}
        >
          <div className="w-24 h-24 shrink-0 overflow-hidden rounded-xl border border-slate-200">
            <ImageWithFallback
                src={image}
                alt={name}
                className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between flex-1 py-1">
            <div>
              <div className="flex justify-between items-start gap-2">
                <h3 className="font-serif text-slate-800 text-lg leading-tight font-semibold">
                  {name}
                </h3>
                {price > 0 && (
                    <span className="font-sans text-[#475569] font-bold whitespace-nowrap">
                  {price} ₸
                </span>
                )}
              </div>
              <p className="text-slate-600 text-xs line-clamp-1 mt-1 font-sans italic">
                {description}
              </p>
            </div>
            <div className="mt-2">
              <p className="text-slate-500 text-[10px] leading-tight font-sans">
                {ingredients}
              </p>
              {weight != null && (
                  <p className="text-slate-600 text-[10px] mt-1 font-bold">{weight}</p>
              )}
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {isExpanded && (
              <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-2 rounded-2xl border-2 border-white/70 bg-white/95 p-3 shadow-lg"
              >
                <div className="w-full h-70 overflow-hidden rounded-xl border border-slate-200 mb-3">
                  <ImageWithFallback src={image} alt={`${name} detail`} className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-slate-700 text-sm">
                  <p><span className="font-bold">{name}</span></p>
                  <p><span className="font-bold">Цена: </span> {price > 0 ? `${price} ₸` : 'Цена по запросу'}</p>
                  <p><span className="font-bold"></span> {ingredients}</p>
                  <p><span className="font-bold"></span> {description}</p>
                </div>
              </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
}
