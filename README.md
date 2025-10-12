# macbook-kernel

A sophisticated macOS desktop experience simulation built with Svelte, featuring authentic macOS interface design and smooth animations. Perfect for showcasing portfolios with a unique, interactive approach.

![macOS Web Simulation](https://img.shields.io/badge/macOS-Simulation-blue?style=flat-square)
![Svelte 5](https://img.shields.io/badge/Svelte-5-FF3E00?style=flat-square&logo=svelte)
![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF?style=flat-square&logo=vite)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=flat-square&logo=typescript)

## Features

- **Authentic macOS Experience**: Pixel-perfect recreation of macOS Big Sur/Monterey interface
- **Interactive Desktop**: Functional desktop with folder management and window operations
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Lightning Fast**: Built with Vite for optimal performance
- **Smooth Animations**: Native-feeling spring animations and transitions
- **Modular Apps**: Calculator, Calendar, Wallpapers, and Finder applications
- **Portfolio Integration**: Work Experience, Projects, and folders on desktop
- **Theme Support**: Light and dark mode compatibility

## Tech Stack

- **Framework**: [Svelte 5](https://svelte.dev/) with Runes
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: TypeScript
- **Styling**: Modern CSS with custom properties
- **Animations**: Popmotion
- **Icons**: Unplugin Icons with Iconify
- **Package Manager**: PNPM
- **Drag & Drop**: Neo Drag for window management
- **Fonts**: Inter from Fontsource
- **Date Handling**: date-fns
- **PWA**: Vite PWA Plugin
- **Image Processing**: Vite Imagetools
- **CSS Processing**: Lightning CSS

## Installation

```bash
# Clone the repository
git clone https://github.com/esrakllci/Portfolio.git

# Navigate to project directory
cd Portfolio

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

## Development Scripts

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm serve

# Type checking
pnpm check
```

## Customization

### Desktop Folders

The desktop includes three main portfolio sections:

- **Work Experience**: Showcase your professional journey
- **Projects**: Display your development projects

### Applications

- **Calculator**: Functional calculator with macOS design
- **Calendar**: Interactive calendar application
- **Wallpapers**: Dynamic wallpaper selection
- **Finder**: File system browser (customizable)

### Theming

Supports macOS-style light and dark themes with system preference detection.

## Responsive Behavior

- **Desktop**: Full macOS experience with all features
- **Tablet**: Optimized touch interactions
- **Mobile**: Simplified interface maintaining core functionality

## Project Structure

```
src/
├── components/          # Svelte components
│   ├── Desktop/        # Desktop environment
│   ├── Dock/           # Application dock
│   ├── TopBar/         # Menu bar
│   ├── apps/           # Individual applications
│   └── SVG/            # Icon components
├── configs/            # Configuration files
├── helpers/            # Utility functions
├── state/              # State management
└── css/                # Global styles
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Esra Kelleci**

- GitHub: [@esrakelleci](https://github.com/esrakllci)
- Email: esrakellecii@gmail.com

## Acknowledgments

- Apple Inc. for the original macOS design inspiration
- Svelte team for the amazing framework
- The open-source community for various tools and libraries used

---

⭐ Star this repository if you found it helpful!
