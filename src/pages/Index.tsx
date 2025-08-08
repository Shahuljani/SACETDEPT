import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { DepartmentSection } from "@/components/DepartmentSection";
import { StudentLife } from "@/components/StudentLife";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <DepartmentSection />
      <StudentLife />
      <Footer />
    </div>
  );
};

export default Index;
