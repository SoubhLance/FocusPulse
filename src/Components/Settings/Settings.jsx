import { X, Volume2, VolumeX } from 'lucide-react';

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

export default function Settings({ 
  showSettings, 
  toggleSettings, 
  settings, 
  updateSettings,
  backgroundImage,
  handleFileUpload,
  removeBackground,
  fileInputRef
}) {
  if (!showSettings) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && toggleSettings()}
    >
      <div className="bg-gray-900/95 backdrop-blur-xl rounded-3xl w-full max-w-2xl border border-white/10 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-xl border-b border-white/10 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Settings</h2>
          <button
            onClick={toggleSettings}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Color Theme</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.entries(themes).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => updateSettings('theme', key)}
                  className={`relative py-3 px-4 rounded-xl font-medium text-sm transition-all overflow-hidden ${
                    settings.theme === key
                      ? `${value.primary} ${value.glow} border-2 border-transparent`
                      : 'bg-white/5 border-2 border-white/10 hover:bg-white/10'
                  }`}
                >
                  {value.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Background Image</h3>
            <div className="flex gap-3">
              <label className="flex-1 bg-white/5 border-2 border-dashed border-white/20 py-4 px-6 rounded-xl cursor-pointer hover:bg-white/10 hover:border-white/30 transition-all text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <span className="font-medium">
                  {backgroundImage ? '✓ Image Set' : '+ Upload Image'}
                </span>
              </label>
              {backgroundImage && (
                <button
                  onClick={removeBackground}
                  className="bg-red-500/20 text-red-400 border-2 border-red-500/30 py-4 px-6 rounded-xl hover:bg-red-500/30 transition-all font-medium"
                >
                  Remove
                </button>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Timer Durations</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { key: 'pomodoro', label: 'Focus', icon: '🎯' },
                { key: 'shortBreak', label: 'Short', icon: '☕' },
                { key: 'longBreak', label: 'Long', icon: '🌴' }
              ].map(item => (
                <div key={item.key}>
                  <label className="block mb-2 text-sm text-white/60">
                    {item.icon} {item.label}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={settings[item.key]}
                    onChange={(e) => updateSettings(item.key, parseInt(e.target.value) || 1)}
                    className="w-full bg-white/5 border-2 border-white/10 py-3 px-4 rounded-xl text-center text-xl font-bold focus:border-current focus:outline-none transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Daily Goal</h3>
            <input
              type="number"
              min="1"
              max="12"
              value={settings.sessionGoal}
              onChange={(e) => updateSettings('sessionGoal', parseInt(e.target.value) || 1)}
              className="w-32 bg-white/5 border-2 border-white/10 py-3 px-6 rounded-xl text-center text-2xl font-bold focus:border-current focus:outline-none transition-all"
            />
          </div>

          <div className="space-y-3">
            {[
              { key: 'soundEnabled', label: 'Notification Sound', icon: settings.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} /> },
              { key: 'autoStartBreaks', label: 'Auto-start Breaks' },
              { key: 'autoStartPomodoros', label: 'Auto-start Focus' }
            ].map(item => (
              <label key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-all border border-white/10">
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={(e) => updateSettings(item.key, e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-white/20 rounded-full peer-checked:bg-gradient-to-r peer-checked:from-[#667eea] peer-checked:to-[#764ba2] transition-all" />
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-5" />
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
