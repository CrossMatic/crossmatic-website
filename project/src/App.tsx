import { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowRight, Target, Calendar, MessageSquare, Globe, ChevronDown, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Users, TrendingUp, Heart, Zap, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import LeadForm from './pages/LeadForm';
import { translations, Language } from './translations';
import { AuroraBackground } from '@/components/ui/aurora-background';
import { BookingModal } from './components/BookingModal';
import { PartnerSlider } from './components/PartnerSlider';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'form'>('home');
  const [language, setLanguage] = useState<Language>('de');
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const t = translations[language];

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsLanguageDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const services = [
    {
      icon: Target,
      title: t.services.leadCapture.title,
      description: t.services.leadCapture.description,
      points: t.services.leadCapture.points,
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Calendar,
      title: t.services.appointment.title,
      description: t.services.appointment.description,
      points: t.services.appointment.points,
      gradient: 'from-blue-400 to-indigo-500'
    },
    {
      icon: MessageSquare,
      title: t.services.support.title,
      description: t.services.support.description,
      points: t.services.support.points,
      gradient: 'from-indigo-400 to-purple-500'
    },
    {
      icon: Zap,
      title: t.services.automation.title,
      description: t.services.automation.description,
      points: t.services.automation.points,
      gradient: 'from-purple-400 to-pink-500'
    }
  ];

  return (
    <AuroraBackground className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 overflow-x-hidden" showRadialGradient={false}>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 via-slate-900/70 to-blue-950/70 pointer-events-none" />

      {currentPage === 'form' ? (
        <LeadForm onBack={() => setCurrentPage('home')} />
      ) : (
        <div className="min-h-screen">

      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto relative flex items-center">
          <div className="flex items-center group cursor-pointer">
            <img
              src="/Crossmatic (4) copy.png"
              alt="Crossmatic Logo"
              className="h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <img
              src="/Crossmatic (4) copy 2.png"
              alt="Crossmatic"
              className="h-48 w-auto object-contain group-hover:scale-105 transition-transform duration-300 -ml-6"
            />
          </div>

          <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
            <a href="#home" className="text-slate-300 hover:text-cyan-400 font-medium transition-colors text-base">
              {t.nav.home}
            </a>
            <a href="#services" className="text-slate-300 hover:text-cyan-400 font-medium transition-colors text-base">
              {t.nav.services}
            </a>
            <a href="#case-studies" className="text-slate-300 hover:text-cyan-400 font-medium transition-colors text-base">
              {t.nav.caseStudies}
            </a>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-800/80 backdrop-blur-sm text-slate-300 rounded-lg font-medium text-sm hover:bg-slate-700 hover:shadow-lg transition-all duration-300 border border-slate-600 hover:scale-105"
              >
                <Globe className="w-4 h-4" />
                <span className="uppercase">{language}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isLanguageDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLanguageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-800/95 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 overflow-hidden z-50">
                  <button
                    onClick={() => handleLanguageChange('en')}
                    className={`w-full px-4 py-3 text-left flex items-center gap-2 hover:bg-cyan-900/30 transition-colors ${
                      language === 'en' ? 'bg-cyan-900/30 text-cyan-400' : 'text-slate-300'
                    }`}
                  >
                    <span className="text-lg">🇬🇧</span>
                    <span className="font-medium">English</span>
                    {language === 'en' && (
                      <span className="ml-auto text-cyan-400 text-xs">✓</span>
                    )}
                  </button>
                  <button
                    onClick={() => handleLanguageChange('de')}
                    className={`w-full px-4 py-3 text-left flex items-center gap-2 hover:bg-cyan-900/30 transition-colors ${
                      language === 'de' ? 'bg-cyan-900/30 text-cyan-400' : 'text-slate-300'
                    }`}
                  >
                    <span className="text-lg">🇩🇪</span>
                    <span className="font-medium">Deutsch</span>
                    {language === 'de' && (
                      <span className="ml-auto text-cyan-400 text-xs">✓</span>
                    )}
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-lg font-medium text-sm transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              {t.nav.bookCall}
            </button>
          </div>
        </div>
      </nav>

      <section id="home" className="relative z-10 px-6 pt-64 pb-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-block mb-6">
              <div className="relative">
                <div className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 backdrop-blur-sm">
                  <span className="text-sm font-medium bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {t.hero.badge}
                  </span>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-lg -z-10" />
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-slate-100 via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                {t.hero.title1}
              </span>
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-300%">
                  {t.hero.title2}
                </span>
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 blur-2xl -z-10 animate-pulse-slow" />
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col gap-6 justify-center items-center">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="https://cal.com/crossmatic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-10 py-5 bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 overflow-hidden inline-block"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {t.hero.ctaPrimary}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>

                <a
                  href="#services"
                  className="px-10 py-5 bg-slate-800/80 backdrop-blur-sm text-slate-100 rounded-2xl font-semibold text-lg hover:bg-slate-700 hover:shadow-xl transition-all duration-300 border border-slate-600 hover:scale-105"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>

              <p className="text-sm text-slate-400 max-w-2xl mx-auto">
                {t.hero.trustLine}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 px-6 py-32 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-6">
              <div className="relative">
                <div className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 backdrop-blur-sm">
                  <span className="text-sm font-medium bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {t.partners.badge}
                  </span>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-lg -z-10" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-100 to-blue-100 bg-clip-text text-transparent">
                {t.partners.title}
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-3xl mx-auto">
              {t.partners.subtitle}
            </p>
          </motion.div>

          <div className="mb-16">
            <PartnerSlider />
          </div>
        </div>
      </section>

      <section id="services" className="relative z-10 px-6 py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <div className="relative">
                <div className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 backdrop-blur-sm">
                  <span className="text-sm font-medium bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {t.services.badge}
                  </span>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-lg -z-10" />
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-slate-100 to-blue-100 bg-clip-text text-transparent">
                {t.services.title1}
              </span>
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-300%">
                  {t.services.title2}
                </span>
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 blur-2xl -z-10 animate-pulse-slow" />
              </span>
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              {t.services.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {service.title}
                  </h3>

                  <p className="text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-3">
                    {service.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-300 text-sm">
                        <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br ${service.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pt-8 pb-24 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6 leading-tight">
              {t.cta.title}
            </h3>
            <p className="text-lg text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              {t.cta.subtitle}
            </p>
            <a
              href="https://cal.com/crossmatic"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-5 bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 overflow-hidden inline-block"
            >
              <span className="relative z-10 flex items-center gap-2 justify-center">
                {t.cta.button}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          </motion.div>
        </div>
      </section>


      <section className="relative z-10 px-6 py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <div className="relative">
                <div className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 backdrop-blur-sm">
                  <span className="text-sm font-medium bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {t.caseStudyBadge}
                  </span>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-lg -z-10" />
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-slate-100 to-blue-100 bg-clip-text text-transparent">
                {t.detailedCaseStudy.title}
              </span>
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-300%">
                  {t.detailedCaseStudy.subtitle}
                </span>
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 blur-2xl -z-10 animate-pulse-slow" />
              </span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700/50 group-hover:border-cyan-500/50 transition-all duration-500 shadow-2xl">
                  <img
                    src="/image copy.png"
                    alt="Coach Michael's AI Assistant Interface"
                    className="w-full h-auto"
                  />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <a
                  href="https://coach-michael.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors duration-200 font-medium group"
                >
                  {t.detailedCaseStudy.viewLiveSystem}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4 flex items-center gap-3">
                  <Target className="w-6 h-6" />
                  {t.detailedCaseStudy.initialSituation.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {t.detailedCaseStudy.initialSituation.description}
                </p>
              </div>

              <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                <h3 className="text-2xl font-bold text-blue-400 mb-4 flex items-center gap-3">
                  <Zap className="w-6 h-6" />
                  {t.detailedCaseStudy.solution.title}
                </h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  {t.detailedCaseStudy.solution.description1}
                </p>
                <p className="text-slate-300 leading-relaxed">
                  {t.detailedCaseStudy.solution.description2}
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-3xl p-12 border border-slate-700/50 overflow-hidden mb-16"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <blockquote className="text-2xl md:text-3xl font-medium text-slate-100 leading-relaxed mb-8 italic">
                "{t.detailedCaseStudy.testimonial.quote}"
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-1 h-16 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full" />
                <div className="text-left">
                  <p className="text-lg font-bold text-slate-100">{t.detailedCaseStudy.testimonial.name}</p>
                  <p className="text-slate-400">{t.detailedCaseStudy.testimonial.title}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">
              {t.detailedCaseStudy.callToAction.title}
            </h3>
            <p className="text-lg text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              {t.detailedCaseStudy.callToAction.subtitle}
            </p>
            <a
              href="https://cal.com/crossmatic"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold text-lg transition-all duration-300 hover:scale-105 overflow-hidden inline-block"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t.detailedCaseStudy.callToAction.button}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          </motion.div>
        </div>
      </section>

      <section id="about" className="relative z-10 px-6 py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-slate-100 to-blue-100 bg-clip-text text-transparent">
                {t.coreValues.title}
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Target,
                title: t.coreValues.values[0].title,
                description: t.coreValues.values[0].description,
                gradient: 'from-cyan-500 to-blue-500'
              },
              {
                icon: Users,
                title: t.coreValues.values[1].title,
                description: t.coreValues.values[1].description,
                gradient: 'from-blue-500 to-indigo-500'
              },
              {
                icon: TrendingUp,
                title: t.coreValues.values[2].title,
                description: t.coreValues.values[2].description,
                gradient: 'from-indigo-500 to-purple-500'
              },
              {
                icon: Heart,
                title: t.coreValues.values[3].title,
                description: t.coreValues.values[3].description,
                gradient: 'from-purple-500 to-pink-500'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300"
              >
                <div className="relative z-10 text-center">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${value.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 mb-4">
                    {value.title}
                  </h3>

                  <p className="text-slate-300 leading-relaxed text-sm">
                    {value.description}
                  </p>
                </div>

                <div className={`absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br ${value.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pt-12 pb-32 bg-slate-950">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xl font-bold text-slate-100"
          >
            Jede erfolgreiche Zusammenarbeit beginnt mit einem Gespräch. Wir freuen uns, von Ihnen zu hören.
          </motion.p>
        </div>
      </section>

      <footer id="contact" className="relative z-10 bg-slate-950 border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-base font-semibold text-slate-100 mb-5">Navigation</h3>
              <nav aria-label="Footer navigation">
                <ul className="space-y-3">
                  <li>
                    <a href="#home" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm">
                      Startseite
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm">
                      Leistungen
                    </a>
                  </li>
                  <li>
                    <a href="#case-studies" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm">
                      Erfolgsgeschichten
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm">
                      Kontakt
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-100 mb-5">Kontakt</h3>
              <address className="not-italic space-y-3">
                <div className="flex items-start gap-3 text-slate-300 text-sm">
                  <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Im Gehracker 4, 4125 Riehen, Schweiz</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <a href="tel:+41787706058" className="hover:text-cyan-400 transition-colors">
                    +41 78 770 60 58
                  </a>
                </div>
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <a href="mailto:joshua@getcrossmatic.com" className="hover:text-cyan-400 transition-colors">
                    joshua@getcrossmatic.com
                  </a>
                </div>
              </address>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-100 mb-5">Über uns</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                CrossMatic entwickelt KI-gestützte Automatisierungssysteme, die Unternehmen helfen, ihre Abläufe zu vereinfachen und zu skalieren.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-700/50">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-400 text-sm">
                © 2025 Crossmatic. All rights reserved.
              </p>
              <nav aria-label="Legal links" className="flex gap-6">
                <a href="#contact" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                  Privacy Policy
                </a>
                <a href="#contact" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                  Terms of Service
                </a>
                <a href="#contact" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                  Cookie Policy
                </a>
              </nav>
            </div>
          </div>
        </div>
      </footer>
        </div>
      )}

      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} language={language} />
    </AuroraBackground>
  );
}

export default App;
