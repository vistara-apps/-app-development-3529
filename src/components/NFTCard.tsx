import { NFT } from '../types';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useState } from 'react';
import { Zap, Award, Utensils, Key, Trophy } from 'lucide-react';

interface NFTCardProps {
  nft: NFT;
  variant: 'static' | 'forSale';
  onPurchase?: (nft: NFT) => void;
  onRedeem?: (nft: NFT) => void;
  showRedeemButton?: boolean;
}

export default function NFTCard({ nft, variant, onPurchase, onRedeem, showRedeemButton }: NFTCardProps) {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [purchased, setPurchased] = useState(false);
  const { createSession } = usePaymentContext();

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'workout': return <Zap className="h-4 w-4" />;
      case 'nutrition': return <Utensils className="h-4 w-4" />;
      case 'access': return <Key className="h-4 w-4" />;
      case 'progress': return <Trophy className="h-4 w-4" />;
      default: return <Award className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'workout': return 'text-blue-400';
      case 'nutrition': return 'text-green-400';
      case 'access': return 'text-purple-400';
      case 'progress': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const handlePurchase = async () => {
    if (!onPurchase) return;
    
    setIsPurchasing(true);
    try {
      await createSession(`$${nft.price}`);
      onPurchase(nft);
      setPurchased(true);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setIsPurchasing(false);
    }
  };

  const handleRedeem = () => {
    if (onRedeem) {
      onRedeem(nft);
    }
  };

  return (
    <div className="card p-0 overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
      {/* Image */}
      <div className="relative">
        <img
          src={nft.imageUrl}
          alt={nft.name}
          className="w-full h-48 object-cover"
        />
        
        {/* Category Badge */}
        <div className={`absolute top-3 left-3 flex items-center space-x-1 px-2 py-1 rounded-full bg-black/70 backdrop-blur-sm ${getCategoryColor(nft.category)}`}>
          {getCategoryIcon(nft.category)}
          <span className="text-xs font-medium capitalize">{nft.category}</span>
        </div>

        {/* Price Badge (for sale variant) */}
        {variant === 'forSale' && nft.isForSale && (
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-accent/90 backdrop-blur-sm text-white text-sm font-bold">
            {nft.price} ETH
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-1 line-clamp-2">
            {nft.name}
          </h3>
          <p className="text-text-secondary text-sm line-clamp-3">
            {nft.description}
          </p>
        </div>

        {/* Utility */}
        {nft.utility && (
          <div className="bg-bg/50 rounded-lg p-3 border border-gray-600">
            <p className="text-accent text-xs font-medium mb-1">🎁 UTILITY</p>
            <p className="text-text-secondary text-sm">{nft.utility}</p>
          </div>
        )}

        {/* Creator Info */}
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>Creator: {nft.creatorAddress.slice(0, 6)}...{nft.creatorAddress.slice(-4)}</span>
          <span>Royalty: {nft.royalties}%</span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          {variant === 'forSale' && nft.isForSale && !purchased && (
            <button
              onClick={handlePurchase}
              disabled={isPurchasing}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPurchasing ? 'Processing...' : `Buy for ${nft.price} ETH`}
            </button>
          )}

          {purchased && (
            <div className="w-full py-3 px-6 bg-green-600 text-white text-center rounded-lg font-semibold">
              ✅ Purchased Successfully!
            </div>
          )}

          {showRedeemButton && nft.utility && (
            <button
              onClick={handleRedeem}
              className="w-full btn-accent"
            >
              🎁 Redeem Service
            </button>
          )}

          {variant === 'static' && !showRedeemButton && (
            <div className="w-full py-3 px-6 bg-surface text-text-secondary text-center rounded-lg font-semibold border border-gray-600">
              In Your Collection
            </div>
          )}
        </div>
      </div>
    </div>
  );
}