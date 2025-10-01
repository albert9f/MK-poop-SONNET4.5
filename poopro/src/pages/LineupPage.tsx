/**
 * PooPro - Product Lineup Page
 * Matthew vs Ozzie comparison
 */

import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const LineupPage = () => {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Choose Your PooPro</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Professional poop tracking for every member of the family.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card variant="glass" padding="lg">
            <div className="text-center">
              <div className="text-8xl mb-6">👨</div>
              <h2 className="text-4xl font-bold mb-4">PooPro</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                For Matthew Klose
              </p>
              <div className="text-left space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Complete Bristol Scale tracking (Type 1-7)</span>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Advanced health indicators</span>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Multiple location support</span>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Comprehensive analytics dashboard</span>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Trend analysis and predictions</span>
                </div>
              </div>
              <Link to="/log">
                <Button fullWidth>Start Tracking</Button>
              </Link>
            </div>
          </Card>

          <Card variant="glass" padding="lg">
            <div className="text-center">
              <div className="text-8xl mb-6">🐕</div>
              <h2 className="text-4xl font-bold mb-4">PooPro Mini</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                For Ozzie Klose
              </p>
              <div className="text-left space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Canine-optimized Bristol tracking</span>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Outdoor activity logging</span>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Breed-specific insights</span>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Walk time correlation</span>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Veterinarian report export</span>
                </div>
              </div>
              <Link to="/log">
                <Button fullWidth>Start Tracking</Button>
              </Link>
            </div>
          </Card>
        </div>

        <Card padding="lg">
          <h3 className="text-3xl font-bold text-center mb-8">
            Feature Comparison
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200 dark:border-gray-800">
                  <th className="text-left py-4 px-4">Feature</th>
                  <th className="text-center py-4 px-4">PooPro</th>
                  <th className="text-center py-4 px-4">PooPro Mini</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Bristol Scale Tracking', '✓', '✓'],
                  ['Color Analysis', '✓', '✓'],
                  ['Weight & Size Metrics', '✓', '✓'],
                  ['Smell Intensity', '✓', '✓'],
                  ['Location Tracking', '✓', '✓'],
                  ['Health Indicators', '✓', '✓'],
                  ['Advanced Analytics', '✓', '✓'],
                  ['Comparison Tools', '✓', '✓'],
                  ['Photo Upload', '✓', '✓'],
                  ['Export Reports', '✓', '✓'],
                ].map(([feature, poopro, mini], idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-100 dark:border-gray-900"
                  >
                    <td className="py-4 px-4">{feature}</td>
                    <td className="text-center py-4 px-4 text-blue-600 dark:text-blue-400">
                      {poopro}
                    </td>
                    <td className="text-center py-4 px-4 text-blue-600 dark:text-blue-400">
                      {mini}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
