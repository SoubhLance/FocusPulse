import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Settings as SettingsIcon, Play, Pause, RotateCcw, Target, Coffee, Palmtree } from 'lucide-react';
import Settings from '../Settings/Settings';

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
      }, 100);
    } else {
      clearInterval(timerIntervalRef.current);
    }

    return () => clearInterval(timerIntervalRef.current);
  }, [isRunning, timeLeft]);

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

  useEffect(() => {
    const duration = currentMode === 'pomodoro' 
      ? settings.pomodoro * 60
      : currentMode === 'short-break'
        ? settings.shortBreak * 60
        : settings.longBreak * 60;
    setTimeLeft(duration);
    setIsRunning(false);
  }, [currentMode, settings.pomodoro, settings.shortBreak, settings.longBreak]);

  const modes = [
    { id: 'pomodoro', label: 'Focus', Icon: Target },
    { id: 'short-break', label: 'Short Break', Icon: Coffee },
    { id: 'long-break', label: 'Long Break', Icon: Palmtree }
  ];

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex flex-col relative overflow-hidden"
      style={backgroundImage ? {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : {}}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 blur-3xl animate-float"
          style={{ background: theme.accent }}
        />
        <div 
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-15 blur-3xl animate-float-delayed"
          style={{ background: theme.accent }}
        />
      </div>

      <header className="relative z-10 px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${theme.primary} flex items-center justify-center ${theme.glow}`}>
            <div className="w-5 h-5 border-2 border-white rounded-full" />
          </div>
          <h1 className="text-2xl font-bold">FocusPulse</h1>
        </div>
        
        <button
          onClick={toggleSettings}
          className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all"
        >
          <SettingsIcon size={20} />
        </button>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="flex gap-2 mb-12 bg-white/5 backdrop-blur-sm rounded-2xl p-2 border border-white/10">
          {modes.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => switchMode(id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                currentMode === id
                  ? `${theme.primary} ${theme.glow} text-white`
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon size={18} />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        <div className="mb-12">
          <div className="relative">
            <svg className="w-80 h-80 md:w-96 md:h-96 -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="3"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke={theme.accent}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 45} ${2 * Math.PI * 45}`}
                strokeDashoffset={2 * Math.PI * 45 * (1 - progress / 100)}
                style={{
                  transition: 'stroke-dashoffset 0.1s linear',
                  filter: `drop-shadow(0 0 8px ${theme.accent})`
                }}
              />
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div 
                className="text-7xl md:text-8xl font-bold tracking-tight mb-2"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {formattedTime}
              </div>
              <div className="text-white/40 text-sm uppercase tracking-widest font-medium">
                {currentMode === 'pomodoro' ? 'Stay Focused' : 'Take a Break'}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-12">
          <button
            onClick={toggleRunning}
            className={`${theme.primary} ${theme.hover} px-12 py-4 rounded-2xl font-semibold text-lg flex items-center gap-3 ${theme.glow} transition-all`}
          >
            {isRunning ? (
              <>
                <Pause size={20} fill="white" />
                Pause
              </>
            ) : (
              <>
                <Play size={20} fill="white" />
                Start
              </>
            )}
          </button>
          
          <button
            onClick={resetTimer}
            className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all"
          >
            <RotateCcw size={20} />
          </button>
        </div>

        <div className="flex gap-8">
          <div className="text-center">
            <div className={`text-5xl font-bold mb-1 ${theme.text}`}>{completedSessions}</div>
            <div className="text-white/50 text-sm uppercase tracking-wider">Sessions</div>
          </div>
          <div className="w-px bg-white/10" />
          <div className="text-center">
            <div className="text-5xl font-bold mb-1 text-white/30">{settings.sessionGoal}</div>
            <div className="text-white/50 text-sm uppercase tracking-wider">Goal</div>
          </div>
        </div>
      </main>

      <Settings
        showSettings={showSettings}
        toggleSettings={toggleSettings}
        settings={settings}
        updateSettings={updateSettings}
        backgroundImage={backgroundImage}
        handleFileUpload={handleFileUpload}
        removeBackground={removeBackground}
        fileInputRef={fileInputRef}
      />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float 10s ease-in-out infinite 2s;
        }
      `}</style>
    </div>
  );
}


