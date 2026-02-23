import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Scale } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visítenos',
      details: ['1234 Legal Avenue', 'Distrito Centro', 'Nueva York, NY 10001'],
    },
    {
      icon: Phone,
      title: 'Llámenos',
      details: ['Principal: (555) 123-4567', 'Fax: (555) 123-4568'],
    },
    {
      icon: Mail,
      title: 'Escríbanos',
      details: ['info@prestigelaw.com', 'consultas@prestigelaw.com'],
    },
    {
      icon: Clock,
      title: 'Horario de Atención',
      details: ['Lunes - Viernes: 9:00 AM - 6:00 PM', 'Sábado: 10:00 AM - 2:00 PM'],
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
            Ponte en <span className="text-gold">Contacto</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Agenda una consulta hoy y deja que nuestros abogados con experiencia
            te guíen a través de tus desafíos legales.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="flex gap-4 bg-white p-6 rounded-lg shadow-md"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-navy mb-2">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-navy font-semibold mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold transition-colors"
                    placeholder="Juan"
                  />
                </div>
                <div>
                  <label className="block text-navy font-semibold mb-2">
                    Apellido
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold transition-colors"
                    placeholder="Pérez"
                  />
                </div>
              </div>

              <div>
                <label className="block text-navy font-semibold mb-2">Correo Electrónico</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold transition-colors"
                  placeholder="john.doe@example.com"
                />
              </div>

              <div>
                <label className="block text-navy font-semibold mb-2">Teléfono</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold transition-colors"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-navy font-semibold mb-2">
                  Área de Práctica
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold transition-colors">
                  <option value="">Seleccionar área de práctica</option>
                  <option value="corporate">Derecho Corporativo</option>
                  <option value="family">Derecho de Familia</option>
                  <option value="criminal">Derecho Penal</option>
                  <option value="estate">Planificación Sucesoria</option>
                  <option value="personal">Lesiones Personales</option>
                  <option value="employment">Derecho Laboral</option>
                </select>
              </div>

              <div>
                <label className="block text-navy font-semibold mb-2">Mensaje</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Cuéntenos sobre sus necesidades legales..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-dark text-navy font-bold py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Agendar Consulta
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <footer className="mt-20 border-t border-gray-300 pt-12">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <Scale className="w-8 h-8 text-gold" strokeWidth={1.5} />
              <span className="font-serif text-2xl font-bold text-navy">
                Prestige Law
              </span>
            </div>

            <div className="text-center md:text-right text-gray-600">
              <p className="mb-2">
                © 2024 Prestige Law. Todos los derechos reservados.
              </p>
              <p className="text-sm">
                Autorizado para ejercer en Nueva York, Nueva Jersey y Connecticut
              </p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
