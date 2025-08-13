import fs from 'fs';
import path from 'path';
import ReactMarkdown from 'react-markdown';
import Link from 'next/link';
import Chatbot from '@/components/Chatbot';

export default function Home() {
  const markdownPath = path.join(process.cwd(), 'src', 'data', 'README.md');
  const markdown = fs.readFileSync(markdownPath, 'utf-8');

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <div className="w-full bg-gray-900 text-white">
        <div className="container mx-auto text-center py-24">
          <h1 className="text-5xl font-bold mb-4">Awesome AI Tools</h1>
          <p className="text-xl mb-8">
            Your curated list of the best AI tools, right at your fingertips.
          </p>
          <Link href="#tools" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Explore Tools
          </Link>
        </div>
      </div>
      <div id="tools" className="prose prose-invert container mx-auto p-8">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
      <Chatbot />
    </main>
  );
}
