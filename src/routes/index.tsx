import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gamepad2, Mail, Github, Linkedin, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kiran Praveen — Game Developer Portfolio" },
      {
        name: "description",
        content:
          "A clean, modern starter portfolio blueprint for Kiran Praveen, a beginner game developer.",
      },
      { property: "og:title", content: "Kiran Praveen — Game Developer Portfolio" },
      {
        property: "og:description",
        content:
          "A clean, modern starter portfolio blueprint for Kiran Praveen, a beginner game developer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <HomeSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

function HomeSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-24 md:px-6"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute left-1/3 top-1/3 h-[300px] w-[300px] rounded-full bg-accent-cyan/10 blur-3xl" />
      </div>

      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent-cyan">
          Game Developer
        </p>
        <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
          Hi, I'm <span className="gradient-text">Kiran Praveen</span>
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground">
          I build interactive 2D and 3D games in Unity. I love prototyping new ideas and bringing imaginative digital worlds to life.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="glow-purple">
            <a href="#projects">View Projects</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#contact">Contact Me</a>
          </Button>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 text-muted-foreground transition-colors hover:text-primary"
        aria-label="Scroll to About"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="px-4 py-24 md:px-6">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
          About <span className="text-primary">Me</span>
        </h2>
        <div className="space-y-4 text-muted-foreground">
          <p>
            Hi, I'm Kiran Praveen, a Unity game developer passionate about creating engaging gameplay experiences and exploring unique game mechanics.I enjoy building game prototypes, experimenting with new ideas, and learning new ways to bring games to life using Unity.I also have a growing foundation in C# and am continuously working on improving my game development skills.
          </p>
          
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const projects = [
    {
      title: "Planet Of The Dead",
      description:
        "An endless wave survival shooter. The core gameplay revolves around managing an unstable weapon that constantly drains power, requiring you to eliminate enemies and retrieve their dropped energy cells to avoid certain death.",
      tags: ["Unity", "C#"],
      link: "https://hermit7.itch.io/planet-of-the-dead",
      image: "/PODimage.png", 
      video: "/PODvid.mp4",
    },
    {
      title: "I DRIVE",
      description:
        "I DRIVE is a minimalist 3D arcade car game built around arcade physics and high-speed stunts. Launch off steep ramps, balance your car in mid-air, and stick clean landings across an open stunt course. ",
      tags: ["Unity", "C#"],
      link: "https://hermit7.itch.io/i-drive",
      image: "/DRIVEimg.jpg",
      video: "/DRIVEvid.mp4",

    },
    
  ];

  return (
    <section id="projects" className="bg-card/30 px-4 py-24 md:px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="group overflow-hidden border-border/60 bg-card transition-colors hover:border-primary/50"
            >
              <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-primary/10 to-accent-cyan/10">
                {project.video && (
                  <video
                    src={project.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                )}
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 z-10 h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                ) : (
                  <Gamepad2 className="relative z-10 h-12 w-12 text-muted-foreground/40 transition-opacity duration-500 group-hover:opacity-0" />
                )}
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  variant="ghost"
                  className="w-full text-accent-cyan hover:bg-accent-cyan/10 hover:text-accent-cyan"
                >
                  <a 
                    href={project.link} 
                    target={project.link !== "#" ? "_blank" : "_self"} 
                    rel="noopener noreferrer"
                  >
                    View Project
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const skills = [
    "Unity",
    "C#",
    "Game Development",
    "Level Design",
    "Prototyping",
    
    "Game Design",
    
  ];

  return (
    <section id="skills" className="px-4 py-24 md:px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
          Skills & <span className="text-primary">Tools</span>
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-muted-foreground">
          
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill) => (
            <Badge
              key={skill}
              variant="outline"
              className="px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-card/30 px-4 py-24 md:px-6">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
          Get In <span className="text-primary">Touch</span>
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-muted-foreground">
          
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild variant="outline" size="lg">
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=kiranpraveen997@gmail.com" target="_blank" rel="noopener noreferrer" className="gap-2">
              <Mail className="h-4 w-4" />
              kiranpraveen997@gmail.com
            </a>
          </Button>
          
          <Button asChild variant="outline" size="lg">
            <a
              href="https://www.linkedin.com/in/kiran-praveen-578572248/"
              target="_blank"
              rel="noopener noreferrer"
              className="gap-2"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
