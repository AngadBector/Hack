# Video Assets for INNOVENGERS

This directory should contain the background videos for the theme switching functionality.

## Required Videos:

### 1. Air Quality Theme Video (`air.mp4`)
- **Theme**: Air quality, atmosphere, sky, clouds
- **Duration**: 30-60 seconds (looping)
- **Resolution**: 1920x1080 (Full HD) minimum
- **Format**: MP4 (H.264 codec)
- **Color Palette**: Green tones (will be themed green in UI)
- **Content Suggestions**:
  - Sky with moving clouds
  - Wind effects on trees or grass
  - Atmospheric scenes with air movement
  - Clean air environments
  - Nature scenes showing fresh air

### 2. Water Quality Theme Video (`water.mp4`)
- **Theme**: Water, rivers, oceans, rain
- **Duration**: 30-60 seconds (looping)
- **Resolution**: 1920x1080 (Full HD) minimum
- **Format**: MP4 (H.264 codec)
- **Color Palette**: Blue tones (will be themed blue in UI)
- **Content Suggestions**:
  - Flowing river or stream
  - Ocean waves (calm or gentle)
  - Raindrops on water surface
  - Underwater scenes with blue lighting
  - Waterfalls or cascading water
  - Clean water bodies

## Video Specifications:

- **File Size**: Keep under 10MB for web performance
- **Compression**: Optimize for web (balance quality vs. file size)
- **Audio**: Remove audio track (videos will be muted)
- **Loop**: Ensure seamless looping without visible cuts
- **Aspect Ratio**: 16:9 (landscape orientation)

## Fallback Options:

If you don't have custom videos, you can use:

1. **Free Stock Video Sources**:
   - Pixabay (pixabay.com/videos)
   - Pexels (pexels.com/videos)
   - Unsplash (unsplash.com/videos)
   - Videvo (videvo.net)

2. **Search Terms**:
   - For air theme: "sky clouds", "wind nature", "atmospheric", "clean air", "trees wind"
   - For water theme: "water flowing", "river stream", "ocean waves", "blue water", "clean water"

3. **CSS Gradient Fallback**:
   If videos are not available, the CSS will automatically fall back to gradient backgrounds:
   - Air theme: Green gradients
   - Water theme: Blue gradients

## Implementation Notes:

- Videos are loaded with `preload="auto"` for smooth transitions
- Only one video plays at a time to optimize performance
- Videos automatically pause when switching themes
- Fallback gradients ensure the site works without videos
- The UI will apply green theming to air.mp4 and blue theming to water.mp4

## File Naming:

- Air Quality theme: `air.mp4`
- Water Quality theme: `water.mp4`

Place these files directly in the `static/videos/` directory.

## Theme Application:

The videos themselves can be any content - the website will apply the appropriate color theming:
- `air.mp4` → Green overlay and green UI elements
- `water.mp4` → Blue overlay and blue UI elements