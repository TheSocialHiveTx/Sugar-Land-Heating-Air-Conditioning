
/**
 * Types and data for the Sugar Land Heating & Air application.
 */

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface BusinessData {
  name: string;
  phone: string;
  address: string;
  services: Service[];
  faqs: FAQ[];
}

/**
 * The business data for Sugar Land Heating & Air.
 */
export const BUSINESS_DATA: BusinessData = {
  name: "Sugar Land Heating & Air",
  phone: "(281) 555-0123",
  address: "1234 Sweetwater Blvd, Sugar Land, TX 77479",
  services: [
    {
      icon: "fa-snowflake",
      title: "AC Repair & Maintenance",
      description: "Quick diagnostics and expert repairs for all AC units. We ensure your system runs efficiently through the hot Texas summers."
    },
    {
      icon: "fa-fire",
      title: "Heating Services",
      description: "Comprehensive heating system checks, repairs, and installations to keep your home warm during chilly winter nights."
    },
    {
      icon: "fa-wind",
      title: "Duct Cleaning & Air Quality",
      description: "Improve your indoor air quality with professional duct cleaning and the latest in air purification technology."
    },
    {
      icon: "fa-bolt",
      title: "Emergency 24/7 Service",
      description: "HVAC emergencies don't wait. Our team is available around the clock to restore comfort to your home immediately."
    },
    {
      icon: "fa-home",
      title: "New System Installation",
      description: "Upgrade to energy-efficient HVAC systems with our professional installation services, tailored to your home's needs."
    },
    {
      icon: "fa-check-circle",
      title: "Annual Tune-ups",
      description: "Prevent costly repairs with our scheduled maintenance plans designed to extend the life of your equipment."
    }
  ],
  faqs: [
    {
      question: "How often should I have my HVAC system serviced?",
      answer: "We recommend professional maintenance twice a year: once in the spring for your cooling system and once in the fall for your heating system."
    },
    {
      question: "Why is my air conditioner freezing up?",
      answer: "This is often caused by restricted airflow (dirty filters) or low refrigerant levels. Turn off the system and call us for an inspection."
    },
    {
      question: "What's the benefit of a programmable thermostat?",
      answer: "Programmable thermostats help save energy and reduce bills by automatically adjusting temperatures based on your schedule."
    },
    {
      question: "How do I know if I need a new AC system?",
      answer: "If your unit is over 10-15 years old, requires frequent repairs, or if your energy bills are consistently rising, it may be time for an upgrade."
    }
  ]
};
