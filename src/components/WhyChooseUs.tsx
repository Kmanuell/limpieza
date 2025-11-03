import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const WhyChooseUs = () => {
  const benefits = [
    "Personal Profesional y Capacitado",
    "Productos de Limpieza Ecológicos",
    "Equipamiento Moderno y Efectivo",
    "Precios Competitivos y Transparentes",
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="bg-primary/10 rounded-3xl p-8 transform rotate-3">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800"
                alt="Servicio de limpieza profesional"
                className="rounded-2xl w-full shadow-2xl transform -rotate-3"
              />
            </div>
          </div>

          <div>
            <div className="inline-block bg-accent/20 px-4 py-2 rounded-full mb-4">
              <span className="text-accent-foreground font-semibold">¿Por Qué Elegirnos?</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              ¿Por Qué <span className="text-primary">Elegir</span> Nuestros Servicios?
            </h2>
            
            <p className="text-muted-foreground text-lg mb-8">
              Somos líderes en servicios de limpieza profesional con más de 10 años de 
              experiencia. Nuestro compromiso es brindar espacios impecables y clientes 
              satisfechos en cada trabajo que realizamos.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <Button size="lg">Conocer Más</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
