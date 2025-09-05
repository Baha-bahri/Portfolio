import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Contact() {
  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "bahabahri22@gmail.com",
      link: "mailto:bahabahri22@gmail.com"
    },
    {
      icon: "📱",
      label: "Téléphone",
      value: "+216 92 686 820",
      link: "tel:+21692686820"
    },
    {
      icon: "📍",
      label: "Localisation",
      value: "Bizerte, Tunisie",
      link: null
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "Bahabahri",
      link: "https://linkedin.com/in/Bahabahri"
    },
    {
      icon: "🐱",
      label: "GitHub",
      value: "Baha-bahri",
      link: "https://github.com/Baha-bahri"
    }
  ];

  const services = [
    "Développement d'applications web modernes",
    "Solutions cloud et migration Azure/AWS",
    "Automatisation DevOps et CI/CD",
    "Intégration d'intelligence artificielle",
    "Conteneurisation et orchestration Kubernetes",
    "Consultation en architecture cloud"
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6">
              Contactez-moi
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Prêt à collaborer sur votre prochain projet ? Discutons de vos besoins !
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <div className="h-full">
              <Card className="p-8 shadow-xl border-0 bg-white/80 backdrop-blur-sm h-full flex flex-col">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl text-gray-800">
                    Informations de contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                      <div className="text-2xl">{info.icon}</div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 font-medium">{info.label}</p>
                        {info.link ? (
                          <a 
                            href={info.link}
                            className="text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-300"
                            target={info.link.startsWith('http') ? '_blank' : undefined}
                            rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-gray-800 font-semibold">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

    
            </div>

            {/* Services & CTA */}
            <div className="h-full">
              <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-blue-600 to-indigo-600 text-white h-full flex flex-col">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">
                    Services proposés
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex-1 flex flex-col">
                  <div className="space-y-3 mb-8">
                    {services.map((service, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-300 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-white/90">{service}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-4 mt-auto">
                    <Button 
                      size="lg"
                      className="w-full bg-white text-blue-600 hover:bg-gray-100 font-semibold py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                      onClick={() => window.open('mailto:bahabahri22@gmail.com?subject=Demande de collaboration', '_blank')}
                    >
                      Envoyer un email
                    </Button>
                    
                    <Button 
                      variant="outline"
                      size="lg"
                      className="w-full border-white text-blue-600 hover:bg-white hover:text-blue-600 font-semibold py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 drop-shadow-md"
                      onClick={() => window.open('https://linkedin.com/in/Bahabahri', '_blank')}
                    >
                      <span className="drop-shadow-sm">Connecter sur LinkedIn</span>
                    </Button>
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