import { Card, CardContent } from "@/components/ui/card";
import { Calendar, CheckCircle2, Home, Star } from "lucide-react";

const Process = () => {
  const steps = [
    {
      icon: Calendar,
      number: "01",
      title: "Reserve su Cita",
      description: "Seleccione la fecha y hora que mejor le convenga a través de nuestra plataforma en línea.",
    },
    {
      icon: CheckCircle2,
      number: "02",
      title: "Confirme los Detalles",
      description: "Revise y confirme el tipo de servicio y las áreas específicas que desea limpiar.",
    },
    {
      icon: Home,
      number: "03",
      title: "Reciba el Servicio",
      description: "Nuestro equipo profesional llega puntualmente con todo el equipo necesario.",
    },
    {
      icon: Star,
      number: "04",
      title: "Disfrute del Resultado",
      description: "Relájese y disfrute de su espacio perfectamente limpio y desinfectado.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-accent/20 px-4 py-2 rounded-full mb-4">
            <span className="text-accent-foreground font-semibold">Nuestro Proceso</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Obtenga un Espacio <span className="text-primary">Más Limpio</span> en Cuatro Pasos
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card key={index} className="relative group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg group-hover:scale-110 transition-transform">
                  {step.number}
                </div>
                <div className="mt-8 mb-4 flex justify-center">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                    <step.icon className="w-8 h-8 text-accent-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
