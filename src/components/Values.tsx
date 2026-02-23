import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Target, Heart } from 'lucide-react';

export default function Values() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const values = [
    {
      icon: Shield,
      title: 'Integridad',
      description:
        'Mantenemos los más altos estándares éticos en cada caso, garantizando transparencia, honestidad y confianza en todas nuestras actuaciones.',
    },
    {
      icon: Target,
      title: 'Excelencia',
      description:
        'Nuestro compromiso con la excelencia legal nos impulsa a estar a la vanguardia de los avances jurídicos y a ofrecer resultados superiores a nuestros clientes.',
    },
    {
      icon: Heart,
      title: 'Compromiso',
      description:
        'Estamos profundamente comprometidos con el éxito de nuestros clientes, proporcionando atención personalizada y una defensa incansable de sus derechos e intereses.',
    },
  ];

  return (
    <section id="values" className="py-20 md:py-32 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
            Nuestra Misión &amp; <span className="text-gold">Valores</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            En Prestige Law, nuestra misión es brindar una representación legal excepcional
            manteniendo los valores fundamentales que definen nuestra práctica.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-navy rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <value.icon className="w-8 h-8 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-navy rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            Tu Éxito es Nuestra Prioridad
          </h3>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Creemos que cada cliente merece atención personalizada y asesoría legal estratégica.
            Déjanos poner nuestra experiencia y dedicación a trabajar para ti.
          </p>
          <a
            href="#contact"
            className="inline-block bg-gold hover:bg-gold-dark text-navy font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Comenzar Hoy
          </a>
        </motion.div>
      </div>
    </section>
  );
}
