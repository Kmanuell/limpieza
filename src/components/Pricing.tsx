import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Básico",
      price: "88",
      period: "Por Visita",
      features: [
        "Limpieza de superficies",
        "Aspirado de pisos",
        "Limpieza de baños",
        "Cocina básica",
        "Recogida general",
      ],
      featured: false,
    },
    {
      name: "Premium",
      price: "120",
      period: "Por Visita",
      features: [
        "Todo lo del plan Básico",
        "Limpieza de ventanas",
        "Limpieza profunda de cocina",
        "Desinfección completa",
        "Organización de espacios",
        "Productos premium incluidos",
      ],
      featured: false,
    },
    {
      name: "Su Plan, Su Estilo",
      subtitle: "Personalice a Su Gusto",
      features: [
        "Seleccione servicios específicos",
        "Frecuencia personalizada",
        "Áreas de enfoque a elección",
        "Horarios flexibles",
        "Productos especializados",
      ],
      featured: true,
    },
  ];

  return (
    <section id="precios" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-accent/20 px-4 py-2 rounded-full mb-4">
            <span className="text-accent-foreground font-semibold">Precios Transparentes</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Precios Que Se <span className="text-primary">Ajustan</span> a Sus Necesidades
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${
                plan.featured 
                  ? 'bg-primary text-primary-foreground border-primary shadow-2xl scale-105' 
                  : 'bg-card hover:shadow-xl'
              } transition-all duration-300`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-6 py-2 rounded-full text-sm font-semibold">
                  Más Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <h3 className={`text-2xl font-bold mb-2 ${plan.featured ? 'text-primary-foreground' : 'text-foreground'}`}>
                  {plan.name}
                </h3>
                {plan.price ? (
                  <>
                    <div className="flex items-baseline justify-center gap-2">
                      <span className={`text-5xl font-bold ${plan.featured ? 'text-primary-foreground' : 'text-primary'}`}>
                        €{plan.price}
                      </span>
                    </div>
                    <p className={`${plan.featured ? 'text-primary-foreground/80' : 'text-muted-foreground'} mt-2`}>
                      {plan.period}
                    </p>
                  </>
                ) : (
                  <p className={`text-xl ${plan.featured ? 'text-primary-foreground/90' : 'text-muted-foreground'} mt-2`}>
                    {plan.subtitle}
                  </p>
                )}
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.featured ? 'text-accent' : 'text-primary'
                      }`} />
                      <span className={plan.featured ? 'text-primary-foreground' : 'text-foreground'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${
                    plan.featured 
                      ? 'bg-accent hover:bg-accent/90 text-accent-foreground' 
                      : ''
                  }`}
                  variant={plan.featured ? 'default' : 'default'}
                  size="lg"
                >
                  Elegir Plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
