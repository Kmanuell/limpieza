import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-block bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <span className="text-background font-semibold">✨ Servicio Profesional de Limpieza</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 leading-tight">
            Sus Soluciones de{" "}
            <span className="text-accent">Limpieza del Hogar</span>{" "}
            de Confianza
          </h1>
          
          <p className="text-xl text-background/90 mb-8 max-w-2xl">
            Transformamos su espacio con servicios de limpieza profesionales. 
            Calidad garantizada y atención al detalle en cada trabajo.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2">
              Comenzar Ahora
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-background/10 backdrop-blur-sm border-background text-background hover:bg-background hover:text-foreground">
              <Play className="w-5 h-5" />
              Ver Video
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
