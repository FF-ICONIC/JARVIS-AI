import React, { useState } from 'react';
import { Apple, Smartphone, Terminal, Shield, CheckCircle2, Layers, Cpu, ExternalLink } from 'lucide-react';

export const PlatformGuide: React.FC = () => {
  const [activeOS, setActiveOS] = useState<'ios' | 'android'>('ios');

  return (
    <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700/80 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#02569B] dark:text-sky-400" />
            Cross-Platform Mobile Setup Guide
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Step-by-step instructions to compile and deploy your Flutter Dart app on physical iOS and Android devices.
          </p>
        </div>

        {/* Platform OS Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveOS('ios')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
              activeOS === 'ios'
                ? 'bg-[#02569B] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Apple className="w-4 h-4" /> iOS Setup
          </button>
          <button
            onClick={() => setActiveOS('android')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
              activeOS === 'android'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-4 h-4" /> Android Setup
          </button>
        </div>
      </div>

      {activeOS === 'ios' ? (
        <div className="space-y-5 text-sm">
          {/* iOS Prerequisites */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 text-blue-300 space-y-2">
            <div className="font-semibold text-xs uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
              <Apple className="w-4 h-4" /> Prerequisites for iOS Development
            </div>
            <ul className="text-xs space-y-1 text-slate-300 list-disc list-inside">
              <li>macOS operating system (macOS Sonoma or Sequoia recommended)</li>
              <li>Xcode 15+ installed via Mac App Store</li>
              <li>CocoaPods package manager (`sudo gem install cocoapods`)</li>
              <li>Apple Developer Account (for App Store testing & TestFlight)</li>
            </ul>
          </div>

          {/* Terminal commands */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-purple-400" /> CLI Terminal Setup Commands
            </h4>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-purple-300 space-y-2">
              <p className="text-slate-500"># 1. Install dependencies</p>
              <p className="text-slate-200">flutter pub get</p>
              <p className="text-slate-500"># 2. Install CocoaPods for iOS native plugins</p>
              <p className="text-slate-200">cd ios && pod install && cd ..</p>
              <p className="text-slate-500"># 3. Open iOS Simulator</p>
              <p className="text-slate-200">open -a Simulator</p>
              <p className="text-slate-500"># 4. Run app on iOS Simulator or connected iPhone</p>
              <p className="text-slate-200">flutter run -d iphone</p>
            </div>
          </div>

          {/* iOS Info.plist permissions */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-amber-400" /> Key iOS Permissions (ios/Runner/Info.plist)
            </h4>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300">
              <p><span className="text-blue-400">&lt;key&gt;</span>NSHealthShareUsageDescription<span className="text-blue-400">&lt;/key&gt;</span></p>
              <p className="pl-4 text-emerald-400">&lt;string&gt;PulseFit uses health stats for daily activity.&lt;/string&gt;</p>
              <p><span className="text-blue-400">&lt;key&gt;</span>NSCameraUsageDescription<span className="text-blue-400">&lt;/key&gt;</span></p>
              <p className="pl-4 text-emerald-400">&lt;string&gt;Required for scanning QR code transfers.&lt;/string&gt;</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5 text-sm">
          {/* Android Prerequisites */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 text-emerald-300 space-y-2">
            <div className="font-semibold text-xs uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4" /> Prerequisites for Android Development
            </div>
            <ul className="text-xs space-y-1 text-slate-300 list-disc list-inside">
              <li>Windows, macOS, or Linux operating system</li>
              <li>Android Studio Jellyfish / Koala with Android SDK (API 34+)</li>
              <li>Java Development Kit (JDK 17)</li>
              <li>Google Play Console account (for publishing `.aab` Android App Bundles)</li>
            </ul>
          </div>

          {/* Terminal commands */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-purple-400" /> CLI Terminal Setup Commands
            </h4>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-2">
              <p className="text-slate-500"># 1. Fetch Flutter packages</p>
              <p className="text-slate-200">flutter pub get</p>
              <p className="text-slate-500"># 2. Check Android SDK detection</p>
              <p className="text-slate-200">flutter doctor --android-licenses</p>
              <p className="text-slate-500"># 3. Launch Android Emulator</p>
              <p className="text-slate-200">flutter emulators --launch Pixel_9_Pro</p>
              <p className="text-slate-500"># 4. Build Release Android App Bundle (.aab)</p>
              <p className="text-slate-200">flutter build appbundle --release</p>
            </div>
          </div>

          {/* AndroidManifest.xml permissions */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-amber-400" /> Android Manifest (android/app/src/main/AndroidManifest.xml)
            </h4>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300">
              <p><span className="text-amber-400">&lt;uses-permission</span> android:name=<span className="text-emerald-400">"android.permission.INTERNET"</span> /&gt;</p>
              <p><span className="text-amber-400">&lt;uses-permission</span> android:name=<span className="text-emerald-400">"android.permission.ACTIVITY_RECOGNITION"</span> /&gt;</p>
              <p><span className="text-amber-400">&lt;uses-permission</span> android:name=<span className="text-emerald-400">"android.permission.USE_BIOMETRIC"</span> /&gt;</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
