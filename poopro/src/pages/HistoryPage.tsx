/**
 * PooPro - History Page
 * Browse all poop entries with filters
 */

import { useState, useMemo } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { usePoopStore } from '../stores/poopStore';
import { formatDate, formatTime } from '../utils/helpers';
import { BristolScale } from '../types';

export const HistoryPage = () => {
  const { users, entries } = usePoopStore();
  const [selectedUserId, setSelectedUserId] = useState<string>('all');
  const [selectedBristol, setSelectedBristol] = useState<BristolScale | 'all'>('all');

  const filteredEntries = useMemo(() => {
    let filtered = [...entries];
    
    if (selectedUserId !== 'all') {
      filtered = filtered.filter((e) => e.userId === selectedUserId);
    }
    
    if (selectedBristol !== 'all') {
      filtered = filtered.filter((e) => e.bristolScale === selectedBristol);
    }
    
    // Sort by most recent first
    filtered.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    
    return filtered;
  }, [entries, selectedUserId, selectedBristol]);

  const getUserName = (userId: string) => {
    return users.find((u) => u.id === userId)?.name || 'Unknown';
  };

  const getUserEmoji = (userId: string) => {
    return users.find((u) => u.id === userId)?.emoji || '💩';
  };

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">History</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Browse and search your complete tracking history.
          </p>
        </div>

        <Card padding="lg" className="mb-6">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block font-semibold mb-2">User</label>
              <select
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="px-4 py-2 border-2 border-gray-200 dark:border-gray-800 rounded-xl bg-transparent"
              >
                <option value="all">All Users</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-2">Bristol Scale</label>
              <select
                value={selectedBristol}
                onChange={(e) =>
                  setSelectedBristol(
                    e.target.value === 'all' ? 'all' : (parseInt(e.target.value) as BristolScale)
                  )
                }
                className="px-4 py-2 border-2 border-gray-200 dark:border-gray-800 rounded-xl bg-transparent"
              >
                <option value="all">All Types</option>
                {[1, 2, 3, 4, 5, 6, 7].map((type) => (
                  <option key={type} value={type}>
                    Type {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        <div className="mb-6">
          <div className="text-lg font-semibold text-gray-600 dark:text-gray-400">
            {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'} found
          </div>
        </div>

        <div className="space-y-4">
          {filteredEntries.length === 0 ? (
            <Card padding="lg">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">💩</div>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  No entries found. Start tracking!
                </p>
                <Button className="mt-6">
                  <a href="/log">Log Your First Entry</a>
                </Button>
              </div>
            </Card>
          ) : (
            filteredEntries.map((entry) => (
              <Card key={entry.id} padding="lg" variant="glass">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1 min-w-[200px]">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{getUserEmoji(entry.userId)}</span>
                      <div>
                        <div className="font-bold text-lg">{getUserName(entry.userId)}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {formatDate(new Date(entry.timestamp))} at {formatTime(new Date(entry.timestamp))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Bristol Scale:</span>{' '}
                        <span className="font-semibold">Type {entry.bristolScale}</span>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Color:</span>{' '}
                        <span className="font-semibold capitalize">
                          {entry.color.replace(/-/g, ' ')}
                        </span>
                      </div>
                      {entry.weight && (
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Weight:</span>{' '}
                          <span className="font-semibold">{entry.weight} oz</span>
                        </div>
                      )}
                      {entry.size?.length && (
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Length:</span>{' '}
                          <span className="font-semibold">{entry.size.length} in</span>
                        </div>
                      )}
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Duration:</span>{' '}
                        <span className="font-semibold">{entry.duration}s</span>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Location:</span>{' '}
                        <span className="font-semibold capitalize">
                          {entry.location.replace(/-/g, ' ')}
                        </span>
                      </div>
                    </div>

                    {entry.notes && (
                      <div className="mt-3 text-sm text-gray-600 dark:text-gray-400 italic">
                        "{entry.notes}"
                      </div>
                    )}
                  </div>

                  <div className="text-right">
                    <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                      <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Bristol Type
                      </div>
                      <div className="font-bold text-blue-600 dark:text-blue-400">
                        Type {entry.bristolScale}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
