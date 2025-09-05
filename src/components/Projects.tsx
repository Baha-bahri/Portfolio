import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function Projects() {
  const projects = [
    {
      title: "Agent IA Microsoft Teams",
      category: "Intelligence Artificielle",
      description: "Agent IA intégré et compatible avec Microsoft Teams pour les appels téléphoniques comme réceptionniste.",
      image: "🤖",
      technologies: ["Azure Cognitive Services", "OpenAI GPT-3.5", "Microsoft Graph API", ".NET", "Docker", "Twilio"],
      features: [
        "Communications avec voix en temps réel",
        "Utilisé Twilio pour prendre un vrai numéro",
        "Traitement du langage naturel avec GPT-3.5",
        "Intégration native Microsoft Teams",
        "Déploiement containerisé sur Azure"
      ],
      status: "Déployé",
      client: "Client basé en Suisse"
    },
    {
      title: "Plateforme Immobilière avec Chatbot IA",
      category: "Web Development",
      description: "Application web complète de gestion immobilière avec assistant chatbot IA pour les demandes de propriété et le support client.",
      image: "🏠",
      technologies: ["React.js", "Express.js", "MySQL", "Chatbot IA", "Docker", "VPS"],
      features: [
        "Gestion complète des propriétés immobilières",
        "Chatbot IA pour support client automatisé",
        "Système de correspondance de propriétés",
        "Recommandations automatisées",
        "Interface utilisateur moderne et responsive"
      ],
      status: "Développé",
      client: "Client basé en Suisse"
    },
    {
      title: "Plateforme de Pressing Web",
      category: "E-commerce",
      description: "Application web de gestion de blanchisserie avec authentification, tarification des services et commandes en ligne.",
      image: "👔",
      technologies: ["React.js", "Express.js", "MongoDB", "Docker", "NGINX"],
      features: [
        "Système d'authentification sécurisé",
        "Tarification dynamique des services",
        "Gestion des commandes en ligne",
        "Interface client intuitive",
        "Déploiement sur VPS avec conteneurs Docker"
      ],
      status: "En production",
      client: "Client basé en Suisse"
    },
    {
      title: "Kube Migrator",
      category: "DevOps & Cloud",
      description: "Application de migration et backup automatisé des ressources Kubernetes entre environnements on-premise et cloud.",
      image: "☸️",
      technologies: ["Velero", "Ansible", "Spring Boot", "Angular", "Kubernetes", "Azure Storage"],
      features: [
        "Migration automatisée de ressources Kubernetes",
        "Backups programmés et restauration",
        "Support multi-cloud (Azure, AWS, On-premise)",
        "Interface web pour gestion centralisée",
        "Intégration avec outils de stockage cloud"
      ],
      status: "Développé",
      client: "INSOMEA CLOUD SOLUTIONS"
    },
    {
      title: "Plateforme E-Learning",
      category: "Education",
      description: "Application web e-learning complète offrant une plateforme d'éducation en ligne interactive et moderne.",
      image: "📚",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "jQuery", "AJAX", "MySQL"],
      features: [
        "Interface utilisateur responsive",
        "Système de gestion de contenu éducatif",
        "Interactions AJAX pour expérience fluide",
        "Gestion des utilisateurs et cours",
        "Tableau de bord étudiant/enseignant"
      ],
      status: "Développé",
      client: "SeeWise SARL"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Projets Réalisés
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Des solutions innovantes développées pour des clients internationaux
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 mx-auto rounded-full mt-6"></div>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="group bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl overflow-hidden flex flex-col h-full"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-6xl">{project.image}</div>
                    <div className="text-right">
                      <Badge 
                        className={`mb-2 ${
                          project.status === 'Déployé' || project.status === 'En production' 
                            ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                            : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                        }`}
                      >
                        {project.status}
                      </Badge>
                      <p className="text-sm text-gray-400">{project.client}</p>
                    </div>
                  </div>
                  
                  <Badge variant="outline" className="w-fit mb-3 text-indigo-300 border-indigo-400">
                    {project.category}
                  </Badge>
                  
                  <CardTitle className="text-2xl text-white group-hover:text-blue-300 transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                  
                  <p className="text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-6 flex-1 flex flex-col">
                  {/* Features */}
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Fonctionnalités clés :</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2 text-gray-300">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Technologies :</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex}
                          variant="secondary" 
                          className="bg-white/10 text-gray-300 border-white/20 hover:bg-white/20 hover:text-white transition-all duration-300 text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-4 mt-auto">
                    <Button 
                      variant="outline" 
                      className="w-full border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white transition-all duration-300"
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Discuter de votre projet
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600/30 to-indigo-600/30 backdrop-blur-sm border-blue-500/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">
                  Vous avez un projet en tête ?
                </h3>
                <p className="text-white text-lg mb-6 leading-relaxed drop-shadow-md">
                  Je suis disponible pour développer votre prochaine solution cloud, 
                  application web ou intégration d'intelligence artificielle.
                </p>
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Commençons à collaborer
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}