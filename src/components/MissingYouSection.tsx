import { motion } from "framer-motion";
import { useState } from "react";
import { Heart, Sparkles, Star, Sun, Moon, Music } from "lucide-react";

const reasons = [
  { icon: Heart, text: "Your laugh that makes everything brighter", color: "text-primary" },
  { icon: Star, text: "The way you light up every room you enter", color: "text-gold" },
  { icon: Sun, text: "Your warmth that feels like home", color: "text-gold" },
  { icon: Music, text: "Our late-night talks about everything", color: "text-primary" },
  { icon: Moon, text: "The comfort of your presence beside me", color: "text-rose-deep" },
  { icon: Sparkles, text: "Every little thing that makes you, you", color: "text-gold" },
];

const MissingYouSection = () => {
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    setRevealedCards((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section id="missing-you" className="py-24 px-4 bg-rose-blush relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm mb-3">I miss you because</p>
          <h2 className="text-4xl md:text-5xl font-bold text-rose-deep">
            Reasons I Can't Stop Thinking About You
          </h2>
          <p className="text-muted-foreground mt-4 italic">Tap each card to reveal ✨</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            const revealed = revealedCards.has(i);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => toggleCard(i)}
                className="cursor-pointer group"
              >
                <div
                  className={`relative rounded-2xl p-8 transition-all duration-500 min-h-[180px] flex items-center justify-center ${
                    revealed
                      ? "bg-card shadow-lg shadow-primary/10 scale-[1.02]"
                      : "bg-card/60 hover:bg-card hover:shadow-md"
                  }`}
                >
                  {!revealed ? (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Icon size={40} className={`${reason.color} opacity-60`} />
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center"
                    >
                      <Icon size={28} className={`${reason.color} mx-auto mb-3`} fill="currentColor" />
                      <p className="text-foreground font-medium leading-relaxed">{reason.text}</p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissingYouSection;
