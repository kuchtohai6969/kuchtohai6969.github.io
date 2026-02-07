import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-rose opacity-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(340_50%_80%/0.3),transparent_70%)]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center relative z-10 max-w-3xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="mb-6"
        >
          <span className="text-6xl md:text-8xl">🌹</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gold uppercase tracking-[0.3em] text-sm mb-4 font-medium"
        >
          Happy Rose Day
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-rose-deep text-shadow-romantic leading-tight mb-6"
        >
          For You,{" "}
          <span className="italic text-primary">Babbie</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8"
        >
          Every rose I see reminds me of you — beautiful, delicate, and 
          irreplaceable. This day, and every day, you bloom in my heart.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3 }}
        >
          <Heart className="inline-block text-primary animate-heartbeat" size={36} fill="hsl(345, 60%, 45%)" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-12"
        >
          <a
            href="#missing-you"
            className="inline-block gradient-rose text-primary-foreground px-8 py-3 rounded-full font-medium tracking-wide hover:opacity-90 transition-opacity animate-pulse-glow"
          >
            See How Much I Miss You ↓
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
