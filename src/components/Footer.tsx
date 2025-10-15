import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Phone, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-cyan-400/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <motion.h3
              className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Ray Khokhar
            </motion.h3>
            <p className="text-slate-400 mb-6 max-w-md">
              Senior Data Engineer specializing in cloud-native architectures and healthcare data solutions.
              Available for remote opportunities worldwide.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Github, href: '#', label: 'GitHub' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:codecatalyst.d@gmail.com', label: 'Email' }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="p-3 bg-slate-900 text-cyan-400 rounded-lg border border-cyan-400/30 hover:border-cyan-400 hover:bg-slate-800 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Projects', 'Skills', 'Testimonials', 'Contact'].map((link, i) => (
                <li key={i}>
                  <motion.a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-400 hover:text-cyan-400 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <a href="mailto:codecatalyst.d@gmail.com" className="hover:text-cyan-400 transition-colors">
                  codecatalyst.d@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <a href="tel:+17183955652" className="hover:text-cyan-400 transition-colors">
                  (718) 395-5652
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <span>Austin, TX, USA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cyan-400/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {currentYear} Ray Khokhar. All rights reserved.
          </p>
          <p className="text-slate-400 text-sm flex items-center gap-2">
            Built with <Heart className="w-4 h-4 text-cyan-400 fill-cyan-400" /> for remote collaboration
          </p>
        </div>
      </div>
    </footer>
  );
}
