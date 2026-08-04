import React, { useState, useEffect } from 'react';
import { 
  Github, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ExternalLink, 
  Key, 
  FolderGit2, 
  FileCode, 
  Lock, 
  Globe, 
  Copy, 
  Check, 
  ShieldCheck,
  ArrowRight,
  Terminal
} from 'lucide-react';
import { FlutterTemplate } from '../types/flutter';

interface GitHubExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  template: FlutterTemplate;
}

type ExportStep = 'config' | 'exporting' | 'success' | 'error';

export const GitHubExportModal: React.FC<GitHubExportModalProps> = ({
  isOpen,
  onClose,
  template
}) => {
  const [token, setToken] = useState<string>(() => localStorage.getItem('github_pat') || '');
  const [saveToken, setSaveToken] = useState<boolean>(true);
  const [showToken, setShowToken] = useState<boolean>(false);
  const [repoPath, setRepoPath] = useState<string>('FF-ICONIC/Ultron-AI');
  const [branch, setBranch] = useState<string>('main');
  const [isPrivate, setIsPrivate] = useState<boolean>(false);
  const [commitMessage, setCommitMessage] = useState<string>(
    `Export ${template.name} - Flutter cross-platform source code`
  );

  const [step, setStep] = useState<ExportStep>('config');
  const [progress, setProgress] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [exportLogs, setExportLogs] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [createdRepoUrl, setCreatedRepoUrl] = useState<string>('');
  const [copiedClone, setCopiedClone] = useState<boolean>(false);

  // Synchronize commit message when active template changes
  useEffect(() => {
    setCommitMessage(`Export ${template.name} - Flutter source code with background accessibility services`);
  }, [template]);

  if (!isOpen) return null;

  const log = (msg: string) => {
    setExportLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const parseRepoPath = (input: string) => {
    const cleaned = input.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '');
    const parts = cleaned.split('/').filter(Boolean);
    if (parts.length === 1) {
      return { owner: '', repo: parts[0] };
    }
    return { owner: parts[0] || '', repo: parts[1] || '' };
  };

  const handleExport = async () => {
    const cleanToken = token.trim();
    if (!cleanToken) {
      setErrorMessage('GitHub Personal Access Token is required to export to repository.');
      setStep('error');
      return;
    }

    const { owner: inputOwner, repo: repoName } = parseRepoPath(repoPath);
    if (!repoName) {
      setErrorMessage('Please provide a valid repository name (e.g. FF-ICONIC/Ultron-AI or Ultron-AI).');
      setStep('error');
      return;
    }

    if (saveToken) {
      localStorage.setItem('github_pat', cleanToken);
    } else {
      localStorage.removeItem('github_pat');
    }

    setStep('exporting');
    setProgress(5);
    setExportLogs([]);
    setErrorMessage('');
    log(`Initializing export process for ${template.files.length} Flutter template files...`);

    const headers = {
      'Authorization': `Bearer ${cleanToken}`,
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    };

    try {
      // Step 1: Verify user authentication
      log('Authenticating with GitHub REST API...');
      setStatusMessage('Verifying GitHub token permissions...');
      setProgress(15);

      const userRes = await fetch('https://api.github.com/user', { headers });
      if (!userRes.ok) {
        if (userRes.status === 401) {
          throw new Error('Invalid GitHub Personal Access Token. Please check your token and scope permissions (requires repo scope).');
        }
        throw new Error(`GitHub API error (${userRes.status}): ${userRes.statusText}`);
      }

      const userData = await userRes.json();
      const authenticatedUser = userData.login;
      const targetOwner = inputOwner || authenticatedUser;
      log(`Authenticated as GitHub user: @${authenticatedUser}`);
      log(`Target repository: ${targetOwner}/${repoName}`);

      // Step 2: Check or create repository
      setStatusMessage(`Checking repository ${targetOwner}/${repoName}...`);
      setProgress(30);

      let repoRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}`, { headers });
      let isNewRepo = false;

      if (repoRes.status === 404) {
        log(`Repository ${targetOwner}/${repoName} does not exist. Attempting to create new repository...`);
        setStatusMessage(`Creating repository ${targetOwner}/${repoName}...`);
        
        const createEndpoint = targetOwner.toLowerCase() === authenticatedUser.toLowerCase()
          ? 'https://api.github.com/user/repos'
          : `https://api.github.com/orgs/${targetOwner}/repos`;

        const createRes = await fetch(createEndpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            name: repoName,
            description: `Flutter Cross-Platform Application: ${template.name}`,
            private: isPrivate,
            auto_init: true
          })
        });

        if (!createRes.ok) {
          const errData = await createRes.json().catch(() => ({}));
          throw new Error(errData.message || `Failed to create repository ${targetOwner}/${repoName}. Make sure your token has permissions.`);
        }

        isNewRepo = true;
        log(`Successfully created repository: ${targetOwner}/${repoName}`);
        // Allow GitHub API time to initialize default branch
        await new Promise(res => setTimeout(res, 1500));
      } else if (!repoRes.ok) {
        throw new Error(`Error inspecting repository: ${repoRes.statusText}`);
      } else {
        log(`Existing repository found: ${targetOwner}/${repoName}`);
      }

      const repoData = await repoRes.ok ? await repoRes.json() : null;
      const finalRepoUrl = `https://github.com/${targetOwner}/${repoName}`;
      setCreatedRepoUrl(finalRepoUrl);

      // Step 3: Get current ref / head commit
      setStatusMessage(`Fetching branch reference refs/heads/${branch}...`);
      setProgress(45);

      let refRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}/git/ref/heads/${branch}`, { headers });

      // If branch doesn't exist, try initializing with a baseline README commit
      if (refRes.status === 404) {
        log(`Branch refs/heads/${branch} not found. Initializing branch with baseline commit...`);
        const initFileRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}/contents/README.md`, {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            message: 'Initialize Flutter project repository',
            content: btoa(unescape(encodeURIComponent(`# ${template.name}\n\n${template.description}\n\nGenerated with Flutter Console.`))),
            branch: branch
          })
        });

        if (!initFileRes.ok) {
          const initErr = await initFileRes.json().catch(() => ({}));
          throw new Error(initErr.message || `Could not initialize branch ${branch} in repository.`);
        }

        await new Promise(res => setTimeout(res, 1200));
        refRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}/git/ref/heads/${branch}`, { headers });
      }

      if (!refRes.ok) {
        throw new Error(`Could not locate git reference for branch '${branch}'.`);
      }

      const refData = await refRes.json();
      const parentCommitSha = refData.object.sha;
      log(`Parent commit SHA: ${parentCommitSha.substring(0, 7)}`);

      // Fetch parent commit to get base tree SHA
      const parentCommitRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}/git/commits/${parentCommitSha}`, { headers });
      const parentCommitData = await parentCommitRes.json();
      const baseTreeSha = parentCommitData.tree.sha;
      log(`Base tree SHA: ${baseTreeSha.substring(0, 7)}`);

      // Step 4: Create Git Blobs for each Flutter file
      setStatusMessage('Creating git blobs for Flutter files...');
      setProgress(60);

      const treeItems: Array<{ path: string; mode: string; type: string; sha: string }> = [];

      for (let i = 0; i < template.files.length; i++) {
        const file = template.files[i];
        log(`Uploading file [${i + 1}/${template.files.length}]: ${file.path}`);
        
        const blobRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}/git/blobs`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            content: file.content,
            encoding: 'utf-8'
          })
        });

        if (!blobRes.ok) {
          throw new Error(`Failed to create blob for file: ${file.path}`);
        }

        const blobData = await blobRes.json();
        treeItems.push({
          path: file.path,
          mode: '100644',
          type: 'blob',
          sha: blobData.sha
        });
      }

      // Step 5: Create Git Tree
      setStatusMessage('Constructing atomic Git tree structure...');
      setProgress(80);

      const treeRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}/git/trees`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          base_tree: baseTreeSha,
          tree: treeItems
        })
      });

      if (!treeRes.ok) {
        throw new Error('Failed to create Git tree via GitHub REST API.');
      }

      const treeData = await treeRes.json();
      const newTreeSha = treeData.sha;
      log(`New tree SHA created: ${newTreeSha.substring(0, 7)}`);

      // Step 6: Create Commit
      setStatusMessage('Creating commit object...');
      setProgress(90);

      const commitRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}/git/commits`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          message: commitMessage || `Export ${template.name} source code`,
          tree: newTreeSha,
          parents: [parentCommitSha]
        })
      });

      if (!commitRes.ok) {
        throw new Error('Failed to create commit object.');
      }

      const newCommitData = await commitRes.json();
      const newCommitSha = newCommitData.sha;
      log(`New commit created: ${newCommitSha.substring(0, 7)}`);

      // Step 7: Update Head Reference
      setStatusMessage(`Pushing commit to refs/heads/${branch}...`);
      setProgress(98);

      const updateRefRes = await fetch(`https://api.github.com/repos/${targetOwner}/${repoName}/git/refs/heads/${branch}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({
          sha: newCommitSha,
          force: true
        })
      });

      if (!updateRefRes.ok) {
        throw new Error(`Failed to update branch reference refs/heads/${branch}.`);
      }

      log(`Export complete! Branch ${branch} is now updated.`);
      setProgress(100);
      setStep('success');
    } catch (err: any) {
      log(`ERROR: ${err.message || err}`);
      setErrorMessage(err.message || 'An unexpected error occurred during export.');
      setStep('error');
    }
  };

  const copyCloneCommand = () => {
    navigator.clipboard.writeText(`git clone ${createdRepoUrl}.git`);
    setCopiedClone(true);
    setTimeout(() => setCopiedClone(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Github className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                Export to GitHub Repository
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  GitHub REST API
                </span>
              </h3>
              <p className="text-xs text-slate-400">Push full Flutter project files directly to GitHub</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs">
          {step === 'config' && (
            <div className="space-y-4">
              {/* Template Info Card */}
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FileCode className="w-4 h-4 text-sky-400 shrink-0" />
                  <div>
                    <div className="font-bold text-white">{template.name}</div>
                    <div className="text-[11px] text-slate-400">{template.files.length} Flutter source files & manifests ready to sync</div>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
                  {template.category}
                </span>
              </div>

              {/* GitHub PAT Token Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-200 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5 text-amber-400" />
                    GitHub Personal Access Token (PAT)
                  </span>
                  <a
                    href="https://github.com/settings/tokens/new?scopes=repo&description=FlutterConsoleExport"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-sky-400 hover:underline flex items-center gap-0.5"
                  >
                    Generate PAT Token <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </label>
                <div className="relative">
                  <input
                    type={showToken ? 'text' : 'password'}
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-sky-500 transition-colors pr-16"
                  />
                  <button
                    type="button"
                    onClick={() => setShowToken(!showToken)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-[10px] font-semibold text-slate-400 hover:text-white rounded bg-slate-900 border border-slate-700"
                  >
                    {showToken ? 'Hide' : 'Show'}
                  </button>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                  <span>Requires token with <code className="text-amber-300 font-mono">repo</code> scope enabled.</span>
                  <label className="flex items-center gap-1.5 cursor-pointer text-slate-300 hover:text-white">
                    <input
                      type="checkbox"
                      checked={saveToken}
                      onChange={(e) => setSaveToken(e.target.checked)}
                      className="rounded border-slate-700 bg-slate-950 text-sky-500 focus:ring-0"
                    />
                    <span>Remember Token locally</span>
                  </label>
                </div>
              </div>

              {/* Target Repository Path */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <FolderGit2 className="w-3.5 h-3.5 text-purple-400" />
                    Target Repository Path
                  </label>
                  <input
                    type="text"
                    value={repoPath}
                    onChange={(e) => setRepoPath(e.target.value)}
                    placeholder="FF-ICONIC/Ultron-AI"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <span className="text-[10px] text-slate-400">Owner/Repository name or just repo name</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    Branch
                  </label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="main"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                  <span className="text-[10px] text-slate-400">Target branch name</span>
                </div>
              </div>

              {/* Repository Visibility Option */}
              <div className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl">
                <div className="flex items-center gap-2.5">
                  {isPrivate ? (
                    <Lock className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Globe className="w-4 h-4 text-emerald-400" />
                  )}
                  <div>
                    <div className="font-semibold text-white">
                      {isPrivate ? 'Private Repository' : 'Public Repository'}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {isPrivate ? 'Only authorized users can view code' : 'Anyone on GitHub can view code'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPrivate(!isPrivate)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                    isPrivate
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}
                >
                  Switch to {isPrivate ? 'Public' : 'Private'}
                </button>
              </div>

              {/* Commit Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-200">Commit Message</label>
                <input
                  type="text"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  placeholder="Export Flutter project code"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-sans text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          )}

          {step === 'exporting' && (
            <div className="py-6 space-y-5 text-center">
              <div className="w-14 h-14 rounded-full bg-purple-600/20 border border-purple-500/40 flex items-center justify-center mx-auto text-purple-400 animate-pulse">
                <Loader2 className="w-7 h-7 animate-spin" />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-white">Syncing Project to GitHub...</h4>
                <p className="text-xs text-slate-400">{statusMessage}</p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800 p-0.5">
                <div
                  className="bg-gradient-to-r from-purple-500 via-sky-400 to-emerald-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Live Execution Logs */}
              <div className="text-left bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[10px] text-slate-300 max-h-40 overflow-y-auto space-y-1">
                {exportLogs.map((l, i) => (
                  <div key={i} className="leading-tight">{l}</div>
                ))}
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="py-4 space-y-4 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">Successfully Exported to GitHub!</h4>
                <p className="text-xs text-slate-300">
                  Your Flutter source code and manifests are committed to <span className="font-mono text-sky-400">{repoPath}</span> on branch <span className="font-mono text-emerald-400">{branch}</span>.
                </p>
              </div>

              {/* Quick Actions Card */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-left space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">Repository Link</span>
                  <a
                    href={createdRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-md"
                  >
                    Open on GitHub <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400">Clone via Terminal</span>
                  <div className="flex items-center justify-between bg-slate-900 px-3 py-2 rounded-lg border border-slate-800 font-mono text-xs text-sky-300">
                    <span className="truncate">git clone {createdRepoUrl}.git</span>
                    <button
                      onClick={copyCloneCommand}
                      className="p-1 hover:text-white text-slate-400 transition-colors shrink-0 ml-2"
                      title="Copy clone command"
                    >
                      {copiedClone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 'error' && (
            <div className="py-4 space-y-4 text-center">
              <div className="w-14 h-14 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center mx-auto text-red-400">
                <AlertCircle className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">Export Failed</h4>
                <p className="text-xs text-red-300 max-w-md mx-auto">{errorMessage}</p>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-left text-[11px] text-slate-400 space-y-1.5">
                <div className="font-semibold text-slate-300">Troubleshooting Tips:</div>
                <ul className="list-disc list-inside space-y-0.5">
                  <li>Ensure your Personal Access Token has the <code className="text-amber-300 font-mono">repo</code> scope checked.</li>
                  <li>Verify that your target repository name (<code className="text-sky-300 font-mono">{repoPath}</code>) is valid.</li>
                  <li>If targeting an organization, ensure your account has permissions to create repos there.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          {step === 'config' && (
            <>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleExport}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
              >
                <Github className="w-4 h-4" />
                Export to GitHub <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 'exporting' && (
            <div className="w-full text-center text-xs text-slate-400 font-mono animate-pulse">
              Please wait while pushing files to GitHub REST API...
            </div>
          )}

          {step === 'success' && (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
            >
              Done
            </button>
          )}

          {step === 'error' && (
            <div className="flex items-center justify-end gap-2 w-full">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setStep('config')}
                className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
