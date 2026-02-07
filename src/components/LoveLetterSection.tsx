import { motion } from "framer-motion";
import { useState } from "react";

const LoveLetterSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 px-4 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(340_50%_80%/0.15),transparent_50%)]" />
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm mb-3">A Letter For You</p>
          <h2 className="text-4xl md:text-5xl font-bold text-rose-deep mb-8">Open My Heart</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {!isOpen ? (
            <motion.button
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative mx-auto block"
            >
              <div className="bg-card rounded-2xl p-12 shadow-lg border border-border hover:shadow-xl transition-shadow">
                <span className="text-5xl">💌</span>
                <p className="text-muted-foreground mt-4 italic">Click to open...</p>
              </div>
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-card rounded-2xl p-8 md:p-12 shadow-xl border border-border text-left"
            >
              <p className="text-muted-foreground italic mb-6">Dearest Babbie,</p>
              <p className="text-foreground leading-relaxed mb-4">
                Every moment without you feels like a garden without roses — still beautiful in some ways,
                but missing that one thing that makes it truly magical.
              </p>
              <p className="text-foreground leading-relaxed mb-4">
                You are my favorite thought, my warmest memory, and my sweetest dream.
                On this Rose Day, I want you to know that no distance can dim the love
                I carry for you.
              </p>
              <p className="text-foreground leading-relaxed mb-6">
                I miss your smile, your voice, your presence — everything that makes 
                the world feel right. Until we meet again, every rose I see will 
                whisper your name.
              </p>
              <p className="text-rose-deep font-semibold italic text-right">
                Forever yours, with all my love 🌹
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default LoveLetterSection;
