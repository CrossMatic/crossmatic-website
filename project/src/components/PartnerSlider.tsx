import { motion } from 'framer-motion';

const partners = [
  { name: 'Partner 1', logo: '/Design ohne Titel (1) copy 2.png' },
  { name: 'Partner 2', logo: '/Design ohne Titel (1) copy.png' },
  { name: 'Partner 3', logo: '/Design ohne Titel (1) copy 3.png' },
  { name: 'Partner 4', logo: '/Design ohne Titel (1) copy 4 copy.png' },
  { name: 'Partner 6', logo: '/Design ohne Titel (1) copy 6.png' },
  { name: 'Partner 7', logo: '/Design ohne Titel (1) copy 7.png' },
  { name: 'Partner 8', logo: '/Design ohne Titel (1) copy 8.png' },
  { name: 'Partner 9', logo: '/Design ohne Titel (1) copy 9 copy.png' },
];

export const PartnerSlider = () => {
  return (
    <div className="relative w-full overflow-hidden py-8">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

      <div className="flex">
        <motion.div
          className="flex gap-16 pr-16"
          animate={{
            x: [0, -100 * partners.length],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {[...partners, ...partners, ...partners].map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center shrink-0"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-48 w-auto object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
