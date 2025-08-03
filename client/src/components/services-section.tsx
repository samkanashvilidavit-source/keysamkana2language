import ServiceCard from "@/components/service-card";
import { Key, Copy, Microchip, Car, Settings, Smartphone } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";



export default function ServicesSection() {
  const { t } = useLanguage();
  
  const services = [
    {
      id: "key-replacement",
      icon: Key,
      title: t('services.keyReplacement.title'),
      description: t('services.keyReplacement.description'),
      price: t('services.keyReplacement.price'),
      color: "primary"
    },
    {
      id: "key-duplication", 
      icon: Copy,
      title: t('services.keyDuplication.title'),
      description: t('services.keyDuplication.description'),
      price: t('services.keyDuplication.price'),
      color: "secondary"
    },
    {
      id: "transponder",
      icon: Microchip,
      title: t('services.transponder.title'), 
      description: t('services.transponder.description'),
      price: t('services.transponder.price'),
      color: "accent"
    },
    {
      id: "lockout",
      icon: Car,
      title: t('services.lockout.title'),
      description: t('services.lockout.description'),
      price: t('services.lockout.price'),
      color: "emergency"
    },
    {
      id: "ignition",
      icon: Settings,
      title: t('services.ignition.title'),
      description: t('services.ignition.description'),
      price: t('services.ignition.price'),
      color: "purple"
    },
    {
      id: "keyfob",
      icon: Smartphone,
      title: t('services.keyfob.title'),
      description: t('services.keyfob.description'),
      price: t('services.keyfob.price'),
      color: "green"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('services.title')}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              {...service} 
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
