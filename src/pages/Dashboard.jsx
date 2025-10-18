import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Trash2, Eye, Calendar, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getUserPitches, deletePitch } from '../firebase/pitches';
import Button from '../components/Button';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import GradientBackground from '../components/GradientBackground';
import ParticleBackground from '../components/ParticleBackground';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [pitches, setPitches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPitches();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadPitches = async () => {
    try {
      const userPitches = await getUserPitches(user.uid);
      setPitches(userPitches);
    } catch (error) {
      console.error('Error loading pitches:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (pitchId) => {
    if (!window.confirm('Are you sure you want to delete this pitch? / Kya aap is pitch ko delete karna chahte hain?')) {
      return;
    }

    try {
      await deletePitch(pitchId);
      setPitches(pitches.filter(p => p.id !== pitchId));
    } catch (error) {
      console.error('Error deleting pitch:', error);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen relative">
        <GradientBackground />
        <ParticleBackground />
        <LoadingSpinner text="Loading your pitches..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative pt-20 pb-10">
      <GradientBackground />
      <ParticleBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                My Pitches / Mere Pitches
              </h1>
              <p className="text-white/70">
                Manage and view all your generated pitches
                <span className="block text-sm">
                  Apne sare tayyar pitches ko manage aur dekho
                </span>
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/create-pitch')}
            >
              <Plus className="w-5 h-5 mr-2" />
              Create New / Naya Banao
            </Button>
          </div>
        </motion.div>

        {/* Pitches Grid */}
        {pitches.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <Sparkles className="w-20 h-20 text-primary-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">
              No Pitches Yet / Abhi Tak Koi Pitch Nahi
            </h2>
            <p className="text-white/70 mb-6">
              Create your first AI-powered pitch to get started!
              <span className="block text-sm mt-1">
                Shuru karne ke liye apni pehli AI-powered pitch banao!
              </span>
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/create-pitch')}
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Pitch / Apni Pehli Pitch Banao
            </Button>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pitches.map((pitch, index) => (
              <motion.div
                key={pitch.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="h-full flex flex-col">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {pitch.startupName || 'Untitled Pitch'}
                    </h3>
                    <p className="text-white/70 text-sm mb-4 line-clamp-2">
                      {pitch.tagline || 'No tagline available'}
                    </p>
                    <div className="flex items-center text-white/50 text-sm mb-4">
                      <Calendar className="w-4 h-4 mr-2" />
                      {formatDate(pitch.createdAt)}
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-4 border-t border-white/10">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate(`/pitch/${pitch.id}`, { state: { pitch } })}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View / Dekho
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(pitch.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

