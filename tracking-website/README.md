# Link Tracker - URL Tracking Website

A modern, responsive web application for generating trackable links and monitoring their performance. Built with vanilla HTML, CSS, and JavaScript.

## Features

### 🔗 Link Generation
- Generate unique tracking links for any URL
- Custom link naming for better organization
- Instant link generation with unique IDs
- Copy to clipboard functionality

### 📊 Analytics Dashboard
- Real-time click tracking
- Comprehensive statistics (total links, total clicks, average clicks per link)
- Detailed link performance table
- Creation date and last clicked information

### 💾 Data Persistence
- Local storage for all tracking data
- No server required - everything runs client-side
- Data export functionality
- Bulk data management

### 📱 User Experience
- Responsive design for all devices
- Modern, professional interface
- Toast notifications for user feedback
- Loading animations and visual feedback

## How It Works

1. **Generate Link**: Enter any URL and optionally provide a name
2. **Share**: Copy the generated tracking link and share it
3. **Track**: When someone clicks your link, it's automatically tracked
4. **Analyze**: View detailed analytics in the dashboard

## File Structure

```
tracking-website/
├── index.html          # Main application HTML
├── styles.css          # Styling and responsive design
├── script.js           # Core application logic
└── README.md          # This documentation
```

## Usage

1. Open `index.html` in any modern web browser
2. Enter a URL you want to track in the "Original URL" field
3. Optionally provide a name for your link
4. Click "Generate Tracking Link"
5. Copy and share the generated tracking link
6. Monitor clicks in the Analytics Dashboard

## Technical Details

### Core Components

- **LinkTracker Class**: Main application logic
- **Local Storage**: Data persistence without server
- **URL Parameters**: Tracking mechanism using `?track=ID`
- **Responsive Design**: CSS Grid and Flexbox layout

### Browser Compatibility

- Modern browsers with ES6+ support
- Local Storage API support
- Clipboard API for copy functionality

### Tracking Mechanism

When a user clicks a tracking link:
1. URL parameter `?track=ID` is detected
2. Click count is incremented in local storage
3. User sees a brief tracking confirmation
4. Automatic redirect to original URL after 3 seconds

## Advanced Features

### Debug Console Commands

Open browser console and try:
```javascript
// Add test data
linkTrackerDebug.addTestData();

// Export all data
linkTrackerDebug.exportData();

// View all links
linkTrackerDebug.getLinks();

// Clear all data
linkTrackerDebug.clearData();
```

### Customization

- **Colors**: Modify CSS variables in `styles.css`
- **Redirect Delay**: Change timeout in `showClickPage()` method
- **Storage Key**: Modify `linkTracker_links` in localStorage methods

## Security Considerations

- Client-side only - no server data exposure
- Local storage limited to origin domain
- URL validation to prevent malformed links
- HTML escaping to prevent XSS

## Future Enhancements

- [ ] QR code generation for links
- [ ] Link expiration dates
- [ ] Geographic tracking (with user consent)
- [ ] Bulk link import/export
- [ ] Custom short domain support
- [ ] Advanced analytics charts

## Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## License

This project is open source and available under the MIT License.

---

**Note**: This is a client-side application that uses local storage. Data is stored only in your browser and is not shared with any external services.
