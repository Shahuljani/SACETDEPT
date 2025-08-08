import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const menuItems = [
  { title: "About Department", href: "#about" },
  { title: "AI & ML Programs", href: "#programs" },
  { title: "Faculty", href: "#faculty" },
  { title: "Research", href: "#research" },
  { title: "Student Projects", href: "#projects" },
  { title: "Admissions", href: "#admissions" },
  { title: "Academic Calendar", href: "#calendar" },
  { title: "Curriculum", href: "#curriculum" },
  { title: "Laboratories", href: "#labs" },
  { title: "Student Resources", href: "#resources" },
  { title: "Placement Cell", href: "#placements" },
  { title: "Industry Partnerships", href: "#partnerships" },
  { title: "Alumni Network", href: "#alumni" },
  { title: "Events & Workshops", href: "#events" },
  { title: "Student Life", href: "#student-life" },
  { title: "Contact Us", href: "#contact" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <GraduationCap className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground">St. Ann's CET</span>
              <span className="text-xs text-muted-foreground">CSE - AI & ML</span>
            </div>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-accent hover:text-accent-foreground"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-80 bg-background">
              <SheetHeader>
                <SheetTitle className="text-left text-primary">Department Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-8 space-y-1">
                {menuItems.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="block px-4 py-3 text-sm text-foreground hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.title}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};