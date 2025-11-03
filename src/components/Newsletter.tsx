import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

const Newsletter = () => {
  return (
    <section className="py-20 bg-navy">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block bg-accent/20 px-4 py-2 rounded-full mb-6">
            <span className="text-accent font-semibold">Únase a Nosotros</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-navy-foreground mb-4">
            Únase a Nuestro <span className="text-accent">Boletín</span>
          </h2>
          
          <p className="text-navy-foreground/80 text-lg mb-8">
            Reciba consejos de limpieza, ofertas exclusivas y las últimas noticias directamente en su bandeja de entrada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Ingrese su correo electrónico"
                className="pl-10 h-12 bg-background"
              />
            </div>
            <Button size="lg" className="h-12 px-8">
              Suscribirse Ahora
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
