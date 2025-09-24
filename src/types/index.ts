export interface User {
  walletAddress: string;
  username: string;
  bio: string;
  profilePictureUrl: string;
  socialLinks: string[];
  ownedNFTs: string[];
}

export interface NFT {
  tokenId: string;
  contractAddress: string;
  name: string;
  description: string;
  imageUrl: string;
  metadataUrl: string;
  creatorAddress: string;
  currentOwnerAddress: string;
  price: number;
  listingType: 'fixed' | 'auction';
  royalties: number;
  category: 'workout' | 'nutrition' | 'access' | 'progress';
  utility?: string;
  isForSale: boolean;
}

export interface Transaction {
  transactionHash: string;
  type: 'mint' | 'buy' | 'sell' | 'transfer';
  amount: number;
  timestamp: string;
  nftId: string;
  buyerAddress: string;
  sellerAddress: string;
}

export interface ServiceRedemption {
  redemptionId: string;
  nftId: string;
  userId: string;
  timestamp: string;
  serviceDetails: string;
}