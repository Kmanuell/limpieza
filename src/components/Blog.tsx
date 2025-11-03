import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ArrowRight } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=800",
      date: "15 Mar 2024",
      title: "10 Consejos para Mantener su Hogar Siempre Limpio",
      excerpt: "Descubra técnicas profesionales para mantener su hogar impecable entre servicios de limpieza.",
    },
    {
      image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&q=80&w=800",
      date: "12 Mar 2024",
      title: "Productos de Limpieza Ecológicos: Una Guía Completa",
      excerpt: "Aprenda sobre alternativas sostenibles para una limpieza efectiva y respetuosa con el medio ambiente.",
    },
    {
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800",
      date: "10 Mar 2024",
      title: "Cómo Preparar su Oficina para una Limpieza Profunda",
      excerpt: "Consejos prácticos para maximizar la efectividad de los servicios de limpieza profesional.",
    },
  ];

  return (
    <section id="blog" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-accent/20 px-4 py-2 rounded-full mb-4">
            <span className="text-accent-foreground font-semibold">Nuestro Blog</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Conozca Nuestras <span className="text-primary">Últimas Noticias</span> de Nuestro Blog
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-none">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                <Button variant="link" className="p-0 h-auto gap-2 group/btn">
                  Leer Más
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
