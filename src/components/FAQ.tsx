import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "¿Con qué frecuencia debo programar un servicio de limpieza?",
      answer: "Depende de sus necesidades. Ofrecemos servicios semanales, quincenales o mensuales. Para hogares ocupados, recomendamos servicios semanales o quincenales.",
    },
    {
      question: "¿Necesito proporcionar productos de limpieza?",
      answer: "No es necesario. Nuestro equipo trae todos los productos y equipos profesionales necesarios. Si prefiere productos específicos, podemos usar los suyos sin problema.",
    },
    {
      question: "¿Están asegurados y capacitados?",
      answer: "Sí, todo nuestro personal está completamente asegurado, capacitado y tiene verificación de antecedentes para su tranquilidad.",
    },
    {
      question: "¿Qué pasa si no estoy satisfecho con el servicio?",
      answer: "Su satisfacción es nuestra prioridad. Si no está completamente satisfecho, regresaremos dentro de 24 horas para solucionar cualquier problema sin costo adicional.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="inline-block bg-accent/20 px-4 py-2 rounded-full mb-4">
              <span className="text-accent-foreground font-semibold">Preguntas Frecuentes</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Tiene <span className="text-primary">Preguntas,</span> Tenemos Respuestas
            </h2>
            
            <p className="text-muted-foreground text-lg mb-8">
              Encuentre respuestas a las preguntas más comunes sobre nuestros servicios de limpieza profesional.
            </p>

            <img
              src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=800"
              alt="Equipo de atención al cliente"
              className="rounded-2xl shadow-xl w-full"
            />
          </div>

          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border rounded-lg px-6 shadow-sm"
                >
                  <AccordionTrigger className="text-left font-semibold hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
