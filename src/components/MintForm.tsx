import { useState } from 'react';
import { Upload, Zap, Utensils, Key, Trophy } from 'lucide-react';

interface MintFormProps {
  onMint: (nftData: any) => void;
}

export default function MintForm({ onMint }: MintFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'workout',
    price: '',
    royalties: '10',
    utility: '',
    image: null as File | null
  });
  
  const [isMinting, setIsMinting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const categories = [
    { value: 'workout', label: 'Workout Plan', icon: Zap },
    { value: 'nutrition', label: 'Nutrition Guide', icon: Utensils },
    { value: 'access', label: 'Access Pass', icon: Key },
    { value: 'progress', label: 'Progress Badge', icon: Trophy }
  ];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsMinting(true);

    // Simulate minting process
    setTimeout(() => {
      const newNFT = {
        ...formData,
        tokenId: Date.now().toString(),
        contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
        creatorAddress: '0x1234567890123456789012345678901234567890',
        currentOwnerAddress: '0x1234567890123456789012345678901234567890',
        imageUrl: imagePreview || 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
        metadataUrl: `ipfs://QmExample${Date.now()}`,
        listingType: 'fixed' as const,
        isForSale: true,
        price: parseFloat(formData.price)
      };

      onMint(newNFT);
      setIsMinting(false);
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        category: 'workout',
        price: '',
        royalties: '10',
        utility: '',
        image: null
      });
      setImagePreview(null);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Mint Your Fitness NFT</h2>
          <p className="text-text-secondary">Create and tokenize your fitness content, workout plans, or access passes.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              NFT Image *
            </label>
            <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-primary transition-colors">
              {imagePreview ? (
                <div className="space-y-4">
                  <img src={imagePreview} alt="Preview" className="mx-auto h-32 w-32 object-cover rounded-lg" />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview(null);
                      setFormData({ ...formData, image: null });
                    }}
                    className="text-accent hover:text-accent/80 text-sm"
                  >
                    Change Image
                  </button>
                </div>
              ) : (
                <div>
                  <Upload className="mx-auto h-12 w-12 text-text-secondary mb-4" />
                  <p className="text-text-secondary mb-2">Upload your NFT image</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="image-upload"
                    required
                  />
                  <label htmlFor="image-upload" className="btn-primary cursor-pointer inline-block">
                    Choose File
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                NFT Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Elite HIIT Training Plan"
                className="input w-full"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="input w-full"
                required
              >
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <option key={category.value} value={category.value} className="bg-surface">
                      {category.label}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your fitness NFT, what it includes, and its benefits..."
              rows={4}
              className="input w-full resize-none"
              required
            />
          </div>

          {/* Utility */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Utility (Optional)
            </label>
            <input
              type="text"
              value={formData.utility}
              onChange={(e) => setFormData({ ...formData, utility: e.target.value })}
              placeholder="e.g., Access to exclusive masterclass + 1-on-1 session"
              className="input w-full"
            />
            <p className="text-text-secondary text-xs mt-1">What additional services or benefits does this NFT provide?</p>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Price (ETH) *
              </label>
              <input
                type="number"
                step="0.001"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.05"
                className="input w-full"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Royalties (%) *
              </label>
              <input
                type="number"
                min="0"
                max="50"
                value={formData.royalties}
                onChange={(e) => setFormData({ ...formData, royalties: e.target.value })}
                className="input w-full"
                required
              />
              <p className="text-text-secondary text-xs mt-1">Percentage you'll earn from future resales</p>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isMinting}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed text-lg py-4"
          >
            {isMinting ? 'Minting NFT... ⚡' : 'Mint NFT ⚡'}
          </button>
        </form>

        {isMinting && (
          <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-primary text-center">
              🔥 Your NFT is being minted on Base! This may take a moment...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}