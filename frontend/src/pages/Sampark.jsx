import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { submitContact } from '../services/api';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function Sampark() {
  const { t } = useTranslation();
  
  const [form, setForm]       = useState({ name:'', email:'', subject:'', message:'' });
  const [status, setStatus]   = useState('idle'); // idle | loading | success | error
  const [errors, setErrors]   = useState({});

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = t.contact.form.errors.name;
    if (!form.email.trim())   e.email   = t.contact.form.errors.mobile; // falling back if email is needed
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid Email'; // fallback
    if (!form.subject.trim()) e.subject = t.contact.form.errors.service;
    if (!form.message.trim()) e.message = t.contact.form.errors.message;
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('loading');
    try {
      await submitContact(form);
      setStatus('success');
      setForm({ name:'', email:'', subject:'', message:'' });
      setErrors({});
    } catch {
      setStatus('error');
    }
  };

  const field = (key, label, placeholder, type='text', multiline=false) => (
    <div>
      <label className="block text-sm font-medium text-[#40493e] mb-1.5">{label}</label>
      {multiline ? (
        <textarea
          rows={5}
          value={form[key]}
          onChange={e => { setForm(f => ({...f,[key]:e.target.value})); setErrors(er => ({...er,[key]:''})); }}
          placeholder={placeholder}
          className={`w-full px-4 py-3 border rounded-xl text-base sm:text-sm outline-none resize-none transition-all ${errors[key] ? 'border-red-400 bg-red-50' : 'border-[#bfc9bb] focus:border-[#2D7A3A] focus:ring-2 focus:ring-[#2D7A3A]/20'}`}
        />
      ) : (
        <input
          type={type}
          value={form[key]}
          onChange={e => { setForm(f => ({...f,[key]:e.target.value})); setErrors(er => ({...er,[key]:''})); }}
          placeholder={placeholder}
          className={`w-full px-4 py-3 border rounded-xl text-base sm:text-sm outline-none transition-all ${errors[key] ? 'border-red-400 bg-red-50' : 'border-[#bfc9bb] focus:border-[#2D7A3A] focus:ring-2 focus:ring-[#2D7A3A]/20'}`}
        />
      )}
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="relative h-[280px] md:h-[360px] overflow-hidden flex items-end">
        <img src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1400&auto=format&fit=crop&q=80" alt="Contact" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#181d18]/85 via-[#181d18]/40 to-transparent"/>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-16 pb-10 w-full">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link to="/" className="hover:text-white">{t.nav.home}</Link><span>/</span><span className="text-white">{t.nav.contact}</span>
          </div>
          <h1 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[52px] text-white mb-3">{t.contact.heading}</h1>
          <p className="text-white/80">{t.contact.subheading}</p>
        </div>
      </div>

      <main className="py-16 md:py-24 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="font-['Yatra_One'] text-[28px] sm:text-[32px] text-[#181d18] mb-2">{t.contact.officeTitle}</h2>
                <p className="text-[#40493e] text-sm leading-relaxed">{t.contact.hours.sub}</p>
              </div>

              {[
                { icon:MapPin, color:'#0C6124', label: t.contact.address.label, value: t.contact.address.value },
                { icon:Phone,  color:'#1A6B9A', label: t.contact.phone.label, value: t.contact.phone.value },
                { icon:Mail,   color:'#E8720C', label: t.contact.email.label, value: t.contact.email.value },
                { icon:Clock,  color:'#8c3450', label: t.contact.hours.label, value: t.contact.hours.value },
              ].map(({ icon:Icon, color, label, value }) => (
                <div key={label} className="flex gap-4 bg-white rounded-xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
                  <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background:`${color}18` }}>
                    <Icon size={20} style={{ color }}/>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#707a6d]">{label}</p>
                    <p className="text-[#181d18] text-sm mt-0.5">{value}</p>
                  </div>
                </div>
              ))}

              {/* Emergency Services */}
              <div className="bg-white rounded-xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
                <p className="text-xs font-bold uppercase tracking-wide text-[#707a6d] mb-3">{t.contact.emergencyTitle}</p>
                <div className="space-y-2">
                  {t.contact.emergencyServices.slice(0, 3).map(s => (
                     <div key={s.label} className="flex justify-between items-center bg-[#0C6124]/5 px-3 py-2 rounded-lg">
                       <span className="text-sm font-medium">{s.label}</span>
                       <span className="text-sm font-bold text-[#0C6124]">{s.number}</span>
                     </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
                <h3 className="font-semibold text-[#181d18] text-xl mb-6">{t.contact.formTitle}</h3>

                {status === 'success' ? (
                  <div className="flex flex-col items-center text-center py-12">
                    <CheckCircle size={56} className="text-[#0C6124] mb-4"/>
                    <h4 className="font-semibold text-[#181d18] text-xl mb-2">{t.contact.form.successMsg}</h4>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-6 px-6 py-2.5 bg-[#0C6124] text-white rounded-xl font-medium hover:bg-[#1d6c2e] transition-colors"
                    >Send Another Message</button>
                  </div>
                ) : (
                  <form id="contact-form" onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {field('name',  t.contact.form.nameLabel, t.contact.form.namePlaceholder)}
                      {field('email', 'Email Address', 'Enter your email', 'email')}
                    </div>
                    {/* Reusing email/subject mapping for simpler form handling */}
                    {field('subject', t.contact.form.serviceLabel, 'Select Service')}
                    {field('message', t.contact.form.messageLabel, t.contact.form.messagePlaceholder, 'text', true)}

                    {status === 'error' && (
                      <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0C6124] text-white font-semibold rounded-xl hover:bg-[#1d6c2e] disabled:opacity-60 transition-all shadow-md hover:shadow-lg"
                    >
                      {status === 'loading' ? (
                        <>
                          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" strokeOpacity=".25"/><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
                          </svg>
                          {t.contact.form.sendingBtn}
                        </>
                      ) : (
                        <><Send size={18}/> {t.contact.form.submitBtn}</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
