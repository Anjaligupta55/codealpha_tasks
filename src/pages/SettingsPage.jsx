import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Lock, Palette, Bell, Cpu, Shield, Settings2, Globe, Eye,
  Camera, Mic, Volume2, ShieldAlert, Check, Laptop, Smartphone, Key
} from 'lucide-react';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import ToggleSwitch from '../components/ToggleSwitch';
import Select from '../components/Select';

/**
 * ConnectHub Unified Settings Configuration Page
 */
const SettingsPage = () => {
  // Navigation active tab state
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'account' | 'appearance' | 'notifications' | 'devices' | 'security' | 'preferences' | 'language' | 'privacy'

  // Input states
  const [name, setName] = useState('Alex Mercer');
  const [email, setEmail] = useState('alex.mercer@connecthub.com');
  const [theme, setTheme] = useState('dark'); // 'light' | 'dark' | 'system'
  const [language, setLanguage] = useState('English');

  // Toggle switch states
  const [notifyDesktop, setNotifyDesktop] = useState(true);
  const [notifySound, setNotifySound] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(false);
  const [muteOnJoin, setMuteOnJoin] = useState(true);
  const [videoOffOnJoin, setVideoOffOnJoin] = useState(false);
  const [mirrorCamera, setMirrorCamera] = useState(true);
  const [discoverable, setDiscoverable] = useState(true);
  const [readReceipts, setReadReceipts] = useState(true);

  // Password fields
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Device selectors
  const [activeCam, setActiveCam] = useState('HD Web Camera (Built-in)');
  const [activeMic, setActiveMic] = useState('Microphone Array (Realtek Audio)');
  const [activeSpk, setActiveSpk] = useState('Speakers (Realtek Audio)');

  // Sessions list
  const [sessions, setSessions] = useState([
    { id: 1, device: 'Vite React App (Chrome/Windows)', location: 'New York, US', ip: '192.168.1.45', current: true },
    { id: 2, device: 'ConnectHub Mobile App (iOS/iPhone)', location: 'London, UK', ip: '82.4.152.9', current: false },
  ]);

  // Notifications status
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    triggerToast('Profile changes saved successfully.');
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (!newPassword || newPassword !== confirmPassword) {
      alert('Passwords do not match or field is empty.');
      return;
    }
    triggerToast('Password updated successfully.');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleRevokeSession = (id) => {
    setSessions(sessions.filter(s => s.id !== id));
    triggerToast('Login session revoked.');
  };

  // Tab configurations
  const menuItems = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'account', label: 'Account', icon: Lock },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'devices', label: 'Devices', icon: Cpu },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Meeting Prefs', icon: Settings2 },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'privacy', label: 'Privacy', icon: Eye },
  ];

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto select-none">
      
      {/* Dynamic toast logs */}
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
        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">Workspace Settings</h1>
        <p className="text-xs text-neutral-450">Customize profile details, themes, notifications, and device configurations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left tabs menu layout (3 columns) */}
        <aside className="md:col-span-3 bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-900 p-2.5 rounded-xl shadow-xs space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-md transition-colors ${
                  isSelected
                    ? 'text-brand-500 bg-brand-500/10 dark:bg-brand-500/15'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-950 dark:hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isSelected ? 'text-brand-500' : 'text-neutral-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Right Tab details container panel (9 columns) */}
        <main className="md:col-span-9 bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-900 p-6 rounded-xl shadow-xs min-h-[420px] flex flex-col justify-between">
          
          {/* Active Tab Screen */}
          <div className="space-y-6">
            
            {/* TAB: PROFILE */}
            {activeTab === 'profile' && (
              <form onSubmit={handleProfileSave} className="space-y-5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Profile Information</h3>
                
                {/* Avatar uploader preview details */}
                <div className="flex items-center gap-4">
                  <div className="relative group cursor-pointer select-none">
                    <Avatar name={name} size="lg" status="online" className="bg-neutral-80" />
                    <div className="absolute inset-0 bg-neutral-950/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-[8px] font-bold uppercase select-none">
                      Change
                    </div>
                  </div>
                  <div className="space-y-0.5 text-left">
                    <span className="block text-xs font-bold text-neutral-900 dark:text-white">Alex Mercer</span>
                    <span className="block text-[10px] text-neutral-450 leading-none mt-0.5">JPG, PNG up to 2MB</span>
                  </div>
                </div>

                {/* Input forms */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60 text-neutral-850 dark:text-neutral-100"
                    />
                  </div>
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60 text-neutral-850 dark:text-neutral-100"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-bold text-neutral-455 uppercase tracking-wider block">Biography</label>
                  <textarea
                    rows="3"
                    placeholder="Short description..."
                    className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60 text-neutral-850 dark:text-neutral-100 resize-none"
                    defaultValue="Senior Frontend Engineer working on ConnectHub SaaS real-time communications platforms."
                  />
                </div>

                <Button type="submit" variant="primary" size="sm" className="text-xs font-semibold px-4.5 py-1.5">
                  Save Changes
                </Button>
              </form>
            )}

            {/* TAB: ACCOUNT (PASSWORD FORM) */}
            {activeTab === 'account' && (
              <form onSubmit={handlePasswordSave} className="space-y-5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Account Credentials</h3>
                
                <div className="space-y-4 max-w-sm">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Current Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">New Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" variant="primary" size="sm" className="text-xs font-semibold px-4.5 py-1.5">
                    Update Password
                  </Button>
                  <Button variant="secondary" size="sm" className="text-xs font-semibold px-4.5 py-1.5 text-error-500 border-error-500/20 hover:bg-error-500/5 hover:border-error-500/30">
                    Deactivate Account
                  </Button>
                </div>
              </form>
            )}

            {/* TAB: APPEARANCE */}
            {activeTab === 'appearance' && (
              <div className="space-y-5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Interface Theme</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Light Theme card */}
                  <div 
                    onClick={() => setTheme('light')}
                    className={`border rounded-lg p-4 cursor-pointer text-left transition-all ${
                      theme === 'light' 
                        ? 'border-brand-500 bg-brand-500/5 ring-1 ring-brand-500' 
                        : 'border-neutral-200 dark:border-neutral-850 hover:border-neutral-350 dark:hover:border-neutral-750'
                    }`}
                  >
                    <div className="h-20 bg-neutral-100 border border-neutral-200 rounded flex items-center justify-center mb-3">
                      <span className="text-[9px] font-bold text-neutral-600 font-mono">LIGHT CANVAS</span>
                    </div>
                    <div className="flex justify-between items-center select-none leading-none">
                      <span className="text-xs font-bold text-neutral-850 dark:text-neutral-200">Light Mode</span>
                      {theme === 'light' && <Check className="h-4 w-4 text-brand-500 shrink-0" />}
                    </div>
                  </div>

                  {/* Dark Theme card */}
                  <div 
                    onClick={() => setTheme('dark')}
                    className={`border rounded-lg p-4 cursor-pointer text-left transition-all ${
                      theme === 'dark' 
                        ? 'border-brand-500 bg-brand-500/5 ring-1 ring-brand-500' 
                        : 'border-neutral-200 dark:border-neutral-850 hover:border-neutral-350 dark:hover:border-neutral-750'
                    }`}
                  >
                    <div className="h-20 bg-neutral-950 border border-neutral-900 rounded flex items-center justify-center mb-3">
                      <span className="text-[9px] font-bold text-neutral-450 font-mono">DARK CANVAS</span>
                    </div>
                    <div className="flex justify-between items-center select-none leading-none">
                      <span className="text-xs font-bold text-neutral-850 dark:text-neutral-200">Dark Mode</span>
                      {theme === 'dark' && <Check className="h-4 w-4 text-brand-500 shrink-0" />}
                    </div>
                  </div>

                  {/* System Theme card */}
                  <div 
                    onClick={() => setTheme('system')}
                    className={`border rounded-lg p-4 cursor-pointer text-left transition-all ${
                      theme === 'system' 
                        ? 'border-brand-500 bg-brand-500/5 ring-1 ring-brand-500' 
                        : 'border-neutral-200 dark:border-neutral-850 hover:border-neutral-350 dark:hover:border-neutral-750'
                    }`}
                  >
                    <div className="h-20 bg-gradient-to-r from-neutral-100 to-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded flex items-center justify-center mb-3">
                      <span className="text-[9px] font-bold text-white font-mono bg-neutral-900/60 px-2 py-0.5 rounded">AUTO</span>
                    </div>
                    <div className="flex justify-between items-center select-none leading-none">
                      <span className="text-xs font-bold text-neutral-850 dark:text-neutral-200">System Default</span>
                      {theme === 'system' && <Check className="h-4 w-4 text-brand-500 shrink-0" />}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: NOTIFICATIONS */}
            {activeTab === 'notifications' && (
              <div className="space-y-5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Alert Configurations</h3>
                
                <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 space-y-4">
                  <div className="flex items-center justify-between gap-4 py-1.5">
                    <div className="text-left space-y-0.5">
                      <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Desktop Notifications</span>
                      <span className="block text-[10px] text-neutral-450">Show floating banners for incoming chat messages.</span>
                    </div>
                    <ToggleSwitch checked={notifyDesktop} onChange={setNotifyDesktop} />
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-t border-neutral-100 dark:border-neutral-900">
                    <div className="text-left space-y-0.5">
                      <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Sound Notifications</span>
                      <span className="block text-[10px] text-neutral-455">Play sounds when users join the meeting room.</span>
                    </div>
                    <ToggleSwitch checked={notifySound} onChange={setNotifySound} />
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-t border-neutral-100 dark:border-neutral-900">
                    <div className="text-left space-y-0.5">
                      <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Email Digest Notifications</span>
                      <span className="block text-[10px] text-neutral-455">Receive sprint meeting history summary emails.</span>
                    </div>
                    <ToggleSwitch checked={notifyEmail} onChange={setNotifyEmail} />
                  </div>
                </Card>
              </div>
            )}

            {/* TAB: DEVICES */}
            {activeTab === 'devices' && (
              <div className="space-y-5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Hardware Devices</h3>
                
                <div className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Camera Source</label>
                    <div className="flex items-center gap-3">
                      <Camera className="h-4.5 w-4.5 text-neutral-400 shrink-0" />
                      <select 
                        value={activeCam} 
                        onChange={(e) => setActiveCam(e.target.value)}
                        className="select-default text-xs py-2 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
                      >
                        <option>HD Web Camera (Built-in)</option>
                        <option>OBS Virtual Cam</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Microphone Stream</label>
                    <div className="flex items-center gap-3">
                      <Mic className="h-4.5 w-4.5 text-neutral-400 shrink-0" />
                      <select 
                        value={activeMic} 
                        onChange={(e) => setActiveMic(e.target.value)}
                        className="select-default text-xs py-2 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
                      >
                        <option>Microphone Array (Realtek Audio)</option>
                        <option>External USB Mic</option>
                      </select>
                    </div>
                    
                    {/* Simulated live mic volume indicator wave bar */}
                    <div className="flex items-center gap-1.5 pl-7 pt-1 select-none">
                      <span className="text-[8px] font-bold text-neutral-450 uppercase tracking-wider shrink-0 w-11">Mic Test:</span>
                      <div className="flex-1 flex gap-0.5 h-1.5 rounded bg-neutral-100 dark:bg-neutral-950 overflow-hidden items-center px-1">
                        {[1, 2, 3, 4, 3, 5, 2, 4, 1].map((lvl, idx) => (
                          <div key={idx} className="h-1 flex-1 bg-success-500 rounded-full animate-pulse" style={{ animationDelay: `${idx * 0.1}s` }} />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Speakers Output</label>
                    <div className="flex items-center gap-3">
                      <Volume2 className="h-4.5 w-4.5 text-neutral-400 shrink-0" />
                      <select 
                        value={activeSpk} 
                        onChange={(e) => setActiveSpk(e.target.value)}
                        className="select-default text-xs py-2 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
                      >
                        <option>Speakers (Realtek Audio)</option>
                        <option>External headphones</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: SECURITY (SESSIONS LIST) */}
            {activeTab === 'security' && (
              <div className="space-y-5">
                <div className="flex justify-between items-center select-none">
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Active Login Sessions</h3>
                  <Button variant="secondary" size="xs" className="text-[10px] text-error-500 border-error-500/25 hover:bg-error-500/5 hover:border-error-500/35" onClick={() => setSessions([])}>
                    Revoke All
                  </Button>
                </div>
                
                <div className="space-y-3.5">
                  {sessions.length === 0 ? (
                    <EmptyState title="No active sessions" description="All other device logins have been revoked." />
                  ) : (
                    sessions.map((s) => (
                      <Card key={s.id} variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-3.5 flex items-center justify-between gap-3 text-left">
                        <div className="flex items-start gap-3 min-w-0">
                          {s.device.includes('Mobile') ? (
                            <Smartphone className="h-5 w-5 text-neutral-400 shrink-0 mt-0.5" />
                          ) : (
                            <Laptop className="h-5 w-5 text-neutral-400 shrink-0 mt-0.5" />
                          )}
                          <div className="min-w-0 space-y-0.5">
                            <span className="block text-xs font-bold text-neutral-900 dark:text-white truncate leading-tight">{s.device}</span>
                            <div className="flex items-center gap-1.5 text-[9px] text-neutral-450 font-mono select-none">
                              <span>{s.location}</span>
                              <span>•</span>
                              <span>{s.ip}</span>
                            </div>
                          </div>
                        </div>

                        {s.current ? (
                          <span className="badge badge-brand text-[8px] font-semibold select-none">Active Now</span>
                        ) : (
                          <Button variant="secondary" size="xs" className="text-[9px] py-0.5 px-2 font-bold" onClick={() => handleRevokeSession(s.id)}>
                            Revoke
                          </Button>
                        )}
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB: MEETING PREFERENCES */}
            {activeTab === 'preferences' && (
              <div className="space-y-5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Huddle Preferences</h3>
                
                <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 space-y-4">
                  <div className="flex items-center justify-between gap-4 py-1.5">
                    <div className="text-left space-y-0.5">
                      <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Join Muted</span>
                      <span className="block text-[10px] text-neutral-450">Always mute my microphone when connecting to a meeting room.</span>
                    </div>
                    <ToggleSwitch checked={muteOnJoin} onChange={setMuteOnJoin} />
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-t border-neutral-100 dark:border-neutral-900">
                    <div className="text-left space-y-0.5">
                      <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Start with Video Off</span>
                      <span className="block text-[10px] text-neutral-455">Always disable my video feed camera when joining.</span>
                    </div>
                    <ToggleSwitch checked={videoOffOnJoin} onChange={setVideoOffOnJoin} />
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-t border-neutral-100 dark:border-neutral-900">
                    <div className="text-left space-y-0.5">
                      <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Mirror Video Feed</span>
                      <span className="block text-[10px] text-neutral-455">Display my camera feed mirrored locally for easier preview.</span>
                    </div>
                    <ToggleSwitch checked={mirrorCamera} onChange={setMirrorCamera} />
                  </div>
                </Card>
              </div>
            )}

            {/* TAB: LANGUAGE */}
            {activeTab === 'language' && (
              <div className="space-y-5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Language and Region</h3>
                
                <div className="space-y-1.5 text-left max-w-xs">
                  <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">System Language</label>
                  <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)}
                    className="select-default text-xs py-2 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
                  >
                    <option>English</option>
                    <option>Español</option>
                    <option>Français</option>
                    <option>Deutsch</option>
                  </select>
                </div>
              </div>
            )}

            {/* TAB: PRIVACY */}
            {activeTab === 'privacy' && (
              <div className="space-y-5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Privacy Settings</h3>
                
                <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 space-y-4">
                  <div className="flex items-center justify-between gap-4 py-1.5">
                    <div className="text-left space-y-0.5">
                      <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Discoverability</span>
                      <span className="block text-[10px] text-neutral-450">Allow workspace members to search me by email in directory.</span>
                    </div>
                    <ToggleSwitch checked={discoverable} onChange={setDiscoverable} />
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-t border-neutral-100 dark:border-neutral-900">
                    <div className="text-left space-y-0.5">
                      <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Read Receipts</span>
                      <span className="block text-[10px] text-neutral-455">Show checkmarks when I read channel huddle messages.</span>
                    </div>
                    <ToggleSwitch checked={readReceipts} onChange={setReadReceipts} />
                  </div>
                </Card>
              </div>
            )}

          </div>

          {/* Footer Save confirmation bar */}
          <div className="border-t border-neutral-150 dark:border-neutral-900 pt-4 mt-6 flex justify-end gap-2 shrink-0 select-none text-xs font-semibold">
            <span className="text-[10px] text-neutral-450 flex items-center gap-1.5 select-none leading-none mr-auto">
              <Key className="h-3.5 w-3.5 text-neutral-400" />
              <span>ConnectHub Security Protected</span>
            </span>
          </div>

        </main>

      </div>

    </div>
  );
};

export default SettingsPage;
