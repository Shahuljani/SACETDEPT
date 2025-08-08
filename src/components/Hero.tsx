import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Code, Lightbulb } from "lucide-react";
import heroImage from "@/assets/hero-campus.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-bg-gradient pt-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-accent rounded-full text-sm font-medium text-accent-foreground">
                <Brain className="w-4 h-4 mr-2" />
                Department of Computer Science Engineering
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-foreground">AI & ML</span>
                <br />
                <span className="bg-hero-gradient bg-clip-text text-transparent">
                  Innovation Hub
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Pioneering the future of Artificial Intelligence and Machine Learning at 
                St. Ann's College of Engineering & Technology. Where cutting-edge research 
                meets practical innovation.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-hero-gradient hover:bg-primary-light shadow-medium text-primary-foreground font-semibold"
              >
                Explore Programs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Research Hub
              </Button>
            </div>

            <div className="flex space-x-8 pt-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-accent rounded-lg">
                  <Code className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">100+</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-accent rounded-lg">
                  <Lightbulb className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">50+</div>
                  <div className="text-sm text-muted-foreground">Research Papers</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-strong">
              <img
                src={heroImage}
                alt="St. Ann's College Campus"
                className="w-full h-[600px] object-cover animate-float"
              />
              <div className="absolute inset-0 bg-hero-gradient/20"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-card rounded-xl p-6 shadow-medium animate-fade-in">
              <div className="text-2xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground">Placement Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};