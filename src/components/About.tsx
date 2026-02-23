import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Users, Clock } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { icon: Clock, value: '30+', label: 'Años de Experiencia' },
    { icon: Users, value: '1000+', label: 'Casos Ganados' },
    { icon: Award, value: '50+', label: 'Premios del Sector' },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold opacity-20 rounded-lg"></div>
              <img
                src="https://images.pexels.com/photos/5668838/pexels-photo-5668838.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Law office"
                className="relative rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-6">
              Sobre <span className="text-gold">Prestige Law</span>
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Fundada en 1994, Prestige Law ha sido un pilar de excelencia legal
              en la comunidad durante más de tres décadas. Nuestro despacho fue
              construido sobre la creencia fundamental de que cada cliente merece
              una representación legal dedicada y personalizada.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Liderado por un equipo de abogados destacados con diversas especializaciones,
              combinamos una profunda experiencia legal con un genuino compromiso con el éxito
              de nuestros clientes. Nuestro historial habla por sí solo, con miles de casos
              exitosos y clientes satisfechos.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-8 h-8 text-gold mx-auto mb-2" strokeWidth={1.5} />
                  <div className="font-serif text-3xl font-bold text-navy mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
