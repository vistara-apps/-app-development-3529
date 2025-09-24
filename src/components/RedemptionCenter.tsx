import { NFT, ServiceRedemption } from '../types';
import { useState } from 'react';
import { Calendar, CheckCircle, Clock, Gift } from 'lucide-react';

interface RedemptionCenterProps {
  ownedNFTs: NFT[];
  redemptions: ServiceRedemption[];
  onRedeem: (nft: NFT) => void;
}

export default function RedemptionCenter({ ownedNFTs, redemptions, onRedeem }: RedemptionCenterProps) {
  const [activeTab, setActiveTab] = useState('available');

  const redeemableNFTs = ownedNFTs.filter(nft => nft.utility && !redemptions.some(r => r.nftId === nft.tokenId));
  const redeemedNFTs = redemptions.map(redemption => {
    const nft = ownedNFTs.find(n => n.tokenId === redemption.nftId);
    return { ...redemption, nft };
  }).filter(r => r.nft);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Service Redemption Center</h2>
        <p className="text-text-secondary">
          Redeem your NFTs for exclusive fitness services and experiences
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-surface rounded-lg p-1">
        <button
          onClick={() => setActiveTab('available')}
          className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
            activeTab === 'available'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <Gift className="h-4 w-4 inline mr-2" />
          Available ({redeemableNFTs.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
            activeTab === 'history'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <Clock className="h-4 w-4 inline mr-2" />
          History ({redeemedNFTs.length})
        </button>
      </div>

      {activeTab === 'available' && (
        <div>
          {redeemableNFTs.length === 0 ? (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <Gift className="w-16 h-16 mx-auto text-text-secondary mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">No Redeemable Services</h3>
                <p className="text-text-secondary mb-6">
                  Purchase NFTs with utility to unlock exclusive fitness services and experiences.
                </p>
                <button className="btn-primary">
                  🏪 Browse Marketplace
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              {redeemableNFTs.map((nft) => (
                <div key={nft.tokenId} className="card p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <img
                      src={nft.imageUrl}
                      alt={nft.name}
                      className="w-full md:w-32 h-32 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-text-primary mb-2">{nft.name}</h3>
                      <p className="text-text-secondary text-sm mb-4 line-clamp-2">{nft.description}</p>
                      
                      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                        <h4 className="text-accent font-medium mb-2 flex items-center">
                          <Gift className="h-4 w-4 mr-2" />
                          Available Service
                        </h4>
                        <p className="text-text-primary text-sm">{nft.utility}</p>
                      </div>
                      
                      <button
                        onClick={() => onRedeem(nft)}
                        className="btn-accent"
                      >
                        🎁 Redeem Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div>
          {redeemedNFTs.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 mx-auto text-text-secondary mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">No Redemption History</h3>
              <p className="text-text-secondary">
                Your redeemed services will appear here once you start using your NFT utilities.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {redeemedNFTs.map((redemption) => (
                <div key={redemption.redemptionId} className="card p-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                    
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h3 className="text-lg font-semibold text-text-primary">{redemption.nft?.name}</h3>
                        <div className="flex items-center text-text-secondary text-sm">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(redemption.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <p className="text-text-secondary text-sm mb-3">{redemption.serviceDetails}</p>
                      
                      <div className="bg-green-900/20 border border-green-700/30 rounded-lg p-3">
                        <p className="text-green-400 text-sm font-medium">✅ Service Redeemed Successfully</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}