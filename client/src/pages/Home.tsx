import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail, Code2, Database, Cloud, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-card/80 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-xl font-bold text-accent">MD</div>
          <div className="flex gap-8 items-center">
            <a href="#projects" className="text-sm hover:text-accent transition-colors duration-200">
              Projects
            </a>
            <a href="#experience" className="text-sm hover:text-accent transition-colors duration-200">
              Experience
            </a>
            <a href="#contact" className="text-sm hover:text-accent transition-colors duration-200">
              Contact
            </a>
            <a
              href="mailto:damajmohamad6@gmail.com"
              className="text-sm px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:opacity-90 transition-opacity duration-200"
            >
              Resume
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="animate-fade-in-up space-y-6">
              <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
                <span className="text-sm text-accent">🚀 Open to Remote Work Worldwide</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                I build <span className="text-accent">production</span> software that works.
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Full Stack Developer with 2+ years shipping React, Node.js, and TypeScript applications. 
                I delivered a civic CRM for 50K+ citizens presented at an international conference. 
                Available for remote opportunities worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="#projects">
                  <Button className="btn-hover-teal w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
                    View My Work <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
                <a href="mailto:damajmohamad6@gmail.com">
                  <Button variant="outline" className="btn-hover-teal w-full sm:w-auto border-accent/30 hover:bg-accent/5">
                    Let's Talk
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: Visual Element */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-accent/10 to-transparent rounded-3xl blur-3xl"></div>
                <div className="relative bg-gradient-to-br from-card to-card/50 rounded-3xl p-8 border border-accent/20 shadow-2xl">
                  <div className="space-y-4">
                    <div className="h-3 bg-accent/40 rounded-full w-3/4"></div>
                    <div className="h-3 bg-accent/25 rounded-full w-1/2"></div>
                    <div className="h-24 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg mt-8"></div>
                    <div className="grid grid-cols-3 gap-3 pt-4">
                      <div className="h-14 bg-accent/25 rounded-lg"></div>
                      <div className="h-14 bg-accent/20 rounded-lg"></div>
                      <div className="h-14 bg-accent/15 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-card/20 border-y border-border/50">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold mb-8 tracking-tight">About Me</h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a Full Stack Developer from Lebanon specializing in building production-grade web applications. 
                With 2+ years of professional experience, I've architected and shipped scalable systems using React, 
                Node.js, TypeScript, and Firebase.
              </p>
              <p>
                At Gherbal Initiative, I designed and built a civic CRM that centralized workflows for citizens, 
                contractors, and admins. The platform was presented at an international conference attended by foreign 
                embassies and received national media coverage—demonstrating real-world impact.
              </p>
              <p>
                I'm committed to remote work, agile collaboration, and shipping software that creates measurable value. 
                Currently pursuing a Diplôme d'Ingénieur at CNAM while actively developing production applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 tracking-tight">Core Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Frontend */}
            <div className="bg-card rounded-xl p-6 border border-border hover:border-accent/50 hover:bg-card/80 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">Frontend</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>React.js & TypeScript</li>
                <li>JavaScript & HTML5</li>
                <li>CSS3 & Tailwind</li>
                <li>Responsive Design</li>
              </ul>
            </div>

            {/* Backend */}
            <div className="bg-card rounded-xl p-6 border border-border hover:border-accent/50 hover:bg-card/80 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">Backend</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Node.js & Express.js</li>
                <li>REST APIs</li>
                <li>Spring Boot & .NET</li>
                <li>Server-side Rendering</li>
              </ul>
            </div>

            {/* Databases */}
            <div className="bg-card rounded-xl p-6 border border-border hover:border-accent/50 hover:bg-card/80 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">Databases</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Firebase & Firestore</li>
                <li>MongoDB</li>
                <li>MySQL & SQL</li>
                <li>Data Modeling</li>
              </ul>
            </div>

            {/* Tools & Cloud */}
            <div className="bg-card rounded-xl p-6 border border-border hover:border-accent/50 hover:bg-card/80 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Cloud className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">Tools & Cloud</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Git & GitHub</li>
                <li>AWS Fundamentals</li>
                <li>Agile & Code Review</li>
                <li>CI/CD Practices</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-card/20 border-y border-border/50">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 tracking-tight">Featured Projects</h2>
          <div className="space-y-12">
            {/* Project 1: Gherbal CRM */}
            <div className="bg-card rounded-xl border border-border overflow-hidden hover:border-accent/50 transition-colors">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="p-8 flex flex-col justify-center">
                  <div className="inline-block mb-3 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 w-fit">
                    <span className="text-xs text-accent font-semibold">Featured</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">Gherbal Initiative CRM</h3>
                  <p className="text-lg text-muted-foreground mb-4">
                    Production-grade CRM for a Lebanese nonprofit, centralizing citizen–contractor–admin workflows. 
                    Presented at an international conference attended by foreign embassies with national media coverage.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">React</span>
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">Firebase</span>
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">Node.js</span>
                  </div>
                  <div className="flex gap-3">
                    <a href="https://github.com/mohamaddamaj" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="border-accent/30 hover:bg-accent/5">
                        <Github className="w-4 h-4 mr-2" /> GitHub
                      </Button>
                    </a>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-accent/20 to-transparent p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-4">📊</div>
                    <p className="text-muted-foreground">Civic CRM Platform</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 2: Restaurant Website */}
            <div className="bg-card rounded-xl border border-border overflow-hidden hover:border-accent/50 transition-colors">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="bg-gradient-to-br from-accent/20 to-transparent p-8 flex items-center justify-center order-2 lg:order-1">
                  <div className="text-center">
                    <div className="text-5xl mb-4">🍽️</div>
                    <p className="text-muted-foreground">Modern Restaurant Platform</p>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center order-1 lg:order-2">
                  <h3 className="text-2xl font-semibold mb-3">Restaurant Website</h3>
                  <p className="text-lg text-muted-foreground mb-4">
                    Modern, type-safe restaurant web platform built with TypeScript. 
                    Polished client-facing UI with responsive design. Actively maintained as of June 2025.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">TypeScript</span>
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">HTML5</span>
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">CSS3</span>
                  </div>
                  <div className="flex gap-3">
                    <a href="https://github.com/mohamaddamaj" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="border-accent/30 hover:bg-accent/5">
                        <Github className="w-4 h-4 mr-2" /> View Code
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 3: Real-time Chat */}
            <div className="bg-card rounded-xl border border-border overflow-hidden hover:border-accent/50 transition-colors">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-semibold mb-3">Real-Time Chat Application</h3>
                  <p className="text-lg text-muted-foreground mb-4">
                    Full-stack real-time messaging app with bidirectional live updates, persistent user sessions, 
                    and clean conversational UI. Built from scratch with modern web technologies.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">JavaScript</span>
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">Node.js</span>
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">WebSockets</span>
                  </div>
                  <div className="flex gap-3">
                    <a href="https://github.com/mohamaddamaj" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="border-accent/30 hover:bg-accent/5">
                        <Github className="w-4 h-4 mr-2" /> GitHub
                      </Button>
                    </a>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-accent/20 to-transparent p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-4">💬</div>
                    <p className="text-muted-foreground">Real-time Messaging</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 4: E-commerce */}
            <div className="bg-card rounded-xl border border-border overflow-hidden hover:border-accent/50 transition-colors">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="bg-gradient-to-br from-accent/20 to-transparent p-8 flex items-center justify-center order-2 lg:order-1">
                  <div className="text-center">
                    <div className="text-5xl mb-4">🎵</div>
                    <p className="text-muted-foreground">E-commerce Platform</p>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center order-1 lg:order-2">
                  <h3 className="text-2xl font-semibold mb-3">Music Shop E-Commerce</h3>
                  <p className="text-lg text-muted-foreground mb-4">
                    End-to-end e-commerce storefront with product catalog architecture and standard UI/UX patterns. 
                    Demonstrates full-stack capability from database to frontend.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">JavaScript</span>
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">Node.js</span>
                    <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">CSS</span>
                  </div>
                  <div className="flex gap-3">
                    <a href="https://github.com/mohamaddamaj" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="border-accent/30 hover:bg-accent/5">
                        <Github className="w-4 h-4 mr-2" /> View Code
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 tracking-tight">Experience</h2>
          <div className="space-y-8">
            {/* Current Role */}
            <div className="bg-card rounded-xl p-8 border border-accent/30 hover:border-accent/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-accent">Software Development Intern</h3>
                  <p className="text-lg text-muted-foreground">Upgrade Your Game · Beirut, Lebanon</p>
                </div>
                <span className="text-sm text-muted-foreground bg-accent/10 px-3 py-1 rounded-lg w-fit">May 2025 – Jul 2025</span>
              </div>
              <ul className="space-y-2 text-lg text-muted-foreground">
                <li>• Built and shipped web application features across a multi-stack codebase with frontend and backend contributions</li>
                <li>• Collaborated in agile team following version control workflows and structured code reviews</li>
                <li>• Demonstrated adaptability across multiple technologies, taking ownership from development through deployment</li>
              </ul>
            </div>

            {/* Previous Role */}
            <div className="bg-card rounded-xl p-8 border border-border hover:border-accent/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-semibold">Full Stack Developer</h3>
                  <p className="text-lg text-muted-foreground">Gherbal Initiative · Beirut, Lebanon</p>
                </div>
                <span className="text-sm text-muted-foreground bg-accent/10 px-3 py-1 rounded-lg w-fit">Mar 2023 – Apr 2024</span>
              </div>
              <ul className="space-y-2 text-lg text-muted-foreground">
                <li>• Architected and delivered production-grade CRM using React and Firebase for Lebanese nonprofit</li>
                <li>• Engineered multi-role admin and contractor dashboards consolidating complex organizational workflows</li>
                <li>• Platform selected for presentation at international conference attended by foreign embassies with national media coverage</li>
                <li>• Improved digital access to government-related services for Lebanese citizens with scalable, accessible interface</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-24 bg-card/20 border-y border-border/50">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 tracking-tight">Education & Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Education</h3>
              <div className="space-y-6">
                <div className="pb-6 border-b border-border">
                  <h4 className="text-lg font-semibold mb-1">Diplôme d'Ingénieur — Computer Science</h4>
                  <p className="text-lg text-muted-foreground">CNAM (Conservatoire National des Arts et Métiers)</p>
                  <p className="text-sm text-muted-foreground">2024 – Present</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1">B.Sc. Computer Science</h4>
                  <p className="text-lg text-muted-foreground">Lebanese University · Beirut, Lebanon</p>
                  <p className="text-sm text-muted-foreground">Nov 2020 – Jun 2024</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Certifications & Training</h3>
              <div className="space-y-6">
                <div className="pb-6 border-b border-border">
                  <h4 className="text-lg font-semibold mb-1">AWS re/Start</h4>
                  <p className="text-lg text-muted-foreground">Amazon Web Services · Cloud Computing Programme</p>
                  <p className="text-sm text-muted-foreground">2024</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1">42 Beirut Piscine</h4>
                  <p className="text-lg text-muted-foreground">42 Network · Intensive C Programming Bootcamp</p>
                  <p className="text-sm text-muted-foreground">Jul 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold mb-6 tracking-tight">Let's Work Together</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              I'm actively looking for remote opportunities. Whether you have a full-time role, freelance project, 
              or just want to chat about web development, feel free to reach out.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <a href="mailto:damajmohamad6@gmail.com">
                <Button className="btn-hover-teal w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Mail className="w-4 h-4 mr-2" /> Email Me
                </Button>
              </a>
              <a href="https://github.com/mohamaddamaj" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="btn-hover-teal w-full border-accent/30 hover:bg-accent/5">
                  <Github className="w-4 h-4 mr-2" /> GitHub
                </Button>
              </a>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border">
              <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="tel:+96176915826"
                    className="link-hover-teal text-lg flex items-center gap-2"
                  >
                    <span>📱 +961 76 915 826</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:damajmohamad6@gmail.com"
                    className="link-hover-teal text-lg flex items-center gap-2"
                  >
                    <span>📧 damajmohamad6@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/mohamaddamaj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-hover-teal text-lg flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    <span>github.com/mohamaddamaj</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-hover-teal text-lg flex items-center gap-2"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn Profile</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-card/20">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Mohamad Damaj. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="https://github.com/mohamaddamaj"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:damajmohamad6@gmail.com"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
