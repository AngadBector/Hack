# INNOVENGERS - Environmental Awareness Website Requirements

## Project Overview
A complete, responsive environmental awareness website focusing on **Air Pollution and Water Cleanliness in India** with Flask backend, HTML/CSS frontend, and SQLite database.

## Tech Stack
- **Backend**: Flask (Python)
- **Frontend**: HTML/CSS/JavaScript
- **Database**: SQLite
- **UI Style**: Animated background (GTA-6 website inspired), glass-morphism, icons-rich design

## Core Functional Requirements

### 1. Home Page
- Landing page with quote-based hero section
- Dynamic background video switching (air/water themes)
- CTA buttons: "Take Action" and "View Rewards"
- Navigation with dropdown menus
- Mode switcher (Air 🌬️ / Water 💧)
- User profile icon (top-right)

### 2. Air Pollution Section
- **Live AQI Display**: Placeholder with ranges
  - Excellent (0-50)
  - Good (51-100) 
  - Not Good (101-200)
  - Poor (201-300+)
- Reasons for air pollution in India
- Historical AQI trends graph (mock data)
- City-wise air pollution comparison
- Solutions and prevention measures
- **Theme Colors**: Light green, black, whitish, silver

### 3. Water Cleanliness Section
- Water Quality Index (WQI) explanation
- Contamination causes and sources
- WHO advisory information
- Historical water quality degradation graphs
- Prevention and conservation measures
- **Theme Color**: Blue variations

### 4. News & Awareness Section
- Separate story categories:
  - Air pollution impact stories
  - Water contamination cases
  - Positive environmental initiatives
  - Government programs and policies
- Case studies with affected citizen information (educational purpose)
- Success stories and community impact

### 5. User Profile System
**Profile Information:**
- Name, contact number, Aadhaar number, city
- User dashboard with personal stats

**Reward System:**
- Contribution streak tracking
- Total points accumulated
- Achievement badges
- Certificates earned
- Leaderboard ranking

**Ranking Rewards:**
- Rank 1-10: Premium eco gift + certificate
- Rank 11-50: Eco-friendly products + certificate
- Rank 51-100: Digital certificates + recognition
- Participation rewards for all contributors

### 6. Rewards & Tasks System
**Eco-Tasks:**
- Report pollution incidents
- Participate in clean-up drives
- Share awareness content
- Complete environmental challenges
- Submit eco-friendly initiatives

**Points System:**
- Task completion points
- Quality-based bonus points
- Streak multipliers
- Community engagement rewards

### 7. Public Input Section
**Submission Features:**
- Image/video evidence upload
- City selection dropdown
- Problem category selection
- Detailed description field
- GPS location (optional)
- Anonymous reporting option

**Categories:**
- Air pollution incidents
- Water contamination
- Waste management issues
- Illegal dumping
- Environmental violations

### 8. Contact & Support
- Pollution control board contacts
- NGO partnerships and contacts
- Emergency helplines
- Government department contacts
- Local environmental authorities
- Support ticket system

### 9. AI Chatbot
- Simple chatbot interface
- Default response: "Output Not Supported" for all inputs
- Future-ready for AI integration
- Clean UI matching overall design

## Technical Requirements

### Backend (Flask)
- RESTful API endpoints
- User authentication system
- File upload handling
- Database operations (CRUD)
- Session management
- API-ready structure for future integrations

### Database (SQLite)
**Required Tables:**
- Users (profile, authentication)
- Tasks (eco-tasks, submissions)
- Rewards (points, achievements)
- Reports (pollution incidents)
- News (articles, stories)
- Leaderboard (rankings, stats)

### Frontend
- Responsive design (mobile-first)
- Smooth animations and transitions
- Glass-morphism card effects
- Icon-rich interface
- Interactive charts and graphs
- Video background integration

### Data Requirements
- **Mock Data**: AQI values, WQI measurements, historical trends
- **Sample Content**: News articles, success stories, case studies
- **Placeholder APIs**: Ready for government data integration
- **Test Users**: Sample profiles and leaderboard data

## UI/UX Requirements

### Design Principles
- Clean, modern interface
- Maximum meaningful icons usage
- Soft gradients and glass effects
- Smooth hover animations
- Intuitive navigation
- Accessibility compliance

### Color Schemes
- **Air Section**: Light green, black, white, silver
- **Water Section**: Blue variations
- **General**: Dark theme with transparency effects
- **Accents**: Gold for rewards, green for eco-actions

### Responsive Breakpoints
- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

## Performance Requirements
- Fast loading times (<3 seconds)
- Optimized images and videos
- Efficient database queries
- Smooth animations (60fps)
- Cross-browser compatibility

## Security Requirements
- Input validation and sanitization
- Secure file upload handling
- SQL injection prevention
- XSS protection
- User data privacy compliance

## Future Scalability
- API-ready architecture
- Government data integration capability
- Real-time notifications system
- Mobile app compatibility
- Multi-language support ready

## Deployment Requirements
- Production-ready Flask configuration
- Environment variables setup
- Database migration scripts
- Static file optimization
- Error handling and logging

## Success Metrics
- User engagement and retention
- Task completion rates
- Community participation
- Pollution report submissions
- Educational content consumption