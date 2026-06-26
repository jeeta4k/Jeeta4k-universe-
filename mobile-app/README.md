# Jeeta4K Mobile App

TikTok, Instagram, YouTube, and Kick unified in one mobile app. Copyright-free content feed with live streaming support.

## Features

- 📱 **Unified Live Feed**: Watch short-form videos from all major platforms
- 🎵 **TikTok Shorts**: Fast-paced vertical video content
- 📷 **Instagram Reels**: High-quality visual content
- ⚡ **Kick Streams**: Live streaming and gaming
- ▶️ **YouTube Videos**: Long-form and short content
- 🔍 **Encrypted Search**: Privacy-first search with Forbidden Engine
- 🛍️ **Marketplace**: Creator shop and product discovery
- 👤 **Creator Profile**: Earnings, followers, and analytics
- 🎨 **Dark Theme**: Optimized for night viewing with crimson accents

## Project Structure

```
mobile-app/
├── src/
│   └── screens/
│       ├── LiveFeedScreen.tsx      # Main unified feed (TikTok, Instagram, YouTube, Kick)
│       ├── HomeFeedScreen.tsx      # Home timeline
│       ├── SearchScreen.tsx        # Encrypted search
│       ├── MarketplaceScreen.tsx   # Product discovery
│       └── ProfileScreen.tsx       # Creator profile
├── App.tsx                         # Root navigation setup
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
└── README.md                       # This file
```

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator (any OS)
- Expo Go app on physical device (optional)

### Installation

```bash
# Install dependencies
npm install

# Or use yarn
yarn install
```

### Running the App

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web
npm run web
```

## Architecture

### Navigation

- **Bottom Tab Navigation**: Home, Live Feed, Search, Marketplace, Profile
- **Stack Navigation**: Each tab has its own navigation stack for detailed views

### Screens

#### LiveFeedScreen
The flagship screen featuring:
- Vertical scrolling video feed (TikTok style)
- Platform filtering (All, TikTok, Instagram, Kick, YouTube)
- Snap-to-interval scrolling for immersive experience
- Real-time engagement stats (likes, comments, shares, viewers)
- Creator follow buttons and trending indicators

#### HomeFeedScreen
Social feed with mixed content from followed creators

#### SearchScreen
End-to-end encrypted search using the Forbidden Engine API

#### MarketplaceScreen
Creator shop with product discovery and purchasing

#### ProfileScreen
Creator dashboard with earnings, followers, and settings

## Styling

- **Color Scheme**: Dark theme (#050712 background)
- **Accent Colors**: Crimson (#c41e3a) and Purple (#7c2ae8)
- **Typography**: Weights 600-900, letter spacing for emphasis
- **Platform Colors**:
  - TikTok: Black gradient
  - Instagram: Pink-to-purple gradient
  - Kick: Green-to-emerald gradient
  - YouTube: Red gradient

## API Integration

### LiveFeedScreen API Endpoints

- `GET /api/live-feed` - Fetch unified feed
- `GET /api/live-feed?platform=tiktok` - Filter by platform
- `POST /api/engagement` - Like/comment/share tracking

### Search API

- `POST /api/search/encrypt` - Encrypt search query
- `GET /api/search?q={encrypted}` - Get encrypted results

### Marketplace API

- `GET /api/marketplace/products` - Product listing
- `POST /api/marketplace/purchase` - Create order

## Development

### Adding New Screens

1. Create a new file in `src/screens/YourScreen.tsx`
2. Add the screen to the navigation in `App.tsx`
3. Import and reference in the appropriate Tab Navigator

### Styling Conventions

- Use StyleSheet for performance
- Follow dark theme defaults
- Use emoji icons for mobile-friendly UI
- Maintain consistent spacing (8px, 12px, 16px units)

## Performance Optimization

- FlatList with `pagingEnabled` for smooth scrolling
- Memoization of card components
- Image optimization for mobile
- Lazy loading of off-screen content

## Deployment

### iOS

```bash
eas build --platform ios
eas submit --platform ios
```

### Android

```bash
eas build --platform android
eas submit --platform android
```

## License

© 2026 Jeeta4K. All rights reserved.

## Support

For issues and feature requests, contact: support@jeeta4k.com
