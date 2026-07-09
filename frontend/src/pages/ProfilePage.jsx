import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Award, TrendingUp, Calendar, Video, Clock, Check, Edit3, 
  MapPin, Globe, Mail, Sparkles, CheckCircle2, Star, Trash2, X
} from 'lucide-react';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

/**
 * ConnectHub Workspace User Profile Page with Statistics and Achievements
 */
const ProfilePage = () => {
  const { user, setUser } = useAuth();

  // Profile state details
  const [name, setName] = useState('Alex Mercer');
  const [role, setRole] = useState('Senior Frontend Engineer');
  const [location, setLocation] = useState('New York, US');
  const [email, setEmail] = useState('alex.mercer@connecthub.com');
  const [isEditing, setIsEditing] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Editable fields temp state
  const [tempName, setTempName] = useState(name);
  const [tempRole, setTempRole] = useState(role);
  const [tempLocation, setTempLocation] = useState(location);

  // Sync profile page states with active user session
  useEffect(() => {
    if (user) {
      setName(user.name || 'Developer');
      setTempName(user.name || 'Developer');
      setEmail(user.email || '');
      setRole(user.role || 'Senior Developer');
      setTempRole(user.role || 'Senior Developer');
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const response = await api.put('/users/update', {
        name: tempName,
        status: 'online',
      });

      if (response.data?.status === 'success') {
        setUser(response.data.user);
        setName(tempName);
        setRole(tempRole);
        setLocation(tempLocation);
        setIsEditing(false);
        triggerToast('Profile information updated.');
      }
    } catch (err) {
      console.error('Failed to update profile:', err);
      alert('Profile update failed. Ensure backend connectivity.');
    }
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Mock stats
  const stats = [
    { label: 'Total Huddles', value: '42', icon: Video, color: 'text-brand-500 bg-brand-50 dark:bg-brand-950/20' },
    { label: 'Total Hours', value: '18.5 hrs', icon: Clock, color: 'text-success-500 bg-success-50 dark:bg-success-950/20' },
    { label: 'Files Shared', value: '14', icon: TrendingUp, color: 'text-info-500 bg-info-50 dark:bg-info-950/20' },
  ];

  // Mock achievements list (Gamification / startup vibe!)
  const achievements = [
    { title: 'Early Bird', desc: 'Join 5 huddle calls before 9:00 AM.', unlocked: true, date: 'June 20, 2026' },
    { title: 'Whiteboard Expert', desc: 'Participate inside collaborative boards for 2 hours.', unlocked: true, date: 'June 28, 2026' },
    { title: 'Presenter Pro', desc: 'Start screenshares in 10 consecutive room huddles.', unlocked: false },
    { title: 'Huddle Master', desc: 'Complete 30 meetings in the organization drive.', unlocked: true, date: 'Today' },
  ];

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto select-none">
      
      {/* Toast popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-5 right-5 z-50 bg-neutral-900 border border-neutral-800 text-white py-2.5 px-4 rounded-lg shadow-xl text-xs font-semibold flex items-center gap-2"
          >
            <Check className="h-4 w-4 text-success-500 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">User Profile</h1>
        <p className="text-xs text-neutral-450">Manage personal bio, inspect meeting productivity logs, and check unlocked achievements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Side: Avatar Card */}
        <div className="space-y-6 lg:col-span-1">
          <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-6 flex flex-col items-center text-center gap-4">
            
            {/* Avatar picker circle with checkmark */}
            <div className="relative group cursor-pointer select-none">
              <Avatar name={name} size="lg" status="online" className="bg-neutral-80" />
              <div className="absolute inset-0 bg-neutral-950/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-[8px] font-bold uppercase select-none">
                Upload
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-base font-bold text-neutral-900 dark:text-white leading-tight">{name}</h2>
              <span className="block text-xs text-neutral-455">{role}</span>
              <div className="flex justify-center items-center gap-1.5 text-[10px] text-neutral-400 mt-1 select-none">
                <MapPin className="h-3.5 w-3.5" />
                <span>{location}</span>
              </div>
            </div>

            <div className="w-full h-px bg-neutral-100 dark:bg-neutral-900" />

            <div className="w-full space-y-2 text-left text-xs font-medium text-neutral-450 select-none">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-neutral-400 shrink-0" />
                <span className="truncate">{email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-neutral-400 shrink-0" />
                <span>UTC-5 (EST)</span>
              </div>
            </div>

            <div className="w-full pt-1">
              <Button 
                variant="secondary" 
                size="sm" 
                className="w-full text-xs font-semibold py-1.5 bg-white"
                onClick={() => {
                  setTempName(name);
                  setTempRole(role);
                  setTempLocation(location);
                  setIsEditing(true);
                }}
              >
                <Edit3 className="h-4 w-4 shrink-0" />
                <span>Edit Profile</span>
              </Button>
            </div>

          </Card>
        </div>

        {/* Right Side: Stats & Achievements (2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Meeting statistics cards */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Huddle Activity Logs</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <Card key={idx} variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 flex items-center gap-4">
                    <span className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${stat.color}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="text-left space-y-0.5 min-w-0">
                      <span className="block text-[10px] text-neutral-450 leading-none truncate font-bold uppercase tracking-wider">{stat.label}</span>
                      <span className="block text-base font-bold text-neutral-900 dark:text-white leading-tight font-mono">{stat.value}</span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Gamification / Achievements */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 select-none">
              <Award className="h-4.5 w-4.5 text-brand-500 shrink-0" />
              <h3 className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Unlocked Achievements</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((item, idx) => (
                <Card 
                  key={idx} 
                  variant="default" 
                  className={`border p-4 flex gap-3 text-left relative overflow-hidden transition-all ${
                    item.unlocked 
                      ? 'border-neutral-200/60 dark:border-neutral-900 bg-white' 
                      : 'border-neutral-100 dark:border-neutral-950 bg-neutral-50/30 dark:bg-neutral-900/10 opacity-60'
                  }`}
                >
                  <span className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    item.unlocked 
                      ? 'bg-brand-50 dark:bg-brand-950/20 text-brand-500' 
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-400'
                  }`}>
                    {item.unlocked ? <CheckCircle2 className="h-4.5 w-4.5" /> : <Star className="h-4.5 w-4.5" />}
                  </span>

                  <div className="min-w-0 space-y-1 flex-1 pr-6">
                    <span className="block text-xs font-bold text-neutral-900 dark:text-white truncate">{item.title}</span>
                    <p className="text-[10px] text-neutral-500 leading-normal">{item.desc}</p>
                    
                    {item.unlocked && (
                      <span className="block text-[8px] font-mono text-neutral-450 mt-1 select-none">Unlocked: {item.date}</span>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Edit Profile overlay Dialog Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 select-none bg-neutral-950/40 backdrop-blur-[1px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md"
            >
              <Card variant="default" className="border border-neutral-200 dark:border-neutral-900 p-6 shadow-xl text-left bg-white dark:bg-neutral-900 space-y-4">
                <div className="flex justify-between items-center select-none leading-none">
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Edit Profile Details</h3>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-950 text-neutral-400 hover:text-white shrink-0 focus-ring"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                <form onSubmit={handleSave} className="space-y-4 pt-2">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Full Name</label>
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-455 uppercase tracking-wider block">Work Role</label>
                    <input
                      type="text"
                      value={tempRole}
                      onChange={(e) => setTempRole(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-455 uppercase tracking-wider block">Location</label>
                    <input
                      type="text"
                      value={tempLocation}
                      onChange={(e) => setTempLocation(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
                      required
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-3 border-t border-neutral-100 dark:border-neutral-950 mt-3 select-none">
                    <Button variant="secondary" size="sm" type="button" className="text-xs font-semibold px-4.5 py-1.5 bg-white" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" size="sm" type="submit" className="text-xs font-semibold px-4.5 py-1.5">
                      Save Changes
                    </Button>
                  </div>
                </form>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ProfilePage;
