/**
 * PooPro - Technical Specifications Page
 */

import { Card } from '../components/Card';

export const TechSpecsPage = () => {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Tech Specs</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            The science behind perfect poop tracking.
          </p>
        </div>

        <div className="space-y-8">
          <Card padding="lg">
            <h2 className="text-3xl font-bold mb-6">Bristol Stool Scale</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  type: 'Type 1',
                  desc: 'Separate hard lumps',
                  status: 'Severe constipation',
                },
                {
                  type: 'Type 2',
                  desc: 'Lumpy and sausage-like',
                  status: 'Mild constipation',
                },
                {
                  type: 'Type 3',
                  desc: 'Sausage with cracks',
                  status: 'Normal',
                },
                {
                  type: 'Type 4',
                  desc: 'Smooth, soft sausage',
                  status: 'Ideal',
                },
                {
                  type: 'Type 5',
                  desc: 'Soft blobs',
                  status: 'Lacking fiber',
                },
                {
                  type: 'Type 6',
                  desc: 'Mushy consistency',
                  status: 'Mild diarrhea',
                },
                {
                  type: 'Type 7',
                  desc: 'Liquid consistency',
                  status: 'Severe diarrhea',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 border-2 border-gray-200 dark:border-gray-800 rounded-xl"
                >
                  <div className="font-bold text-lg mb-2">{item.type}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {item.desc}
                  </div>
                  <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="text-3xl font-bold mb-6">Tracking Capabilities</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Measurements</h3>
                <ul className="space-y-2">
                  <li>• Weight: 1-20 oz (0.1 oz precision)</li>
                  <li>• Length: 1-12 inches</li>
                  <li>• Diameter: 0.5-3 inches</li>
                  <li>• Volume: Estimated cubic inches</li>
                  <li>• Duration: Seconds precision</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Analysis</h3>
                <ul className="space-y-2">
                  <li>• Bristol Scale classification</li>
                  <li>• Color spectrum detection</li>
                  <li>• Smell intensity (1-10 scale)</li>
                  <li>• Consistency analysis</li>
                  <li>• Health indicator tracking</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="text-3xl font-bold mb-6">Data & Storage</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-bold mb-2">Local Storage</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Unlimited entries stored in browser IndexedDB
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Data Export</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  CSV, JSON, and PDF report formats
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Privacy</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  100% local, zero cloud uploads
                </p>
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="text-3xl font-bold mb-6">System Requirements</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold mb-2">Browser Compatibility</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Display</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Responsive design: 320px - 4K displays
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Features</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Dark mode, offline capable, PWA ready
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
