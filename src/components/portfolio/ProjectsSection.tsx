import { motion } from "framer-motion"
import { EyeIcon, CodeBracketIcon } from "@heroicons/react/24/outline"
import { Button } from "../ui/button"

const projects = [
  {
    title: "RescueLink",
    description: "Drivers request roadside help and track a mechanic’s progress. The API manages assignment and request expiry.",
    tech: ["Spring Boot", "React", "WebSocket"],
    github: "https://github.com/navadeepreddi14/RescueLink",
    demo: "https://rescuelink-theta.vercel.app/"
  },
  {
    title: "CareBridge",
    description: "Patients book appointments and doctors manage consultations and prescriptions through role-specific views.",
    tech: ["Servlets", "JSP", "MySQL"],
    github: "https://github.com/navadeepreddi14/carebridge"
  },
  {
    title: "NexaSphere",
    description: "A React directory for creating and editing employee records and assigning departments through a Java API.",
    tech: ["Java", "React", "JPA"],
    github: "https://github.com/navadeepreddi14/NexaSphere"
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-portfolio-primary rounded-full mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Projects I've worked on to solve real-world problems
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="border-b border-border bg-portfolio-primary/10 px-6 py-4 font-mono text-sm">
                  0{index + 1} / {["Roadside assistance", "Healthcare", "Employee directory"][index]}
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="bg-portfolio-primary/10 text-portfolio-primary text-xs px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.github} aria-label={project.title + " source code"} target="_blank" rel="noopener noreferrer">
                        <CodeBracketIcon className="h-4 w-4 mr-1" />
                        Code
                      </a>
                    </Button>
                    {project.demo && (
                      <Button size="sm" asChild>
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <EyeIcon className="h-4 w-4 mr-1" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}