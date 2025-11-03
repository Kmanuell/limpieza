import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Home, Building2, Paintbrush } from "lucide-react";
import service1 from "@/assets/service-1.jpg";
import service2 from "@/assets/service-2.jpg";
import service3 from "@/assets/service-3.jpg";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Limpieza de Hogares",
      description: "Servicio completo de limpieza residencial para mantener su hogar impecable.",
      image: service2,
    },
    {
      icon: Building2,
      title: "Limpieza de Oficinas",
      description: "Soluciones profesionales para mantener su espacio de trabajo limpio y productivo.",
      image: service1,
    },
    {
      icon: Sparkles,
      title: "Limpieza Profunda",
      description: "Limpieza exhaustiva y detallada para esas áreas que necesitan atención especial.",
      image: service3,
    },
    {
      icon: Paintbrush,
      title: "Limpieza Post-Obra",
      description: "Eliminamos todo rastro de construcción dejando su espacio listo para usar.",
      image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section id="servicios" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-accent/20 px-4 py-2 rounded-full mb-4">
            <span className="text-accent-foreground font-semibold text-white">Nuestros Servicios</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-4">
            Nuestra Empresa Ofrece El{" "}
            <span className="text-accent">Mejor Servicio</span> de Limpieza
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-none">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
