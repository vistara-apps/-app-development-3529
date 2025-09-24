import { NFT, User } from '../types';

export const mockUsers: User[] = [
  {
    walletAddress: '0x1234567890123456789012345678901234567890',
    username: 'FitnessPro',
    bio: 'Certified trainer with 10+ years experience',
    profilePictureUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face',
    socialLinks: ['https://twitter.com/fitnesspro'],
    ownedNFTs: ['1', '2']
  },
  {
    walletAddress: '0x2345678901234567890123456789012345678901',
    username: 'YogaMaster',
    bio: 'Mindful movement and wellness expert',
    profilePictureUrl: 'https://images.unsplash.com/photo-1506629905607-cc4e3d8b17c5?w=150&h=150&fit=crop&crop=face',
    socialLinks: ['https://instagram.com/yogamaster'],
    ownedNFTs: ['3', '4']
  }
];

export const mockNFTs: NFT[] = [
  {
    tokenId: '1',
    contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    name: 'Elite HIIT Training Plan',
    description: 'Exclusive 12-week high-intensity interval training program designed for advanced athletes. Includes personalized nutrition guide and weekly check-ins.',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    metadataUrl: 'ipfs://QmExample1',
    creatorAddress: '0x1234567890123456789012345678901234567890',
    currentOwnerAddress: '0x1234567890123456789012345678901234567890',
    price: 0.05,
    listingType: 'fixed',
    royalties: 10,
    category: 'workout',
    utility: 'Access to exclusive HIIT masterclass + 1-on-1 session',
    isForSale: true
  },
  {
    tokenId: '2',
    contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    name: 'Mindful Yoga Journey',
    description: 'A transformative 30-day yoga experience combining traditional asanas with modern mindfulness techniques.',
    imageUrl: 'https://images.unsplash.com/photo-1506629905607-cc4e3d8b17c5?w=400&h=300&fit=crop',
    metadataUrl: 'ipfs://QmExample2',
    creatorAddress: '0x2345678901234567890123456789012345678901',
    currentOwnerAddress: '0x2345678901234567890123456789012345678901',
    price: 0.03,
    listingType: 'fixed',
    royalties: 15,
    category: 'workout',
    utility: 'Private yoga sessions + meditation guide',
    isForSale: true
  },
  {
    tokenId: '3',
    contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    name: 'Pro Nutrition Protocol',
    description: 'Science-based nutrition plan optimized for muscle building and fat loss. Includes meal prep guides and supplement recommendations.',
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop',
    metadataUrl: 'ipfs://QmExample3',
    creatorAddress: '0x1234567890123456789012345678901234567890',
    currentOwnerAddress: '0x3456789012345678901234567890123456789012',
    price: 0.02,
    listingType: 'fixed',
    royalties: 12,
    category: 'nutrition',
    utility: 'Personalized nutrition consultation + meal planning app access',
    isForSale: true
  },
  {
    tokenId: '4',
    contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    name: 'VIP Gym Access Pass',
    description: 'Exclusive access to premium fitness facilities and classes. Valid for 6 months at partner locations worldwide.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
    metadataUrl: 'ipfs://QmExample4',
    creatorAddress: '0x2345678901234567890123456789012345678901',
    currentOwnerAddress: '0x4567890123456789012345678901234567890123',
    price: 0.1,
    listingType: 'fixed',
    royalties: 8,
    category: 'access',
    utility: '6-month premium gym access + guest passes',
    isForSale: true
  },
  {
    tokenId: '5',
    contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    name: 'Achievement Badge: Marathon Finisher',
    description: 'Commemorative NFT for completing your first marathon. Unlocks exclusive runner community and training resources.',
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
    metadataUrl: 'ipfs://QmExample5',
    creatorAddress: '0x1234567890123456789012345678901234567890',
    currentOwnerAddress: '0x5678901234567890123456789012345678901234',
    price: 0.01,
    listingType: 'fixed',
    royalties: 5,
    category: 'progress',
    utility: 'Elite runner community access + advanced training plans',
    isForSale: false
  },
  {
    tokenId: '6',
    contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    name: 'Strength Training Fundamentals',
    description: 'Complete beginner-friendly strength training course with video tutorials and progressive workout plans.',
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop',
    metadataUrl: 'ipfs://QmExample6',
    creatorAddress: '0x1234567890123456789012345678901234567890',
    currentOwnerAddress: '0x1234567890123456789012345678901234567890',
    price: 0.025,
    listingType: 'fixed',
    royalties: 10,
    category: 'workout',
    utility: 'Video course + form check sessions',
    isForSale: true
  }
];