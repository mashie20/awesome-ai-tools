import fs from 'fs';
import path from 'path';
import ReactMarkdown from 'react-markdown';

export default function MarketingPage() {
  const markdownPath = path.join(process.cwd(), 'src', 'data', 'marketing.md');
  const markdown = fs.readFileSync(markdownPath, 'utf-8');

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="prose">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
    </main>
  );
}
