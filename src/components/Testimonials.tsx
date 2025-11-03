import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import teamImage from "@/assets/team.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      name: "María García",
      role: "Propietaria de Hogar",
      comment: "Excelente servicio! Mi casa nunca ha estado tan limpia. El equipo es muy profesional y atento a los detalles.",
      rating: 5,
    },
    {
      name: "Carlos Rodríguez",
      role: "Gerente de Oficina",
      comment: "Llevamos meses trabajando con ellos y estamos muy satisfechos. Puntuales, eficientes y confiables.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={teamImage}
              alt="Nuestro equipo profesional"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>

          <div>
            <div className="inline-block bg-accent/20 px-4 py-2 rounded-full mb-4">
              <span className="text-accent-foreground font-semibold text-white">Testimonios</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-6">
              Escuche Lo Que Nuestros{" "}
              <span className="text-accent">Clientes Globales</span> Dicen
            </h2>

            <div className="space-y-6 mb-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-none bg-white backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-foreground mb-4 italic">"{testimonial.comment}"</p>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary text-white ">482+</div>
                <div className="text-sm text-muted-foreground text-white">Clientes Satisfechos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
