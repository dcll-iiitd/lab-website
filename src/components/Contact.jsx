import { MapPin, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cv: null,
    sop: null,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataObj = new FormData();
      formDataObj.append('name', formData.name);
      formDataObj.append('email', formData.email);
      formDataObj.append('cv', formData.cv);
      formDataObj.append('sop', formData.sop);
      formDataObj.append('message', formData.message);
      formDataObj.append('_next', window.location.href);
      formDataObj.append('_subject', 'New Application - DCLL Website');
      formDataObj.append('_captcha', 'false');

      const response = await fetch('https://formsubmit.co/bapi@iiitd.ac.in', {
        method: 'POST',
        body: formDataObj,
      });

      if (response.ok) {
        setSubmitMessage('✅ Application sent successfully!');
        setFormData({
          name: '',
          email: '',
          cv: null,
          sop: null,
          message: '',
        });
        setTimeout(() => setSubmitMessage(''), 5000);
      }
    } catch (error) {
      setSubmitMessage('❌ Error sending application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
        <div className="order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 italic text-slate-900">Apply Here:</h2>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none text-base shadow-sm transition-all hover:border-purple-600/50"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none text-base shadow-sm transition-all hover:border-purple-600/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
                Upload CV (PDF/Doc)
              </label>
              <input
                type="file"
                name="cv"
                accept=".pdf,.doc,.docx"
                onChange={handleChange}
                required
                className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none text-slate-500 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-purple-600/10 file:text-purple-600 hover:file:bg-purple-600/20 cursor-pointer shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
                SOP
              </label>
              <input
                type="file"
                name="sop"
                accept=".pdf,.doc,.docx"
                onChange={handleChange}
                required
                className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none text-slate-500 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-purple-600/10 file:text-purple-600 hover:file:bg-purple-600/20 cursor-pointer shadow-sm"
              />
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none text-base shadow-sm transition-all hover:border-purple-600/50 resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto bg-slate-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-purple-600 transition-colors duration-300 shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {submitMessage && <p className="text-sm mt-4 font-medium">{submitMessage}</p>}
          </form>
        </div>

        <div className="order-1 lg:order-2 bg-slate-50 rounded-3xl p-6 md:p-10 lg:p-12 flex flex-col h-full border border-slate-100 shadow-inner">
          <div className="space-y-8 text-slate-700 h-full flex flex-col">
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-white rounded-lg shadow-sm text-purple-600">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Our Location</h3>
                <p className="font-medium text-sm leading-relaxed text-slate-600">
                  Room B-402, R&D Block, IIIT-Delhi,
                  <br />
                  Okhla Phase III, New Delhi 110020
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-white rounded-lg shadow-sm text-purple-600">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Email Us</h3>
                <p className="font-medium text-sm text-slate-600 break-all">bapi@iiitd.ac.in</p>
              </div>
            </div>

            <div className="flex-grow mt-4 w-full rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-slate-200 min-h-[250px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.832470701194!2d77.26918831508057!3d28.54479998245228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e564daac1d%3A0x2c582e340e7bc556!2sIIIT-Delhi%20R%26D%20Building!5e0!3m2!1sen!2sin!4v1625641234567!5m2!1sen!2sin"
                className="w-full h-full object-cover"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Map of IIIT Delhi"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
