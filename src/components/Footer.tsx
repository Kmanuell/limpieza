import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-2xl">🧹</span>
              </div>
              <span className="text-2xl font-bold">
                Clean<span className="text-primary">Pro</span>
              </span>
            </div>
            <p className="text-navy-foreground/70 mb-6">
              Soluciones profesionales de limpieza para hogares y oficinas. 
              Calidad y confianza garantizadas.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-navy-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-navy-foreground/70 hover:text-primary transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="text-navy-foreground/70 hover:text-primary transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#nosotros" className="text-navy-foreground/70 hover:text-primary transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#precios" className="text-navy-foreground/70 hover:text-primary transition-colors">
                  Precios
                </a>
              </li>
              <li>
                <a href="#blog" className="text-navy-foreground/70 hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Servicios</h3>
            <ul className="space-y-3">
              <li className="text-navy-foreground/70">Limpieza de Hogares</li>
              <li className="text-navy-foreground/70">Limpieza de Oficinas</li>
              <li className="text-navy-foreground/70">Limpieza Profunda</li>
              <li className="text-navy-foreground/70">Limpieza Post-Obra</li>
              <li className="text-navy-foreground/70">Limpieza de Ventanas</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-navy-foreground/70">
                  Calle Principal 123, Madrid, España
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-navy-foreground/70">+34 900 123 456</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-navy-foreground/70">info@cleanpro.es</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-foreground/10 pt-8 text-center text-navy-foreground/60">
          <p>&copy; 2024 CleanPro. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
