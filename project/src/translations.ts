export type Language = 'en' | 'de';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      caseStudies: 'Case Studies',
      about: 'About',
      contact: 'Contact',
      bookCall: 'Book Call'
    },
    hero: {
      badge: '✨ The Future of Business Automation',
      title1: "Let's Transform your",
      title2: 'business together.',
      subtitle: "We help businesses evolve through smart automation and data-driven systems — simplifying operations, enhancing customer experiences, and unlocking growth.",
      ctaPrimary: 'Book a Free Strategy Call',
      ctaSecondary: 'See How It Works',
      trustLine: 'Trusted by founders, coaches, and service businesses across Switzerland and Germany.',
      stats: {
        clients: 'Clients Served',
        satisfaction: 'Hours Saved Weekly',
        support: 'AI Support',
        roi: 'ROI Increase'
      }
    },
    services: {
      badge: 'Our Services',
      title1: 'How We Help You',
      title2: 'Achieve Consistent Results',
      subtitle: 'Every business is unique - our automation systems are custom built to match your goals, clients, and daily operations.',
      leadCapture: {
        title: 'Lead Capture & Qualification',
        description: 'Transform website visitors into qualified prospects with intelligent 24/7 lead engagement.',
        points: [
          'Instant visitor engagement and qualification',
          'Real-time lead scoring and prioritization',
          'Automatic routing to sales team',
          'Integration with existing CRM systems',
          'Detailed analytics and conversion tracking'
        ]
      },
      appointment: {
        title: 'Appointment & CRM Integration',
        description: 'Eliminate scheduling hassles with automated booking and seamless CRM synchronization.',
        points: [
          'Smart calendar integration across platforms',
          'Automated reminder and follow-up system',
          'Bi-directional CRM data synchronization',
          'Reduced no-shows by up to 60%',
          'Time zone detection and management'
        ]
      },
      support: {
        title: 'Customer Support Automation',
        description: 'Deliver exceptional customer service at scale with AI-powered support solutions.',
        points: [
          'Instant responses to common inquiries',
          'Natural language understanding',
          'Seamless human handoff when needed',
          'Multi-channel support (chat, email, SMS)',
          '24/7 availability with 95%+ satisfaction rate'
        ]
      },
      automation: {
        title: 'Process Automation',
        description: 'Streamline repetitive tasks and optimize workflows for maximum efficiency.',
        points: [
          'Custom workflow automation design',
          'Data entry and processing automation',
          'Document generation and management',
          'Cross-platform integration and syncing',
          'Continuous optimization and monitoring'
        ]
      }
    },
    caseStudies: {
      title: 'Success Stories',
      subtitle: 'See how businesses like yours are transforming with AI automation',
      techCorp: {
        company: 'TechCorp Inc.',
        result: '300% increase in lead conversion',
        description: 'Automated lead qualification and follow-up system reduced response time from hours to seconds.'
      },
      retailPro: {
        company: 'RetailPro Solutions',
        result: '85% reduction in support costs',
        description: 'AI-powered customer support handles 90% of inquiries automatically with 95% satisfaction rate.'
      },
      serviceHub: {
        company: 'ServiceHub Co.',
        result: '500+ hours saved monthly',
        description: 'Intelligent appointment scheduling and CRM integration streamlined their entire workflow.'
      }
    },
    about: {
      title: 'Why Choose Crossmatic?',
      description: 'We combine cutting-edge artificial intelligence with deep business expertise to deliver automation solutions that actually work. Our systems are designed to integrate seamlessly with your existing workflow while providing measurable results from day one.',
      feature1: {
        title: 'Lightning Fast Implementation',
        description: 'Get up and running in days, not months. Our streamlined onboarding process means you start seeing results immediately.'
      },
      feature2: {
        title: 'Enterprise-Grade Security',
        description: 'Your data is protected with bank-level encryption and compliance with all major security standards.'
      },
      feature3: {
        title: 'Dedicated Support Team',
        description: '24/7 human support from our expert team ensures your AI agents perform at their peak.'
      },
      feature4: {
        title: 'Scalable Architecture',
        description: 'Grow from 10 to 10,000 interactions seamlessly. Our infrastructure scales with your success.'
      }
    },
    contact: {
      title: "Ready to Transform Your Business?",
      subtitle: "Join hundreds of companies already leveraging AI to dominate their markets. Book a free consultation today and discover how Crossmatic can 10x your efficiency.",
      cta: "Schedule Your Free Consultation"
    },
    cta: {
      title: 'Ready to Automate Your Success?',
      subtitle: "Let's discuss how our AI-powered solutions can transform your business operations and accelerate your growth.",
      button: 'Schedule Free Strategy Call'
    },
    analytics: {
      badge: 'Live Dashboard',
      title: 'Real-Time Performance Analytics',
      subtitle: 'Track every interaction, measure ROI, and optimize your automation with comprehensive analytics.',
      kpis: {
        responseTime: {
          title: 'Avg Response Time',
          subtext: 'from last month'
        },
        leadsQualified: {
          title: 'Leads Qualified',
          subtext: 'this week'
        },
        satisfaction: {
          title: 'Satisfaction Rate',
          subtext: 'customer feedback'
        },
        conversion: {
          title: 'Conversion Rate',
          subtext: 'from last month'
        },
        automation: {
          title: 'Automation Rate',
          subtext: 'queries handled'
        },
        roi: {
          title: 'ROI Increase',
          subtext: 'this quarter'
        }
      },
      liveActivity: {
        title: 'Live Activity Feed',
        subtitle: 'Real-time system events',
        status: 'Live',
        activities: {
          emailSent: 'Follow-up email sent automatically',
          chatInquiry: 'New chat inquiry from website visitor',
          demoScheduled: 'Demo scheduled with prospect',
          aiResponse: 'AI responded to customer question',
          leadQualified: 'Lead qualified and added to CRM',
          highValueLead: 'High-value lead detected',
          chatCompleted: 'AI chatbot conversation completed',
          leadScoreUpdated: 'Lead score updated automatically'
        },
        timeFormats: {
          justNow: 'Just now',
          secondsAgo: 's ago',
          minutesAgo: 'm ago',
          hoursAgo: 'h ago'
        }
      }
    },
    caseStudyBadge: 'Success Story',
    detailedCaseStudy: {
      title: 'Case Study: Coach Michael',
      subtitle: 'Personal Training & Coaching Zürich',
      viewLiveSystem: 'View Live System',
      initialSituation: {
        title: 'Initial Situation',
        description: "Coach Michael is a personal trainer for busy women over 40 who want to regain physical and mental balance despite their professional success. He was looking for a way to automatically qualify new prospects – without additional effort or impersonal forms."
      },
      solution: {
        title: 'Solution',
        description1: "We developed an automated lead capture system for him that is integrated directly into his website. Coach Michael's assistant guides visitors through a short dialogue in less than 60 seconds, identifies their goals (e.g., weight loss, more energy, stress reduction), and automatically directs them to the appropriate offer.",
        description2: "The system works completely independently—24/7—and replaces traditional contact forms with authentic, personal communication."
      },
      testimonial: {
        quote: "The collaboration was super professional. Joshua was transparent, helpful, and responded precisely to my company's needs. I hardly had to do anything – the system was quickly set up, works perfectly and fits my business.",
        name: 'Coach Michael',
        title: 'Personal Trainer & Founder of Coach Michael Personal Training & Coaching Zürich'
      },
      callToAction: {
        title: 'Ready to write your own success story?',
        subtitle: "We'd love to help you achieve results like these. Let's start a conversation about your goals and explore how we can work together to make them happen.",
        button: 'Book Free Strategy Call'
      }
    },
    coreValues: {
      title: 'Core Values That Drive Us',
      values: [
        {
          title: 'Data-Driven Decisions',
          description: 'Every strategy, campaign, and recommendation is backed by comprehensive data analysis and proven methodologies.'
        },
        {
          title: 'Complete Transparency',
          description: "You'll always know exactly what we're doing, why we're doing it, and how it's performing. No black boxes, no hidden processes."
        },
        {
          title: 'Measurable Results',
          description: "We're obsessed with delivering tangible, measurable outcomes that directly impact your bottom line and business growth."
        },
        {
          title: 'True Partnership',
          description: "We don't just work for you – we work with you as an extension of your team, invested in your long-term success."
        }
      ]
    },
    partners: {
      badge: 'Powered by',
      title: 'Our Partners',
      subtitle: 'We work with leading platforms and technologies to build powerful systems for our clients.'
    },
    footer: {
      tagline: 'Empowering businesses with intelligent automation and AI-driven solutions for the modern digital landscape.'
    },
    booking: {
      title: 'Schedule Your Strategy Call',
      subtitle: 'Choose a date and time that works best for you',
      selectedLabel: 'Selected:',
      atTime: 'at',
      cancel: 'Cancel',
      confirm: 'Confirm Booking'
    }
  },
  de: {
    nav: {
      home: 'Startseite',
      services: 'Leistungen',
      caseStudies: 'Erfolgsgeschichten',
      about: 'Über uns',
      contact: 'Kontakt',
      bookCall: 'Termin buchen'
    },
    hero: {
      badge: '✨ Die Zukunft der Unternehmensautomatisierung',
      title1: 'Transformieren wir gemeinsam',
      title2: 'Ihr Unternehmen.',
      subtitle: 'Wir helfen Unternehmen, sich durch intelligente Automatisierung und datengestützte Systeme weiterzuentwickeln — vereinfachen Abläufe, verbessern die Kundenerfahrung und erschließen Wachstumspotenziale.',
      ctaPrimary: 'Kostenloses Strategiegespräch buchen',
      ctaSecondary: 'Erfahren Sie mehr',
      trustLine: 'Vertraut von Gründern, Coaches und Dienstleistungsunternehmen in der Schweiz und Deutschland.',
      stats: {
        clients: 'Betreute Kunden',
        satisfaction: 'Eingesparte Stunden pro Woche',
        support: 'KI-Support',
        roi: 'ROI-Steigerung'
      }
    },
    services: {
      badge: 'Unsere Leistungen',
      title1: 'So helfen wir Ihnen,',
      title2: 'konsistente Ergebnisse zu erzielen',
      subtitle: 'Jedes Unternehmen ist einzigartig - unsere Automatisierungssysteme werden speziell auf Ihre Ziele, Kunden und täglichen Abläufe zugeschnitten.',
      leadCapture: {
        title: 'Lead-Erfassung & Qualifizierung',
        description: 'Verwandeln Sie Website-Besucher in qualifizierte Interessenten mit intelligenter 24/7-Lead-Ansprache.',
        points: [
          'Sofortige Besucheransprache und Qualifizierung',
          'Echtzeit-Lead-Bewertung und Priorisierung',
          'Automatische Weiterleitung an Vertriebsteam',
          'Integration mit bestehenden CRM-Systemen',
          'Detaillierte Analytik und Conversion-Tracking'
        ]
      },
      appointment: {
        title: 'Termin- & CRM-Integration',
        description: 'Eliminieren Sie Planungsaufwand mit automatischer Buchung und nahtloser CRM-Synchronisation.',
        points: [
          'Intelligente Kalenderintegration über Plattformen',
          'Automatisches Erinnerungs- und Follow-up-System',
          'Bidirektionale CRM-Datensynchronisation',
          'Reduzierung von No-Shows um bis zu 60%',
          'Zeitzonenerkennung und -verwaltung'
        ]
      },
      support: {
        title: 'Kundenservice-Automatisierung',
        description: 'Liefern Sie exzellenten Kundenservice im großen Maßstab mit KI-gestützten Support-Lösungen.',
        points: [
          'Sofortige Antworten auf häufige Anfragen',
          'Natürliches Sprachverständnis',
          'Nahtlose Übergabe an menschliche Mitarbeiter',
          'Multi-Kanal-Support (Chat, E-Mail, SMS)',
          '24/7 Verfügbarkeit mit 95%+ Zufriedenheitsrate'
        ]
      },
      automation: {
        title: 'Prozessautomatisierung',
        description: 'Optimieren Sie wiederkehrende Aufgaben und Workflows für maximale Effizienz.',
        points: [
          'Maßgeschneidertes Workflow-Automatisierungsdesign',
          'Dateneingabe- und Verarbeitungsautomatisierung',
          'Dokumentenerstellung und -verwaltung',
          'Plattformübergreifende Integration und Synchronisation',
          'Kontinuierliche Optimierung und Überwachung'
        ]
      }
    },
    caseStudies: {
      title: 'Erfolgsgeschichten',
      subtitle: 'Sehen Sie, wie Unternehmen wie Ihres sich mit KI-Automatisierung transformieren',
      techCorp: {
        company: 'TechCorp Inc.',
        result: '300% Steigerung der Lead-Conversion',
        description: 'Automatisierte Lead-Qualifizierung und Follow-up-System reduzierte die Reaktionszeit von Stunden auf Sekunden.'
      },
      retailPro: {
        company: 'RetailPro Solutions',
        result: '85% Reduzierung der Support-Kosten',
        description: 'KI-gestützter Kundensupport bearbeitet 90% der Anfragen automatisch mit 95% Zufriedenheitsrate.'
      },
      serviceHub: {
        company: 'ServiceHub Co.',
        result: '500+ Stunden monatlich eingespart',
        description: 'Intelligente Terminplanung und CRM-Integration optimierte ihren gesamten Workflow.'
      }
    },
    about: {
      title: 'Warum Crossmatic wählen?',
      description: 'Wir kombinieren modernste künstliche Intelligenz mit tiefem Geschäftsverständnis, um Automatisierungslösungen zu liefern, die wirklich funktionieren. Unsere Systeme sind darauf ausgelegt, sich nahtlos in Ihren bestehenden Workflow zu integrieren und vom ersten Tag an messbare Ergebnisse zu liefern.',
      feature1: {
        title: 'Blitzschnelle Implementierung',
        description: 'Starten Sie in Tagen, nicht Monaten. Unser optimierter Onboarding-Prozess bedeutet, dass Sie sofort Ergebnisse sehen.'
      },
      feature2: {
        title: 'Sicherheit auf Unternehmensniveau',
        description: 'Ihre Daten sind mit Verschlüsselung auf Bankniveau und Einhaltung aller wichtigen Sicherheitsstandards geschützt.'
      },
      feature3: {
        title: 'Dediziertes Support-Team',
        description: 'Rund um die Uhr menschliche Unterstützung von unserem Expertenteam stellt sicher, dass Ihre KI-Agenten Höchstleistungen erbringen.'
      },
      feature4: {
        title: 'Skalierbare Architektur',
        description: 'Wachsen Sie nahtlos von 10 auf 10.000 Interaktionen. Unsere Infrastruktur skaliert mit Ihrem Erfolg.'
      }
    },
    contact: {
      title: "Bereit, Ihr Unternehmen zu transformieren?",
      subtitle: "Schließen Sie sich Hunderten von Unternehmen an, die bereits KI nutzen, um ihre Märkte zu dominieren. Buchen Sie noch heute eine kostenlose Beratung und entdecken Sie, wie Crossmatic Ihre Effizienz verzehnfachen kann.",
      cta: "Kostenlose Beratung vereinbaren"
    },
    cta: {
      title: 'Bereit, Ihren Erfolg zu automatisieren?',
      subtitle: 'Lassen Sie uns besprechen, wie unsere KI-gestützten Lösungen Ihre Geschäftsprozesse transformieren und Ihr Wachstum beschleunigen können.',
      button: 'Kostenloses Strategiegespräch buchen'
    },
    analytics: {
      badge: 'Live Dashboard',
      title: 'Echtzeit-Performance-Analytik',
      subtitle: 'Verfolgen Sie jede Interaktion, messen Sie den ROI und optimieren Sie Ihre Automatisierung mit umfassenden Analysen.',
      kpis: {
        responseTime: {
          title: 'Ø Reaktionszeit',
          subtext: 'vom Vormonat'
        },
        leadsQualified: {
          title: 'Qualifizierte Leads',
          subtext: 'diese Woche'
        },
        satisfaction: {
          title: 'Zufriedenheitsrate',
          subtext: 'Kundenfeedback'
        },
        conversion: {
          title: 'Conversion-Rate',
          subtext: 'vom Vormonat'
        },
        automation: {
          title: 'Automatisierungsrate',
          subtext: 'behandelte Anfragen'
        },
        roi: {
          title: 'ROI-Steigerung',
          subtext: 'in diesem Quartal'
        }
      },
      liveActivity: {
        title: 'Live-Aktivitätsfeed',
        subtitle: 'Echtzeit-Systemereignisse',
        status: 'Live',
        activities: {
          emailSent: 'Follow-up-E-Mail automatisch versendet',
          chatInquiry: 'Neue Chat-Anfrage von Website-Besucher',
          demoScheduled: 'Demo mit Interessent geplant',
          aiResponse: 'KI hat Kundenfrage beantwortet',
          leadQualified: 'Lead qualifiziert und zum CRM hinzugefügt',
          highValueLead: 'Hochwertiger Lead erkannt',
          chatCompleted: 'KI-Chatbot-Unterhaltung abgeschlossen',
          leadScoreUpdated: 'Lead-Score automatisch aktualisiert'
        },
        timeFormats: {
          justNow: 'Gerade eben',
          secondsAgo: 's zuvor',
          minutesAgo: 'min zuvor',
          hoursAgo: 'Std zuvor'
        }
      }
    },
    caseStudyBadge: 'Erfolgsgeschichte',
    detailedCaseStudy: {
      title: 'Fallstudie: Coach Michael',
      subtitle: 'Personal Training & Coaching Zürich',
      viewLiveSystem: 'Live-System ansehen',
      initialSituation: {
        title: 'Ausgangssituation',
        description: 'Coach Michael ist Personal Trainer für vielbschäftigte Frauen über 40, die trotz beruflichem Erfolg körperliche und mentale Balance zurückgewinnen wollen. Er suchte eine Möglichkeit, neue Interessenten automatisch zu qualifizieren – ohne zusätzlichen Aufwand oder unpersönliche Formulare.'
      },
      solution: {
        title: 'Lösung',
        description1: 'Wir entwickelten für ihn ein automatisiertes Lead-Erfassungssystem, das direkt in seine Website integriert ist. Coach Michaels Assistent führt Besucher in unter 60 Sekunden durch einen kurzen Dialog, identifiziert ihre Ziele (z.B. Gewichtsabnahme, mehr Energie, Stressreduktion) und leitet sie automatisch zum passenden Angebot.',
        description2: 'Das System arbeitet vollständig eigenständig – rund um die Uhr – und ersetzt herkömmliche Kontaktformulare durch authentische, persönliche Kommunikation.'
      },
      testimonial: {
        quote: 'Die Zusammenarbeit war super professionell. Joshua war transparent, hilfsbereit und ging präzise auf die Bedürfnisse meines Unternehmens ein. Ich musste kaum etwas tun – das System war schnell aufgesetzt, funktioniert einwandfrei und passt zu meinem Geschäft.',
        name: 'Coach Michael',
        title: 'Personal Trainer & Gründer von Coach Michael Personal Training & Coaching Zürich'
      },
      callToAction: {
        title: 'Bereit, Ihre eigene Erfolgsgeschichte zu schreiben?',
        subtitle: 'Wir helfen Ihnen gerne, ähnliche Ergebnisse zu erzielen. Lassen Sie uns über Ihre Ziele sprechen und gemeinsam erkunden, wie wir sie verwirklichen können.',
        button: 'Kostenloses Strategiegespräch buchen'
      }
    },
    coreValues: {
      title: 'Werte, die uns antreiben',
      values: [
        {
          title: 'Datengestützte Entscheidungen',
          description: 'Jede Strategie, Kampagne und Empfehlung basiert auf umfassender Datenanalyse und bewährten Methoden.'
        },
        {
          title: 'Vollständige Transparenz',
          description: 'Sie wissen immer genau, was wir tun, warum wir es tun und wie es funktioniert. Keine Black Boxes, keine versteckten Prozesse.'
        },
        {
          title: 'Messbare Ergebnisse',
          description: 'Wir sind besessen davon, greifbare, messbare Resultate zu liefern, die Ihr Geschäftsergebnis und Wachstum direkt beeinflussen.'
        },
        {
          title: 'Echte Partnerschaft',
          description: 'Wir arbeiten nicht nur für Sie – wir arbeiten mit Ihnen als Erweiterung Ihres Teams, investiert in Ihren langfristigen Erfolg.'
        }
      ]
    },
    partners: {
      badge: 'Powered by',
      title: 'Unsere Partner',
      subtitle: 'Wir arbeiten mit führenden Plattformen und Technologien, um leistungsstarke Systeme für unsere Kunden zu entwickeln.'
    },
    footer: {
      tagline: 'Wir befähigen Unternehmen mit intelligenter Automatisierung und KI-gestützten Lösungen für die moderne digitale Landschaft.'
    },
    booking: {
      title: 'Planen Sie Ihr Strategiegespräch',
      subtitle: 'Wählen Sie ein Datum und eine Uhrzeit, die für Sie passen',
      selectedLabel: 'Ausgewählt:',
      atTime: 'um',
      cancel: 'Abbrechen',
      confirm: 'Buchung bestätigen'
    }
  }
};
