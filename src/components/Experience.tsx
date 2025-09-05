import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Experience() {
  const experiences = [
    {
      period: "07/2025 - Présent",
      title: "Freelance - Développeur Full Stack",
      location: "Bizerte, Tunisia",
      type: "Freelance",
      description: "Développement de solutions web complètes pour clients internationaux",
      achievements: [
        "Plateforme de pressing web pour client basé en Suisse",
        "Agent IA pour Microsoft Teams avec intégration vocale",
        "Plateforme immobilière avec chatbot IA intelligent",
        "Déploiement sur infrastructure cloud avec Docker et NGINX"
      ],
      technologies: ["React.js", "Express.js", "MongoDB", "Docker", "NGINX", "Azure", "OpenAI GPT-3.5"]
    },
    {
      period: "02/2024 - 07/2024",
      title: "Stage de fin d'études - Ingénieur Cloud",
      company: "INSOMEA CLOUD SOLUTIONS",
      location: "Lac 2, Tunisia",
      type: "Stage",
      description: "Développement de solutions de migration et backup Kubernetes",
      achievements: [
        "Création de backups automatisés pour ressources Kubernetes",
        "Migration de ressources entre environnements on-premise et cloud",
        "Développement de l'application 'Kube Migrator'",
        "Intégration d'automatisation dans une plateforme web",
        "Implémentation de procédures multi-cloud avec outils de stockage"
      ],
      technologies: ["Velero", "Ansible", "Spring Boot", "Angular", "MySQL", "Kubernetes", "Azure Storage"]
    },
    {
      period: "08/2020",
      title: "Stage d'été - Environnement Cloud Azure",
      company: "INSOMEA CLOUD SOLUTIONS",
      location: "Bizerte, Tunisia",
      type: "Stage",
      description: "Spécialisation en infrastructure Azure et automatisation",
      achievements: [
        "Configuration de machines virtuelles et réseaux Azure",
        "Mise en place d'équilibrage de charge et récupération après sinistre",
        "Automatisation de processus (démarrage/arrêt de VMs)",
        "Implémentation de mesures de sécurité avec Azure Firewall",
        "Optimisation des coûts et amélioration de l'efficacité opérationnelle"
      ],
      technologies: ["Microsoft Azure", "Azure Firewall", "Load Balancer", "Virtual Networks", "Automation"]
    },
    {
      period: "01/2021 - 06/2021",
      title: "Stage de fin d'études - Développeur Web",
      company: "SeeWise SARL",
      location: "Bizerte, Tunisia", 
      type: "Stage",
      description: "Développement d'une plateforme e-learning complète",
      achievements: [
        "Création d'une application web e-learning interactive",
        "Interface utilisateur responsive et intuitive",
        "Système de gestion de contenu éducatif",
        "Intégration de fonctionnalités AJAX pour une expérience fluide"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "jQuery", "AJAX", "MySQL"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-50 to-slate-100">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6">
              Expérience Professionnelle
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un parcours riche en projets innovants et technologies de pointe
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-6"></div>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>

            {experiences.map((exp, index) => (
              <div key={index} className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'} flex`}>
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-5 h-5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                
                {/* Content */}
                <div className={`ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'} flex-1`}>
                  <Card className="shadow-xl border-0 bg-white hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] h-full flex flex-col">
                    <CardHeader className="pb-4">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                        <Badge variant="outline" className="text-blue-600 border-blue-600 font-medium">
                          {exp.period}
                        </Badge>
                        <Badge 
                          className={`${exp.type === 'Freelance' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}
                        >
                          {exp.type}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl md:text-2xl text-gray-800 leading-tight">
                        {exp.title}
                      </CardTitle>
                      {exp.company && (
                        <p className="text-lg font-semibold text-blue-600">{exp.company}</p>
                      )}
                      <p className="text-gray-500 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {exp.location}
                      </p>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <p className="text-gray-600 mb-4 leading-relaxed">{exp.description}</p>
                      
                      <div className="space-y-4 flex-1">
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-2">Réalisations clés :</h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, achIndex) => (
                              <li key={achIndex} className="flex items-start gap-2 text-gray-600">
                                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-3">Technologies utilisées :</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, techIndex) => (
                              <Badge 
                                key={techIndex}
                                variant="secondary" 
                                className="bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-800 transition-colors duration-300"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}