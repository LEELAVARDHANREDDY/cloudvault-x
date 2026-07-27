import React, { useState } from 'react';
import { Code, Copy, Check, Terminal, Cpu } from 'lucide-react';
import { useNotificationStore } from '../../store/useNotificationStore';

export const DeveloperSdkSection: React.FC = () => {
  const [activeLang, setActiveLang] = useState<'curl' | 'node' | 'python' | 'go'>('node');
  const [copied, setCopied] = useState(false);
  const { addToast } = useNotificationStore();

  const codeSnippets = {
    curl: `curl -X POST https://api.cloudvault-x.io/v1/files/presigned-upload \\
  -H "Authorization: Bearer cv_token_sec_key_2026" \\
  -H "Content-Type: application/json" \\
  -d '{
        "fileName": "Architecture_Master_v2.pdf",
        "mimeType": "application/pdf"
      }'`,

    node: `import { CloudVaultClient } from '@cloudvault-x/sdk';

const vault = new CloudVaultClient({
  apiKey: process.env.CLOUDVAULT_API_KEY,
  region: 'us-east-1'
});

// Generate presigned AWS S3 upload URL
const { presignedUrl, s3Key } = await vault.files.getPresignedUpload({
  fileName: 'Dataset_4K_Render.mp4',
  mimeType: 'video/mp4'
});

console.log('Upload target:', presignedUrl);`,

    python: `from cloudvault import CloudVaultClient

vault = CloudVaultClient(api_key="cv_token_sec_key_2026")

response = vault.files.create_presigned_upload(
    file_name="Q3_Financial_Forecast.xlsx",
    mime_type="application/vnd.ms-excel"
)

print("AWS S3 Presigned URL:", response.presigned_url)`,

    go: `package main

import (
	"fmt"
	"github.com/cloudvault-x/sdk-go"
)

func main() {
	client := cloudvault.New("cv_token_sec_key_2026")
	upload, err := client.Files.PresignedUpload("archive.zip", "application/zip")
	if err != nil {
		panic(err)
	}
	fmt.Println("S3 Key:", upload.S3Key)
}`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeLang]);
    setCopied(true);
    addToast({
      type: 'success',
      title: 'Code Copied',
      message: `${activeLang.toUpperCase()} SDK snippet copied to clipboard.`
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="developers" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-sky-500/30 text-sky-300 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Developer First SDK & APIs
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Integrate CloudVault X in Minutes
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4">
          Robust, typed SDKs for Node.js, Python, Go, and cURL REST API endpoints.
        </p>
      </div>

      <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-2xl bg-slate-950/90">
        {/* Code Header Bar */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between flex-wrap gap-4 bg-slate-900/60">
          <div className="flex items-center gap-2">
            {(['node', 'python', 'go', 'curl'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveLang(lang)}
                className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold capitalize transition-all ${
                  activeLang === lang ? 'bg-brand-500 text-white shadow-neon' : 'text-slate-400 hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Code'}
          </button>
        </div>

        {/* Code Content View */}
        <div className="p-6 overflow-x-auto bg-slate-950 font-mono text-xs text-sky-300 leading-relaxed">
          <pre>{codeSnippets[activeLang]}</pre>
        </div>
      </div>
    </section>
  );
};
