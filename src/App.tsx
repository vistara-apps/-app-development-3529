import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import MiniAppHeader from './components/MiniAppHeader';
import NFTCard from './components/NFTCard';
import FilterBar from './components/FilterBar';
import MintForm from './components/MintForm';
import UserCollection from './components/UserCollection';
import RedemptionCenter from './components/RedemptionCenter';
import { mockNFTs, mockUsers } from './data/mockData';
import { NFT, ServiceRedemption } from './types';

function App() {
  const { address, isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('marketplace');
  const [nfts, setNfts] = useState<NFT[]>(mockNFTs);
  const [redemptions, setRedemptions] = useState<ServiceRedemption[]>([]);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');

  // Filter NFTs based on search and filters
  const filteredNFTs = nfts.filter(nft => {
    // Search filter
    const matchesSearch = nft.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         nft.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Category filter
    const matchesCategory = selectedCategory === 'all' || nft.category === selectedCategory;
    
    // Price filter
    let matchesPrice = true;
    if (priceFilter === 'low') matchesPrice = nft.price < 0.05;
    else if (priceFilter === 'medium') matchesPrice = nft.price >= 0.05 && nft.price <= 0.1;
    else if (priceFilter === 'high') matchesPrice = nft.price > 0.1;
    
    // Only show NFTs that are for sale in marketplace
    const isForSale = currentView === 'marketplace' ? nft.isForSale : true;
    
    return matchesSearch && matchesCategory && matchesPrice && isForSale;
  });

  // Get user's owned NFTs (simulate ownership)
  const getUserOwnedNFTs = (): NFT[] => {
    if (!address) return [];
    
    // Simulate user owning some NFTs
    return nfts.filter(nft => 
      nft.currentOwnerAddress.toLowerCase() === address.toLowerCase() ||
      nft.tokenId === '1' || nft.tokenId === '5' // Mock ownership
    );
  };

  const handlePurchaseNFT = (nft: NFT) => {
    if (!address) {
      alert('Please connect your wallet first');
      return;
    }

    // Update NFT ownership
    setNfts(prevNfts => 
      prevNfts.map(n => 
        n.tokenId === nft.tokenId 
          ? { ...n, currentOwnerAddress: address, isForSale: false }
          : n
      )
    );

    alert(`🎉 Successfully purchased "${nft.name}"! Check your collection.`);
  };

  const handleMintNFT = (nftData: any) => {
    if (!address) {
      alert('Please connect your wallet first');
      return;
    }

    const newNFT: NFT = {
      ...nftData,
      creatorAddress: address,
      currentOwnerAddress: address,
    };

    setNfts(prevNfts => [...prevNfts, newNFT]);
    alert(`🎉 Successfully minted "${nftData.name}"! It's now available in the marketplace.`);
    setCurrentView('marketplace');
  };

  const handleRedeemService = (nft: NFT) => {
    if (!address) {
      alert('Please connect your wallet first');
      return;
    }

    const newRedemption: ServiceRedemption = {
      redemptionId: Date.now().toString(),
      nftId: nft.tokenId,
      userId: address,
      timestamp: new Date().toISOString(),
      serviceDetails: nft.utility || 'Service access granted'
    };

    setRedemptions(prev => [...prev, newRedemption]);
    alert(`🎁 Successfully redeemed service for "${nft.name}"! Check your redemption history.`);
  };

  const renderContent = () => {
    if (!isConnected && currentView !== 'marketplace') {
      return (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="bg-gradient-fitness w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔗</span>
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">Connect Your Wallet</h3>
            <p className="text-text-secondary">
              Please connect your wallet to access this feature and manage your fitness NFTs.
            </p>
          </div>
        </div>
      );
    }

    switch (currentView) {
      case 'marketplace':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-text-primary mb-2">Fitness NFT Marketplace</h2>
              <p className="text-text-secondary">
                Discover and purchase exclusive fitness content, workout plans, and access passes from top creators.
              </p>
            </div>

            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceFilter={priceFilter}
              onPriceFilterChange={setPriceFilter}
            />

            {filteredNFTs.length === 0 ? (
              <div className="text-center py-12">
                <div className="max-w-md mx-auto">
                  <div className="bg-gradient-fitness w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🔍</span>
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">No NFTs Found</h3>
                  <p className="text-text-secondary">
                    Try adjusting your search terms or filters to find the perfect fitness NFT.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNFTs.map((nft) => (
                  <NFTCard
                    key={nft.tokenId}
                    nft={nft}
                    variant="forSale"
                    onPurchase={handlePurchaseNFT}
                  />
                ))}
              </div>
            )}
          </div>
        );

      case 'mint':
        return <MintForm onMint={handleMintNFT} />;

      case 'collection':
        return (
          <UserCollection
            ownedNFTs={getUserOwnedNFTs()}
            onRedeem={handleRedeemService}
          />
        );

      case 'redemptions':
        return (
          <RedemptionCenter
            ownedNFTs={getUserOwnedNFTs()}
            redemptions={redemptions}
            onRedeem={handleRedeemService}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <MiniAppHeader currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">FitNFT Forge</h3>
            <p className="text-text-secondary text-sm mb-4">
              Own Your Fitness Journey through NFTs. Built on Base for the decentralized fitness community.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-text-secondary">
              <span>🏋️ Mint Fitness Content</span>
              <span>🏪 Trade NFTs</span>
              <span>🎁 Redeem Services</span>
              <span>🔐 Token-Gated Access</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;