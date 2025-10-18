import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, RefreshCw, Download, ArrowLeft, Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { savePitch } from '../firebase/pitches';
import { generatePitch } from '../services/gemini';
import { exportToPDF } from '../services/pdfExport';
import Button from '../components/Button';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import GradientBackground from '../components/GradientBackground';
import ParticleBackground from '../components/ParticleBackground';

const PitchResponse = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { pitchData, originalInput } = location.state || {};
  
  const [currentPitch, setCurrentPitch] = useState(pitchData);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    try {
      await savePitch({
        ...currentPitch,
        userId: user.uid,
        originalInput,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Error saving pitch:', error);
    }
  };

  const handleRegenerate = async () => {
    setLoading(true);
    try {
      const idea = `Startup Name: ${originalInput.startupName}\nDescription: ${originalInput.description}\nIndustry: ${originalInput.industry}`;
      const newPitch = await generatePitch(idea, originalInput.tone);
      setCurrentPitch(newPitch);
    } catch (error) {
      console.error('Error regenerating pitch:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    exportToPDF(currentPitch, 'pitch-content');
  };

  if (!currentPitch) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">No pitch data available</p>
          <Button onClick={() => navigate('/create-pitch')}>
            Create New Pitch
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative pt-20 pb-10">
      <GradientBackground />
      <ParticleBackground />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard / Dashboard Par Jao
          </Button>
          
          <div className="flex flex-wrap gap-3 mb-6">
            <Button
              variant="primary"
              onClick={handleSave}
              disabled={saved}
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Saved / Save Ho Gaya
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save / Save Karo
                </>
              )}
            </Button>
            
            <Button
              variant="secondary"
              onClick={handleRegenerate}
              disabled={loading}
              loading={loading}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate / Dobara Tayyar Karo
            </Button>
            
            <Button
              variant="secondary"
              onClick={handleExport}
            >
              <Download className="w-4 h-4 mr-2" />
              Export PDF / PDF Export Karo
            </Button>
          </div>
        </motion.div>

        {loading ? (
          <LoadingSpinner text="Regenerating your pitch..." />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            id="pitch-content"
            className="space-y-6"
          >
            {/* Startup Name & Tagline */}
            <Card>
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-3">
                  {currentPitch.startupName}
                </h1>
                <p className="text-xl text-primary-400 font-medium">
                  {currentPitch.tagline}
                </p>
              </div>
            </Card>

            {/* Elevator Pitch */}
            <Card>
              <h2 className="text-2xl font-bold text-white mb-3">
                Elevator Pitch / Elevator Pitch
              </h2>
              <p className="text-white/80 leading-relaxed">
                {currentPitch.elevatorPitch}
              </p>
            </Card>

            {/* Problem & Solution */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <h2 className="text-2xl font-bold text-white mb-3">
                  The Problem / Masla
                </h2>
                <p className="text-white/80 leading-relaxed">
                  {currentPitch.problem}
                </p>
              </Card>
              
              <Card>
                <h2 className="text-2xl font-bold text-white mb-3">
                  The Solution / Hal
                </h2>
                <p className="text-white/80 leading-relaxed">
                  {currentPitch.solution}
                </p>
              </Card>
            </div>

            {/* Target Audience */}
            <Card>
              <h2 className="text-2xl font-bold text-white mb-3">
                Target Audience / Target Audience
              </h2>
              <p className="text-white/80 leading-relaxed">
                {currentPitch.targetAudience}
              </p>
            </Card>

            {/* Landing Page Copy */}
            <Card>
              <h2 className="text-2xl font-bold text-white mb-3">
                Landing Page Copy / Landing Page Copy
              </h2>
              <p className="text-white/80 leading-relaxed text-lg">
                {currentPitch.landingPageCopy}
              </p>
            </Card>

            {/* Key Features */}
            {currentPitch.keyFeatures && currentPitch.keyFeatures.length > 0 && (
              <Card>
                <h2 className="text-2xl font-bold text-white mb-3">
                  Key Features / Khasi Features
                </h2>
                <ul className="space-y-2">
                  {currentPitch.keyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start text-white/80">
                      <span className="text-primary-400 mr-2">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Value Proposition */}
            {currentPitch.valueProposition && (
              <Card>
                <h2 className="text-2xl font-bold text-white mb-3">
                  Value Proposition / Value Proposition
                </h2>
                <p className="text-white/80 leading-relaxed">
                  {currentPitch.valueProposition}
                </p>
              </Card>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PitchResponse;

