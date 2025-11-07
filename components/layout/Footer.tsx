import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-900/50 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-3">About</h3>
            <p className="text-gray-400 text-sm">
              Advanced grammar and plagiarism detection tool powered by sophisticated text analysis algorithms.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Features</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>AI Content Detection</li>
              <li>Grammar Checking</li>
              <li>Plagiarism Detection</li>
              <li>Real-time Analysis</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Resources</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>Documentation</li>
              <li>API Reference</li>
              <li>Support</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>Built with Next.js, TypeScript, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
