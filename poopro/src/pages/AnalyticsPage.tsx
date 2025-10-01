/**
 * PooPro - Analytics & Statistics Dashboard
 */

import { useMemo, useState } from 'react';
import { Card } from '../components/Card';
import { usePoopStore } from '../stores/poopStore';
import { calculateAggregatedStats } from '../utils/helpers';

export const AnalyticsPage = () => {
  const { users, entries } = usePoopStore();
  const [selectedUserId, setSelectedUserId] = useState<string>(users[0]?.id || '');

  const userEntries = useMemo(
    () => entries.filter((e) => e.userId === selectedUserId),
    [entries, selectedUserId]
  );

  const stats = useMemo(
    () => calculateAggregatedStats(userEntries),
    [userEntries]
  );

  // Calculate Bristol distribution
  const bristolDist = useMemo(() => {
    const dist: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
    userEntries.forEach((entry) => {
      dist[entry.bristolScale] = (dist[entry.bristolScale] || 0) + 1;
    });
    return dist;
  }, [userEntries]);

  // Calculate color distribution
  const colorDist = useMemo(() => {
    const dist: Record<string, number> = {};
    userEntries.forEach((entry) => {
      dist[entry.color] = (dist[entry.color] || 0) + 1;
    });
    return dist;
  }, [userEntries]);

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Analytics</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Deep insights into your tracking data.
          </p>
        </div>

        <div className="mb-8">
          <Card padding="md">
            <div className="flex gap-4 justify-center">
              {users.map((user) => (
                <button
                  key={user.id}
                  onClick={() => setSelectedUserId(user.id)}
                  className={`px-6 py-3 rounded-full transition-all ${
                    selectedUserId === user.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800'
                  }`}
                >
                  <span className="mr-2">{user.emoji}</span>
                  {user.name}
                </button>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card padding="lg">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {stats.totalPoops}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Total Poops</div>
          </Card>
          <Card padding="lg">
            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
              {stats.averagePerDay.toFixed(1)}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Per Day</div>
          </Card>
          <Card padding="lg">
            <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              {stats.mostCommonBristol}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Most Common</div>
          </Card>
          <Card padding="lg">
            <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">
              {stats.healthScore}%
            </div>
            <div className="text-gray-600 dark:text-gray-400">Health Score</div>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card padding="lg">
            <h2 className="text-2xl font-bold mb-6">Bristol Scale Distribution</h2>
            <div className="space-y-4">
              {Object.entries(bristolDist).map(([type, count]) => {
                const percentage = stats.totalPoops > 0 
                  ? ((count / stats.totalPoops) * 100).toFixed(1)
                  : '0.0';
                return (
                  <div key={type}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">Type {type}</span>
                      <span className="text-gray-600 dark:text-gray-400">
                        {count} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="text-2xl font-bold mb-6">Color Distribution</h2>
            <div className="space-y-4">
              {Object.entries(colorDist)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 5)
                .map(([color, count]) => {
                  const percentage = stats.totalPoops > 0
                    ? ((count / stats.totalPoops) * 100).toFixed(1)
                    : '0.0';
                  return (
                    <div key={color}>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold capitalize">
                          {color.replace(/_/g, ' ').toLowerCase()}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          {count} ({percentage}%)
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-600 transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card padding="lg">
            <h3 className="text-xl font-bold mb-4">Average Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Weight</span>
                <span className="font-semibold">
                  {stats.averageWeight.toFixed(1)} oz
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Length</span>
                <span className="font-semibold">
                  {stats.averageSize.length.toFixed(1)} in
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Duration</span>
                <span className="font-semibold">
                  {Math.round(stats.averageDuration)}s
                </span>
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <h3 className="text-xl font-bold mb-4">Streaks</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Current</span>
                <span className="font-semibold text-green-600 dark:text-green-400">
                  {stats.streaks.currentStreak} days
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Longest</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {stats.streaks.longestStreak} days
                </span>
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <h3 className="text-xl font-bold mb-4">Health Alerts</h3>
            <div className="space-y-2">
              {stats.healthScore >= 80 && (
                <div className="text-green-600 dark:text-green-400">
                  ✓ Excellent health status
                </div>
              )}
              {stats.healthScore < 80 && stats.healthScore >= 60 && (
                <div className="text-amber-600 dark:text-amber-400">
                  ⚠ Monitor closely
                </div>
              )}
              {stats.healthScore < 60 && (
                <div className="text-red-600 dark:text-red-400">
                  ⚠ Consult healthcare provider
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
