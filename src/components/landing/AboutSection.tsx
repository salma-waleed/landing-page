import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation, useCounter } from "@/hooks/useScrollAnimation";
import { useEffect } from "react";

const stats = [
  { key: "stat1", value: 2500, suffix: "+" },
  { key: "stat2", value: 1200, suffix: "+" },
  { key: "stat3", value: 50, suffix: "+" },
  { key: "stat4", value: 99.9, suffix: "%", isDecimal: true },
];

const StatItem = ({ value, suffix, label, started }: { value: number; suffix: string; label: string; started: boolean }) => {
  const { count, startCounter } = useCounter(value, 2000);

  useEffect(() => {
    if (started) startCounter();
  }, [started, startCounter]);

  return (
    <div className="text-center">
      <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
        {count}{suffix}
      </div>
      <div className="text-muted-foreground font-medium">{label}</div>
    </div>
  );
};

const AboutSection = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 gradient-hero-bg" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block gradient-bg text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t("about.badge")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t("about.title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("about.subtitle")}
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat) => (
            <StatItem
              key={stat.key}
              value={stat.value}
              suffix={stat.suffix}
              label={t(`about.${stat.key}`)}
              started={isVisible}
            />
          ))}
        </motion.div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto glass-card rounded-2xl p-8 sm:p-12"
        >
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            {t("about.p1")}
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t("about.p2")}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
