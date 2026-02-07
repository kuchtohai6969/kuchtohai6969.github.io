import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const FooterSection = () => (
  <footer className="py-16 px-4 bg-rose-blush text-center">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <p className="text-3xl md:text-4xl font-bold text-rose-deep mb-4" style={{ fontFamily: "var(--font-display)" }}>
        I Love You, Babbie
      </p>
      <p className="text-muted-foreground italic mb-6">
        Today, tomorrow, and every day after 🌹
      </p>
      <Heart className="inline-block text-primary animate-heartbeat" size={28} fill="hsl(345, 60%, 45%)" />
      <p className="text-muted-foreground/60 text-sm mt-8">
        Made with love, just for you ❤️
      </p>
    </motion.div>
  </footer>
);

export default FooterSection;
