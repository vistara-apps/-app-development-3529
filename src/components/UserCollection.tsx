import { NFT } from '../types';
import NFTCard from './NFTCard';

interface UserCollectionProps {
  ownedNFTs: NFT[];
  onRedeem: (nft: NFT) => void;
}

export default function UserCollection({ ownedNFTs, onRedeem }: UserCollectionProps) {
  if (ownedNFTs.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-fitness w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🎨</span>
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">No NFTs Yet</h3>
          <p className="text-text-secondary mb-6">
            Start building your fitness NFT collection by purchasing from the marketplace or minting your own content.
          </p>
          <div className="space-y-2">
            <button className="btn-primary w-full">
              🏪 Browse Marketplace
            </button>
            <button className="btn-secondary w-full">
              ⚡ Mint Your First NFT
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary mb-2">My Collection</h2>
        <p className="text-text-secondary">
          You own {ownedNFTs.length} fitness NFT{ownedNFTs.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ownedNFTs.map((nft) => (
          <NFTCard
            key={nft.tokenId}
            nft={nft}
            variant="static"
            onRedeem={onRedeem}
            showRedeemButton={Boolean(nft.utility)}
          />
        ))}
      </div>
    </div>
  );
}