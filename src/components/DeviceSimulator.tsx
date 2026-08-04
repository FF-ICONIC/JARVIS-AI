import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, 
  Moon, 
  Sun, 
  RotateCw, 
  Eye, 
  EyeOff, 
  Heart, 
  Flame, 
  Activity, 
  Zap, 
  Droplet, 
  Plus, 
  Send, 
  CreditCard, 
  Lock, 
  Wifi, 
  Battery, 
  Signal, 
  Bot, 
  Sparkles, 
  Check, 
  ArrowRight,
  Shield,
  Layers,
  ChevronLeft,
  Tablet,
  Star,
  CheckCircle2,
  ChevronRight,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Radio,
  HelpCircle,
  Command,
  X,
  MessageSquare,
  Trash2
} from 'lucide-react';
import { FlutterTemplate, TargetPlatform } from '../types/flutter';

interface DeviceSimulatorProps {
  template: FlutterTemplate;
  platform: TargetPlatform;
  onPlatformChange: (p: TargetPlatform) => void;
}

const CATALOG_ITEMS = [
  {
    id: 'item_1',
    title: 'Flutter Cross-Platform Engine',
    category: 'Framework & Core',
    description: 'High-performance reactive UI framework compiling directly to native ARM code on iOS and Android with Skia & Impeller rendering.',
    price: 299.99,
    rating: 4.9,
    badgeText: 'Featured',
    highlights: [
      'Sub-millisecond 120 FPS frame rate rendering',
      'Hot Reload stateful development cycle',
      'Cupertino iOS & Material 3 Android widget sets'
    ],
  },
  {
    id: 'item_2',
    title: 'Cupertino Navigation Controller',
    category: 'iOS Widgets',
    description: 'Authentic iOS page route transitions, navigation bars, and swipe-to-back interactive gesture controllers.',
    price: 149.50,
    rating: 4.8,
    badgeText: 'iOS Native',
    highlights: [
      'Native iOS parallax slide-in page transition',
      'Blur effect translucent top navigation bar',
      'Automatic dark mode brightness adaptation'
    ],
  },
  {
    id: 'item_3',
    title: 'Material 3 Adaptive Layout Builder',
    category: 'Android & Multi-Device',
    description: 'Dynamic breakpoint helper calculating phone vs tablet viewports and reflowing items into responsive master-detail panes.',
    price: 189.00,
    rating: 4.95,
    badgeText: 'Adaptive',
    highlights: [
      'MediaQuery orientation detection (Portrait/Landscape)',
      'Multi-column grid reflow for tablet screens',
      'Material 3 dynamic color scheme seeding'
    ],
  },
  {
    id: 'item_4',
    title: 'Provider & Riverpod State Store',
    category: 'State Management',
    description: 'Reactive state management model broadcasting granular updates to responsive screen widgets without full re-renders.',
    price: 99.00,
    rating: 4.7,
    badgeText: 'Architecture',
    highlights: [
      'ChangeNotifier state notification pattern',
      'Scoped widget rebuilding optimization',
      'Unit testing mocking capabilities'
    ],
  },
];

export const DeviceSimulator: React.FC<DeviceSimulatorProps> = ({
  template,
  platform,
  onPlatformChange,
}) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showFrame, setShowFrame] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [reloadedNotice, setReloadedNotice] = useState(false);

  // Voice Activation & TalkBack Accessibility State
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [voiceStatus, setVoiceStatus] = useState<string>('Voice Activation Ready');
  const [showVoiceHelp, setShowVoiceHelp] = useState(false);
  const [voiceFeedbackSpeech, setVoiceFeedbackSpeech] = useState(true);
  const [talkBackEnabled, setTalkBackEnabled] = useState(false);
  const [talkBackAnnouncement, setTalkBackAnnouncement] = useState<string>('TalkBack screen reader ready');
  const [showCustomCommandModal, setShowCustomCommandModal] = useState(false);
  const [bgAccessibilityServiceActive, setBgAccessibilityServiceActive] = useState(true);
  const [bgAppMinimized, setBgAppMinimized] = useState(false);
  const [accessibilityLogs, setAccessibilityLogs] = useState<Array<{ time: string; type: string; details: string }>>([
    { time: '09:18:01', type: 'BIND_ACCESSIBILITY_SERVICE', details: 'Android AccessibilityService bound to com.example.flutter_app' },
    { time: '09:18:02', type: 'BACKGROUND_LISTENER', details: 'Continuous background speech recognition wake lock acquired' }
  ]);
  const recognitionRef = useRef<any>(null);

  // Custom User Voice Rules
  const [customCommands, setCustomCommands] = useState<Array<{ phrase: string; actionType: 'speak' | 'url' | 'chat' | 'reload'; payload: string }>>([
    { phrase: 'open youtube', actionType: 'url', payload: 'https://www.youtube.com/results?search_query=flutter+mobile+app' },
    { phrase: 'open google', actionType: 'url', payload: 'https://www.google.com/search?q=flutter+framework' },
    { phrase: 'open github', actionType: 'url', payload: 'https://github.com/flutter/flutter' },
    { phrase: 'flutter doctor', actionType: 'chat', payload: 'Running Flutter Doctor diagnostic tool...' },
  ]);
  const [newTriggerPhrase, setNewTriggerPhrase] = useState('');
  const [newActionType, setNewActionType] = useState<'speak' | 'url' | 'chat' | 'reload'>('speak');
  const [newPayload, setNewPayload] = useState('');

  // Interactive app state inside simulator
  const [pulseSteps, setPulseSteps] = useState(8420);
  const [pulseWater, setPulseWater] = useState(2.1);
  const [activeTab, setActiveTab] = useState<'home' | 'stats' | 'profile'>('home');
  const [cardBalance, setCardBalance] = useState(14250.80);
  const [cardHidden, setCardHidden] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    { sender: 'ai', text: 'Hello! I am Nova AI running on Flutter cross-platform runtime for iOS and Android.', time: '10:00 AM' },
    { sender: 'user', text: 'Does Flutter support both iOS Cupertino and Android Material 3 natively?', time: '10:01 AM' },
    { sender: 'ai', text: 'Yes! Flutter includes dedicated `flutter/cupertino.dart` and `flutter/material.dart` packages for high-performance native UIs on both mobile platforms.', time: '10:01 AM' }
  ]);

  // Responsive Catalog navigation state
  const [responsiveScreen, setResponsiveScreen] = useState<'home' | 'details'>('home');
  const [selectedCatalogId, setSelectedCatalogId] = useState<string>('item_1');
  const [formFactor, setFormFactor] = useState<'phone' | 'tablet'>('phone');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');

  const triggerHotReload = () => {
    setReloading(true);
    setTimeout(() => {
      setReloading(false);
      setReloadedNotice(true);
      setTimeout(() => setReloadedNotice(false), 2500);
    }, 600);
  };

  const handleSendMessage = (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim()) return;
    setChatMessages(prev => [
      ...prev,
      { sender: 'user', text: textToSend, time: 'Just now' },
      { sender: 'ai', text: `Response generated on Flutter Dart runtime for "${textToSend}".`, time: 'Just now' }
    ]);
    if (!customText) setChatInput('');
  };

  const logAccessibilityEvent = (type: string, details: string) => {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    setAccessibilityLogs(prev => [
      { time, type, details },
      ...prev.slice(0, 19)
    ]);
  };

  // Text-to-Speech Spoken Feedback & TalkBack Announcer
  const speakFeedback = (text: string, forceTalkBack = false) => {
    logAccessibilityEvent('TTS_SPOKEN', text);
    if (!forceTalkBack && !voiceFeedbackSpeech && !talkBackEnabled) return;
    if (talkBackEnabled) {
      setTalkBackAnnouncement(text);
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = talkBackEnabled ? 1.1 : 1.0;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('TTS Error:', e);
    }
  };

  // TalkBack Hover / Selection Announcer
  const talkBackAnnounce = (text: string) => {
    if (talkBackEnabled) {
      speakFeedback(text, true);
    }
  };

  const handleAddCustomCommand = () => {
    if (!newTriggerPhrase.trim() || !newPayload.trim()) return;
    const phrase = newTriggerPhrase.toLowerCase().trim();
    setCustomCommands(prev => [
      ...prev,
      { phrase, actionType: newActionType, payload: newPayload.trim() }
    ]);
    speakFeedback(`Added custom voice command rule for ${phrase}`);
    setNewTriggerPhrase('');
    setNewPayload('');
  };

  // Voice Command Dispatcher with Custom Instructions & External Actions
  const executeVoiceCommand = (commandText: string) => {
    const lower = commandText.toLowerCase().trim();
    setVoiceTranscript(commandText);

    // 1. Check User Custom Instructions first
    for (const rule of customCommands) {
      if (lower.includes(rule.phrase)) {
        setVoiceStatus(`Triggered Custom Rule: "${rule.phrase}"`);
        if (rule.actionType === 'speak') {
          speakFeedback(rule.payload, true);
        } else if (rule.actionType === 'url') {
          speakFeedback(`Opening link for ${rule.phrase}`);
          window.open(rule.payload, '_blank', 'noopener,noreferrer');
        } else if (rule.actionType === 'chat') {
          handleSendMessage(rule.payload);
          speakFeedback(`Sent to chat: ${rule.payload}`);
        } else if (rule.actionType === 'reload') {
          triggerHotReload();
          speakFeedback('Triggered stateful hot reload');
        }
        return true;
      }
    }

    // 2. YouTube Voice Command
    if (lower.includes('youtube') || lower.includes('play video') || lower.includes('watch video')) {
      let query = 'flutter tutorial';
      if (lower.includes('search youtube for')) {
        query = lower.split('search youtube for')[1].trim();
      } else if (lower.includes('youtube for')) {
        query = lower.split('youtube for')[1].trim();
      }
      setVoiceStatus(`Opening YouTube for "${query}"`);
      speakFeedback(`Opening YouTube for ${query}`);
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank', 'noopener,noreferrer');
      return true;
    }

    // 3. Google Search Voice Command
    if (lower.includes('google') || lower.includes('search google')) {
      let q = 'flutter mobile development';
      if (lower.includes('search google for')) {
        q = lower.split('search google for')[1].trim();
      } else if (lower.includes('google for')) {
        q = lower.split('google for')[1].trim();
      }
      setVoiceStatus(`Searching Google for "${q}"`);
      speakFeedback(`Searching Google for ${q}`);
      window.open(`https://www.google.com/search?q=${encodeURIComponent(q)}`, '_blank', 'noopener,noreferrer');
      return true;
    }

    // 4. GitHub & Docs Commands
    if (lower.includes('github') || lower.includes('open repo')) {
      setVoiceStatus('Opening Flutter GitHub Repository');
      speakFeedback('Opening Flutter GitHub repository');
      window.open('https://github.com/flutter/flutter', '_blank', 'noopener,noreferrer');
      return true;
    }
    if (lower.includes('documentation') || lower.includes('flutter docs') || lower.includes('open docs')) {
      setVoiceStatus('Opening Flutter Documentation');
      speakFeedback('Opening Flutter documentation');
      window.open('https://docs.flutter.dev', '_blank', 'noopener,noreferrer');
      return true;
    }

    // 5. TalkBack Accessibility Toggle Command
    if (lower.includes('talkback') || lower.includes('screen reader') || lower.includes('voiceover')) {
      setTalkBackEnabled(prev => {
        const next = !prev;
        speakFeedback(`TalkBack accessibility screen reader ${next ? 'enabled' : 'disabled'}`, true);
        return next;
      });
      setVoiceStatus('Toggled TalkBack Screen Reader');
      return true;
    }

    // 6. Platform Switch Controls
    if (lower.includes('ios') || lower.includes('apple') || lower.includes('cupertino') || lower.includes('iphone')) {
      onPlatformChange('ios');
      setVoiceStatus('Activated iOS (Cupertino) View');
      speakFeedback('Switched to iOS Cupertino view');
      return true;
    }
    if (lower.includes('android') || lower.includes('pixel') || lower.includes('material')) {
      onPlatformChange('android');
      setVoiceStatus('Activated Android (Material 3) View');
      speakFeedback('Switched to Android Material 3 view');
      return true;
    }
    if (lower.includes('dual') || lower.includes('both') || lower.includes('split')) {
      onPlatformChange('dual');
      setVoiceStatus('Activated Dual Platform View');
      speakFeedback('Switched to dual platform view');
      return true;
    }
    if (lower.includes('dark mode') || lower.includes('dark theme') || lower.includes('night')) {
      setIsDarkMode(true);
      setVoiceStatus('Activated Dark Mode');
      speakFeedback('Dark mode enabled');
      return true;
    }
    if (lower.includes('light mode') || lower.includes('light theme') || lower.includes('day')) {
      setIsDarkMode(false);
      setVoiceStatus('Activated Light Mode');
      speakFeedback('Light mode enabled');
      return true;
    }
    if (lower.includes('toggle theme') || lower.includes('switch theme')) {
      setIsDarkMode(prev => !prev);
      setVoiceStatus('Toggled Theme');
      speakFeedback('Theme toggled');
      return true;
    }
    if (lower.includes('reload') || lower.includes('refresh') || lower.includes('hot reload')) {
      triggerHotReload();
      setVoiceStatus('Executed Hot Reload');
      speakFeedback('Hot reloaded Flutter app state');
      return true;
    }
    if (lower.includes('frame') || lower.includes('toggle frame')) {
      setShowFrame(prev => !prev);
      setVoiceStatus('Toggled Device Frame');
      speakFeedback('Device shell frame toggled');
      return true;
    }
    if (lower.includes('tablet') || lower.includes('ipad')) {
      setFormFactor('tablet');
      setVoiceStatus('Set Layout to Tablet');
      speakFeedback('Tablet layout activated');
      return true;
    }
    if (lower.includes('phone') || lower.includes('mobile')) {
      setFormFactor('phone');
      setVoiceStatus('Set Layout to Phone');
      speakFeedback('Phone layout activated');
      return true;
    }
    if (lower.includes('rotate') || lower.includes('landscape') || lower.includes('portrait')) {
      setOrientation(o => o === 'portrait' ? 'landscape' : 'portrait');
      setVoiceStatus('Rotated Screen Orientation');
      speakFeedback('Rotated screen orientation');
      return true;
    }
    if (lower.includes('details') || lower.includes('open details') || lower.includes('show item')) {
      setResponsiveScreen('details');
      setVoiceStatus('Opened Details Screen');
      speakFeedback('Opened details screen');
      return true;
    }
    if (lower.includes('back') || lower.includes('home') || lower.includes('go home')) {
      setResponsiveScreen('home');
      setVoiceStatus('Navigated to Home Screen');
      speakFeedback('Navigated back to home screen');
      return true;
    }
    if (lower.includes('step') || lower.includes('steps')) {
      setPulseSteps(s => s + 500);
      setVoiceStatus('Added 500 Steps');
      speakFeedback('Logged 500 steps');
      return true;
    }
    if (lower.includes('water') || lower.includes('drink')) {
      setPulseWater(w => Number((w + 0.25).toFixed(2)));
      setVoiceStatus('Added 250ml Water');
      speakFeedback('Logged 250 milliliters of water');
      return true;
    }
    if (lower.includes('balance') || lower.includes('hide balance') || lower.includes('show balance')) {
      setCardHidden(h => !h);
      setVoiceStatus('Toggled Balance Visibility');
      speakFeedback('Card balance toggled');
      return true;
    }

    setVoiceStatus(`Voice Heard: "${commandText}"`);
    return false;
  };

  // Speech Recognition Hook Initialization
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsVoiceListening(true);
        setVoiceStatus('Voice Activation Active: Listening for commands...');
      };

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          executeVoiceCommand(finalTranscript);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition status:', event.error);
        if (event.error === 'not-allowed') {
          setVoiceStatus('Mic access blocked. Click quick voice pills to test commands!');
        } else {
          setVoiceStatus(`Voice status: ${event.error}`);
        }
        setIsVoiceListening(false);
      };

      recognition.onend = () => {
        if (isVoiceListening) {
          try {
            recognition.start();
          } catch (e) {
            setIsVoiceListening(false);
          }
        }
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleVoiceListening = () => {
    if (isVoiceListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      setIsVoiceListening(false);
      setVoiceStatus('Voice Activation Paused');
      speakFeedback('Voice activation paused');
    } else {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
          setIsVoiceListening(true);
          speakFeedback('Voice activation listening');
        } catch (e) {
          setIsVoiceListening(true);
          setVoiceStatus('Voice Activation Active (Simulated mode)');
          speakFeedback('Voice activation mode ready');
        }
      } else {
        setIsVoiceListening(true);
        setVoiceStatus('Voice Activation Mode Active (Click quick command pills)');
        speakFeedback('Voice activation mode ready');
      }
    }
  };

  // Render simulated device content
  const renderAppContent = (currentPlatform: 'ios' | 'android') => {
    const isCupertino = currentPlatform === 'ios';

    if (template.id === 'responsive_catalog') {
      const selectedItem = CATALOG_ITEMS.find(i => i.id === selectedCatalogId) || CATALOG_ITEMS[0];
      const isTabletOrLandscape = formFactor === 'tablet' || orientation === 'landscape';

      return (
        <div className={`h-full flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
          {/* Top Navigation Bar */}
          <div className={`px-3 py-2 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
            <div className="flex items-center gap-2">
              {(!isTabletOrLandscape && responsiveScreen === 'details') ? (
                <button
                  onClick={() => setResponsiveScreen('home')}
                  className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
                    isCupertino ? 'text-sky-500 hover:bg-sky-500/10' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Home</span>
                </button>
              ) : (
                <div className="w-6 h-6 rounded-md bg-[#02569B] text-white flex items-center justify-center font-bold text-xs">
                  F
                </div>
              )}
              <div>
                <h3 className="font-bold text-xs tracking-tight">
                  {!isTabletOrLandscape && responsiveScreen === 'details' ? selectedItem.title : 'Flutter Responsive Catalog'}
                </h3>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  {formFactor.toUpperCase()} • {orientation.toUpperCase()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <span className={`text-[9px] px-2 py-0.5 rounded-md font-mono uppercase font-bold ${
                isCupertino ? 'bg-sky-500/10 text-sky-500 border border-sky-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
              }`}>
                {isCupertino ? 'Cupertino' : 'Material 3'}
              </span>
            </div>
          </div>

          {/* Form Factor & Orientation Simulator Bar */}
          <div className={`px-3 py-1.5 border-b flex items-center justify-between text-[11px] font-medium ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
          }`}>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500 font-sans">Layout:</span>
              <button
                onClick={() => setFormFactor('phone')}
                className={`px-2 py-0.5 rounded ${formFactor === 'phone' ? 'bg-[#02569B] text-white font-bold' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}`}
              >
                Phone
              </button>
              <button
                onClick={() => setFormFactor('tablet')}
                className={`px-2 py-0.5 rounded ${formFactor === 'tablet' ? 'bg-[#02569B] text-white font-bold' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}`}
              >
                Tablet
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setOrientation(o => o === 'portrait' ? 'landscape' : 'portrait')}
                className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-semibold flex items-center gap-1"
                title="Rotate device orientation"
              >
                <RotateCw className="w-3 h-3 text-[#02569B]" />
                <span className="capitalize">{orientation}</span>
              </button>
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 overflow-hidden">
            {isTabletOrLandscape ? (
              /* Tablet or Landscape Master-Detail Split Pane */
              <div className="h-full flex">
                {/* Left Master List */}
                <div className={`w-1/2 border-r overflow-y-auto p-3 space-y-2 ${isDarkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'}`}>
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Catalog List ({CATALOG_ITEMS.length})</div>
                  {CATALOG_ITEMS.map((item, idx) => {
                    const isSelected = item.id === selectedCatalogId;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedCatalogId(item.id)}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#02569B]/10 border-[#02569B] text-[#02569B] font-bold shadow-sm'
                            : isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700' : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <span className="truncate pr-1">0{idx + 1}. {item.title}</span>
                          <span className="text-[10px] text-[#02569B] font-bold">${item.price}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-normal mt-0.5">{item.category}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Right Detail Pane */}
                <div className="w-1/2 overflow-y-auto p-4 space-y-3">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#02569B] to-indigo-900 text-white space-y-1">
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/20 font-bold tracking-wide uppercase">{selectedItem.badgeText}</span>
                    <h4 className="text-sm font-bold mt-1">{selectedItem.title}</h4>
                    <p className="text-[11px] text-sky-200">{selectedItem.category}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{selectedItem.rating} / 5.0</span>
                    </div>
                    <div className="text-sm font-bold text-[#02569B]">${selectedItem.price}</div>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold mb-1">Overview</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{selectedItem.description}</p>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold mb-1">Highlights</h5>
                    <div className="space-y-1">
                      {selectedItem.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[10px] text-slate-700 dark:text-slate-300 font-medium">
                          <CheckCircle2 className="w-3 h-3 text-[#02569B] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Phone Portrait 2-Screen Flow */
              <div className="h-full overflow-y-auto p-3 space-y-3">
                {responsiveScreen === 'home' ? (
                  <>
                    {/* Navigation test banner */}
                    <div className="p-3 rounded-xl bg-[#02569B]/10 border border-[#02569B]/20 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#02569B]">2-Screen Router Active</span>
                        <span className="text-[10px] font-mono text-slate-500">{isCupertino ? 'CupertinoPageRoute' : 'MaterialPageRoute'}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">
                        Home Screen is active. Tap any item below or the button to navigate to Details Screen.
                      </p>
                      <button
                        onClick={() => {
                          setSelectedCatalogId('item_1');
                          setResponsiveScreen('details');
                        }}
                        className="w-full py-2 bg-[#02569B] hover:bg-[#014378] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm"
                      >
                        <span>Navigate to Details Screen</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Catalog Items List */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Catalog Items List</div>
                      {CATALOG_ITEMS.map((item, idx) => (
                        <div
                          key={item.id}
                          onClick={() => {
                            setSelectedCatalogId(item.id);
                            setResponsiveScreen('details');
                          }}
                          className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all hover:border-[#02569B] ${
                            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-lg bg-[#02569B]/10 text-[#02569B] font-bold text-xs flex items-center justify-center">
                              0{idx + 1}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{item.title}</div>
                              <div className="text-[10px] text-slate-500">{item.category} • ★ {item.rating}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-xs font-bold text-[#02569B]">${item.price}</span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  /* Details Screen view */
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-[#02569B] via-sky-800 to-indigo-900 text-white space-y-2">
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/20 font-bold uppercase tracking-wide">{selectedItem.badgeText}</span>
                      <h3 className="text-lg font-bold">{selectedItem.title}</h3>
                      <p className="text-xs text-sky-200">{selectedItem.category}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
                        <Star className="w-4 h-4 fill-amber-500" />
                        <span>{selectedItem.rating} / 5.0 Rating</span>
                      </div>
                      <div className="text-xl font-bold text-[#02569B]">${selectedItem.price}</div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xs font-bold">Overview</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{selectedItem.description}</p>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold">Key Highlights</h4>
                      {selectedItem.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#02569B] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Back to Home Button */}
                    <div className="pt-2">
                      <button
                        onClick={() => setResponsiveScreen('home')}
                        className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                          isCupertino
                            ? 'bg-sky-500 text-white shadow-sm hover:bg-sky-600'
                            : 'bg-[#02569B] text-white shadow-md hover:bg-[#014378]'
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Back to Home Screen</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (template.id === 'pulsefit') {
      return (
        <div className={`h-full flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
          {/* Mobile Top Header */}
          <div className={`px-4 pt-3 pb-2 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-emerald-500 text-white">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm tracking-tight">PulseFit</span>
            </div>
            <div className="flex items-center gap-1">
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold ${
                isCupertino ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
              }`}>
                {isCupertino ? 'Cupertino' : 'Material 3'}
              </span>
            </div>
          </div>

          {/* Screen Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeTab === 'home' && (
              <>
                {/* Hero Summary Card */}
                <div className="relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-emerald-100 uppercase tracking-wider">Daily Activity</p>
                      <h3 className="text-2xl font-bold mt-1">84% Goal Hit</h3>
                      <p className="text-xs text-emerald-100/90 mt-0.5">{pulseSteps.toLocaleString()} / 10,000 steps</p>
                    </div>
                    {/* Ring progress simulation */}
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="26" stroke="rgba(255,255,255,0.2)" strokeWidth="6" fill="transparent" />
                        <circle cx="32" cy="32" r="26" stroke="white" strokeWidth="6" strokeDasharray="163" strokeDashoffset={163 * (1 - pulseSteps / 10000)} strokeLinecap="round" fill="transparent" className="transition-all duration-500" />
                      </svg>
                      <Flame className="w-5 h-5 absolute text-white" />
                    </div>
                  </div>
                </div>

                {/* 2x2 Grid Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className={`p-3.5 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-500 font-medium">Steps</span>
                      <Flame className="w-4 h-4 text-orange-500" />
                    </div>
                    <div className="text-lg font-bold">{pulseSteps.toLocaleString()}</div>
                    <div className="text-[11px] text-emerald-500 font-medium mt-0.5">+500 steps logged</div>
                  </div>

                  <div className={`p-3.5 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-500 font-medium">Active Kcal</span>
                      <Zap className="w-4 h-4 text-red-500" />
                    </div>
                    <div className="text-lg font-bold">{(pulseSteps * 0.04).toFixed(0)} kcal</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Target: 600 kcal</div>
                  </div>

                  <div className={`p-3.5 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-500 font-medium">Hydration</span>
                      <Droplet className="w-4 h-4 text-cyan-500" />
                    </div>
                    <div className="text-lg font-bold">{pulseWater.toFixed(1)} L</div>
                    <div className="text-[11px] text-cyan-500 font-medium mt-0.5">Target: 3.0 L</div>
                  </div>

                  <div className={`p-3.5 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-500 font-medium">Heart Rate</span>
                      <Heart className="w-4 h-4 text-rose-500" />
                    </div>
                    <div className="text-lg font-bold">72 BPM</div>
                    <div className="text-[11px] text-emerald-500 font-medium mt-0.5">Resting Normal</div>
                  </div>
                </div>

                {/* Interactive Log Action Buttons */}
                <div className="space-y-2 pt-1">
                  <button
                    onClick={() => setPulseSteps(s => s + 500)}
                    className={`w-full py-2.5 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition-transform active:scale-[0.98] ${
                      isCupertino
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'bg-emerald-600 text-white shadow-md'
                    }`}
                  >
                    <Plus className="w-4 h-4" /> Log 500 Walk Steps
                  </button>

                  <button
                    onClick={() => setPulseWater(w => Number((w + 0.25).toFixed(2)))}
                    className={`w-full py-2 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-2 border transition-colors ${
                      isDarkMode ? 'border-slate-800 hover:bg-slate-900' : 'border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Droplet className="w-3.5 h-3.5 text-cyan-500" /> Add 250ml Water
                  </button>
                </div>
              </>
            )}

            {activeTab === 'stats' && (
              <div className="space-y-4">
                <h4 className="font-bold text-sm">Weekly Steps Breakdown</h4>
                <div className="space-y-2">
                  {[
                    { day: 'Mon', steps: 9200, pct: 92 },
                    { day: 'Tue', steps: 10400, pct: 100 },
                    { day: 'Wed', steps: 8420, pct: 84 },
                    { day: 'Thu', steps: 6100, pct: 61 },
                    { day: 'Fri', steps: 11200, pct: 100 },
                  ].map(item => (
                    <div key={item.day} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span>{item.day}</span>
                        <span>{item.steps.toLocaleString()} steps</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-3 text-center pt-2">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto text-xl font-bold">
                  JS
                </div>
                <div>
                  <h4 className="font-bold text-sm">John Smith</h4>
                  <p className="text-xs text-slate-500">PulseFit Pro Member</p>
                </div>
                <div className={`p-3 rounded-xl text-left space-y-2 text-xs border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Platform Adapter</span>
                    <span className="font-semibold">{isCupertino ? 'Cupertino (iOS)' : 'Material 3 (Android)'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Dart Framework</span>
                    <span className="font-semibold">v3.22.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Sync Status</span>
                    <span className="text-emerald-500 font-semibold">Active</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Tab Bar (iOS Cupertino vs Android NavigationBar) */}
          <div className={`px-4 py-2 flex items-center justify-around border-t ${
            isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'
          }`}>
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${
                activeTab === 'home' ? 'text-emerald-500' : 'text-slate-400'
              }`}
            >
              <Activity className="w-4 h-4" /> Activity
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${
                activeTab === 'stats' ? 'text-emerald-500' : 'text-slate-400'
              }`}
            >
              <Flame className="w-4 h-4" /> Analytics
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${
                activeTab === 'profile' ? 'text-emerald-500' : 'text-slate-400'
              }`}
            >
              <Shield className="w-4 h-4" /> Profile
            </button>
          </div>
        </div>
      );
    }

    if (template.id === 'zenithpay') {
      return (
        <div className={`h-full flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
          <div className={`px-4 pt-3 pb-2 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-indigo-500" />
              <span className="font-bold text-sm">Zenith Wallet</span>
            </div>
            <button onClick={() => setCardHidden(!cardHidden)} className="text-slate-400 hover:text-slate-600">
              {cardHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Credit Card */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white shadow-xl shadow-indigo-500/20 space-y-4">
              <div className="flex justify-between items-center text-xs tracking-widest text-indigo-200 font-mono">
                <span>ZENITH BLACK</span>
                <Wifi className="w-4 h-4 rotate-90" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-indigo-200 uppercase font-medium">Total Balance</span>
                <div className="text-2xl font-bold tracking-tight">
                  {cardHidden ? '••••••••' : `$${cardBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                </div>
              </div>
              <div className="flex justify-between text-xs font-mono text-indigo-100/90 pt-2">
                <span>•••• •••• •••• 8842</span>
                <span>08/28</span>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-4 gap-2 text-center text-xs font-medium">
              {[
                { label: 'Send', icon: Send, color: 'bg-indigo-500/10 text-indigo-500', action: () => setCardBalance(b => b - 150) },
                { label: 'Top Up', icon: Plus, color: 'bg-emerald-500/10 text-emerald-500', action: () => setCardBalance(b => b + 500) },
                { label: 'Lock', icon: Lock, color: 'bg-amber-500/10 text-amber-500', action: () => setCardHidden(!cardHidden) },
                { label: 'Cards', icon: Layers, color: 'bg-purple-500/10 text-purple-500', action: () => {} },
              ].map(btn => (
                <button
                  key={btn.label}
                  onClick={btn.action}
                  className={`p-2.5 rounded-xl flex flex-col items-center gap-1.5 border border-slate-200/50 dark:border-slate-800 transition-transform active:scale-95`}
                >
                  <div className={`p-2 rounded-lg ${btn.color}`}>
                    <btn.icon className="w-4 h-4" />
                  </div>
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>

            {/* Transactions List */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent Activity</h4>
              {[
                { title: 'Apple Store', desc: 'iPhone 16 Pro', amount: -999.00, color: 'text-slate-900 dark:text-white' },
                { title: 'Coffee House', desc: 'Latte & Muffin', amount: -12.50, color: 'text-slate-900 dark:text-white' },
                { title: 'Salary Deposit', desc: 'Global Tech Ltd.', amount: 4850.00, color: 'text-emerald-500' },
              ].map((tx, idx) => (
                <div key={idx} className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                  <div>
                    <div className="font-semibold">{tx.title}</div>
                    <div className="text-[11px] text-slate-400">{tx.desc}</div>
                  </div>
                  <div className={`font-bold ${tx.amount > 0 ? 'text-emerald-500' : 'text-slate-900 dark:text-slate-100'}`}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Default: Nova AI
    return (
      <div className={`h-full flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-900 text-slate-100'}`}>
        <div className="px-4 py-3 flex items-center justify-between border-b border-slate-800 bg-slate-900">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-md bg-purple-500 text-white">
              <Bot className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm">Nova AI Assistant</span>
          </div>
          <Sparkles className="w-4 h-4 text-purple-400" />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
          {chatMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-purple-600 text-white rounded-tr-none'
                  : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700'
              }`}>
                <p className="leading-relaxed">{msg.text}</p>
                <span className="text-[9px] text-slate-400 mt-1 block text-right">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-slate-800 bg-slate-900 flex gap-2 items-center">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type Dart / Flutter query or use mic..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
          <button
            onClick={() => {
              if (chatInput.trim()) {
                handleSendMessage();
              } else {
                toggleVoiceListening();
              }
            }}
            className={`p-2 rounded-xl transition-colors ${
              isVoiceListening ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-800 hover:bg-slate-700 text-purple-400'
            }`}
            title="Voice dictate into chat"
          >
            <Mic className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleSendMessage()}
            className="p-2 bg-purple-600 text-white rounded-xl hover:bg-purple-500 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  // Device Frame Wrappers (iPhone 16 Pro vs Pixel 9 Pro)
  const renderSingleDevice = (deviceType: 'ios' | 'android') => {
    const isIOS = deviceType === 'ios';

    return (
      <div className="flex flex-col items-center">
        {/* Device Name Badge */}
        <div className="mb-2 flex items-center gap-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
            isIOS ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
          }`}>
            <Smartphone className="w-3.5 h-3.5" />
            {isIOS ? 'Apple iPhone 16 Pro (iOS Cupertino)' : 'Google Pixel 9 Pro (Android Material 3)'}
          </span>
          {isVoiceListening && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 font-bold flex items-center gap-1 animate-pulse">
              <Mic className="w-3 h-3 text-red-400" /> Voice Active
            </span>
          )}
        </div>

        {/* Outer Phone Shell */}
        <div className={`relative transition-all duration-300 ${
          showFrame
            ? isIOS
              ? 'w-[320px] h-[640px] bg-slate-900 rounded-[48px] p-3 shadow-2xl ring-1 ring-slate-700/50 border-4 border-slate-800'
              : 'w-[320px] h-[640px] bg-slate-950 rounded-[38px] p-3 shadow-2xl ring-1 ring-slate-800 border-4 border-slate-900'
            : 'w-[320px] h-[640px] rounded-2xl overflow-hidden border border-slate-700 shadow-xl'
        }`}>
          {/* Dynamic Island / Notch / Camera */}
          {showFrame && (
            <>
              {isIOS ? (
                // iPhone 16 Pro Dynamic Island
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-30 flex items-center justify-between px-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
                  <div className="w-2 h-2 rounded-full bg-blue-900/40" />
                </div>
              ) : (
                // Pixel 9 Pro Camera Hole
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-black rounded-full z-30 ring-1 ring-slate-800" />
              )}
            </>
          )}

          {/* Status Bar */}
          <div className="absolute top-3 left-6 right-6 h-5 flex items-center justify-between text-[10px] font-medium text-slate-400 z-20 px-2 pointer-events-none">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Inner Display Screen */}
          <div className={`w-full h-full rounded-[32px] overflow-hidden relative pt-6 ${
            isDarkMode ? 'bg-slate-950' : 'bg-slate-100'
          }`}>
            {bgAppMinimized ? (
              /* Minimized Android/iOS Home Screen with Background Service active */
              <div className="h-full bg-gradient-to-b from-indigo-900 via-slate-900 to-black text-white p-4 flex flex-col justify-between relative">
                <div className="space-y-4 pt-4">
                  <div className="text-center">
                    <div className="text-3xl font-light font-mono">09:41</div>
                    <div className="text-[10px] text-indigo-300">Tuesday, August 4</div>
                  </div>

                  {/* App Grid */}
                  <div className="grid grid-cols-4 gap-3 pt-4 text-center">
                    <button
                      onClick={() => {
                        setBgAppMinimized(false);
                        logAccessibilityEvent('APP_RESUMED', 'App restored from background to foreground');
                        speakFeedback('Restored Flutter application to foreground', true);
                      }}
                      className="flex flex-col items-center gap-1 group"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#02569B] to-sky-400 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform ring-2 ring-sky-300/50">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] text-white font-medium truncate w-full">Flutter App</span>
                    </button>

                    <div className="flex flex-col items-center gap-1 opacity-60">
                      <div className="w-11 h-11 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400">
                        <Radio className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] text-slate-300 truncate w-full">Accessibility</span>
                    </div>

                    <div className="flex flex-col items-center gap-1 opacity-60">
                      <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                        <Volume2 className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] text-slate-300 truncate w-full">TalkBack</span>
                    </div>

                    <div className="flex flex-col items-center gap-1 opacity-60">
                      <div className="w-11 h-11 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                        <Bot className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] text-slate-300 truncate w-full">Voice Rules</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/90 backdrop-blur border border-indigo-500/30 rounded-2xl text-center space-y-1">
                  <div className="text-[11px] font-bold text-indigo-300 flex items-center justify-center gap-1">
                    <Radio className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                    Accessibility Service Active in Background
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Listening for voice triggers like "Open YouTube", "TalkBack", "Dark Mode"
                  </p>
                  <button
                    onClick={() => {
                      setBgAppMinimized(false);
                      logAccessibilityEvent('APP_RESUMED', 'Restored app from home screen');
                    }}
                    className="mt-1 px-3 py-1 bg-sky-500 hover:bg-sky-400 text-white rounded-lg text-[10px] font-bold"
                  >
                    Tap to Resume App
                  </button>
                </div>
              </div>
            ) : (
              renderAppContent(deviceType)
            )}

            {/* Persistent Floating Accessibility Overlay Badge */}
            {bgAccessibilityServiceActive && (
              <div className="absolute bottom-10 right-3 z-40 flex flex-col items-end gap-1 pointer-events-auto">
                <button
                  onClick={() => {
                    toggleVoiceListening();
                    logAccessibilityEvent('FLOATING_OVERLAY_CLICK', 'Toggled voice recognition from overlay button');
                  }}
                  className={`p-2.5 rounded-full shadow-2xl flex items-center justify-center transition-all ring-2 ring-white/20 active:scale-90 ${
                    isVoiceListening
                      ? 'bg-red-600 text-white animate-bounce ring-red-400'
                      : talkBackEnabled
                      ? 'bg-amber-500 text-slate-950 ring-amber-300 animate-pulse'
                      : 'bg-purple-600 text-white hover:bg-purple-500'
                  }`}
                  title="Floating Accessibility Assistant Overlay"
                >
                  <Mic className="w-4 h-4" />
                </button>
                <div className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-black/80 text-white backdrop-blur border border-white/20 font-mono">
                  ACCESSIBILITY OVERLAY
                </div>
              </div>
            )}
          </div>

          {/* iOS Bottom Home Bar / Android Navigation Pill */}
          {showFrame && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
              {isIOS ? (
                <div className="w-32 h-1 bg-slate-400/80 rounded-full" />
              ) : (
                <div className="w-20 h-1 bg-slate-500/80 rounded-full" />
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Voice Activation Master Control Header */}
      <div className={`p-4 rounded-2xl border transition-all ${
        isVoiceListening
          ? 'bg-gradient-to-r from-red-950/40 via-purple-950/40 to-slate-900 border-red-500/40 ring-1 ring-red-500/30'
          : 'bg-white dark:bg-[#1E293B] border-slate-200 dark:border-slate-700/80 shadow-sm'
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Mic Button & Voice Status */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleVoiceListening}
              className={`relative p-3 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md ${
                isVoiceListening
                  ? 'bg-red-600 hover:bg-red-700 text-white ring-4 ring-red-500/30 scale-105'
                  : 'bg-[#02569B] hover:bg-[#014378] text-white'
              }`}
            >
              {isVoiceListening ? (
                <>
                  <Mic className="w-4 h-4 animate-bounce text-white" />
                  <span>Voice Active</span>
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                </>
              ) : (
                <>
                  <MicOff className="w-4 h-4 text-sky-200" />
                  <span>Enable Voice Activation</span>
                </>
              )}
            </button>

            {/* Audio Wave Visualizer when Active */}
            {isVoiceListening && (
              <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-red-500/10 rounded-lg border border-red-500/20">
                <div className="w-1 h-4 bg-red-500 rounded-full animate-pulse" />
                <div className="w-1 h-6 bg-red-400 rounded-full animate-bounce" />
                <div className="w-1 h-3 bg-red-500 rounded-full animate-pulse" />
                <div className="w-1 h-5 bg-red-400 rounded-full animate-bounce" />
                <div className="w-1 h-2 bg-red-500 rounded-full animate-pulse" />
              </div>
            )}

            {/* Voice Status & Live Speech Transcript */}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                  <Radio className={`w-3.5 h-3.5 ${isVoiceListening ? 'text-red-500 animate-pulse' : 'text-slate-400'}`} />
                  Voice Control Engine
                </span>
                {voiceTranscript && (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-300 font-mono truncate max-w-[180px]">
                    "{voiceTranscript}"
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {voiceStatus}
              </p>
            </div>
          </div>

          {/* Voice Helpers, TalkBack Toggle & Speech Synthesis Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Background App Minimize Test Button */}
            <button
              onClick={() => {
                const next = !bgAppMinimized;
                setBgAppMinimized(next);
                logAccessibilityEvent('ACCESSIBILITY_BG_SERVICE', next ? 'App sent to background - Accessibility service holding wake lock' : 'App brought to foreground');
                speakFeedback(next ? 'App minimized to background. Voice commands remain active.' : 'App restored to foreground', true);
              }}
              className={`p-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                bgAppMinimized
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg ring-2 ring-indigo-400/40 animate-pulse'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title="Test background voice command processing when app is minimized"
            >
              <Radio className={`w-3.5 h-3.5 ${bgAppMinimized ? 'text-white' : 'text-indigo-400'}`} />
              <span>{bgAppMinimized ? 'In Background Mode' : 'Minimize to BG'}</span>
            </button>

            {/* TalkBack Accessibility Toggle */}
            <button
              onClick={() => {
                const next = !talkBackEnabled;
                setTalkBackEnabled(next);
                logAccessibilityEvent('TALKBACK_TOGGLE', next ? 'TalkBack service activated' : 'TalkBack service suspended');
                speakFeedback(`TalkBack screen reader ${next ? 'turned on' : 'turned off'}`, true);
              }}
              className={`p-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                talkBackEnabled
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400 ring-2 ring-amber-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
              title="Toggle TalkBack Accessibility Screen Reader"
            >
              <Volume2 className={`w-3.5 h-3.5 ${talkBackEnabled ? 'text-amber-500 animate-pulse' : 'text-slate-400'}`} />
              <span>TalkBack {talkBackEnabled ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setVoiceFeedbackSpeech(!voiceFeedbackSpeech)}
              className={`p-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                voiceFeedbackSpeech
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
              }`}
              title="Toggle Spoken Audio Responses"
            >
              {voiceFeedbackSpeech ? <Volume2 className="w-3.5 h-3.5 text-emerald-500" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
              <span className="hidden sm:inline">{voiceFeedbackSpeech ? 'Voice Feedback ON' : 'Audio Muted'}</span>
            </button>

            <button
              onClick={() => setShowCustomCommandModal(true)}
              className="p-2 px-3 rounded-xl bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/40 border border-purple-200 dark:border-purple-800/60 text-purple-700 dark:text-purple-300 text-xs font-semibold flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-500" />
              <span>Custom Voice Rules ({customCommands.length})</span>
            </button>

            <button
              onClick={() => setShowVoiceHelp(true)}
              className="p-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5"
            >
              <Command className="w-3.5 h-3.5 text-indigo-500" />
              <span>Voice Commands Guide</span>
            </button>
          </div>
        </div>

        {/* TalkBack Accessibility Active Live Banner */}
        {talkBackEnabled && (
          <div className="mt-3 p-2.5 px-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between text-xs text-amber-700 dark:text-amber-300 animate-fade-in">
            <div className="flex items-center gap-2 min-w-0">
              <Volume2 className="w-4 h-4 text-amber-500 shrink-0 animate-bounce" />
              <span className="font-bold text-[11px] uppercase tracking-wider text-amber-500 shrink-0">TalkBack Active:</span>
              <span className="font-mono text-xs truncate">"{talkBackAnnouncement}"</span>
            </div>
            <button
              onClick={() => speakFeedback(talkBackAnnouncement, true)}
              className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-600 dark:text-amber-300 text-[10px] font-bold shrink-0"
            >
              Re-read
            </button>
          </div>
        )}

        {/* Quick Voice Command Pills */}
        <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[11px] font-medium text-slate-600 dark:text-slate-400">
          <span className="text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[10px] shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" /> Quick Voice Trigger:
          </span>
          {[
            { label: 'Say "Open YouTube"', cmd: 'open youtube' },
            { label: 'Say "Open Google"', cmd: 'open google' },
            { label: 'Say "Open GitHub"', cmd: 'open github' },
            { label: 'Say "TalkBack"', cmd: 'talkback' },
            { label: 'Say "iOS"', cmd: 'ios' },
            { label: 'Say "Android"', cmd: 'android' },
            { label: 'Say "Dual View"', cmd: 'dual' },
            { label: 'Say "Dark Mode"', cmd: 'dark mode' },
            { label: 'Say "Hot Reload"', cmd: 'hot reload' },
            { label: 'Say "Open Details"', cmd: 'open details' },
            { label: 'Say "Tablet View"', cmd: 'tablet' },
            { label: 'Say "Add Steps"', cmd: 'steps' },
            { label: 'Say "Drink Water"', cmd: 'water' },
            { label: 'Say "Hide Balance"', cmd: 'balance' },
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => executeVoiceCommand(item.cmd)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900/80 hover:bg-[#02569B] hover:text-white dark:hover:bg-[#02569B] border border-slate-200 dark:border-slate-800 shrink-0 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simulator Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm">
        {/* Platform Selector Buttons */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => onPlatformChange('ios')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              platform === 'ios'
                ? 'bg-[#02569B] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> iOS (Cupertino)
          </button>
          <button
            onClick={() => onPlatformChange('android')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              platform === 'android'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> Android (Material 3)
          </button>
          <button
            onClick={() => onPlatformChange('dual')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              platform === 'dual'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Dual View
          </button>
        </div>

        {/* Display Toggles */}
        <div className="flex items-center gap-2">
          {/* Frame Toggle */}
          <button
            onClick={() => setShowFrame(!showFrame)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs flex items-center gap-1.5 border border-slate-200 dark:border-slate-700/50 font-medium"
            title="Toggle Device Hardware Shell"
          >
            <Smartphone className="w-3.5 h-3.5 text-blue-500" />
            <span className="hidden sm:inline">{showFrame ? 'Frame On' : 'Frameless'}</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs flex items-center gap-1.5 border border-slate-200 dark:border-slate-700/50 font-medium"
            title="Toggle Simulated App Dark Theme"
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-indigo-500" />}
            <span className="hidden sm:inline">{isDarkMode ? 'Dark' : 'Light'}</span>
          </button>

          {/* Hot Reload Simulation */}
          <button
            onClick={triggerHotReload}
            disabled={reloading}
            className="p-2 px-3 rounded-xl bg-purple-50 dark:bg-purple-600/20 hover:bg-purple-100 dark:hover:bg-purple-600/30 border border-purple-200 dark:border-purple-500/30 text-purple-700 dark:text-purple-300 text-xs flex items-center gap-1.5 font-semibold transition-all"
          >
            <RotateCw className={`w-3.5 h-3.5 text-purple-600 dark:text-purple-400 ${reloading ? 'animate-spin' : ''}`} />
            <span>Hot Reload</span>
          </button>
        </div>
      </div>

      {/* Hot Reload Notice */}
      {reloadedNotice && (
        <div className="p-2 px-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>⚡ Flutter Hot Reloaded in 180ms on iOS & Android targets!</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400/70">lib/main.dart updated</span>
        </div>
      )}

      {/* Simulator Display Workspace */}
      <div className="p-6 bg-slate-900/40 rounded-3xl border border-slate-800/80 flex items-center justify-center min-h-[680px]">
        {platform === 'dual' ? (
          <div className="flex flex-wrap items-center justify-center gap-8">
            {renderSingleDevice('ios')}
            {renderSingleDevice('android')}
          </div>
        ) : (
          renderSingleDevice(platform === 'ios' ? 'ios' : 'android')
        )}
      </div>

      {/* Accessibility Service Diagnostics & Real-Time Log Inspector */}
      <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Android AccessibilityService & Background Voice Diagnostics</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
              BIND_ACCESSIBILITY_SERVICE: ACTIVE
            </span>
          </div>
          <button
            onClick={() => setAccessibilityLogs([])}
            className="text-[10px] text-slate-400 hover:text-slate-200 flex items-center gap-1 self-start sm:self-auto"
          >
            <Trash2 className="w-3 h-3" /> Clear Log
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Service Manifest</span>
            <div className="font-mono text-[11px] text-sky-400">com.example.AccessibilityBackgroundService</div>
            <p className="text-[10px] text-slate-400">Listening to AccessibilityEvent window & text updates.</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Background Wake Lock</span>
            <div className="font-mono text-[11px] text-emerald-400">PARTIAL_WAKE_LOCK (Granted)</div>
            <p className="text-[10px] text-slate-400">Allows continuous speech recognition when screen is off/minimized.</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">TalkBack Engine</span>
            <div className="font-mono text-[11px] text-amber-400">{talkBackEnabled ? 'TalkBack Screen Reader Active' : 'Suspended'}</div>
            <p className="text-[10px] text-slate-400">Spoken accessibility node descriptions on hover/focus.</p>
          </div>
        </div>

        {/* Real-time Log Stream */}
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] max-h-[140px] overflow-y-auto space-y-1">
          {accessibilityLogs.length === 0 ? (
            <div className="text-slate-500 italic text-center py-2">No accessibility events logged yet. Try speaking or clicking voice trigger pills!</div>
          ) : (
            accessibilityLogs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-2 leading-relaxed">
                <span className="text-slate-500 shrink-0">[{log.time}]</span>
                <span className={`font-bold shrink-0 ${
                  log.type === 'TTS_SPOKEN' ? 'text-amber-400' :
                  log.type === 'APP_RESUMED' ? 'text-sky-400' :
                  log.type === 'ACCESSIBILITY_BG_SERVICE' ? 'text-indigo-400' : 'text-purple-400'
                }`}>
                  {log.type}:
                </span>
                <span className="text-slate-300 truncate">{log.details}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Voice Commands Guide Modal */}
      {showVoiceHelp && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-2xl max-w-lg w-full p-5 space-y-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/80 pb-3">
              <div className="flex items-center gap-2 text-[#02569B] dark:text-sky-400 font-bold text-base">
                <Mic className="w-5 h-5 text-red-500" />
                <span>Voice Activation Commands</span>
              </div>
              <button
                onClick={() => setShowVoiceHelp(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              Speak any of the following natural voice trigger phrases into your microphone when Voice Activation is turned ON:
            </p>

            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-[#02569B] dark:text-sky-300 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5" /> Platform & View Control
                </div>
                <div className="text-slate-600 dark:text-slate-400 space-y-0.5 font-mono text-[11px]">
                  <div>• "iOS" / "Apple" / "Cupertino" → Switch to iOS preview</div>
                  <div>• "Android" / "Pixel" / "Material" → Switch to Android preview</div>
                  <div>• "Dual View" / "Both" → Show side-by-side targets</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-[#02569B] dark:text-sky-300 flex items-center gap-1.5">
                  <Moon className="w-3.5 h-3.5 text-amber-400" /> Themes & Simulator Shell
                </div>
                <div className="text-slate-600 dark:text-slate-400 space-y-0.5 font-mono text-[11px]">
                  <div>• "Dark Mode" / "Night" → Enable dark mode</div>
                  <div>• "Light Mode" / "Day" → Enable light mode</div>
                  <div>• "Hot Reload" → Execute stateful Dart hot reload</div>
                  <div>• "Frame" → Toggle device hardware frame</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-[#02569B] dark:text-sky-300 flex items-center gap-1.5">
                  <Tablet className="w-3.5 h-3.5" /> Navigation & Responsive Layout
                </div>
                <div className="text-slate-600 dark:text-slate-400 space-y-0.5 font-mono text-[11px]">
                  <div>• "Open Details" / "Show Details" → Navigate 2-screen router</div>
                  <div>• "Go Home" / "Back" → Pop screen route to Home</div>
                  <div>• "Tablet View" → Master-Detail split pane mode</div>
                  <div>• "Phone View" → Single pane mobile layout</div>
                  <div>• "Rotate Screen" → Switch landscape / portrait</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-[#02569B] dark:text-sky-300 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" /> App Template Actions
                </div>
                <div className="text-slate-600 dark:text-slate-400 space-y-0.5 font-mono text-[11px]">
                  <div>• "Add Steps" → Log +500 steps in PulseFit</div>
                  <div>• "Drink Water" → Log +250ml water</div>
                  <div>• "Hide Balance" → Toggle account privacy</div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowVoiceHelp(false)}
                className="px-4 py-2 bg-[#02569B] hover:bg-[#014378] text-white rounded-xl text-xs font-bold"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Voice Instructions Manager Modal */}
      {showCustomCommandModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-2xl max-w-lg w-full p-5 space-y-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/80 pb-3">
              <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold text-base">
                <Sparkles className="w-5 h-5 text-purple-500" />
                <span>Custom Voice Instructions Engine</span>
              </div>
              <button
                onClick={() => setShowCustomCommandModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              Create custom voice instruction shortcuts. Speak your custom phrase to open URLs, speak custom responses, or control Flutter app state!
            </p>

            {/* Create New Voice Instruction Form */}
            <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-3">
              <div className="text-xs font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-purple-500" />
                <span>Add Custom Voice Trigger</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">When I Say (Trigger Phrase)</label>
                  <input
                    type="text"
                    value={newTriggerPhrase}
                    onChange={(e) => setNewTriggerPhrase(e.target.value)}
                    placeholder='e.g., "open youtube", "say hello"'
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Action Type</label>
                  <select
                    value={newActionType}
                    onChange={(e) => setNewActionType(e.target.value as any)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-purple-500"
                  >
                    <option value="url">Open External Web Link (e.g. YouTube)</option>
                    <option value="speak">Speak Spoken Text Response</option>
                    <option value="chat">Send Question to Flutter AI Chat</option>
                    <option value="reload">Trigger Stateful Hot Reload</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Target Payload / Action Parameter</label>
                <input
                  type="text"
                  value={newPayload}
                  onChange={(e) => setNewPayload(e.target.value)}
                  placeholder={
                    newActionType === 'url' ? 'https://www.youtube.com/results?search_query=flutter' :
                    newActionType === 'speak' ? 'Welcome to Flutter voice control!' :
                    newActionType === 'chat' ? 'How do I use StreamBuilder in Flutter?' : 'Hot reload trigger'
                  }
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleAddCustomCommand}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Voice Rule
                </button>
              </div>
            </div>

            {/* Configured Rules List */}
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Active Voice Rules</span>
              {customCommands.map((rule, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-purple-600 dark:text-purple-300">"{rule.phrase}"</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">
                        {rule.actionType}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[280px]">
                      {rule.payload}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => executeVoiceCommand(rule.phrase)}
                      className="px-2 py-1 bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-300 rounded text-[10px] font-bold"
                    >
                      Test Rule
                    </button>
                    <button
                      onClick={() => setCustomCommands(prev => prev.filter((_, i) => i !== idx))}
                      className="p-1 text-red-400 hover:bg-red-500/10 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowCustomCommandModal(false)}
                className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
