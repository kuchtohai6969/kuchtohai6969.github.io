import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const RoseCounter = () => {
  const [roses, setRoses] = useState<{ id: number; x: number; y: number }[]>([]);
  const [count, setCount] = useState(0);

  const addRose = () => {
    const id = Date.now();
    const x = Math.random() * 80 + 10;
    const y = Math.random() * 60 + 20;
    setRoses((prev) => [...prev, { id, x, y }]);
    setCount((c) => c + 1);

    setTimeout(() => {
      setRoses((prev) => prev.filter((r) => r.id !== id));
    }, 2000);
  };

  return (
    <section className="py-24 px-4 gradient-rose relative overflow-hidden">
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Send Babbie a Rose
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Every click sends a virtual rose! 🌹
          </p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={addRose}
            className="text-7xl mb-8 block mx-auto cursor-pointer select-none"
          >
            🌹
          </motion.button>

          <p className="text-primary-foreground text-2xl font-bold">
            {count} {count === 1 ? "Rose" : "Roses"} sent with love
          </p>
        </motion.div>

        <AnimatePresence>
          {roses.map((rose) => (
            <motion.span
              key={rose.id}
              initial={{ opacity: 1, scale: 0, y: 0 }}
              animate={{ opacity: 0, scale: 1.5, y: -100 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute text-4xl pointer-events-none"
              style={{ left: `${rose.x}%`, top: `${rose.y}%` }}
            >
              🌹
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default RoseCounter;
