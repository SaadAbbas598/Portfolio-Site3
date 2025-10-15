import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'HealthTech Solutions',
    image: '👩‍💼',
    text: 'Ray transformed our healthcare data infrastructure, reducing processing time by 60% while ensuring full HIPAA compliance. His expertise in HL7 and X12 formats was invaluable.',
    rating: 5
  },
  {
    name: 'Michael Rodriguez',
    role: 'CTO',
    company: 'DataFlow Systems',
    image: '👨‍💻',
    text: 'Working remotely with Ray was seamless. His cloud-native architecture solutions on AWS and Azure exceeded expectations. The real-time pipeline he built achieved 99.9% uptime.',
    rating: 5
  },
  {
    name: 'Jennifer Park',
    role: 'Data Science Lead',
    company: 'Analytics Corp',
    image: '👩‍🔬',
    text: 'Ray\'s MLOps implementations enabled our team to deploy models 10x faster. His collaboration across time zones was professional and his technical depth is exceptional.',
    rating: 5
  },
  {
    name: 'David Thompson',
    role: 'Product Manager',
    company: 'Cloud Innovations',
    image: '👨‍💼',
    text: 'Ray\'s ability to translate complex technical requirements into scalable solutions is remarkable. His Databricks implementation saved us 30% in infrastructure costs.',
    rating: 5
  },
  {
    name: 'Aisha Patel',
    role: 'Director of Data',
    company: 'Fintech Global',
    image: '👩‍💼',
    text: 'The automated data quality framework Ray built has been a game-changer. 95% test coverage and significant time savings. His remote collaboration skills are top-tier.',
    rating: 5
  }
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);

    return () => clearInterval(timer);
  }, [current]);

  return (
    <section id="testimonials" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              What People Say
            </h2>
            <p className="text-xl text-slate-400">
              Trusted by teams across the globe for remote collaboration
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={1}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipe = swipePower(offset.x, velocity.x);

                    if (swipe < -swipeConfidenceThreshold) {
                      paginate(1);
                    } else if (swipe > swipeConfidenceThreshold) {
                      paginate(-1);
                    }
                  }}
                  className="bg-slate-900 rounded-2xl p-12 border border-cyan-400/20 relative"
                >
                  <Quote className="absolute top-8 left-8 w-16 h-16 text-cyan-400/20" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-6 mb-8">
                      <div className="text-6xl">{testimonials[current].image}</div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {testimonials[current].name}
                        </h3>
                        <p className="text-cyan-400 font-semibold">
                          {testimonials[current].role}
                        </p>
                        <p className="text-slate-400 text-sm">
                          {testimonials[current].company}
                        </p>
                      </div>
                    </div>

                    <p className="text-lg text-slate-300 leading-relaxed mb-6 italic">
                      "{testimonials[current].text}"
                    </p>

                    <div className="flex gap-1">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className="text-2xl text-yellow-400"
                        >
                          ★
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex justify-center items-center gap-4 mt-8">
              <motion.button
                onClick={() => paginate(-1)}
                className="p-3 bg-slate-900 text-cyan-400 rounded-full border border-cyan-400/30 hover:border-cyan-400 hover:bg-slate-800 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > current ? 1 : -1);
                      setCurrent(index);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === current
                        ? 'w-8 bg-gradient-to-r from-cyan-500 to-blue-500'
                        : 'w-2 bg-slate-600 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                onClick={() => paginate(1)}
                className="p-3 bg-slate-900 text-cyan-400 rounded-full border border-cyan-400/30 hover:border-cyan-400 hover:bg-slate-800 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid md:grid-cols-3 gap-8"
          >
            {[
              { value: '50+', label: 'Successful Projects' },
              { value: '15+', label: 'Global Clients' },
              { value: '100%', label: 'Remote Success Rate' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-cyan-400 mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
