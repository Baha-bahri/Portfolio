import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function About() {
  const highlights = [
    "Expert en Microsoft Azure",
    "Spécialiste Kubernetes & Docker", 
    "Automatisation avec Ansible & Terraform",
    "Intégration d'IA (ChatBot, Teams)",
    "Pipelines CI/CD avancés",
    "Solutions Multi-Cloud"
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6">
              À propos de moi
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Description */}
            <div className="space-y-6">
              <Card className="p-8 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-0">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    Ingénieur Cloud & DevOps Passionné
                  </h3>
                  <div className="space-y-4 text-gray-600 leading-relaxed">
                    <p>
                      Spécialisé dans les infrastructures cloud, les solutions basées sur l'automatisation 
                      et les pratiques DevOps modernes. Je maîtrise des technologies de pointe comme Azure, 
                      AWS, Kubernetes, Docker et les pipelines CI/CD.
                    </p>
                    <p>
                      Grâce à mes expériences freelance et projets clients internationaux, j'ai développé 
                      des solutions modernes, performantes et sécurisées pour des entreprises en Suisse 
                      et ailleurs.
                    </p>
                    <p>
                      Je suis motivé à relever de nouveaux défis dans le domaine du Cloud et du DevOps, 
                      en apportant innovation et expertise technique à chaque projet.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Education */}
              <Card className="p-6 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-0">
                  <h4 className="text-xl font-bold text-gray-800 mb-4">Formation</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">Ingénierie en Cloud Computing</p>
                        <p className="text-gray-600">Université Privée ESPRIT</p>
                      </div>
                      <Badge variant="outline" className="text-blue-600 border-blue-600">2022-2024</Badge>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">Master M1 en Informatique</p>
                        <p className="text-gray-600">ISET SFAX</p>
                      </div>
                      <Badge variant="outline" className="text-blue-600 border-blue-600">2021-2022</Badge>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">Licence en Informatique</p>
                        <p className="text-gray-600">ISSAT Mateur</p>
                      </div>
                      <Badge variant="outline" className="text-blue-600 border-blue-600">2018-2021</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Highlights */}
            <div className="space-y-6">
              <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                <CardContent className="p-0">
                  <h4 className="text-2xl font-bold mb-6">Expertises Clés</h4>
                  <div className="grid gap-4">
                    {highlights.map((highlight, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-3 p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                      >
                        <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                        <span className="text-white/90">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Languages */}
              <Card className="p-6 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-0">
                  <h4 className="text-xl font-bold text-gray-800 mb-4">Langues</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">Arabe</span>
                      <Badge className="bg-green-100 text-green-800">Natif</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">Français</span>
                      <Badge className="bg-blue-100 text-blue-800">Professionnel</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">Anglais</span>
                      <Badge className="bg-blue-100 text-blue-800">Professionnel</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}