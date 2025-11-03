import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-2xl">🧹</span>
            </div>
            <span className="text-2xl font-bold text-foreground">
              Clean<span className="text-primary">Pro</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-foreground hover:text-primary transition-colors font-medium">
              Inicio
            </a>
            <a href="#servicios" className="text-foreground hover:text-primary transition-colors font-medium">
              Servicios
            </a>
            <a href="#nosotros" className="text-foreground hover:text-primary transition-colors font-medium">
              Nosotros
            </a>
            <a href="#precios" className="text-foreground hover:text-primary transition-colors font-medium">
              Precios
            </a>
            <a href="#blog" className="text-foreground hover:text-primary transition-colors font-medium">
              Blog
            </a>
            <a href="#contacto" className="text-foreground hover:text-primary transition-colors font-medium">
              Contacto
            </a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-primary">
              <Phone className="w-5 h-5" />
              <span className="font-semibold">+56 900 123 456</span>
            </div>
            <Button>Solicitar Servicio</Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
