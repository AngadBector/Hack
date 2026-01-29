# 🌱 INNOVENGERS - Environmental Awareness Platform

A comprehensive web application focused on **Air Pollution and Water Cleanliness in India** with gamified user engagement, real-time environmental data, and community-driven action.

## 🚀 Features

### Core Functionality
- **🌬️ Air Quality Monitoring**: Real-time AQI data with city comparisons and historical trends
- **💧 Water Quality Tracking**: WQI measurements and contamination source analysis
- **👥 User Profiles**: Points, streaks, achievements, and leaderboard system
- **🏆 Rewards System**: Gamified environmental tasks with tier-based rewards
- **📸 Public Reporting**: Image/video evidence submission for pollution incidents
- **📰 News & Awareness**: Environmental stories, government initiatives, and success cases
- **🤖 AI Chatbot**: Simple chatbot interface (expandable for future AI integration)
- **📞 Contact Directory**: Pollution control boards, NGOs, and emergency contacts

### Technical Features
- **Responsive Design**: Mobile-first approach with glass-morphism UI
- **Animated Backgrounds**: GTA-6 inspired video backgrounds with theme switching
- **Real-time Updates**: Mock real-time data updates for AQI/WQI values
- **Interactive Charts**: Historical trends and comparison visualizations
- **File Upload System**: Secure evidence submission with validation
- **User Authentication**: Registration, login, and session management
- **Database Integration**: SQLite with comprehensive schema for all features

## 🛠️ Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Database**: SQLite
- **Charts**: Chart.js
- **Styling**: Custom CSS with CSS Variables, Glass-morphism effects
- **Icons**: Emoji-based for universal compatibility

## 📁 Project Structure

```
innovengers/
├── app.py                 # Main Flask application
├── schema.sql            # Database schema and sample data
├── requirements.txt      # Python dependencies
├── templates/           # HTML templates
│   ├── base.html        # Base template with navigation
│   ├── index.html       # Home page
│   ├── air_pollution.html # Air quality dashboard
│   └── ...              # Other page templates
├── static/              # Static assets
│   ├── css/            # Stylesheets
│   │   ├── base.css    # Base styles and variables
│   │   ├── components.css # Reusable components
│   │   └── home.css    # Home page specific styles
│   ├── js/             # JavaScript files
│   │   ├── base.js     # Core functionality
│   │   └── home.js     # Home page interactions
│   ├── images/         # Image assets
│   ├── videos/         # Background videos
│   └── uploads/        # User uploaded files
└── README.md           # This file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip (Python package manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd innovengers
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Initialize database**
   ```bash
   python -c "from app import init_db; init_db()"
   ```

5. **Run the application**
   ```bash
   python app.py
   ```

6. **Open in browser**
   Navigate to `http://localhost:5000`

## 🎨 Design System

### Color Palette
- **Primary Green**: `#9effa5` (Brand color)
- **Air Theme**: Green gradients (`#00c853` to `#64dd17`)
- **Water Theme**: Blue gradients (`#0277bd` to `#0288d1`)
- **Rewards**: Gold gradients (`#ffd700` to `#ff9100`)
- **Status Colors**: Green (Good), Yellow (Moderate), Orange (Unhealthy), Red (Hazardous)

### Typography
- **Font**: Poppins (Google Fonts)
- **Weights**: 300 (Light), 500 (Medium), 700 (Bold)
- **Responsive**: Clamp-based sizing for scalability

### UI Components
- **Glass-morphism Cards**: Backdrop blur with transparency
- **Animated Buttons**: Hover effects with glow and lift
- **Progress Indicators**: Circular and linear with animations
- **Status Badges**: Color-coded environmental status indicators

## 📊 Database Schema

### Key Tables
- **users**: User profiles, authentication, points, and rankings
- **tasks**: Environmental tasks with categories and point values
- **reports**: Pollution incident reports with evidence
- **news**: Environmental news articles and stories
- **achievements**: Gamification badges and milestones
- **environmental_data**: Historical AQI/WQI data

## 🌟 Key Features Explained

### Gamification System
- **Points**: Earned through task completion and reporting
- **Streaks**: Daily activity tracking with multipliers
- **Achievements**: Milestone-based badges (Eco Warrior, Clean Air Champion)
- **Leaderboard**: Community ranking with tier-based rewards
- **Rewards**: Physical and digital incentives for top performers

### Environmental Data
- **Mock API Ready**: Structured for government API integration
- **Real-time Simulation**: Periodic updates to demonstrate live data
- **Historical Trends**: Multi-year data visualization
- **City Comparisons**: Side-by-side AQI/WQI analysis

### User Engagement
- **Public Voice**: Community reporting with evidence submission
- **News Integration**: Curated environmental stories and updates
- **Contact Directory**: Direct access to environmental authorities
- **Educational Content**: Causes, solutions, and prevention tips

## 🔧 Configuration

### Environment Variables
Create a `.env` file for production:
```
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///innovengers.db
UPLOAD_FOLDER=static/uploads
MAX_CONTENT_LENGTH=16777216
```

### Video Assets
Place background videos in `static/videos/`:
- `air.mp4`: Air quality themed background for green air theme
- `water.mp4`: Water quality themed background for blue water theme

**Video Requirements:**
- Resolution: 1920x1080 minimum
- Format: MP4 (H.264)
- Duration: 30-60 seconds (seamless loop)
- File size: Under 10MB each
- No audio track needed

**Free Video Sources:**
- Pixabay Videos, Pexels Videos, Unsplash Videos
- Search terms: "sky clouds", "wind nature", "water flowing", "ocean waves"

**Note:** The site will work with CSS gradient fallbacks if videos are not available. The UI applies green theming to air.mp4 and blue theming to water.mp4.

## 🚀 Deployment

### Production Setup
1. Set `DEBUG=False` in app.py
2. Configure proper secret key
3. Set up reverse proxy (nginx)
4. Use production WSGI server (gunicorn)
5. Configure SSL certificates

### Scaling Considerations
- Database migration to PostgreSQL
- Redis for session management
- CDN for static assets
- Load balancing for high traffic

## 🤝 Contributing

### Development Guidelines
1. Follow PEP 8 for Python code
2. Use semantic HTML5 elements
3. Maintain CSS variable consistency
4. Write descriptive commit messages
5. Test across different browsers

### Adding New Features
1. Update database schema if needed
2. Create/modify templates
3. Add corresponding CSS/JS
4. Update API endpoints
5. Test thoroughly

## 📱 Browser Support

- **Modern Browsers**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **Mobile**: iOS Safari 13+, Chrome Mobile 80+
- **Features**: CSS Grid, Flexbox, CSS Variables, ES6+

## 🔒 Security Features

- **Input Validation**: All form inputs sanitized
- **File Upload Security**: Type and size restrictions
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Template escaping enabled
- **CSRF Protection**: Flask-WTF integration ready

## 📈 Performance Optimizations

- **Lazy Loading**: Images and videos load on demand
- **CSS/JS Minification**: Production-ready asset compression
- **Database Indexing**: Optimized queries for large datasets
- **Caching Strategy**: Static asset caching headers
- **Image Optimization**: WebP format support

## 🎯 Future Enhancements

### Phase 2 Features
- **Real API Integration**: Government environmental data APIs
- **Mobile App**: React Native companion app
- **Advanced Analytics**: Machine learning predictions
- **Social Features**: User forums and group challenges
- **Multi-language**: Hindi and regional language support

### Technical Improvements
- **Microservices**: Service-oriented architecture
- **Real-time Notifications**: WebSocket integration
- **Advanced Caching**: Redis implementation
- **CI/CD Pipeline**: Automated testing and deployment
- **Monitoring**: Application performance monitoring

## 📞 Support

For technical support or questions:
- **Email**: support@innovengers.com
- **Documentation**: [Wiki Link]
- **Issues**: GitHub Issues
- **Community**: Discord Server

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: GTA-6 website animations
- **Environmental Data**: Central Pollution Control Board (CPCB)
- **Icons**: Emoji-based universal design
- **Community**: Open source contributors and environmental advocates

---

**Made with 💚 for a cleaner environment**

*INNOVENGERS - Empowering communities for environmental action and awareness*