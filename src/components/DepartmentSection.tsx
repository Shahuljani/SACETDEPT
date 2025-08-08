import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Database, Globe, Zap } from "lucide-react";
import aiLabImage from "@/assets/ai-lab.jpg";

const features = [
  {
    icon: Cpu,
    title: "Machine Learning",
    description: "Advanced algorithms and deep learning frameworks for real-world applications.",
    badge: "Core Subject"
  },
  {
    icon: Database,
    title: "Data Science",
    description: "Big data analytics, statistical modeling, and data visualization techniques.",
    badge: "Specialization"
  },
  {
    icon: Globe,
    title: "Neural Networks",
    description: "Comprehensive study of artificial neural networks and deep learning architectures.",
    badge: "Advanced"
  },
  {
    icon: Zap,
    title: "AI Applications",
    description: "Practical implementation of AI solutions across various industry domains.",
    badge: "Industry Focus"
  }
];

export const DepartmentSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="text-primary border-primary">
            Department Overview
          </Badge>
          <h2 className="text-4xl font-bold text-foreground">
            CSE - Artificial Intelligence & Machine Learning
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our department stands at the forefront of AI and ML education, combining theoretical 
            foundations with practical industry experience to prepare students for the future of technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              Cutting-Edge Curriculum
            </h3>
            <p className="text-muted-foreground">
              Our comprehensive program covers the full spectrum of AI and ML technologies, 
              from fundamental algorithms to advanced deep learning techniques. Students gain 
              hands-on experience with industry-standard tools and frameworks.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <Card key={index} className="bg-card-gradient shadow-soft hover:shadow-medium transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="p-2 bg-accent rounded-lg">
                        <feature.icon className="h-4 w-4 text-primary" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {feature.badge}
                      </Badge>
                    </div>
                    <h4 className="font-semibold text-sm text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={aiLabImage}
              alt="AI Lab at St. Ann's College"
              className="w-full h-[400px] object-cover rounded-2xl shadow-medium"
            />
            <div className="absolute inset-0 bg-hero-gradient/10 rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};