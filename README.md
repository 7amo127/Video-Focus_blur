# 🎥 Auto Pause Video Player

A smart HTML5 video player that automatically pauses when you switch tabs or windows and resumes playback when you return. Perfect for ensuring you never miss a moment of your video content.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 📦 Repository

**GitHub**: [https://github.com/7amo127/Video-Focus_blur.git](https://github.com/7amo127/Video-Focus_blur.git)

## ✨ Features

- 🔄 **Auto Pause/Resume** - Automatically pauses video when switching tabs and resumes on return
- 🎯 **Smart State Tracking** - Only auto-resumes if the video was playing before you left
- 📁 **File Upload Support** - Load local video files directly from your device
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 📊 **Real-time Status** - Visual indicators for tab focus, video state, and auto-pause status
- 🎛️ **Manual Controls** - Full control with play, pause, and toggle buttons
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🌐 **Zero Dependencies** - Pure HTML, CSS, and JavaScript (no frameworks required)
- ⚡ **Lightweight** - Single file, under 10KB
- 🔒 **Privacy Focused** - All processing happens locally in your browser

## 🚀 Quick Start

### Installation

#### Option 1: Clone from GitHub
```bash
git clone https://github.com/7amo127/Video-Focus_blur.git
cd Video-Focus_blur
```

#### Option 2: Download ZIP
1. Go to [https://github.com/7amo127/Video-Focus_blur.git](https://github.com/7amo127/Video-Focus_blur.git)
2. Click the green "Code" button
3. Select "Download ZIP"
4. Extract the files

### Running the Project

#### Option 1: Direct Use
1. Open the HTML file in any modern web browser
2. Start playing videos immediately!

#### Option 2: Web Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 📖 How It Works

The player uses the `window` `blur` and `focus` events to detect when users switch away from the tab:

```javascript
// Detects when user leaves the tab
window.addEventListener('blur', function() {
    if (autoPauseEnabled && !video.paused) {
        wasPlayingBeforeBlur = true;
        video.pause();
    }
});

// Detects when user returns
window.addEventListener('focus', function() {
    if (autoPauseEnabled && wasPlayingBeforeBlur) {
        video.play();
        wasPlayingBeforeBlur = false;
    }
});
```

## 🎮 Usage

### Basic Operation
1. **Load a Video**: Click "Load Your Video" to select a local video file
2. **Play**: Click the Play button or use the video controls
3. **Switch Tabs**: Try switching to another tab - the video pauses automatically
4. **Return**: Switch back - the video resumes where you left off

### Manual Controls
- **Play Button**: Start video playback
- **Pause Button**: Pause the video (prevents auto-resume)
- **Toggle Auto-Pause**: Enable/disable the automatic pause feature
- **Video Controls**: Standard HTML5 video controls (play, pause, volume, fullscreen)

### Status Indicators
- **Tab Status**: Shows if the current tab is active or inactive
- **Video Status**: Displays whether the video is playing or paused
- **Auto-Pause Status**: Indicates if the auto-pause feature is enabled

## 🛠️ Customization

### Changing the Default Video
Replace the source in the `<video>` tag:
```html
<video id="myVideo" controls>
    <source src="your-video.mp4" type="video/mp4">
</video>
```

### Modifying Colors
Update the CSS gradient in the `body` style:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adding Multiple Video Formats
```html
<video id="myVideo" controls>
    <source src="video.mp4" type="video/mp4">
    <source src="video.webm" type="video/webm">
    <source src="video.ogg" type="video/ogg">
</video>
```

## 📋 Supported Video Formats

- **MP4** (H.264) - Recommended for best compatibility
- **WebM** (VP8/VP9)
- **Ogg** (Theora)
- **MOV** (QuickTime)
- **AVI** (depending on browser codec support)

## 🌐 Browser Compatibility

| Browser | Version | Auto-Pause | File Upload |
|---------|---------|------------|-------------|
| Chrome  | 90+     | ✅         | ✅          |
| Firefox | 88+     | ✅         | ✅          |
| Safari  | 14+     | ✅         | ✅          |
| Edge    | 90+     | ✅         | ✅          |
| Opera   | 76+     | ✅         | ✅          |

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup and video element
- **CSS3**: Modern styling with flexbox, gradients, and transitions
- **JavaScript (ES6+)**: Event handling and DOM manipulation

### Key Functions
- `updateVideoStatus()` - Updates the UI based on video playback state
- `blur` event listener - Handles tab/window switching away
- `focus` event listener - Handles returning to the tab
- File API - Handles local video file uploads

### Performance
- **Load Time**: < 100ms
- **Memory Usage**: ~5-10MB (depending on video size)
- **CPU Usage**: Minimal (only event listeners)

## 🐛 Troubleshooting

### Video Won't Auto-Resume
**Issue**: Video doesn't play automatically when returning to the tab  
**Solution**: Some browsers block auto-play. Make sure the video was playing before you switched tabs, or manually click play.

### File Upload Not Working
**Issue**: Selected video file doesn't load  
**Solution**: Ensure the file is a supported video format (MP4, WebM, Ogg). Large files may take time to load.

### Auto-Pause Not Working
**Issue**: Video continues playing in background  
**Solution**: Check that "Auto-Pause Status" shows "Enabled". Click "Enable Auto-Pause" if disabled.

### Special Characters in Filename
**Issue**: Video with Arabic or special characters won't load  
**Solution**: Use the file upload feature instead of hardcoding the path. The File API handles special characters correctly.

