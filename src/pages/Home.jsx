import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Target, Rocket, ArrowRight, Users, TrendingUp } from 'lucide-react';
import Button from '../components/Button';
import GradientBackground from '../components/GradientBackground';
import ParticleBackground from '../components/ParticleBackground';

const Home = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'AI-Powered Generation',
      titleUrdu: 'AI se Tayyar',
      description: 'Generate compelling startup pitches in seconds using advanced AI technology.',
      descriptionUrdu: 'AI ki madad se seconds mein zabardast startup pitches tayyar karo.',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Professional Pitches',
      titleUrdu: 'Professional Pitches',
      description: 'Get investor-ready pitches with perfect structure and compelling narratives.',
      descriptionUrdu: 'Investor-ready pitches hasil karo jo perfect aur compelling hon.',
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Save & Export',
      titleUrdu: 'Save aur Export Karo',
      description: 'Save your pitches and export them as beautiful PDFs for presentations.',
      descriptionUrdu: 'Apne pitches save karo aur beautiful PDFs mein export karo.',
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <GradientBackground />
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-block mb-6"
            >
              <Sparkles className="w-20 h-20 text-primary-400 mx-auto" />
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              PitchCraft
              <span className="block text-2xl md:text-3xl font-normal text-white/70 mt-2">
                Tumhara AI Startup Partner
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
              Transform your startup idea into a compelling pitch with AI
              <span className="block text-lg text-white/60 mt-2">
                AI ke zariye apne idea ko pitch mein badlo!
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/register">
                <Button variant="primary" size="lg">
                  Get Started / Shuru Karo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg">
                  Login / Login Karo
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="grid md:grid-cols-3 gap-8 mt-20"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300"
              >
                <div className="text-primary-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-white/70 mb-2">
                  {feature.titleUrdu}
                </p>
                <p className="text-white/80">
                  {feature.description}
                </p>
                <p className="text-sm text-white/60 mt-2">
                  {feature.descriptionUrdu}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: <Users className="w-8 h-8" />, number: '1000+', text: 'Happy Users / Khush Users' },
              { icon: <Rocket className="w-8 h-8" />, number: '5000+', text: 'Pitches Generated / Tayyar Pitches' },
              { icon: <TrendingUp className="w-8 h-8" />, number: '95%', text: 'Success Rate / Kamiyabi' },
              { icon: <Sparkles className="w-8 h-8" />, number: '24/7', text: 'AI Support / AI Madad' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-primary-400 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-white/70">
                  {stat.text}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-white/60">
          <p>
            Made with ❤️ by PitchCraft Team using React + Gemini
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

