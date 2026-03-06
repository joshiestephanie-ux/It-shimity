import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../src/firebase';
import { handleFirestoreError, OperationType } from '../src/firestoreErrorHandler';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('SUBMITTING');
    
    const path = 'inquiries';
    try {
      await addDoc(collection(db, path), {
        ...formData,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      
      setStatus('SUCCESS');
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      
      // Reset status after 5 seconds
      setTimeout(() => setStatus('IDLE'), 5000);
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      setStatus('ERROR');
      setTimeout(() => setStatus('IDLE'), 5000);
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  return (
    <section className="py-24 bg-panel relative overflow-hidden border-t border-border" id="contact">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_50%_50%,_rgba(245,180,0,0.2)_0%,_transparent_70%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Column: Copy */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iron/10 border border-iron/20 text-iron text-[10px] font-bold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-iron animate-pulse"></span>
                System Access
              </div>
              
              <h2 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tight leading-none">
                SECURE YOUR <br />
                <span className="text-iron">TERRITORY.</span>
              </h2>
              
              <p className="text-muted text-sm font-medium leading-relaxed uppercase tracking-wider">
                IronClad operates on a strict one-pro-per-zip policy. Once a territory is claimed, competitors are locked out. Inquire below to check availability in your Minneapolis service area.
              </p>

              <div className="space-y-6 pt-8 border-t border-border">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-panel-light border border-border flex items-center justify-center shrink-0">
                    <span className="text-iron font-display font-black">01</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-[12px] mb-1">Submit Inquiry</h4>
                    <p className="text-muted text-[11px] uppercase tracking-wide">Provide your company details and target service areas.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-panel-light border border-border flex items-center justify-center shrink-0">
                    <span className="text-iron font-display font-black">02</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-[12px] mb-1">Territory Audit</h4>
                    <p className="text-muted text-[11px] uppercase tracking-wide">We verify zip code availability and run a revenue leakage report.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-panel-light border border-border flex items-center justify-center shrink-0">
                    <span className="text-iron font-display font-black">03</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-[12px] mb-1">System Deployment</h4>
                    <p className="text-muted text-[11px] uppercase tracking-wide">If approved, we deploy the capture infrastructure within 48 hours.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="bg-base border border-border p-8 md:p-10 rounded-lg shadow-2xl relative">
              {status === 'SUCCESS' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-iron/10 border border-iron flex items-center justify-center mb-6">
                    <CheckCircle className="text-iron w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-display font-black text-white uppercase tracking-tight mb-4">
                    INQUIRY <span className="text-iron">RECEIVED</span>
                  </h3>
                  <p className="text-muted text-[12px] font-bold uppercase tracking-widest leading-relaxed">
                    Your inquiry has been received. A specialist will contact you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-[10px] font-bold text-muted uppercase tracking-[0.2em]">Full Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-panel-light border border-border px-4 py-3 text-white text-sm focus:border-iron outline-none transition-colors rounded-button"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="block text-[10px] font-bold text-muted uppercase tracking-[0.2em]">Company Name *</label>
                      <input 
                        type="text" 
                        id="company" 
                        name="company" 
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-panel-light border border-border px-4 py-3 text-white text-sm focus:border-iron outline-none transition-colors rounded-button"
                        placeholder="Apex Plumbing"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-[10px] font-bold text-muted uppercase tracking-[0.2em]">Email Address *</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-panel-light border border-border px-4 py-3 text-white text-sm focus:border-iron outline-none transition-colors rounded-button"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-[10px] font-bold text-muted uppercase tracking-[0.2em]">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-panel-light border border-border px-4 py-3 text-white text-sm focus:border-iron outline-none transition-colors rounded-button"
                        placeholder="(612) 555-0123"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-[10px] font-bold text-muted uppercase tracking-[0.2em]">Target Zip Codes / Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-panel-light border border-border px-4 py-3 text-white text-sm focus:border-iron outline-none transition-colors rounded-button resize-none"
                      placeholder="List your primary service zip codes or any specific requirements..."
                    ></textarea>
                  </div>

                  {status === 'ERROR' && (
                    <div className="flex items-center gap-2 text-danger text-[11px] font-bold uppercase tracking-widest bg-danger/10 p-3 border border-danger/20 rounded">
                      <AlertCircle size={14} /> Submission failed. Please try again.
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === 'SUBMITTING'}
                    className="w-full bg-iron text-black py-4 font-display font-black uppercase tracking-widest text-sm shadow-glow hover:bg-white transition-all disabled:opacity-50 rounded-button flex items-center justify-center gap-3"
                  >
                    {status === 'SUBMITTING' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                        SUBMITTING...
                      </>
                    ) : (
                      <>
                        SUBMIT INQUIRY <Send size={16} />
                      </>
                    )}
                  </button>
                  
                  <p className="text-center text-[9px] font-bold text-muted uppercase tracking-[0.2em] mt-4">
                    Information is encrypted and securely transmitted.
                  </p>
                </form>
              )}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
