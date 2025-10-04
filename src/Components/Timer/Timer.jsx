import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Settings, X, Volume2, VolumeX, RotateCcw, Play, Pause } from 'lucide-react';

const themes = {
  default: {
    name: 'Midnight Blue',
    primary: 'bg-gradient-to-br from-[#667eea] to-[#764ba2]',
    accent: '#667eea',
    hover: 'hover:from-[#5568d3] to-[#653a91]',
    glow: 'shadow-[0_0_40px_rgba(102,126,234,0.4)]',
    text: 'text-[#667eea]',
    ring: 'ring-[#667eea]/50',
    gradient: 'from-[#667eea]/20 via-purple-500/10 to-[#764ba2]/20',
    particles: '#667eea'
  },
  forest: {
    name: 'Forest Green',
    primary: 'bg-gradient-to-br from-[#11998e] to-[#38ef7d]',
    accent: '#11998e',
    hover: 'hover:from-[#0d7a72] to-[#2dd167]',
    glow: 'shadow-[0_0_40px_rgba(17,153,142,0.4)]',
    text: 'text-[#11998e]',
    ring: 'ring-[#11998e]/50',
    gradient: 'from-[#11998e]/20 via-emerald-500/10 to-[#38ef7d]/20',
    particles: '#11998e'
  },
  ocean: {
    name: 'Ocean Blue',
    primary: 'bg-gradient-to-br from-[#2193b0] to-[#6dd5ed]',
    accent: '#2193b0',
    hover: 'hover:from-[#1a7590] to-[#56bfd6]',
    glow: 'shadow-[0_0_40px_rgba(33,147,176,0.4)]',
    text: 'text-[#2193b0]',
    ring: 'ring-[#2193b0]/50',
    gradient: 'from-[#2193b0]/20 via-cyan-500/10 to-[#6dd5ed]/20',
    particles: '#2193b0'
  },
  sunset: {
    name: 'Sunset Orange',
    primary: 'bg-gradient-to-br from-[#f83600] to-[#f9d423]',
    accent: '#f83600',
    hover: 'hover:from-[#d92d00] to-[#e0c51f]',
    glow: 'shadow-[0_0_40px_rgba(248,54,0,0.4)]',
    text: 'text-[#f83600]',
    ring: 'ring-[#f83600]/50',
    gradient: 'from-[#f83600]/20 via-orange-500/10 to-[#f9d423]/20',
    particles: '#f83600'
  },
  lavender: {
    name: 'Lavender Dream',
    primary: 'bg-gradient-to-br from-[#a8c0ff] to-[#3f2b96]',
    accent: '#a8c0ff',
    hover: 'hover:from-[#8fa9e6] to-[#32237a]',
    glow: 'shadow-[0_0_40px_rgba(168,192,255,0.4)]',
    text: 'text-[#a8c0ff]',
    ring: 'ring-[#a8c0ff]/50',
    gradient: 'from-[#a8c0ff]/20 via-indigo-500/10 to-[#3f2b96]/20',
    particles: '#a8c0ff'
  },
  neon: {
    name: 'Neon Mint',
    primary: 'bg-gradient-to-br from-[#00f5a0] to-[#00d9f5]',
    accent: '#00f5a0',
    hover: 'hover:from-[#00d98a] to-[#00c0da]',
    glow: 'shadow-[0_0_40px_rgba(0,245,160,0.5)]',
    text: 'text-[#00f5a0]',
    ring: 'ring-[#00f5a0]/50',
    gradient: 'from-[#00f5a0]/20 via-teal-500/10 to-[#00d9f5]/20',
    particles: '#00f5a0'
  },
  rose: {
    name: 'Rose Gold',
    primary: 'bg-gradient-to-br from-[#eb3349] to-[#f45c43]',
    accent: '#eb3349',
    hover: 'hover:from-[#d12a3d] to-[#dc4936]',
    glow: 'shadow-[0_0_40px_rgba(235,51,73,0.4)]',
    text: 'text-[#eb3349]',
    ring: 'ring-[#eb3349]/50',
    gradient: 'from-[#eb3349]/20 via-red-500/10 to-[#f45c43]/20',
    particles: '#eb3349'
  },
  cosmic: {
    name: 'Cosmic Purple',
    primary: 'bg-gradient-to-br from-[#8e2de2] to-[#4a00e0]',
    accent: '#8e2de2',
    hover: 'hover:from-[#7726be] to-[#3d00bd]',
    glow: 'shadow-[0_0_40px_rgba(142,45,226,0.4)]',
    text: 'text-[#8e2de2]',
    ring: 'ring-[#8e2de2]/50',
    gradient: 'from-[#8e2de2]/20 via-violet-500/10 to-[#4a00e0]/20',
    particles: '#8e2de2'
  }
};

// Memoized components
const ModeButton = ({ mode, currentMode, theme, onSwitch }) => (
  <button
    onClick={onSwitch}
    className={`group relative px-8 py-4 rounded-2xl backdrop-blur-xl border transition-all duration-300 ${
      currentMode === mode.id 
        ? `${theme.primary} ${theme.glow} border-transparent` 
        : 'bg-white/5 hover:bg-white/10 border-white/10'
    }`}
  >
    <span className="mr-2 text-lg">{mode.icon}</span>
    <span className="font-medium">{mode.label}</span>
  </button>
);

const ThemeButton = ({ themeName, themeValue, isSelected, onSelect }) => (
  <button
    onClick={onSelect}
    className={`relative py-4 px-4 rounded-2xl border transition-all duration-300 overflow-hidden group ${
      isSelected 
        ? `${themeValue.primary} border-transparent ${themeValue.glow}` 
        : 'bg-white/5 border-white/10 hover:bg-white/10'
    }`}
  >
    <div className={`absolute inset-0 ${themeValue.primary} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
    <span className="relative z-10 font-medium text-sm">{themeValue.name}</span>
  </button>
);

export default function PomodoroTimer() {
  const [currentMode, setCurrentMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [backgroundImage, setBackgroundImage] = useState('');
  
  const [settings, setSettings] = useState({
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15,
    sessionGoal: 4,
    theme: 'default',
    soundEnabled: true,
    autoStartBreaks: false,
    autoStartPomodoros: false
  });

  const timerIntervalRef = useRef(null);
  const fileInputRef = useRef(null);
  const audioContextRef = useRef(null);

  const theme = useMemo(() => themes[settings.theme], [settings.theme]);

  // Simplified accurate timer without drift correction complexity
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      const startTime = Date.now();
      const startSeconds = timeLeft;

      timerIntervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const newTime = startSeconds - elapsed;
        
        if (newTime <= 0) {
          clearInterval(timerIntervalRef.current);
          setTimeLeft(0);
          setIsRunning(false);
          playAlarm();
          handleTimerComplete();
        } else {
          setTimeLeft(newTime);
        }
      }, 100); // Update every 100ms for smooth UI
    } else {
      clearInterval(timerIntervalRef.current);
    }

    return () => clearInterval(timerIntervalRef.current);
  }, [isRunning]);

  const handleTimerComplete = useCallback(() => {
    if (currentMode === 'pomodoro') {
      const newCount = completedSessions + 1;
      setCompletedSessions(newCount);
      
      if (settings.autoStartBreaks) {
        setTimeout(() => {
          if (newCount % 4 === 0) {
            setCurrentMode('long-break');
          } else {
            setCurrentMode('short-break');
          }
          setIsRunning(true);
        }, 1000);
      }
    } else if (settings.autoStartPomodoros) {
      setTimeout(() => {
        setCurrentMode('pomodoro');
        setIsRunning(true);
      }, 1000);
    }
  }, [currentMode, completedSessions, settings.autoStartBreaks, settings.autoStartPomodoros]);

  const playAlarm = useCallback(() => {
    if (!settings.soundEnabled) return;
    
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    const audioContext = audioContextRef.current;
    
    [0, 0.2, 0.4].forEach((delay) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.value = 800;
      gainNode.gain.setValueAtTime(0, audioContext.currentTime + delay);
      gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + delay + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + delay + 0.3);
      
      oscillator.start(audioContext.currentTime + delay);
      oscillator.stop(audioContext.currentTime + delay + 0.3);
    });
  }, [settings.soundEnabled]);

  const formattedTime = useMemo(() => {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, [timeLeft]);

  const progress = useMemo(() => {
    const total = currentMode === 'pomodoro' 
      ? settings.pomodoro * 60 
      : currentMode === 'short-break' 
        ? settings.shortBreak * 60 
        : settings.longBreak * 60;
    return (timeLeft / total) * 100;
  }, [timeLeft, currentMode, settings]);

  const strokeDasharray = useMemo(() => 2 * Math.PI * 90, []);
  const strokeDashoffset = useMemo(() => 
    strokeDasharray * (1 - progress / 100), 
    [strokeDasharray, progress]
  );

  const handleFileUpload = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setBackgroundImage(e.target.result);
      reader.readAsDataURL(file);
    }
  }, []);

  const removeBackground = useCallback(() => {
    setBackgroundImage('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  const switchMode = useCallback((mode) => {
    setCurrentMode(mode);
    setIsRunning(false);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    const duration = currentMode === 'pomodoro' 
      ? settings.pomodoro * 60
      : currentMode === 'short-break'
        ? settings.shortBreak * 60
        : settings.longBreak * 60;
    setTimeLeft(duration);
  }, [currentMode, settings]);

  const toggleRunning = useCallback(() => {
    setIsRunning(prev => !prev);
  }, []);

  const toggleSettings = useCallback(() => {
    setShowSettings(prev => !prev);
  }, []);

  const updateSettings = useCallback((key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const modeButtons = useMemo(() => [
    { id: 'pomodoro', label: 'Focus', icon: '🎯' },
    { id: 'short-break', label: 'Short Break', icon: '☕' },
    { id: 'long-break', label: 'Long Break', icon: '🌴' }
  ], []);

  const timerSettings = useMemo(() => [
    { key: 'pomodoro', label: 'Focus', icon: '🎯' },
    { key: 'shortBreak', label: 'Short Break', icon: '☕' },
    { key: 'longBreak', label: 'Long Break', icon: '🌴' }
  ], []);

  useEffect(() => {
    const duration = currentMode === 'pomodoro' 
      ? settings.pomodoro * 60
      : currentMode === 'short-break'
        ? settings.shortBreak * 60
        : settings.longBreak * 60;
    setTimeLeft(duration);
    setIsRunning(false);
  }, [currentMode, settings.pomodoro, settings.shortBreak, settings.longBreak]);

  return (
    <div 
      className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center relative overflow-hidden"
      style={backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : {}}
    >
      {/* Simplified gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient}`}></div>
      
      {/* Simplified single blob animation */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div 
          className={`absolute top-1/4 left-1/4 w-96 h-96 ${theme.primary} rounded-full mix-blend-multiply filter blur-3xl animate-blob`}
          style={{ animation: 'blob 10s ease-in-out infinite' }}
        ></div>
      </div>

      {/* Navbar */}
      <div className="fixed top-0 left-0 right-0 z-10 backdrop-blur-2xl bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          <h1 className="font-['Poppins'] font-bold text-2xl tracking-tight">
            Focus <span className={theme.text}>Pulse</span>
          </h1>
          <button
            onClick={toggleSettings}
            className="bg-white/10 backdrop-blur-md p-3 rounded-2xl hover:bg-white/20 transition-all duration-300 border border-white/10"
            aria-label="Open settings"
          >
            <Settings size={22} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center w-full max-w-3xl px-6 mt-8">
        {/* Timer Modes */}
        <div className="flex justify-center gap-3 mb-16 flex-wrap">
          {modeButtons.map(mode => (
            <ModeButton
              key={mode.id}
              mode={mode}
              currentMode={currentMode}
              theme={theme}
              onSwitch={() => switchMode(mode.id)}
            />
          ))}
        </div>

        {/* Timer Container */}
        <div className="relative mb-12">
          <div className="backdrop-blur-3xl bg-white/5 rounded-[3rem] p-12 border border-white/10 shadow-2xl">
            {/* Circular Progress - Optimized */}
            <div className="relative inline-block">
              <svg 
                className="w-80 h-80 md:w-96 md:h-96 -rotate-90" 
                viewBox="0 0 200 200"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke={theme.accent}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  style={{
                    transition: 'stroke-dashoffset 0.1s linear',
                    filter: `drop-shadow(0 0 12px ${theme.accent})`
                  }}
                />
              </svg>
              
              {/* Timer Display */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div 
                  className="font-['Poppins'] text-7xl md:text-8xl font-bold mb-2 tabular-nums" 
                  style={{ 
                    textShadow: `0 0 30px ${theme.accent}50`,
                    letterSpacing: '0.05em'
                  }}
                >
                  {formattedTime}
                </div>
                <div className="text-white/60 text-sm font-medium uppercase tracking-widest">
                  {currentMode === 'pomodoro' ? 'Focus Time' : currentMode === 'short-break' ? 'Short Break' : 'Long Break'}
                </div>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={toggleRunning}
                className={`${theme.primary} ${theme.hover} ${theme.glow} px-16 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 flex items-center gap-3`}
                aria-label={isRunning ? 'Pause timer' : 'Start timer'}
              >
                {isRunning ? (
                  <>
                    <Pause size={22} fill="white" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play size={22} fill="white" />
                    Start
                  </>
                )}
              </button>
              
              <button
                onClick={resetTimer}
                className="bg-white/10 backdrop-blur-md px-6 py-5 rounded-2xl hover:bg-white/20 transition-all duration-300 border border-white/10"
                aria-label="Reset timer"
              >
                <RotateCcw size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* Session Counter */}
        <div className="inline-flex items-center gap-8 px-8 py-5 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">{completedSessions}</div>
            <div className="text-white/60 text-sm font-medium">Completed</div>
          </div>
          <div className="w-px h-12 bg-white/20"></div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">{settings.sessionGoal}</div>
            <div className="text-white/60 text-sm font-medium">Goal</div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-20 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && toggleSettings()}
        >
          <div className="bg-[#0f0f17]/95 backdrop-blur-3xl p-8 rounded-3xl w-full max-w-2xl border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <h2 className={`text-3xl font-['Poppins'] font-bold ${theme.text}`}>Settings</h2>
              <button
                onClick={toggleSettings}
                className="bg-white/10 p-2 rounded-xl hover:bg-white/20 transition-all"
                aria-label="Close settings"
              >
                <X size={24} />
              </button>
            </div>

            {/* Theme Selection */}
            <div className="mb-8">
              <label className="block mb-4 text-lg font-semibold">Color Theme</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(themes).map(([key, value]) => (
                  <ThemeButton
                    key={key}
                    themeName={key}
                    themeValue={value}
                    isSelected={settings.theme === key}
                    onSelect={() => updateSettings('theme', key)}
                  />
                ))}
              </div>
            </div>

            {/* Custom Background */}
            <div className="mb-8">
              <label className="block mb-4 text-lg font-semibold">Custom Background</label>
              <div className="flex gap-3">
                <label className="flex-1 bg-white/5 border border-white/10 py-4 px-6 rounded-2xl cursor-pointer text-center hover:bg-white/10 transition-all">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <span className="font-medium">
                    {backgroundImage ? '✓ Image Uploaded' : '📁 Choose Image'}
                  </span>
                </label>
                {backgroundImage && (
                  <button
                    onClick={removeBackground}
                    className="bg-red-500/10 text-red-400 border border-red-500/20 py-4 px-6 rounded-2xl hover:bg-red-500/20 transition-all font-medium"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            {/* Timer Durations */}
            <div className="mb-8">
              <label className="block mb-4 text-lg font-semibold">Timer Duration (minutes)</label>
              <div className="grid grid-cols-3 gap-4">
                {timerSettings.map(item => (
                  <div key={item.key} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                    <label className="block mb-3 text-sm font-medium text-white/70">
                      <span className="mr-1">{item.icon}</span>
                      {item.label}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="60"
                      value={settings[item.key]}
                      onChange={(e) => updateSettings(item.key, parseInt(e.target.value) || 1)}
                      className="w-full bg-white/5 border border-white/10 py-3 px-4 rounded-xl text-center text-xl font-bold focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Session Goal */}
            <div className="mb-8">
              <label className="block mb-4 text-lg font-semibold">Daily Session Goal</label>
              <input
                type="number"
                min="1"
                max="12"
                value={settings.sessionGoal}
                onChange={(e) => updateSettings('sessionGoal', parseInt(e.target.value) || 1)}
                className="w-40 bg-white/5 border border-white/10 py-3 px-6 rounded-xl text-center text-2xl font-bold focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20 transition-all"
              />
            </div>

            {/* Toggle Settings */}
            <div className="mb-8 space-y-4">
              <label className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 cursor-pointer hover:bg-white/10 transition-all">
                <div className="flex items-center gap-3">
                  {settings.soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                  <span className="font-medium">Notification Sound</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.soundEnabled}
                  onChange={(e) => updateSettings('soundEnabled', e.target.checked)}
                  className="w-12 h-6 appearance-none bg-white/10 rounded-full relative cursor-pointer transition-all checked:bg-gradient-to-r checked:from-[#667eea] checked:to-[#764ba2] before:content-[''] before:absolute before:w-5 before:h-5 before:rounded-full before:bg-white before:top-0.5 before:left-0.5 before:transition-all checked:before:left-6"
                />
              </label>

              <label className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 cursor-pointer hover:bg-white/10 transition-all">
                <span className="font-medium">Auto-start Breaks</span>
                <input
                  type="checkbox"
                  checked={settings.autoStartBreaks}
                  onChange={(e) => updateSettings('autoStartBreaks', e.target.checked)}
                  className="w-12 h-6 appearance-none bg-white/10 rounded-full relative cursor-pointer transition-all checked:bg-gradient-to-r checked:from-[#667eea] checked:to-[#764ba2] before:content-[''] before:absolute before:w-5 before:h-5 before:rounded-full before:bg-white before:top-0.5 before:left-0.5 before:transition-all checked:before:left-6"
                />
              </label>

              <label className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 cursor-pointer hover:bg-white/10 transition-all">
                <span className="font-medium">Auto-start Pomodoros</span>
                <input
                  type="checkbox"
                  checked={settings.autoStartPomodoros}
                  onChange={(e) => updateSettings('autoStartPomodoros', e.target.checked)}
                  className="w-12 h-6 appearance-none bg-white/10 rounded-full relative cursor-pointer transition-all checked:bg-gradient-to-r checked:from-[#667eea] checked:to-[#764ba2] before:content-[''] before:absolute before:w-5 before:h-5 before:rounded-full before:bg-white before:top-0.5 before:left-0.5 before:transition-all checked:before:left-6"
                />
              </label>
            </div>

            {/* Save Button */}
            <button
              onClick={toggleSettings}
              className={`w-full ${theme.primary} ${theme.hover} ${theme.glow} py-5 rounded-2xl text-lg font-semibold transition-all duration-300`}
            >
              Save & Close
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.05); }
        }
        
        .animate-blob {
          animation: blob 10s ease-in-out infinite;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
}
