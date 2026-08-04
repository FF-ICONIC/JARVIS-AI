import React, { useState } from 'react';
import { 
  FileCode, 
  Folder, 
  Copy, 
  Check, 
  Download, 
  Search, 
  ChevronRight, 
  ChevronDown, 
  FileText, 
  Settings, 
  Apple, 
  Smartphone,
  Sparkles
} from 'lucide-react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { FlutterFile, FlutterTemplate } from '../types/flutter';

interface CodeViewerProps {
  template: FlutterTemplate;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ template }) => {
  const [selectedFilePath, setSelectedFilePath] = useState<string>(template.files[1]?.path || template.files[0]?.path);
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isZipping, setIsZipping] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'lib': true,
    'lib/screens': true,
    'lib/widgets': true,
    'lib/models': true,
    'ios': true,
    'android': true,
  });

  const selectedFile = template.files.find(f => f.path === selectedFilePath) || template.files[0];

  const handleCopyCode = () => {
    if (!selectedFile) return;
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSingleFile = () => {
    if (!selectedFile) return;
    const blob = new Blob([selectedFile.content], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, selectedFile.name);
  };

  const handleDownloadProjectZip = async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();
      const folderName = template.id;
      const root = zip.folder(folderName);

      if (root) {
        template.files.forEach(file => {
          root.file(file.path, file.content);
        });

        // Add additional standard files to complete Flutter project bundle
        root.file('README.md', `# ${template.name}\n\n${template.description}\n\n## How to Run on iOS and Android\n\n1. Install Flutter SDK (>=3.0.0)\n2. Run \`flutter pub get\`\n3. Start iOS Simulator: \`open -a Simulator\` or Android Emulator\n4. Execute \`flutter run\`\n`);
        root.file('.gitignore', `.dart_tool/\n.idea/\n.vscode/\nbuild/\n.packages\n.pub-cache/\n*.apk\n*.aab\n*.ipa\n`);
      }

      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, `${template.id}-flutter-app.zip`);
    } catch (err) {
      console.error('Failed to create zip package', err);
    } finally {
      setIsZipping(false);
    }
  };

  const toggleFolder = (folderKey: string) => {
    setExpandedFolders(prev => ({ ...prev, [folderKey]: !prev[folderKey] }));
  };

  const filteredFiles = template.files.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.path.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row h-[720px]">
      {/* File Explorer Sidebar */}
      <div className="w-full md:w-80 bg-slate-50 dark:bg-slate-900/90 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700/80 p-4 flex flex-col gap-3">
        {/* Header & Download Zip */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-[#02569B] dark:text-sky-400" />
            <span className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-200">Flutter Workspace</span>
          </div>
          <button
            onClick={handleDownloadProjectZip}
            disabled={isZipping}
            className="px-2.5 py-1 bg-[#02569B] hover:bg-[#014378] text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-all shadow-sm"
            title="Download Full Flutter Project ZIP"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isZipping ? 'Zipping...' : 'ZIP Project'}</span>
          </button>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search Dart / Config files..."
            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-[#02569B]"
          />
        </div>

        {/* Tree View */}
        <div className="flex-1 overflow-y-auto space-y-1 pr-1 font-mono text-xs">
          {filteredFiles.map(file => {
            const isSelected = file.path === selectedFilePath;
            let icon = <FileText className="w-3.5 h-3.5 text-blue-500" />;

            if (file.language === 'dart') {
              icon = <FileCode className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />;
            } else if (file.category === 'ios') {
              icon = <Apple className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />;
            } else if (file.category === 'android') {
              icon = <Smartphone className="w-3.5 h-3.5 text-emerald-500" />;
            } else if (file.language === 'yaml') {
              icon = <Settings className="w-3.5 h-3.5 text-amber-500" />;
            }

            return (
              <button
                key={file.path}
                onClick={() => setSelectedFilePath(file.path)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 transition-all ${
                  isSelected
                    ? 'bg-[#02569B]/15 text-[#02569B] dark:text-sky-300 font-semibold border border-[#02569B]/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/60'
                }`}
              >
                {icon}
                <span className="truncate">{file.path}</span>
              </button>
            );
          })}
        </div>

        {/* Project Meta Info */}
        <div className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
          <div className="flex justify-between">
            <span>Framework:</span>
            <span className="text-[#02569B] dark:text-sky-400 font-semibold">Flutter 3.22.0</span>
          </div>
          <div className="flex justify-between">
            <span>Target OS:</span>
            <span className="text-emerald-400 font-semibold">iOS & Android</span>
          </div>
        </div>
      </div>

      {/* Main Code View Area */}
      <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden">
        {/* Top Code Bar */}
        <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
              {selectedFile?.path}
            </span>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">{selectedFile?.language}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 border border-slate-700/60 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleDownloadSingleFile}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 border border-slate-700/60 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Code View Area */}
        <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-200 bg-slate-950/60">
          <pre className="whitespace-pre">
            {selectedFile?.content.split('\n').map((line, idx) => (
              <div key={idx} className="flex hover:bg-slate-800/30 px-2 rounded">
                <span className="w-10 text-right pr-4 text-slate-600 select-none">{idx + 1}</span>
                <span className="flex-1">{line}</span>
              </div>
            ))}
          </pre>
        </div>
      </div>
    </div>
  );
};
