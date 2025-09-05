import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Skills() {
  const skillCategories = [
    {
      title: "Cloud Computing",
      icon: "☁️",
      skills: ["Microsoft Azure", "AWS", "Cloud Migration", "Multi-Cloud Solutions"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "DevOps & Automatisation", 
      icon: "⚙️",
      skills: ["Jenkins", "Azure DevOps", "GitLab", "Ansible", "Terraform"],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Conteneurisation & Orchestration",
      icon: "🐳",
      skills: ["Docker", "Kubernetes", "ArgoCD", "Helm"],
      color: "from-purple-500 to-violet-500"
    },
    {
      title: "Surveillance & Monitoring",
      icon: "📊",
      skills: ["Prometheus", "Grafana", "Azure Monitor", "Log Analytics"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Développement",
      icon: "💻",
      skills: ["Java", "TypeScript", "PHP", "Spring Boot", "Angular", "React.js", "Node.js"],
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "Intelligence Artificielle",
      icon: "🤖",
      skills: ["OpenAI GPT", "Azure Cognitive Services", "Chatbots IA", "Microsoft Teams Integration"],
      color: "from-pink-500 to-rose-500"
    },
    {
      title: "Bases de Données",
      icon: "🗄️",
      skills: ["MySQL", "MongoDB", "Azure SQL", "Database Migration"],
      color: "from-teal-500 to-cyan-500"
    },
    {
      title: "Virtualisation",
      icon: "🖥️",
      skills: ["VMware", "OpenStack", "Hyper-V", "Virtual Networking"],
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Compétences Techniques
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Une expertise complète dans les technologies cloud modernes et les pratiques DevOps
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 mx-auto rounded-full mt-6"></div>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <Card 
                key={index}
                className="group bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl shadow-lg`}>
                      {category.icon}
                    </div>
                    <CardTitle className="text-white text-lg group-hover:text-blue-300 transition-colors duration-300">
                      {category.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex}
                        variant="secondary" 
                        className="bg-white/10 text-gray-300 border-white/20 hover:bg-white/20 hover:text-white transition-all duration-300 text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <Card className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600/20 to-indigo-600/20 backdrop-blur-sm border-blue-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">
                  Toujours en apprentissage
                </h3>
                <p className="text-blue-500 text-lg leading-relaxed drop-shadow-md">
                  Je reste constamment à jour avec les dernières technologies et tendances du cloud computing, 
                  du DevOps et de l'intelligence artificielle pour offrir des solutions innovantes et performantes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}