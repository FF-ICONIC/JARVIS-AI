import React, { useState } from 'react';
import { FLUTTER_TEMPLATES } from './data/flutterTemplates';
import { FlutterTemplate, TargetPlatform, ViewMode } from './types/flutter';
import { Header } from './components/Header';
import { DeviceSimulator } from './components/DeviceSimulator';
import { CodeViewer } from './components/CodeViewer';
import { PlatformGuide } from './components/PlatformGuide';
import { GitHubExportModal } from './components/GitHubExportModal';
import { Smartphone, Code, CheckCircle2, Cpu, Zap, Layers, Apple, Github } from 'lucide-react';

export default function App() {
  const [activeTemplate, setActiveTemplate] = useState<FlutterTemplate>(FLUTTER_TEMPLATES[0]);
  const [platform, setPlatform] = useState<TargetPlatform>('dual');
  const [viewMode, setViewMode] = useState<ViewMode>('preview');
  const [isGitHubModalOpen, setIsGitHubModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-[#02569B]/30">
      {/* Top Header Navigation */}
      <Header
        templates={FLUTTER_TEMPLATES}
        activeTemplate={activeTemplate}
        onSelectTemplate={setActiveTemplate}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onOpenGitHubExport={() => setIsGitHubModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        {/* Template Context Banner */}
        <div className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#02569B]/10 text-[#02569B] dark:text-sky-300 border border-[#02569B]/20">
                {activeTemplate.category}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {activeTemplate.files.length} Flutter Source Files
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
              {activeTemplate.name}
            </h2>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeTemplate.description}
            </p>
          </div>

          {/* Key Feature Chips & Quick GitHub Action */}
          <div className="flex flex-col gap-2 md:min-w-[240px]">
            <button
              onClick={() => setIsGitHubModalOpen(true)}
              className="w-full py-2 px-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
            >
              <Github className="w-4 h-4" />
              Export Project to GitHub API
            </button>

            <div className="flex flex-col gap-1.5">
              {activeTemplate.features.slice(0, 3).map((feat, i) => (
                <div key={i} className="text-[11px] text-slate-700 dark:text-slate-300 flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* View Switcher Output */}
        {viewMode === 'preview' && (
          <DeviceSimulator
            template={activeTemplate}
            platform={platform}
            onPlatformChange={setPlatform}
          />
        )}

        {viewMode === 'code' && (
          <CodeViewer template={activeTemplate} />
        )}

        {viewMode === 'guide' && (
          <PlatformGuide />
        )}
      </main>

      {/* GitHub REST API Export Modal */}
      <GitHubExportModal
        isOpen={isGitHubModalOpen}
        onClose={() => setIsGitHubModalOpen(false)}
        template={activeTemplate}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1E293B] py-4 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium text-slate-700 dark:text-slate-300">Flutter Cross-Platform Engine (iOS Cupertino & Android Material 3)</span>
          </div>
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400 font-mono">
            <span>Dart SDK 3.22</span>
            <span>•</span>
            <span>Xcode 15</span>
            <span>•</span>
            <span>Android API 34</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

