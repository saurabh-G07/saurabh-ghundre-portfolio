import { ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';

const projects = [
  {
    title: 'CitiWise: AI Financial Companion',
    tech: 'Node.js, EJS, Groq, REST APIs',
    description: 'Scalable financial advisory platform leveraging LLMs for real-time insights, increasing financial planning by 45%.',
    highlights: [
      'Built citiGPT AI assistant with 50% better accuracy',
      'Unified family account with goal tracking',
      'Improved user retention by 40%',
    ],
    gradient: 'from-primary to-secondary',
    github: 'https://github.com/saurabh-G07/Citi-Wise', // 🔗 Added GitHub link
  },
  {
    title: 'HarvestSmart',
    tech: 'React, Flask, ML, AWS',
    description: 'AI-powered agriculture platform with intelligent crop recommendations and disease detection.',
    highlights: [
      'Increased productivity by 25%',
      'Deployed on AWS for scalability',
      'Enhanced farmer adoption by 20%',
    ],
    gradient: 'from-secondary to-accent',
    github: 'https://github.com/saurabh-G07/Harvest-Smart', // 🔗 Added GitHub link
  },
  {
    title: 'Virtual Court Platform',
    tech: 'React, Node.js, WebRTC, MySQL',
    description: 'Full-stack virtual court system with secure real-time video sessions via WebRTC.',
    highlights: [
      'Improved access to justice by 75%',
      'JWT authentication & RBAC',
      'Reduced admin costs by 35%',
    ],
    gradient: 'from-accent to-primary',
    github: 'https://github.com/saurabh-G07/Virtual-court-platform', // 🔗 Added GitHub link
  },
];

export const Projects = () => {
  return (
    <section className="py-20 px-4 relative" id="projects">
      <div className="container max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-orbitron tracking-widest text-secondary">[ PROJECT DATABASE ]</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-glow-secondary mb-4">FEATURED BUILDS</h2>
          <p className="text-xl text-muted-foreground">Innovative solutions that make an impact</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="gaming-border bg-card/50 backdrop-blur-sm rounded-xl overflow-hidden group hover:scale-105 transition-all duration-300 animate-slide-in-left"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
              
              <div className="p-6">
                <h3 className="text-2xl font-orbitron font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <div className="inline-block px-3 py-1 bg-muted rounded-full text-sm font-rajdhani mb-4">
                  {project.tech}
                </div>
                
                <p className="text-foreground/80 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-1">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="gaming-border bg-primary/10 hover:bg-primary/20 text-primary border-primary"
                  >
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Demo
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="gaming-border"
                    onClick={() => window.open(project.github, '_blank')} // ✅ Open GitHub link
                  >
                    <Github className="h-4 w-4 mr-1" />
                    Code
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
