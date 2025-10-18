import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Lightbulb, TrendingUp, Rocket, ArrowRight } from 'lucide-react';
import { generatePitch } from '../services/gemini';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import GradientBackground from '../components/GradientBackground';
import ParticleBackground from '../components/ParticleBackground';

const CreatePitch = () => {
  const navigate = useNavigate();
  const [startupName, setStartupName] = useState('');
  const [description, setDescription] = useState('');
  const [industry, setIndustry] = useState('');
  const [tone, setTone] = useState('Formal');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const idea = `Startup Name: ${startupName}\nDescription: ${description}\nIndustry: ${industry}`;
      const pitchData = await generatePitch(idea, tone);
      
      // Navigate to response page with the generated data
      navigate('/pitch-response', { 
        state: { 
          pitchData,
          originalInput: { startupName, description, industry, tone }
        } 
      });
    } catch (err) {
      setError(err.message || 'Failed to generate pitch. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative pt-20 pb-10">
      <GradientBackground />
      <ParticleBackground />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <Sparkles className="w-16 h-16 text-primary-400" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Create Your Pitch / Apni Pitch Banao
          </h1>
          <p className="text-white/70">
            Tell us about your startup idea and we&apos;ll generate a compelling pitch
            <span className="block text-sm mt-1">
              Apni startup idea batao aur hum zabardast pitch tayyar kar denge
            </span>
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Startup Name / Startup Ka Naam"
                placeholder="e.g., TechVenture"
                value={startupName}
                onChange={(e) => setStartupName(e.target.value)}
                required
              />

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">
                  Description / Tafseel
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                  rows="5"
                  placeholder="Describe your startup idea, what problem it solves, and how it works..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <Input
                label="Industry / Industry"
                placeholder="e.g., FinTech, EdTech, HealthTech"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                required
              />

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">
                  Tone / Andaz
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Formal', 'Fun', 'Creative'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTone(option)}
                      className={`px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                        tone === option
                          ? 'border-primary-500 bg-primary-500/20 text-white'
                          : 'border-white/20 bg-white/5 text-white/70 hover:border-white/40'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300"
                >
                  {error}
                </motion.div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={loading}
                disabled={loading}
              >
                Generate Pitch / Pitch Tayyar Karo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <h2 className="text-xl font-bold text-white mb-4">
            Tips / Tips
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: <Lightbulb className="w-6 h-6" />, text: 'Be specific about the problem you solve' },
              { icon: <TrendingUp className="w-6 h-6" />, text: 'Highlight your unique value proposition' },
              { icon: <Rocket className="w-6 h-6" />, text: 'Mention your target audience clearly' },
            ].map((tip, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4"
              >
                <div className="text-primary-400 mb-2">
                  {tip.icon}
                </div>
                <p className="text-white/80 text-sm">
                  {tip.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CreatePitch;

