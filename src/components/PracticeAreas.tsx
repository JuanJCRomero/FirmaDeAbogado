import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Home, Gavel, FileText, Users, Building2 } from 'lucide-react';

export default function PracticeAreas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const practices = [
    {
      icon: Building2,
      title: 'Derecho Corporativo',
      description:
        'Servicios legales empresariales integrales que incluyen fusiones, adquisiciones, contratos y gobierno corporativo.',
      image: 'https://images.pexels.com/photos/6893334/pexels-photo-6893334.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Home,
      title: 'Derecho de Familia',
      description:
        'Orientación compasiva en divorcios, custodia, adopciones y otros asuntos familiares delicados.',
      image: 'https://images.pexels.com/photos/4098369/pexels-photo-4098369.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Gavel,
      title: 'Derecho Penal',
      description:
        'Defensa sólida ante cargos penales, protegiendo sus derechos en cada etapa del proceso.',
      image: 'https://images.pexels.com/photos/8111856/pexels-photo-8111856.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: FileText,
      title: 'Planificación Sucesoria',
      description:
        'Asegure su legado con testamentos, fideicomisos y estrategias integrales de planificación patrimonial.',
      image: 'https://images.pexels.com/photos/7640443/pexels-photo-7640443.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Users,
      title: 'Lesiones Personales',
      description:
        'Máxima compensación para víctimas de accidentes, gestionando reclamaciones de seguros y litigios.',
      image: 'https://images.pexels.com/photos/6475051/pexels-photo-6475051.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Briefcase,
      title: 'Derecho Laboral',
      description:
        'Protección de los derechos de los trabajadores y resolución de conflictos laborales con defensa estratégica.',
      image: 'https://images.pexels.com/photos/7640431/pexels-photo-7640431.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <section id="practice-areas" className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
            Áreas de <span className="text-gold">Práctica</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Nuestros abogados con experiencia brindan servicios legales integrales en
            múltiples áreas de práctica, ofreciendo resultados que superan las expectativas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices.map((practice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={practice.image}
                  alt={practice.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent opacity-70"></div>
                <div className="absolute bottom-4 left-4">
                  <practice.icon className="w-10 h-10 text-gold" strokeWidth={1.5} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold text-navy mb-3 group-hover:text-gold transition-colors">
                  {practice.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {practice.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center text-gold hover:text-gold-dark font-semibold transition-colors"
                >
                  Saber Más
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
