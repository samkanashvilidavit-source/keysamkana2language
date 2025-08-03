import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type Language = 'en' | 'ka';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return (translations[language] as any)?.[key] || (translations.en as any)[key] || key;
  };

  // Apply Georgian font class when language changes
  useEffect(() => {
    const body = document.body;
    if (language === 'ka') {
      body.classList.add('language-georgian');
    } else {
      body.classList.remove('language-georgian');
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

const translations = {
  en: {
    // Header
    "header.services": "Services",
    "header.pricing": "Pricing", 
    "header.about": "About",
    "header.contact": "Contact",
    "header.emergency": "Emergency",
    "header.emergencyCall": "Emergency Call",
    
    // Hero Section
    "hero.title": "Professional Automotive Locksmith in Tbilisi",
    "hero.subtitle": "Lost car keys? Locked out? We're Tbilisi's #1 automotive locksmith service with 24/7 emergency response and mobile key cutting.",
    "hero.callNow": "Call Now: +995 555 123 456",
    "hero.getPriceQuote": "Get Price Quote",
    "hero.247Service": "24/7 Service",
    "hero.mobileService": "Mobile Service",
    "hero.licensedInsured": "Licensed & Insured",
    
    // Services Section
    "services.title": "Our Automotive Locksmith Services",
    "services.subtitle": "Comprehensive car key and lock solutions for all vehicle types in Tbilisi and surrounding areas",
    "services.keyReplacement.title": "Car Key Replacement",
    "services.keyReplacement.description": "Lost your car keys? We create new keys on-site for all vehicle makes and models, including transponder and smart keys.",
    "services.keyReplacement.price": "Starting from 80₾",
    "services.keyDuplication.title": "Key Duplication",
    "services.keyDuplication.description": "Need spare keys? We provide quick and accurate key copying services for traditional and modern car keys.",
    "services.keyDuplication.price": "Starting from 35₾",
    "services.transponder.title": "Transponder Programming",
    "services.transponder.description": "Advanced transponder key programming and chip key services for modern vehicles with electronic security systems.",
    "services.transponder.price": "Starting from 120₾",
    "services.lockout.title": "Car Lockout Service",
    "services.lockout.description": "Locked out of your car? Our emergency lockout service gets you back in quickly without damaging your vehicle.",
    "services.lockout.price": "Starting from 60₾",
    "services.ignition.title": "Ignition Repair",
    "services.ignition.description": "Ignition problems? We diagnose and repair faulty ignition systems and provide ignition key replacement services.",
    "services.ignition.price": "Starting from 150₾",
    "services.keyfob.title": "Key Fob Programming",
    "services.keyfob.description": "Remote key fob not working? We program and replace key fobs for all major car manufacturers and models.",
    "services.keyfob.price": "Starting from 90₾",
    "services.learnMore": "Learn More",
    
    // Pricing Section
    "pricing.title": "Transparent Pricing",
    "pricing.subtitle": "No hidden fees. Get an instant quote for your automotive locksmith needs.",
    "pricing.calculator.title": "Quick Price Calculator",
    "pricing.calculator.subtitle": "Select your service to get an instant estimate",
    "pricing.serviceType": "Service Type",
    "pricing.selectService": "Select a service...",
    "pricing.vehicleType": "Vehicle Type",
    "pricing.timeOfService": "Time of Service",
    "pricing.regularHours": "Regular Hours (8AM-6PM)",
    "pricing.evening": "Evening (6PM-10PM)",
    "pricing.emergency": "Emergency (10PM-8AM)",
    "pricing.standardVehicle": "Standard Vehicle",
    "pricing.luxuryVehicle": "Luxury Vehicle",
    "pricing.europeanImport": "European Import",
    "pricing.motorcycle": "Motorcycle",
    "pricing.estimate": "Price Estimate",
    "pricing.selectServiceText": "Select service",
    "pricing.chooseService": "Choose your service type to see pricing",
    "pricing.basePrice": "Base price",
    "pricing.adjustments": "| Vehicle type & timing adjustments applied",
    "pricing.noHiddenFees": "No hidden fees",
    "pricing.freeQuotes": "Free on-site quotes",
    "pricing.sameDayService": "Same-day service",
    "pricing.bookService": "Book This Service",
    "pricing.booking": "Booking...",
    "pricing.basic.title": "Basic Services",
    "pricing.basic.price": "35₾ - 80₾",
    "pricing.basic.description": "Standard key services",
    "pricing.basic.keyDuplication": "Key duplication",
    "pricing.basic.simpleLockouts": "Simple lockouts",
    "pricing.basic.basicKeyCutting": "Basic key cutting",
    "pricing.advanced.title": "Advanced Services",
    "pricing.advanced.price": "90₾ - 150₾",
    "pricing.advanced.description": "Electronic key services",
    "pricing.advanced.transponderProgramming": "Transponder programming",
    "pricing.advanced.keyfobReplacement": "Key fob replacement",
    "pricing.advanced.ignitionServices": "Ignition services",
    "pricing.premium.title": "Premium Services",
    "pricing.premium.price": "160₾ - 300₾",
    "pricing.premium.description": "Luxury & complex systems",
    "pricing.premium.luxuryKeys": "Luxury vehicle keys",
    "pricing.premium.smartKeyProgramming": "Smart key programming",
    "pricing.premium.complexIgnition": "Complex ignition repair",
    "pricing.mostPopular": "Most Popular",
    
    // About Section
    "about.title": "Why Choose AutoKey Tbilisi?",
    "about.subtitle": "We're Tbilisi's most trusted automotive locksmith service, combining years of experience with cutting-edge technology to solve your car key problems quickly and reliably.",
    "about.yearsExperience": "Years Experience",
    "about.happyCustomers": "Happy Customers",
    "about.emergencyService": "Emergency Service",
    "about.averageResponse": "Average Response",
    "about.licensedInsured.title": "Licensed & Insured",
    "about.licensedInsured.description": "Fully licensed locksmith service with comprehensive insurance coverage.",
    "about.professionalEquipment.title": "Professional Equipment",
    "about.professionalEquipment.description": "State-of-the-art key cutting and programming equipment in every van.",
    "about.satisfactionGuarantee.title": "Satisfaction Guarantee",
    "about.satisfactionGuarantee.description": "100% satisfaction guarantee on all our automotive locksmith services.",
    
    // Contact Section
    "contact.title": "Need Emergency Locksmith Service?",
    "contact.subtitle": "Available 24/7 across Tbilisi and surrounding areas. Fast response, professional service, fair pricing.",
    "contact.emergencyHotline": "Emergency Hotline",
    "contact.247Emergency": "24/7 Emergency Service",
    "contact.regularService": "Regular Service",
    "contact.monSun": "Mon-Sun 8AM-10PM",
    "contact.whatsapp": "WhatsApp",
    "contact.quickQuote": "Quick Quote & Booking",
    "contact.requestQuote": "Request a Quote",
    "contact.name": "Name",
    "contact.yourFullName": "Your full name",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.serviceNeeded": "Service Needed",
    "contact.selectService": "Select service...",
    "contact.vehicleType": "Vehicle Type",
    "contact.selectVehicleType": "Select vehicle type...",
    "contact.message": "Message",
    "contact.messageDescription": "Describe your situation, location, and any specific requirements...",
    "contact.sendRequest": "Send Request",
    "contact.sending": "Sending...",
    "contact.serviceAreas": "Service Areas in Tbilisi",
    "contact.surroundingAreas": "And surrounding areas within 30km of Tbilisi city center",
    "contact.callNowImmediate": "Call Now for Immediate Service",
    
    // Footer
    "footer.tagline": "Tbilisi's trusted automotive locksmith service since 2019. Professional, reliable, and available 24/7.",
    "footer.services": "Services",
    "footer.carKeyReplacement": "Car Key Replacement",
    "footer.keyDuplication": "Key Duplication",
    "footer.transponderProgramming": "Transponder Programming",
    "footer.emergencyLockout": "Emergency Lockout",
    "footer.contact": "Contact",
    "footer.tbilisiGeorgia": "Tbilisi, Georgia",
    "footer.247EmergencyService": "24/7 Emergency Service",
    "footer.followUs": "Follow Us",
    "footer.licensedInsured": "Licensed & Insured",
    "footer.licenseNumber": "License #LKS-2019-001",
    "footer.copyright": "© 2024 AutoKey Tbilisi. All rights reserved.",
    "footer.privacyPolicy": "Privacy Policy",
    "footer.termsOfService": "Terms of Service",
    
    // WhatsApp
    "whatsapp.message": "Hi! I need automotive locksmith service. Can you help me?",
    "whatsapp.serviceInterest": "Hi, I'm interested in {service}. Can you provide more details?",
    
    // Form Messages
    "form.serviceBooked": "Service Booked Successfully!",
    "form.contactShortly": "We'll contact you shortly to confirm your appointment.",
    "form.bookingFailed": "Booking Failed",
    "form.tryAgainOrCall": "Please try again or call us directly.",
    "form.selectService": "Please select a service",
    "form.chooseServiceToContinue": "Choose a service type to continue with booking.",
    "form.messageSent": "Message Sent Successfully!",
    "form.contactWithin15": "We'll contact you within 15 minutes.",
    "form.failedToSend": "Failed to Send Message",
    "form.missingInformation": "Missing Information",
    "form.fillRequiredFields": "Please fill in all required fields.",
    
    // Language
    "language.english": "English",
    "language.georgian": "Georgian"
  },
  ka: {
    // Header
    "header.services": "სერვისები",
    "header.pricing": "ფასები", 
    "header.about": "ჩვენ შესახებ",
    "header.contact": "კონტაქტი",
    "header.emergency": "გადაუდებელი",
    "header.emergencyCall": "გადაუდებელი ზარი",
    
    // Hero Section
    "hero.title": "პროფესიონალური ავტომობილის საკეტე სერვისი თბილისში",
    "hero.subtitle": "დაკარგული მანქანის გასაღებები? ჩაკეტილი ხართ? ჩვენ ვართ თბილისის #1 ავტომობილის საკეტე სერვისი 24/7 გადაუდებელი რეაგირებით და მობილური გასაღების დამზადებით.",
    "hero.callNow": "დარეკეთ ახლავე: +995 555 123 456",
    "hero.getPriceQuote": "ფასის გაგება",
    "hero.247Service": "24/7 სერვისი",
    "hero.mobileService": "მობილური სერვისი",
    "hero.licensedInsured": "ლიცენზირებული და დაზღვეული",
    
    // Services Section
    "services.title": "ჩვენი ავტომობილის საკეტე სერვისები",
    "services.subtitle": "ყოვლისმომცველი მანქანის გასაღებისა და ჩაკეტვის გადაწყვეტილებები ყველა ტიპის ავტომობილისთვის თბილისში და მიმდებარე რაიონებში",
    "services.keyReplacement.title": "მანქანის გასაღების შეცვლა",
    "services.keyReplacement.description": "დაკარგული მანქანის გასაღებები? ჩვენ ვქმნით ახალ გასაღებებს ადგილზე ყველა მარკისა და მოდელისთვის, ტრანსპონდერისა და ჭკვიანი გასაღებების ჩათვლით.",
    "services.keyReplacement.price": "იწყება 80₾-დან",
    "services.keyDuplication.title": "გასაღების კოპირება",
    "services.keyDuplication.description": "სჭირდებათ დამატებითი გასაღებები? ჩვენ ვთავაზობთ სწრაფ და ზუსტ გასაღების კოპირების სერვისს ტრადიციული და თანამედროვე მანქანის გასაღებებისთვის.",
    "services.keyDuplication.price": "იწყება 35₾-დან",
    "services.transponder.title": "ტრანსპონდერის პროგრამირება",
    "services.transponder.description": "მოწინავე ტრანსპონდერის გასაღების პროგრამირება და ჩიპის გასაღების სერვისები თანამედროვე ავტომობილებისთვის ელექტრონული უსაფრთხოების სისტემებით.",
    "services.transponder.price": "იწყება 120₾-დან",
    "services.lockout.title": "მანქანის განბლოკვის სერვისი",
    "services.lockout.description": "ჩაკეტილი ხართ მანქანაში? ჩვენი გადაუდებელი განბლოკვის სერვისი სწრაფად დაგაბრუნებთ თქვენი ავტომობილის დაზიანების გარეშე.",
    "services.lockout.price": "იწყება 60₾-დან",
    "services.ignition.title": "მოციმციმე სისტემის შეკეთება",
    "services.ignition.description": "მოციმციმე სისტემის პრობლემები? ჩვენ ვდიაგნოსტირებთ და ვაკეთებთ გაფუჭებული მოციმციმე სისტემების შეკეთებას და ვთავაზობთ მოციმციმე გასაღების შეცვლის სერვისს.",
    "services.ignition.price": "იწყება 150₾-დან",
    "services.keyfob.title": "Key Fob-ის პროგრამირება",
    "services.keyfob.description": "დისტანციური Key Fob არ მუშაობს? ჩვენ ვპროგრამირებთ და ვცვლით Key Fob-ებს ყველა ძირითადი მანქანის მწარმოებლისა და მოდელისთვის.",
    "services.keyfob.price": "იწყება 90₾-დან",
    "services.learnMore": "გაიგეთ მეტი",
    
    // Pricing Section
    "pricing.title": "გამჭვირვალე ფასები",
    "pricing.subtitle": "ფარული გადასახადები არ არის. მიიღეთ მყისიერი შეფასება თქვენი ავტომობილის საკეტე საჭიროებებისთვის.",
    "pricing.calculator.title": "სწრაფი ფასის კალკულატორი",
    "pricing.calculator.subtitle": "აირჩიეთ თქვენი სერვისი მყისიერი შეფასების მისაღებად",
    "pricing.serviceType": "სერვისის ტიპი",
    "pricing.selectService": "აირჩიეთ სერვისი...",
    "pricing.vehicleType": "ავტომობილის ტიპი",
    "pricing.timeOfService": "სერვისის დრო",
    "pricing.regularHours": "რეგულარული საათები (8:00-18:00)",
    "pricing.evening": "საღამო (18:00-22:00)",
    "pricing.emergency": "გადაუდებელი (22:00-8:00)",
    "pricing.standardVehicle": "სტანდარტული ავტომობილი",
    "pricing.luxuryVehicle": "ლუქსუს ავტომობილი",
    "pricing.europeanImport": "ევროპული იმპორტი",
    "pricing.motorcycle": "მოტოციკლი",
    "pricing.estimate": "ფასის შეფასება",
    "pricing.selectServiceText": "აირჩიეთ სერვისი",
    "pricing.chooseService": "აირჩიეთ თქვენი სერვისის ტიპი ფასების სანახავად",
    "pricing.basePrice": "საბაზისო ფასი",
    "pricing.adjustments": "| ავტომობილის ტიპისა და დროის კორექტირება გამოყენებულია",
    "pricing.noHiddenFees": "ფარული გადასახადები არ არის",
    "pricing.freeQuotes": "უფასო ადგილზე შეფასება",
    "pricing.sameDayService": "იმავე დღის სერვისი",
    "pricing.bookService": "ჯავშნეთ ეს სერვისი",
    "pricing.booking": "ჯავშნა...",
    "pricing.basic.title": "ძირითადი სერვისები",
    "pricing.basic.price": "35₾ - 80₾",
    "pricing.basic.description": "სტანდარტული გასაღების სერვისები",
    "pricing.basic.keyDuplication": "გასაღების კოპირება",
    "pricing.basic.simpleLockouts": "მარტივი განბლოკვები",
    "pricing.basic.basicKeyCutting": "ძირითადი გასაღების ჭრა",
    "pricing.advanced.title": "მოწინავე სერვისები",
    "pricing.advanced.price": "90₾ - 150₾",
    "pricing.advanced.description": "ელექტრონული გასაღების სერვისები",
    "pricing.advanced.transponderProgramming": "ტრანსპონდერის პროგრამირება",
    "pricing.advanced.keyfobReplacement": "Key Fob-ის შეცვლა",
    "pricing.advanced.ignitionServices": "მოციმციმე სისტემის სერვისები",
    "pricing.premium.title": "პრემიუმ სერვისები",
    "pricing.premium.price": "160₾ - 300₾",
    "pricing.premium.description": "ლუქსუს და რთული სისტემები",
    "pricing.premium.luxuryKeys": "ლუქსუს ავტომობილის გასაღებები",
    "pricing.premium.smartKeyProgramming": "ჭკვიანი გასაღების პროგრამირება",
    "pricing.premium.complexIgnition": "რთული მოციმციმე სისტემის შეკეთება",
    "pricing.mostPopular": "ყველაზე პოპულარული",
    
    // About Section
    "about.title": "რატომ აირჩიოთ AutoKey Tbilisi?",
    "about.subtitle": "ჩვენ ვართ თბილისის ყველაზე სანდო ავტომობილის საკეტე სერვისი, რომელიც აერთიანებს წლების გამოცდილებას უახლესი ტექნოლოგიებთან, რათა სწრაფად და საიმედოდ გადავჭრათ თქვენი მანქანის გასაღების პრობლემები.",
    "about.yearsExperience": "წლის გამოცდილება",
    "about.happyCustomers": "კმაყოფილი მომხმარებელი",
    "about.emergencyService": "გადაუდებელი სერვისი",
    "about.averageResponse": "საშუალო რეაგირება",
    "about.licensedInsured.title": "ლიცენზირებული და დაზღვეული",
    "about.licensedInsured.description": "სრულად ლიცენზირებული საკეტე სერვისი ყოვლისმომცველი სადაზღვევო დაფარვით.",
    "about.professionalEquipment.title": "პროფესიონალური აღჭურვილობა",
    "about.professionalEquipment.description": "უახლესი გასაღების ჭრისა და პროგრამირების აღჭურვილობა ყოველ ფურგონში.",
    "about.satisfactionGuarantee.title": "კმაყოფილების გარანტია",
    "about.satisfactionGuarantee.description": "100% კმაყოფილების გარანტია ჩვენს ყველა ავტომობილის საკეტე სერვისზე.",
    
    // Contact Section
    "contact.title": "გჭირდებათ გადაუდებელი საკეტე სერვისი?",
    "contact.subtitle": "ხელმისაწვდომია 24/7 თბილისისა და მიმდებარე რაიონების ფარგლებში. სწრაფი რეაგირება, პროფესიონალური სერვისი, სამართლიანი ფასები.",
    "contact.emergencyHotline": "გადაუდებელი ჰოტლაინი",
    "contact.247Emergency": "24/7 გადაუდებელი სერვისი",
    "contact.regularService": "რეგულარული სერვისი",
    "contact.monSun": "ორშ-კვირა 8:00-22:00",
    "contact.whatsapp": "WhatsApp",
    "contact.quickQuote": "სწრაფი შეფასება და ჯავშნა",
    "contact.requestQuote": "მოითხოვეთ შეფასება",
    "contact.name": "სახელი",
    "contact.yourFullName": "თქვენი სრული სახელი",
    "contact.phone": "ტელეფონი",
    "contact.email": "ელფოსტა",
    "contact.serviceNeeded": "საჭირო სერვისი",
    "contact.selectService": "აირჩიეთ სერვისი...",
    "contact.vehicleType": "ავტომობილის ტიპი",
    "contact.selectVehicleType": "აირჩიეთ ავტომობილის ტიპი...",
    "contact.message": "შეტყობინება",
    "contact.messageDescription": "აღწერეთ თქვენი სიტუაცია, ლოკაცია და ნებისმიერი სპეციფიკური მოთხოვნები...",
    "contact.sendRequest": "გაგზავნეთ მოთხოვნა",
    "contact.sending": "გაგზავნა...",
    "contact.serviceAreas": "სერვისის რაიონები თბილისში",
    "contact.surroundingAreas": "და მიმდებარე რაიონები თბილისის ცენტრიდან 30კმ რადიუსში",
    "contact.callNowImmediate": "დარეკეთ ახლავე მყისიერი სერვისისთვის",
    
    // Footer
    "footer.tagline": "თბილისის სანდო ავტომობილის საკეტე სერვისი 2019 წლიდან. პროფესიონალური, საიმედო და ხელმისაწვდომი 24/7.",
    "footer.services": "სერვისები",
    "footer.carKeyReplacement": "მანქანის გასაღების შეცვლა",
    "footer.keyDuplication": "გასაღების კოპირება",
    "footer.transponderProgramming": "ტრანსპონდერის პროგრამირება",
    "footer.emergencyLockout": "გადაუდებელი განბლოკვა",
    "footer.contact": "კონტაქტი",
    "footer.tbilisiGeorgia": "თბილისი, საქართველო",
    "footer.247EmergencyService": "24/7 გადაუდებელი სერვისი",
    "footer.followUs": "გამოგვყევით",
    "footer.licensedInsured": "ლიცენზირებული და დაზღვეული",
    "footer.licenseNumber": "ლიცენზია #LKS-2019-001",
    "footer.copyright": "© 2024 AutoKey Tbilisi. ყველა უფლება დაცულია.",
    "footer.privacyPolicy": "კონფიდენციალობის პოლიტიკა",
    "footer.termsOfService": "მომსახურების პირობები",
    
    // WhatsApp
    "whatsapp.message": "გამარჯობა! მჭირდება ავტომობილის საკეტე სერვისი. შეგიძლიათ დამეხმაროთ?",
    "whatsapp.serviceInterest": "გამარჯობა, მაინტერესებს {service}. შეგიძლიათ მეტი დეტალები მიაწოდოთ?",
    
    // Form Messages
    "form.serviceBooked": "სერვისი წარმატებით ჩაიწერა!",
    "form.contactShortly": "ჩვენ მალე დაგიკავშირდებით დანიშვნის დასადასტურებლად.",
    "form.bookingFailed": "ჯავშნა ვერ შედგა",
    "form.tryAgainOrCall": "გთხოვთ, სცადეთ ხელახლა ან დაგვირეკეთ პირდაპირ.",
    "form.selectService": "გთხოვთ, აირჩიეთ სერვისი",
    "form.chooseServiceToContinue": "აირჩიეთ სერვისის ტიპი ჯავშნის გასაგრძელებლად.",
    "form.messageSent": "შეტყობინება წარმატებით გაიგზავნა!",
    "form.contactWithin15": "ჩვენ დაგიკავშირდებით 15 წუთში.",
    "form.failedToSend": "შეტყობინების გაგზავნა ვერ მოხერხდა",
    "form.missingInformation": "არასრული ინფორმაცია",
    "form.fillRequiredFields": "გთხოვთ, შეავსოთ ყველა სავალდებულო ველი.",
    
    // Language
    "language.english": "English",
    "language.georgian": "ქართული"
  }
};