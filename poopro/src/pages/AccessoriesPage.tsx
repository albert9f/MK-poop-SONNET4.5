/**
 * PooPro - Accessories Store Page
 * Apple-style accessories for your poop tracking journey
 */

import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const AccessoriesPage = () => {
  const accessories = [
    {
      id: 'smart-scale',
      name: 'PooPro Smart Scale',
      price: 129.99,
      image: '⚖️',
      description: 'Precision weight tracking with Bluetooth connectivity',
      features: [
        'Accurate to 0.1 oz',
        'Auto-sync to your device',
        'Water-resistant design',
        'Battery lasts 6 months',
      ],
    },
    {
      id: 'premium-sub',
      name: 'PooPro Premium',
      price: 9.99,
      image: '⭐',
      description: 'Unlock advanced analytics and cloud sync',
      features: [
        'Cloud backup & sync',
        'Advanced AI insights',
        'Export unlimited reports',
        'Priority support',
      ],
    },
    {
      id: 'field-guide',
      name: 'The Complete Field Guide',
      price: 24.99,
      image: '📖',
      description: 'Expert knowledge on digestive health',
      features: [
        '200+ page handbook',
        'Bristol Scale deep dive',
        'Dietary recommendations',
        'Emergency protocols',
      ],
    },
    {
      id: 'stickers',
      name: 'PooPro Sticker Pack',
      price: 4.99,
      image: '🏷️',
      description: 'Express yourself with 50+ poop-themed stickers',
      features: [
        '50+ unique designs',
        'Waterproof vinyl',
        'Perfect for laptops',
        'Show your pride',
      ],
    },
    {
      id: 'tshirt',
      name: 'PooPro T-Shirt',
      price: 29.99,
      image: '👕',
      description: 'Comfortable cotton tee with the PooPro logo',
      features: [
        '100% organic cotton',
        'Sizes XS to XXL',
        'Machine washable',
        'Subtle logo design',
      ],
    },
    {
      id: 'mug',
      name: 'PooPro Ceramic Mug',
      price: 14.99,
      image: '☕',
      description: 'Start your morning with a smile',
      features: [
        '12 oz capacity',
        'Microwave safe',
        'Dishwasher safe',
        'Bristol Scale diagram',
      ],
    },
  ];

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Accessories</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Enhance your PooPro experience with these essential accessories.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accessories.map((accessory) => (
            <Card key={accessory.id} padding="lg">
              <div className="text-center mb-4">
                <div className="text-8xl mb-4">{accessory.image}</div>
                <h3 className="text-2xl font-bold mb-2">{accessory.name}</h3>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                  ${accessory.price.toFixed(2)}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {accessory.description}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-bold mb-3">Features:</h4>
                <ul className="space-y-2">
                  {accessory.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <span className="mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button fullWidth>Add to Cart</Button>
            </Card>
          ))}
        </div>

        <Card padding="lg" className="mt-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">PooPro Care+</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              Get 10% off all accessories with annual Premium subscription
            </p>
            <div className="flex justify-center gap-4">
              <Button>Learn More</Button>
              <Button variant="secondary">View Premium Plans</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
