import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, BookOpen, Briefcase } from "lucide-react";
import campusImage from "@/assets/campus-exterior.jpg";

const highlights = [
  {
    icon: Users,
    title: "Student Community",
    value: "500+",
    description: "Active students in AI/ML programs",
    color: "bg-blue-500"
  },
  {
    icon: Award,
    title: "Achievements",
    value: "25+",
    description: "National level competition wins",
    color: "bg-green-500"
  },
  {
    icon: BookOpen,
    title: "Research Projects",
    value: "80+",
    description: "Ongoing student research initiatives",
    color: "bg-purple-500"
  },
  {
    icon: Briefcase,
    title: "Industry Partners",
    value: "30+",
    description: "Companies for internships & placements",
    color: "bg-orange-500"
  }
];

const facilities = [
  "Advanced AI/ML Research Labs",
  "High-Performance Computing Cluster", 
  "Industry-Standard Software Licenses",
  "24/7 Library Access",
  "Innovation & Incubation Center",
  "Modern Lecture Halls with Smart Boards"
];

export const StudentLife = () => {
  return (
    <section id="student-life" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="text-primary border-primary">
            Student Experience
          </Badge>
          <h2 className="text-4xl font-bold text-foreground">
            Empowering Tomorrow's AI Leaders
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Beyond academics, we foster a vibrant community where students thrive, 
            innovate, and prepare for successful careers in artificial intelligence.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, index) => (
            <Card key={index} className="bg-card shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg ${item.color}/10`}>
                    <item.icon className={`h-6 w-6 ${item.color.replace('bg-', 'text-')}`} />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{item.value}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src={campusImage}
              alt="St. Ann's College Campus"
              className="w-full h-[500px] object-cover rounded-2xl shadow-medium"
            />
            <div className="absolute inset-0 bg-hero-gradient/5 rounded-2xl"></div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              World-Class Facilities
            </h3>
            <p className="text-muted-foreground">
              Our state-of-the-art infrastructure provides students with the best 
              environment to learn, research, and innovate in the field of AI and ML.
            </p>
            <div className="grid grid-cols-1 gap-3">
              {facilities.map((facility, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-card rounded-lg shadow-soft">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-foreground">{facility}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};