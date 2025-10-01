/**
 * PooPro - Log Poop Entry Page
 * Comprehensive form for tracking all poop attributes
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { usePoopStore } from '../stores/poopStore';
import { BristolScale, PoopColor, LocationType, TimeOfDay } from '../types';
import { generateId } from '../utils/helpers';

export const LogPoopPage = () => {
  const navigate = useNavigate();
  const { users, addEntry } = usePoopStore();
  
  const [selectedUserId, setSelectedUserId] = useState<string>(users[0]?.id || '');
  const [bristolScale, setBristolScale] = useState<BristolScale>(BristolScale.TYPE_4);
  const [color, setColor] = useState<PoopColor>(PoopColor.BROWN);
  const [weight, setWeight] = useState<number>(6);
  const [length, setLength] = useState<number>(4);
  const [diameter, setDiameter] = useState<number>(1.5);
  const [smellIntensity, setSmellIntensity] = useState<number>(5);
  const [duration, setDuration] = useState<number>(120);
  const [location, setLocation] = useState<LocationType>(LocationType.HOME);
  const [notes, setNotes] = useState<string>('');
  const [bloodPresent, setBloodPresent] = useState<boolean>(false);
  const [mucusPresent, setMucusPresent] = useState<boolean>(false);
  const [painLevel, setPainLevel] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newEntry = {
      id: generateId(),
      userId: selectedUserId,
      timestamp: new Date(),
      bristolScale,
      color,
      weight,
      size: {
        length,
        diameter,
        volume: length * Math.PI * Math.pow(diameter / 2, 2), // cylinder volume approximation
      },
      smell: {
        intensity: smellIntensity,
      },
      consistency: bristolScale <= 2 ? 'hard' : bristolScale <= 4 ? 'normal' : 'soft',
      duration,
      location,
      locationDetails: undefined,
      timeOfDay: 
        new Date().getHours() < 8 ? TimeOfDay.EARLY_MORNING :
        new Date().getHours() < 12 ? TimeOfDay.MORNING :
        new Date().getHours() < 17 ? TimeOfDay.AFTERNOON :
        new Date().getHours() < 21 ? TimeOfDay.EVENING : TimeOfDay.NIGHT,
      notes,
      tags: [],
      images: [],
      healthIndicators: {
        bloodPresent,
        mucusPresent,
        undigestedFood: false,
        painLevel,
        urgencyLevel: duration < 60 ? 8 : 5,
        completeness: painLevel === 0 ? 10 : 7,
        straining: painLevel > 5,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    addEntry(newEntry);
    navigate('/history');
  };

  const bristolDescriptions = [
    'Separate hard lumps (severe constipation)',
    'Lumpy and sausage-like (mild constipation)',
    'Sausage with cracks on surface (normal)',
    'Smooth, soft sausage or snake (ideal)',
    'Soft blobs with clear edges (lacking fiber)',
    'Mushy consistency with ragged edges (mild diarrhea)',
    'Liquid consistency, no solid pieces (severe diarrhea)',
  ];

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Log Entry</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Track every detail for optimal health insights.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <Card padding="lg">
              <h2 className="text-2xl font-bold mb-4">Who?</h2>
              <div className="grid grid-cols-2 gap-4">
                {users.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => setSelectedUserId(user.id)}
                    className={`p-6 border-2 rounded-xl transition-all ${
                      selectedUserId === user.id
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-800'
                    }`}
                  >
                    <div className="text-4xl mb-2">{user.emoji}</div>
                    <div className="font-bold">{user.name}</div>
                  </button>
                ))}
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-2xl font-bold mb-4">Bristol Stool Scale</h2>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {[1, 2, 3, 4, 5, 6, 7].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setBristolScale(type as BristolScale)}
                    className={`p-4 border-2 rounded-xl transition-all ${
                      bristolScale === type
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-800'
                    }`}
                  >
                    <div className="font-bold text-lg">Type {type}</div>
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {bristolDescriptions[bristolScale - 1]}
              </p>
            </Card>

            <Card padding="lg">
              <h2 className="text-2xl font-bold mb-4">Color</h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {Object.entries({
                  [PoopColor.BROWN]: '🟤 Brown',
                  [PoopColor.DARK_BROWN]: '⚫ Dark Brown',
                  [PoopColor.LIGHT_BROWN]: '🟡 Light Brown',
                  [PoopColor.GREENISH]: '🟢 Greenish',
                  [PoopColor.YELLOWISH]: '🟡 Yellowish',
                  [PoopColor.BLACK]: '⚫ Black',
                  [PoopColor.RED]: '🔴 Red',
                  [PoopColor.ORANGE]: '🟠 Orange',
                  [PoopColor.GRAY]: '⚪ Gray',
                }).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setColor(value as PoopColor)}
                    className={`p-3 border-2 rounded-xl transition-all text-sm ${
                      color === value
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-2xl font-bold mb-6">Measurements</h2>
              <div className="space-y-4">
                <div>
                  <label className="block font-semibold mb-2">
                    Weight: {weight} oz
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="0.5"
                    value={weight}
                    onChange={(e) => setWeight(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">
                    Length: {length} inches
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="12"
                    step="0.5"
                    value={length}
                    onChange={(e) => setLength(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">
                    Diameter: {diameter} inches
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.1"
                    value={diameter}
                    onChange={(e) => setDiameter(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">
                    Smell Intensity: {smellIntensity}/10
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={smellIntensity}
                    onChange={(e) => setSmellIntensity(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">
                    Duration: {duration} seconds
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="600"
                    step="10"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-2xl font-bold mb-4">Location</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { value: LocationType.HOME, label: '🏠 Home', emoji: '🏠' },
                  { value: LocationType.WORK, label: '💼 Work', emoji: '💼' },
                  { value: LocationType.PUBLIC, label: '🏢 Public', emoji: '🏢' },
                  { value: LocationType.OUTDOOR, label: '🌳 Outdoor', emoji: '🌳' },
                ].map((loc) => (
                  <button
                    key={loc.value}
                    type="button"
                    onClick={() => setLocation(loc.value)}
                    className={`p-4 border-2 rounded-xl transition-all ${
                      location === loc.value
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-800'
                    }`}
                  >
                    <div className="text-2xl mb-1">{loc.emoji}</div>
                    <div className="text-sm font-semibold">{loc.label.split(' ')[1]}</div>
                  </button>
                ))}
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-2xl font-bold mb-4">Health Indicators</h2>
              <div className="space-y-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={bloodPresent}
                    onChange={(e) => setBloodPresent(e.target.checked)}
                    className="mr-3 w-5 h-5"
                  />
                  <span>Blood present</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={mucusPresent}
                    onChange={(e) => setMucusPresent(e.target.checked)}
                    className="mr-3 w-5 h-5"
                  />
                  <span>Mucus present</span>
                </label>
                <div>
                  <label className="block font-semibold mb-2">
                    Pain Level: {painLevel}/10
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={painLevel}
                    onChange={(e) => setPainLevel(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-2xl font-bold mb-4">Notes</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any additional observations..."
                className="w-full p-4 border-2 border-gray-200 dark:border-gray-800 rounded-xl bg-transparent resize-none"
                rows={4}
              />
            </Card>

            <div className="flex gap-4">
              <Button type="submit" fullWidth>
                Save Entry
              </Button>
              <Button
                type="button"
                variant="secondary"
                fullWidth
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
