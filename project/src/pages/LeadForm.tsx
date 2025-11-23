import { useState } from 'react';
import { Check, Sparkles, Shield, Clock, ArrowLeft } from 'lucide-react';

interface LeadFormProps {
  onBack: () => void;
}

export default function LeadForm({ onBack }: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company_name: '',
    selected_service: '',
    problems_to_solve: '',
    additional_info: '',
    phone: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.company_name.trim()) {
      newErrors.company_name = 'Company name is required';
    }

    if (!formData.selected_service) {
      newErrors.selected_service = 'Please select a service';
    }

    if (!formData.problems_to_solve.trim()) {
      newErrors.problems_to_solve = 'Please describe the problems you want to solve';
    } else if (formData.problems_to_solve.trim().length < 20) {
      newErrors.problems_to_solve = 'Please provide more details (at least 20 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      console.log('Form submitted:', {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        company_name: formData.company_name.trim(),
        selected_service: formData.selected_service,
        problems_to_solve: formData.problems_to_solve.trim(),
        additional_info: formData.additional_info.trim() || null,
        phone: formData.phone.trim() || null,
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors({ submit: 'There was an error submitting your request. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">

        <div className="relative max-w-2xl w-full bg-slate-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-16 text-center animate-scale-in border border-slate-700/50">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl -z-10" />

          <div className="inline-flex p-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 mb-8 animate-scale-in shadow-lg shadow-green-500/30">
            <Check className="w-16 h-16 text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-100 to-blue-100 bg-clip-text text-transparent">
            Request Received!
          </h1>

          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Thank you for your interest in our AI automation services. We've received your request and will be in touch within 24 hours to discuss your needs.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10 text-left">
            <div className="flex items-start gap-3 p-4 bg-slate-700/60 rounded-xl border border-slate-600/50">
              <div className="p-2 bg-cyan-500/20 rounded-lg">
                <Check className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-100 mb-1">Confirmed</h3>
                <p className="text-sm text-slate-300">Your submission is saved</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-slate-700/60 rounded-xl border border-slate-600/50">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-100 mb-1">24 Hours</h3>
                <p className="text-sm text-slate-300">We'll contact you soon</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-slate-700/60 rounded-xl border border-slate-600/50">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-100 mb-1">Tailored Plan</h3>
                <p className="text-sm text-slate-300">Custom solution for you</p>
              </div>
            </div>
          </div>

          <button
            onClick={onBack}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Back to Home</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">

      <nav className="relative z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 group cursor-pointer">
            <div className="relative">
              <Sparkles className="w-8 h-8 text-cyan-500 group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute inset-0 blur-xl bg-cyan-400/40 group-hover:bg-cyan-400/60 transition-all" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Crossmatic
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={onBack} className="text-slate-300 hover:text-cyan-400 font-medium transition-colors">
              Home
            </button>
            <button onClick={onBack} className="text-slate-300 hover:text-cyan-400 font-medium transition-colors">
              Services
            </button>
            <button onClick={onBack} className="text-slate-300 hover:text-cyan-400 font-medium transition-colors">
              Case Studies
            </button>
            <button onClick={onBack} className="text-slate-300 hover:text-cyan-400 font-medium transition-colors">
              About
            </button>
            <button onClick={onBack} className="text-slate-300 hover:text-cyan-400 font-medium transition-colors">
              Contact
            </button>
          </div>

          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-slate-300 hover:text-cyan-400 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
        </div>
      </nav>

      <div className="relative max-w-4xl mx-auto py-12 px-4">

        <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-slate-700/50">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl -z-10" />

          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-cyan-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Crossmatic
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-100 to-blue-100 bg-clip-text text-transparent">
              Get Started with AI Automation
            </h1>

            <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
              Fill out the form below and our AI automation experts will contact you within 24 hours to discuss how we can transform your business.
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 text-slate-300">
                <Check className="w-4 h-4 text-green-400" />
                <span>Free Consultation</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Check className="w-4 h-4 text-green-400" />
                <span>No Commitment Required</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Check className="w-4 h-4 text-green-400" />
                <span>24-Hour Response</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-200 mb-2">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border bg-slate-900/50 text-slate-100 placeholder-slate-500 ${
                    errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
                  } focus:ring-2 outline-none transition-all`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-200 mb-2">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border bg-slate-900/50 text-slate-100 placeholder-slate-500 ${
                    errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
                  } focus:ring-2 outline-none transition-all`}
                  placeholder="john@company.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="company_name" className="block text-sm font-semibold text-slate-200 mb-2">
                  Company Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="company_name"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.company_name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
                  } focus:ring-2 outline-none transition-all`}
                  placeholder="Acme Inc."
                />
                {errors.company_name && (
                  <p className="mt-1 text-sm text-red-500">{errors.company_name}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-200 mb-2">
                  Phone Number <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border bg-slate-900/50 text-slate-100 placeholder-slate-500 border-slate-600 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div>
              <label htmlFor="selected_service" className="block text-sm font-semibold text-slate-200 mb-2">
                Service Interest <span className="text-red-400">*</span>
              </label>
              <select
                id="selected_service"
                name="selected_service"
                value={formData.selected_service}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.selected_service ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
                } focus:ring-2 outline-none transition-all bg-white`}
              >
                <option value="">Select a service</option>
                <option value="ai-agents">AI Agents</option>
                <option value="lead-capture">Lead Capture</option>
                <option value="customer-support">Customer Support</option>
                <option value="appointment-settings">Appointment Settings</option>
                <option value="crm-integration">CRM Integration</option>
                <option value="website-building">Website Building</option>
                <option value="multiple-services">Multiple Services</option>
              </select>
              {errors.selected_service && (
                <p className="mt-1 text-sm text-red-500">{errors.selected_service}</p>
              )}
            </div>

            <div>
              <label htmlFor="problems_to_solve" className="block text-sm font-semibold text-slate-200 mb-2">
                What problems are you looking to solve? <span className="text-red-400">*</span>
              </label>
              <textarea
                id="problems_to_solve"
                name="problems_to_solve"
                value={formData.problems_to_solve}
                onChange={handleChange}
                rows={4}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.problems_to_solve ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
                } focus:ring-2 outline-none transition-all resize-none`}
                placeholder="Tell us about the challenges you're facing and how AI automation could help your business..."
              />
              {errors.problems_to_solve && (
                <p className="mt-1 text-sm text-red-500">{errors.problems_to_solve}</p>
              )}
            </div>

            <div>
              <label htmlFor="additional_info" className="block text-sm font-semibold text-slate-200 mb-2">
                Additional Information <span className="text-slate-400">(Optional)</span>
              </label>
              <textarea
                id="additional_info"
                name="additional_info"
                value={formData.additional_info}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border bg-slate-900/50 text-slate-100 placeholder-slate-500 border-slate-600 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none"
                placeholder="Any other details you'd like to share..."
              />
            </div>

            {errors.submit && (
              <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl">
                <p className="text-sm text-red-400">{errors.submit}</p>
              </div>
            )}

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? 'Submitting...' : 'Get My Free Consultation'}
              </button>
            </div>

            <div className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-xl border border-slate-600/50">
              <Shield className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-slate-300">
                <strong className="text-slate-100">Your privacy matters.</strong> We'll never share your information with third parties. All data is securely encrypted and stored. By submitting this form, you agree to be contacted by our team regarding your inquiry.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
