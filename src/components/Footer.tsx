import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">St. Ann's CET</h3>
            <p className="text-background/80">
              Department of Computer Science Engineering - AI & ML
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Chirala, Andhra Pradesh</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+91 123 456 7890</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-sm">aiml@stanns.edu.in</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <a href="#about" className="block hover:text-primary transition-colors">About Department</a>
              <a href="#programs" className="block hover:text-primary transition-colors">Programs</a>
              <a href="#faculty" className="block hover:text-primary transition-colors">Faculty</a>
              <a href="#research" className="block hover:text-primary transition-colors">Research</a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Student Resources</h4>
            <div className="space-y-2 text-sm">
              <a href="#admissions" className="block hover:text-primary transition-colors">Admissions</a>
              <a href="#resources" className="block hover:text-primary transition-colors">Academic Resources</a>
              <a href="#placements" className="block hover:text-primary transition-colors">Placements</a>
              <a href="#alumni" className="block hover:text-primary transition-colors">Alumni</a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Connect With Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-background/10 rounded-lg hover:bg-primary transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-background/10 rounded-lg hover:bg-primary transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-background/10 rounded-lg hover:bg-primary transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-background/10 rounded-lg hover:bg-primary transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
            <p className="text-xs text-background/60">
              Follow us for the latest updates and news from our department.
            </p>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-background/80">
            © 2024 St. Ann's College of Engineering & Technology. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};