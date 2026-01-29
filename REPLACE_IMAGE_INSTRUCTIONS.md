# 🏔️ Replace Air Theme Background Image

## Current Status
✅ **CSS Implementation**: Complete and working  
✅ **Placeholder Image**: Created (18KB mountain landscape)  
✅ **Web Server**: Serving image correctly  
⏳ **Your Image**: Needs to be added  

## How to Replace with Your Mountain Image

### Step 1: Save Your Image
1. Take the beautiful mountain landscape image you provided
2. Save it as: `static/images/air-background.jpg`
3. **Important**: Use exactly this filename (case-sensitive)

### Step 2: Image Requirements
- **Format**: JPEG (.jpg)
- **Recommended size**: 400x400 pixels or larger
- **Quality**: Medium to high (the CSS will resize it to fit the 40x40px button)

### Step 3: Verify Implementation
1. Replace the current `static/images/air-background.jpg` file
2. Refresh your browser at `http://127.0.0.1:5004`
3. Look at the air theme button (🌬️ wind icon) in the top navigation
4. You should see your mountain landscape as the circular background

## Current CSS Implementation

The air theme button now uses:
```css
.theme-btn[data-theme="air"] {
    background: linear-gradient(135deg, #4CAF50, #81C784), url('../images/air-background.jpg');
    background-size: cover;
    background-position: center;
}
```

## Features
- 🏔️ **Mountain background** shows through clearly
- 🌿 **Minimal green overlay** (only for fallback if image fails to load)
- ✨ **Hover effects** enhance the image
- 👁️ **White wind icon** with shadow for visibility
- 🔄 **Smooth transitions** and scaling

## Test Page
You can also test the button styling by opening: `test-theme-button.html` in your browser.

## Troubleshooting
If the image doesn't appear:
1. Check the file exists: `static/images/air-background.jpg`
2. Verify the filename is exactly correct (case-sensitive)
3. Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
4. Check browser developer tools for any 404 errors

Once you replace the image, the air theme button will display your beautiful mountain landscape! 🎉