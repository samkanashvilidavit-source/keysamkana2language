import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check } from "lucide-react";
import { calculatePrice } from "@/lib/pricing";
import PriceCard from "@/components/price-card";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";

export default function PricingCalculator() {
  const [serviceType, setServiceType] = useState("");
  const [vehicleType, setVehicleType] = useState("standard");
  const [timeType, setTimeType] = useState("regular");
  const { toast } = useToast();
  const { t } = useLanguage();

  const price = calculatePrice(serviceType, vehicleType, timeType);

  const bookServiceMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest("POST", "/api/service-request", data);
    },
    onSuccess: () => {
      toast({
        title: t('form.serviceBooked'),
        description: t('form.contactShortly'),
      });
    },
    onError: () => {
      toast({
        title: t('form.bookingFailed'),
        description: t('form.tryAgainOrCall'),
        variant: "destructive",
      });
    }
  });

  const handleBookService = () => {
    if (!serviceType) {
      toast({
        title: t('form.selectService'),
        description: t('form.chooseServiceToContinue'),
        variant: "destructive",
      });
      return;
    }

    const name = prompt("Please enter your name:");
    const phone = prompt("Please enter your phone number:");
    
    if (name && phone) {
      bookServiceMutation.mutate({
        name,
        phone,
        serviceType,
        vehicleType,
        timeType,
        estimatedPrice: price.final.toString(),
        urgency: timeType === "emergency" ? "high" : "normal"
      });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('pricing.title')}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Interactive Pricing Calculator */}
        <Card className="max-w-4xl mx-auto mb-16 animate-on-scroll shadow-xl">
          <CardHeader className="gradient-bg text-white p-8">
            <h3 className="text-2xl font-bold mb-2">{t('pricing.calculator.title')}</h3>
            <p>{t('pricing.calculator.subtitle')}</p>
          </CardHeader>

          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">{t('pricing.serviceType')}</label>
                  <Select value={serviceType} onValueChange={setServiceType}>
                    <SelectTrigger className="w-full p-4 text-lg">
                      <SelectValue placeholder={t('pricing.selectService')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="key-replacement">{t('services.keyReplacement.title')}</SelectItem>
                      <SelectItem value="key-duplication">{t('services.keyDuplication.title')}</SelectItem>
                      <SelectItem value="transponder">{t('services.transponder.title')}</SelectItem>
                      <SelectItem value="lockout">{t('services.lockout.title')}</SelectItem>
                      <SelectItem value="ignition">{t('services.ignition.title')}</SelectItem>
                      <SelectItem value="keyfob">{t('services.keyfob.title')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">{t('pricing.vehicleType')}</label>
                  <Select value={vehicleType} onValueChange={setVehicleType}>
                    <SelectTrigger className="w-full p-4 text-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">{t('pricing.standardVehicle')}</SelectItem>
                      <SelectItem value="luxury">{t('pricing.luxuryVehicle')}</SelectItem>
                      <SelectItem value="european">{t('pricing.europeanImport')}</SelectItem>
                      <SelectItem value="motorcycle">{t('pricing.motorcycle')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">{t('pricing.timeOfService')}</label>
                  <Select value={timeType} onValueChange={setTimeType}>
                    <SelectTrigger className="w-full p-4 text-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="regular">{t('pricing.regularHours')}</SelectItem>
                      <SelectItem value="evening">{t('pricing.evening')}</SelectItem>
                      <SelectItem value="emergency">{t('pricing.emergency')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="text-lg font-bold text-gray-900 mb-4">{t('pricing.estimate')}</h4>
                <div className="text-3xl font-bold text-primary mb-2">
                  {serviceType ? `${price.final}₾` : t('pricing.selectServiceText')}
                </div>
                <div className="text-gray-600 text-sm mb-6">
                  {serviceType ? `${t('pricing.basePrice')}: ${price.base}₾ ${t('pricing.adjustments')}` : t('pricing.chooseService')}
                </div>
                
                <div className="space-y-3 text-sm text-gray-600 mb-6">
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-accent mr-2" />
                    <span>{t('pricing.noHiddenFees')}</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-accent mr-2" />
                    <span>{t('pricing.freeQuotes')}</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-accent mr-2" />
                    <span>{t('pricing.sameDayService')}</span>
                  </div>
                </div>

                <Button 
                  onClick={handleBookService}
                  disabled={!serviceType || bookServiceMutation.isPending}
                  className="w-full"
                  size="lg"
                >
                  {bookServiceMutation.isPending ? t('pricing.booking') : t('pricing.bookService')}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Price Range Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          <PriceCard
            title={t('pricing.basic.title')}
            price={t('pricing.basic.price')}
            description={t('pricing.basic.description')}
            features={[
              t('pricing.basic.keyDuplication'),
              t('pricing.basic.simpleLockouts'), 
              t('pricing.basic.basicKeyCutting')
            ]}
          />
          <PriceCard
            title={t('pricing.advanced.title')}
            price={t('pricing.advanced.price')}
            description={t('pricing.advanced.description')}
            features={[
              t('pricing.advanced.transponderProgramming'),
              t('pricing.advanced.keyfobReplacement'),
              t('pricing.advanced.ignitionServices')
            ]}
            popular
          />
          <PriceCard
            title={t('pricing.premium.title')}
            price={t('pricing.premium.price')}
            description={t('pricing.premium.description')}
            features={[
              t('pricing.premium.luxuryKeys'),
              t('pricing.premium.smartKeyProgramming'),
              t('pricing.premium.complexIgnition')
            ]}
          />
        </div>
      </div>
    </section>
  );
}
