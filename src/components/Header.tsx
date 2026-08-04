import React from 'react';
import { Smartphone, Code, BookOpen, Layers, Activity, CreditCard, Bot, Sparkles, Download, Github } from 'lucide-react';
import { FlutterTemplate, ViewMode } from '../types/flutter';

interface HeaderProps {
  templates: FlutterTemplate[];
  activeTemplate: FlutterTemplate;
  onSelectTemplate: (template: FlutterTemplate) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onOpenGitHubExport?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  templates,
  activeTemplate,
  onSelectTemplate,
  viewMode,
  onViewModeChange,
  onOpenGitHubExport,
}) => {
  return (
    <header className="bg-[#1E293B] border-b border-slate-700/80 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#02569B] rounded-xl flex items-center justify-center shadow-sm text-white ring-1 ring-white/20">
            <div className="w-4 h-4 bg-white rotate-45 rounded-sm" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-white tracking-tight">Flutter Console</h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#02569B]/20 text-sky-300 border border-[#02569B]/40 font-semibold">
                v3.22 • iOS & Android
              </span>
            </div>
            <p className="text-xs text-slate-400">Cross-Platform Mobile Application Environment</p>
          </div>
        </div>

        {/* Center Template Picker */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-xl border border-slate-700/60 max-w-full overflow-x-auto">
          {templates.map(t => {
            const isSelected = t.id === activeTemplate.id;
            return (
              <button
                key={t.id}
                onClick={() => onSelectTemplate(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-[#02569B] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {t.id === 'pulsefit' && <Activity className="w-3.5 h-3.5" />}
                {t.id === 'zenithpay' && <CreditCard className="w-3.5 h-3.5" />}
                {t.id === 'novaai' && <Bot className="w-3.5 h-3.5" />}
                <span>{t.name.split(' - ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* View Mode Navigation & GitHub Export */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-700/60">
            <button
              onClick={() => onViewModeChange('preview')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                viewMode === 'preview'
                  ? 'bg-white/10 text-white shadow-sm border border-white/10'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 text-sky-400" /> Device Preview
            </button>
            <button
              onClick={() => onViewModeChange('code')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                viewMode === 'code'
                  ? 'bg-white/10 text-white shadow-sm border border-white/10'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code className="w-3.5 h-3.5 text-purple-400" /> Dart Workspace
            </button>
            <button
              onClick={() => onViewModeChange('guide')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                viewMode === 'guide'
                  ? 'bg-white/10 text-white shadow-sm border border-white/10'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" /> Setup Guide
            </button>
          </div>

          {onOpenGitHubExport && (
            <button
              onClick={onOpenGitHubExport}
              className="px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md transition-all active:scale-95"
              title="Export Flutter project to GitHub Repository"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">Export to GitHub</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

