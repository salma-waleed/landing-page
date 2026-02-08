import { useLanguage } from "@/contexts/LanguageContext";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const { t } = useLanguage();

  const links = {
    product: ["Features", "Pricing", "Documentation", "API"],
    company: ["About", "Blog", "Careers", "Press"],
    legal: ["Privacy", "Terms", "Security", "GDPR"],
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Smart</h3>
            <p className="text-background/60 leading-relaxed mb-6">
              {t("footer.desc")}
            </p>
            <div className="flex gap-3">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {(["product", "company", "legal"] as const).map((col) => (
            <div key={col}>
              <h4 className="font-semibold mb-4">{t(`footer.${col}`)}</h4>
              <ul className="space-y-3">
                {links[col].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-background/60 hover:text-background transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-background/10 pt-8 text-center text-background/40 text-sm">
          © {new Date().getFullYear()} Smart. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
