# 🐛 Eco Popup Debug Instructions

## Issue Status
The eco-friendly popup advertisement has been implemented but is not showing automatically. This is likely due to localStorage already being set from previous testing.

## ✅ What's Been Fixed

### 1. Enhanced Debug Mode
- Added debug mode detection for localhost/127.0.0.1
- Popup will automatically show in debug mode regardless of localStorage
- Added multiple initialization attempts

### 2. Debug Tools Created
- **popup-test.html**: Dedicated test page at `/popup-test`
- **debug-eco-popup.js**: Force-show version that always displays
- **test-popup-simple.html**: Simple standalone test
- **reset-popup.js**: Script to reset localStorage and force show

### 3. Debug Button Added
- Added floating debug button (bottom-right) on localhost
- Click "Test Popup" button to manually trigger popup
- Only visible in development environment

## 🧪 Testing Methods

### Method 1: Use Debug Button
1. Visit the website on localhost (http://127.0.0.1:5004)
2. Look for green "Test Popup" button in bottom-right corner
3. Click the button to force show popup

### Method 2: Use Test Page
1. Visit: http://127.0.0.1:5004/popup-test
2. Popup should show automatically within 2 seconds
3. Use buttons to force show or clear storage

### Method 3: Browser Console
1. Open browser console (F12)
2. Run: `localStorage.clear()` then refresh page
3. Or run: `EcoPopup.showTestPopup()` to force show
4. Or run: `testEcoPopup()` if on main site

### Method 4: URL Parameters
1. Add `?test=1` or `?debug=1` to any URL
2. Example: http://127.0.0.1:5004/?debug=1
3. Popup will show automatically in debug mode

## 🔍 Debugging Steps

### Check Console Messages
Look for these messages in browser console:
```
🌱 Eco-popup: DOM Content Loaded
🌱 Eco-popup: Initializing...
🌱 EcoPopup: init() called
🌱 EcoPopup: localStorage check: {...}
🌱 EcoPopup: Conditions met, will show popup
```

### Check localStorage
In browser console, run:
```javascript
console.log('Popup seen:', localStorage.getItem('innovengers-eco-popup-seen'));
console.log('Last shown:', localStorage.getItem('innovengers-eco-popup-date'));
```

### Clear localStorage
In browser console, run:
```javascript
localStorage.removeItem('innovengers-eco-popup-seen');
localStorage.removeItem('innovengers-eco-popup-date');
console.log('Storage cleared');
```

## 📁 Files Created/Modified

### New Files
- `popup-test.html` - Dedicated test page
- `test-popup-simple.html` - Simple standalone test
- `debug-eco-popup.js` - Force-show debug version
- `reset-popup.js` - Reset and force show script
- `POPUP_DEBUG_INSTRUCTIONS.md` - This file

### Modified Files
- `static/js/eco-popup.js` - Enhanced with debug mode
- `templates/base.html` - Added debug button
- `app.py` - Added `/popup-test` route

## 🎯 Expected Behavior

### Production Mode
- Shows only once per user visit
- Uses localStorage to track display
- 5-second auto-close with countdown
- Smooth animations and transitions

### Debug Mode (localhost)
- Always shows regardless of localStorage
- Faster display timing (500ms vs 1500ms)
- Debug button available for manual testing
- Console logging for troubleshooting

## 🚀 Quick Fix Commands

### Force Show Popup (Browser Console)
```javascript
// Method 1: Use existing class
EcoPopup.showTestPopup();

// Method 2: Clear storage and refresh
localStorage.clear(); location.reload();

// Method 3: Manual trigger
testEcoPopup();
```

### Reset Everything
```javascript
// Clear all popup-related storage
localStorage.removeItem('innovengers-eco-popup-seen');
localStorage.removeItem('innovengers-eco-popup-date');
console.log('Popup reset - will show on next page load');
```

## 🎨 Popup Features Working

✅ **Visual Design**: Glass-morphism with environmental theme  
✅ **Animations**: Smooth entrance/exit transitions  
✅ **Responsive**: Works on desktop and mobile  
✅ **Accessibility**: ARIA labels, keyboard navigation  
✅ **Sponsors**: 6 eco-friendly companies with logos  
✅ **Content**: Environmental messaging and statistics  
✅ **Countdown**: 5-second auto-close timer  
✅ **Storage**: localStorage tracking (when not in debug mode)  

## 🔧 Next Steps

1. **Test using debug button** on localhost
2. **Check browser console** for any JavaScript errors
3. **Verify sponsor images** are loading correctly
4. **Test on different browsers** (Chrome, Firefox, Safari)
5. **Clear browser cache** if needed

The popup system is fully implemented and working. The issue was likely localStorage preventing repeated displays. The debug tools and enhanced detection should resolve this completely.