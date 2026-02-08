import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight, ArrowLeft } from "lucide-react";

const CTASection = () => {
  const { t, lang } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section id="contact" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="gradient-cta-bg rounded-3xl p-12 sm:p-16 text-center relative overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-2xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 blur-2xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              {t("cta.title")}
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              {t("cta.subtitle")}
            </p>
            <button className="bg-card text-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:bg-card/90 transition-all hover:shadow-xl inline-flex items-center gap-2">
              {t("cta.button")}
              <Arrow size={20} />
            </button>
            <p className="text-primary-foreground/60 text-sm mt-4">
              {t("cta.note")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
