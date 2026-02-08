import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Zap, Shield, BarChart3, Globe2, Puzzle, Headphones } from "lucide-react";

const icons = [Zap, Shield, BarChart3, Globe2, Puzzle, Headphones];

const FeaturesSection = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const features = Array.from({ length: 6 }, (_, i) => ({
    icon: icons[i],
    title: t(`features.${i + 1}.title`),
    desc: t(`features.${i + 1}.desc`),
  }));

  return (
    <section id="features" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block gradient-bg text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t("features.badge")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t("features.title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("features.subtitle")}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-8 hover-lift group cursor-default"
            >
              <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <f.icon size={24} className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
