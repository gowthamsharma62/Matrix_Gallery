# Matrix Gallery - Pure HTML/CSS/JavaScript Version

A stunning Matrix-themed image gallery application built with vanilla HTML, CSS, and JavaScript. Features animated rain effects, neon green cyberpunk aesthetics, and organized category-based uploads.

## 🌟 Features

### Visual Design
- **Animated Matrix Rain** - Canvas-based falling green code with varying speeds
- **Neon Green Glows** - Authentic cyberpunk aesthetic with pulsing effects
- **Smooth Animations** - CSS transitions, hover effects, and staggered reveals
- **Responsive Layout** - Works on desktop, tablet, and mobile devices

### Core Functionality
- **5 Upload Categories** - Separate sections for different image types:
  - 🔒 Security
  - 👤 Personnel
  - 📹 Surveillance
  - 📁 Archive
  - ⚠️ Classified
- **Drag & Drop Upload** - Easy file uploads with visual feedback
- **File Validation** - Supports JPG, PNG, WEBP up to 10MB
- **LocalStorage Persistence** - Images saved in browser storage
- **Full-Screen Preview** - Click images for lightbox modal view
- **Sort Options** - Sort by upload date or file size
- **Image Metadata** - Display filename, size, and timestamp

## 🚀 Quick Start

### No Installation Required!

1. **Download and extract** the ZIP file
2. **Double-click** `index.html`
3. **Start uploading** images!

That's it! No server, no dependencies, no configuration needed.

## 📂 Project Structure

```
matrix-gallery/
├── index.html      # Main HTML structure
├── style.css       # All styles and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 💾 Storage

Uses browser localStorage to persist images. Each category stores images separately under keys like `matrix_images_security`, `matrix_images_personnel`, etc.

## 🎨 Customization

### Change Colors
Edit `style.css` - Replace `#00ff41` with your color

### Modify Categories
Edit `script.js` categories object and update navbar buttons in `index.html`

### Adjust File Size
Change `MAX_FILE_SIZE` in `script.js`

## 🔧 Technical Stack

- Pure HTML5, CSS3, JavaScript
- Canvas API for Matrix rain
- LocalStorage for persistence
- FileReader API for uploads
- No frameworks or libraries required

## 📱 Browser Support

✅ Chrome/Edge 90+, Firefox 88+, Safari 14+, Opera 76+

## 🐛 Troubleshooting

**Images not saving?** Check localStorage quota in DevTools
**Rain not working?** Ensure Canvas API is supported
**Upload fails?** Verify file format (JPG, PNG, WEBP) and size (<10MB)

## 📄 License

Free for personal and commercial use.

---

**Enjoy your Matrix Gallery! 🟢**
