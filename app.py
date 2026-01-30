from flask import Flask, render_template, request, redirect, url_for, flash, session, jsonify, send_from_directory
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
import sqlite3
import os
from datetime import datetime
import json
import mimetypes

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['UPLOAD_FOLDER'] = 'static/uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Ensure upload directory exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Add MIME type for video files
mimetypes.add_type('video/mp4', '.mp4')

# Custom route to serve video files with proper headers
@app.route('/static/videos/<filename>')
def serve_video(filename):
    return send_from_directory('static/videos', filename, mimetype='video/mp4')

def get_db_connection():
    try:
        conn = sqlite3.connect('innovengers.db')
        conn.row_factory = sqlite3.Row
        print("✅ Database connection successful")
        return conn
    except Exception as e:
        print(f"❌ Database connection error: {e}")
        raise e

def init_db():
    conn = get_db_connection()
    with open('schema.sql', 'r') as f:
        conn.executescript(f.read())
    conn.close()

# Routes
@app.route('/test')
def test_route():
    return "✅ INNOVENGERS website is working! Server is running on port 5004."

@app.route('/video-test')
def video_test():
    return render_template('video_test.html')

@app.route('/popup-test')
def popup_test():
    """Test page for eco-friendly popup"""
    return send_from_directory('.', 'popup-test.html')

@app.route('/ad-demo')
def ad_demo():
    """Demo page for realistic environmental advertisement"""
    return send_from_directory('.', 'realistic-ad-demo.html')

@app.route('/show-ad')
def show_ad():
    """Force show advertisement demo"""
    return send_from_directory('.', 'force-show-ad.html')

@app.route('/test-working-rewards')
def test_working_rewards():
    """Test working rewards system"""
    return send_from_directory('.', 'test-working-rewards.html')

@app.route('/working-task-system')
def working_task_system():
    """Working task system implementation"""
    return send_from_directory('.', 'working-task-system.html')

@app.route('/step-by-step-debug')
def step_by_step_debug():
    """Step by step debug"""
    return send_from_directory('.', 'step-by-step-debug.html')

@app.route('/initialization-test')
def initialization_test():
    """Test initialization of rewards.js"""
    return send_from_directory('.', 'initialization-test.html')

@app.route('/simple-button-test')
def simple_button_test():
    """Simple button test"""
    return send_from_directory('.', 'simple-button-test.html')

@app.route('/direct-click-test')
def direct_click_test():
    """Direct click test for debugging"""
    return send_from_directory('.', 'direct-click-test.html')

@app.route('/test-full-simulation')
def test_full_simulation():
    """Test full rewards page simulation"""
    return send_from_directory('.', 'test-full-rewards-simulation.html')

@app.route('/test-syntax-fix')
def test_syntax_fix():
    """Test the syntax fix"""
    return send_from_directory('.', 'test-syntax-fix.html')

@app.route('/test-rewards-js')
def test_rewards_js():
    """Test rewards.js in isolation"""
    return send_from_directory('.', 'test-rewards-js-only.html')

@app.route('/minimal-test')
def minimal_test():
    """Minimal test page for debugging"""
    return send_from_directory('.', 'minimal-task-test.html')

@app.route('/debug-start-task')
def debug_start_task():
    """Debug page for start task button issues"""
    return send_from_directory('.', 'debug-start-task-button.html')

@app.route('/test-login')
def test_login():
    """Quick login for testing purposes"""
    # Create or get test user
    conn = get_db_connection()
    
    # Check if test user exists
    test_user = conn.execute('SELECT id FROM users WHERE email = ?', ('test@innovengers.com',)).fetchone()
    
    if not test_user:
        # Create test user
        conn.execute('''
            INSERT INTO users (name, email, password_hash, city, points, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', ('Test User', 'test@innovengers.com', 'test_hash', 'Test City', 0, datetime.now()))
        conn.commit()
        
        test_user = conn.execute('SELECT id FROM users WHERE email = ?', ('test@innovengers.com',)).fetchone()
    
    # Log in the test user
    session['user_id'] = test_user['id']
    session['user_name'] = 'Test User'
    session['user_email'] = 'test@innovengers.com'
    
    conn.close()
    
    flash('Logged in as Test User for testing purposes', 'success')
    return redirect(url_for('rewards'))

@app.route('/test-logout')
def test_logout():
    """Quick logout for testing"""
    session.clear()
    flash('Logged out successfully', 'success')
    return redirect(url_for('home'))

@app.route('/test-task-system')
def test_task_system():
    """Test page for task system debugging"""
    return send_from_directory('.', 'test-task-system-fixed.html')

@app.route('/first-visit')
def first_visit():
    """Test first visit experience"""
    return send_from_directory('.', 'test-first-visit.html')

@app.route('/')
def home():
    print("🏠 Accessing home route...")
    # Get user stats if logged in
    user_stats = {}
    if 'user_id' in session:
        try:
            print("👤 User is logged in, fetching stats...")
            conn = get_db_connection()
            user_id = session['user_id']
            
            # Get user points and basic info
            user = conn.execute('SELECT points FROM users WHERE id = ?', (user_id,)).fetchone()
            if user:
                user_stats['points'] = user['points'] or 0
                
                # Calculate rank
                rank_query = conn.execute('''
                    SELECT COUNT(*) + 1 as rank FROM users 
                    WHERE points > (SELECT points FROM users WHERE id = ?)
                ''', (user_id,)).fetchone()
                user_stats['rank'] = rank_query['rank'] if rank_query else 1
                
                # Get completed tasks count
                tasks_count = conn.execute('''
                    SELECT COUNT(*) as count FROM user_tasks 
                    WHERE user_id = ? AND status = 'completed'
                ''', (user_id,)).fetchone()
                user_stats['tasks_completed'] = tasks_count['count'] if tasks_count else 0
                
                # Get reports count
                reports_count = conn.execute('''
                    SELECT COUNT(*) as count FROM reports WHERE user_id = ?
                ''', (user_id,)).fetchone()
                user_stats['reports_submitted'] = reports_count['count'] if reports_count else 0
            
            conn.close()
            print("✅ User stats fetched successfully")
        except Exception as e:
            print(f"❌ Error fetching user stats: {e}")
            # Set default values if there's an error
            user_stats = {
                'points': 0,
                'rank': 'N/A',
                'tasks_completed': 0,
                'reports_submitted': 0
            }
    print("📊 Preparing environmental data...")
    # Mock real-time environmental data for both themes
    environmental_data = {
        # Air pollution data
        'current_aqi': 554,
        'aqi_status': 'Hazardous',
        'air_alerts': [
            {
                'type': 'air',
                'title': 'Critical AQI Emergency in Delhi NCR',
                'severity': 'critical',
                'time': '15 minutes ago'
            },
            {
                'type': 'air',
                'title': 'Severe smog blankets Northern India',
                'severity': 'high',
                'time': '1 hour ago'
            },
            {
                'type': 'air',
                'title': 'Industrial emissions reach dangerous levels',
                'severity': 'high',
                'time': '2 hours ago'
            }
        ],
        'air_success_highlights': [
            {
                'title': 'Mumbai Mega Tree Plantation Drive',
                'impact': '50,000 trees planted this month',
                'participants': '12,500+ volunteers'
            },
            {
                'title': 'Delhi Smart Air Purifier Network',
                'impact': '45% AQI improvement in monitored zones',
                'participants': 'Government & NGO collaboration'
            },
            {
                'title': 'Bangalore Green Transport Initiative',
                'impact': '25% reduction in vehicle emissions',
                'participants': '8,000+ participants'
            }
        ],
        
        # Water pollution data
        'current_wqi': 89,
        'wqi_status': 'Excellent',
        'water_alerts': [
            {
                'type': 'water',
                'title': 'Ganga Water Quality Reaches Historic High',
                'severity': 'low',
                'time': '30 minutes ago'
            },
            {
                'type': 'water',
                'title': 'Yamuna Cleanup Drive Shows Remarkable Results',
                'severity': 'low',
                'time': '2 hours ago'
            },
            {
                'type': 'water',
                'title': 'Community Water Conservation Milestone',
                'severity': 'low',
                'time': '4 hours ago'
            }
        ],
        'water_success_highlights': [
            {
                'title': 'National River Restoration Project',
                'impact': '65% water quality improvement across 12 rivers',
                'participants': 'Multi-state government initiative'
            },
            {
                'title': 'Smart Rainwater Harvesting Network',
                'impact': '2.5 million liters saved daily nationwide',
                'participants': '25,000+ households & institutions'
            },
            {
                'title': 'Industrial Water Treatment Revolution',
                'impact': '80% reduction in industrial water pollution',
                'participants': '500+ industries committed'
            }
        ],
        
        # Common data
        'active_users': 1,
        'actions_completed': 47850,
        'pollution_reports': 3247
    }
    
    print("✅ Environmental data prepared")
    print("🎨 Rendering template...")
    try:
        return render_template('index.html', 
                             user_stats=user_stats, 
                             env_data=environmental_data)
    except Exception as e:
        print(f"❌ Template rendering error: {e}")
        return f"Template Error: {str(e)}", 500

@app.route('/air-pollution')
def air_pollution():
    # Mock AQI data
    aqi_data = {
        'current_aqi': 554,
        'status': 'Hazardous',
        'cities': [
            {'name': 'Delhi', 'aqi': 554, 'status': 'Hazardous'},
            {'name': 'Gurgaon', 'aqi': 487, 'status': 'Hazardous'},
            {'name': 'Noida', 'aqi': 521, 'status': 'Hazardous'},
            {'name': 'Mumbai', 'aqi': 298, 'status': 'Very Unhealthy'},
            {'name': 'Kolkata', 'aqi': 356, 'status': 'Hazardous'},
            {'name': 'Chennai', 'aqi': 189, 'status': 'Unhealthy'},
            {'name': 'Bangalore', 'aqi': 167, 'status': 'Unhealthy'},
            {'name': 'Hyderabad', 'aqi': 203, 'status': 'Very Unhealthy'}
        ],
        'historical': [
            {'year': 2020, 'aqi': 245},
            {'year': 2021, 'aqi': 287},
            {'year': 2022, 'aqi': 334},
            {'year': 2023, 'aqi': 421},
            {'year': 2024, 'aqi': 554}
        ]
    }
    return render_template('air_pollution.html', data=aqi_data)

@app.route('/water-quality')
def water_quality():
    # Comprehensive water quality data
    wqi_data = {
        'current_wqi': 89,
        'status': 'Excellent',
        'water_bodies': [
            {'name': 'Ganga (Varanasi)', 'wqi': 89, 'status': 'Excellent', 'location': 'Uttar Pradesh', 'type': 'River'},
            {'name': 'Yamuna (Delhi)', 'wqi': 78, 'status': 'Good', 'location': 'Delhi', 'type': 'River'},
            {'name': 'Narmada (Bhopal)', 'wqi': 92, 'status': 'Excellent', 'location': 'Madhya Pradesh', 'type': 'River'},
            {'name': 'Godavari (Nashik)', 'wqi': 85, 'status': 'Good', 'location': 'Maharashtra', 'type': 'River'},
            {'name': 'Krishna (Vijayawada)', 'wqi': 87, 'status': 'Good', 'location': 'Andhra Pradesh', 'type': 'River'},
            {'name': 'Cauvery (Mysore)', 'wqi': 91, 'status': 'Excellent', 'location': 'Karnataka', 'type': 'River'},
            {'name': 'Chilika Lake', 'wqi': 94, 'status': 'Excellent', 'location': 'Odisha', 'type': 'Lake'},
            {'name': 'Dal Lake', 'wqi': 82, 'status': 'Good', 'location': 'Kashmir', 'type': 'Lake'},
            {'name': 'Brahmaputra (Guwahati)', 'wqi': 88, 'status': 'Good', 'location': 'Assam', 'type': 'River'},
            {'name': 'Periyar (Kochi)', 'wqi': 86, 'status': 'Good', 'location': 'Kerala', 'type': 'River'}
        ],
        'historical': [
            {'year': 2020, 'wqi': 58},
            {'year': 2021, 'wqi': 65},
            {'year': 2022, 'wqi': 72},
            {'year': 2023, 'wqi': 81},
            {'year': 2024, 'wqi': 89}
        ]
    }
    return render_template('water_quality.html', data=wqi_data)

@app.route('/profile')
def profile():
    # Temporary bypass for debugging
    if 'user_id' not in session:
        # Use first user for testing
        conn = get_db_connection()
        first_user = conn.execute('SELECT id FROM users LIMIT 1').fetchone()
        if first_user:
            session['user_id'] = first_user['id']
        conn.close()
    
    try:
        conn = get_db_connection()
        user = conn.execute('SELECT * FROM users WHERE id = ?', (session['user_id'],)).fetchone()
        
        if not user:
            flash('User not found', 'error')
            session.clear()
            return redirect(url_for('login'))
        
        user_id = session['user_id']
        total_points = user['points'] or 0
        
        # Calculate unified stats from both air and water pollution tasks
        stats = {
            'points': total_points,
            'streak': user['streak'] or 0,
            'rank': user['rank'] or 0,
            'tasks_completed': 0,
            'reports_submitted': 0,
            'air_tasks': 0,
            'water_tasks': 0,
            'achievements': []
        }
        
        # Get completed tasks count (unified from all categories)
        tasks_count = conn.execute('''
            SELECT COUNT(*) as count FROM user_tasks 
            WHERE user_id = ? AND status = 'completed'
        ''', (user_id,)).fetchone()
        stats['tasks_completed'] = tasks_count['count'] if tasks_count else 0
        
        # Get air pollution tasks count
        air_tasks = conn.execute('''
            SELECT COUNT(*) as count FROM user_tasks ut
            JOIN tasks t ON ut.task_id = t.id
            WHERE ut.user_id = ? AND ut.status = 'completed' AND t.category = 'air'
        ''', (user_id,)).fetchone()
        stats['air_tasks'] = air_tasks['count'] if air_tasks else 0
        
        # Get water pollution tasks count
        water_tasks = conn.execute('''
            SELECT COUNT(*) as count FROM user_tasks ut
            JOIN tasks t ON ut.task_id = t.id
            WHERE ut.user_id = ? AND ut.status = 'completed' AND t.category = 'water'
        ''', (user_id,)).fetchone()
        stats['water_tasks'] = water_tasks['count'] if water_tasks else 0
        
        # Get reports count
        reports_count = conn.execute('''
            SELECT COUNT(*) as count FROM reports WHERE user_id = ?
        ''', (user_id,)).fetchone()
        stats['reports_submitted'] = reports_count['count'] if reports_count else 0
        
        # Calculate rank based on total points
        rank_query = conn.execute('''
            SELECT COUNT(*) + 1 as rank FROM users 
            WHERE points > (SELECT points FROM users WHERE id = ?)
        ''', (user_id,)).fetchone()
        stats['rank'] = rank_query['rank'] if rank_query else 1
        
        # Get earned badges based on unified point system
        earned_badges = []
        available_badges = conn.execute('''
            SELECT * FROM badges WHERE is_active = 1 ORDER BY points_required ASC
        ''').fetchall()
        
        for badge in available_badges:
            if total_points >= badge['points_required']:
                # Check if user already has this badge
                user_badge = conn.execute('''
                    SELECT * FROM user_badges WHERE user_id = ? AND badge_id = ?
                ''', (user_id, badge['id'])).fetchone()
                
                if not user_badge:
                    # Award the badge
                    conn.execute('''
                        INSERT INTO user_badges (user_id, badge_id) VALUES (?, ?)
                    ''', (user_id, badge['id']))
                    conn.commit()
                
                earned_badges.append({
                    'name': badge['name'],
                    'description': badge['description'],
                    'icon': badge['icon'],
                    'badge_type': badge['badge_type'],
                    'color': badge['color'],
                    'points_required': badge['points_required']
                })
        
        # Get available vouchers (every 5000 points)
        available_vouchers = []
        voucher_eligibility_count = total_points // 5000
        if voucher_eligibility_count > 0:
            vouchers = conn.execute('''
                SELECT * FROM vouchers WHERE is_active = 1 LIMIT ?
            ''', (voucher_eligibility_count,)).fetchall()
            
            for voucher in vouchers:
                # Check if user already has this voucher
                user_voucher = conn.execute('''
                    SELECT * FROM user_vouchers WHERE user_id = ? AND voucher_id = ?
                ''', (user_id, voucher['id'])).fetchone()
                
                if not user_voucher:
                    # Generate unique voucher code
                    import random
                    import string
                    voucher_code = 'ECO' + ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
                    
                    # Award the voucher
                    from datetime import datetime, timedelta
                    expires_at = datetime.now() + timedelta(days=voucher['expiry_days'])
                    
                    conn.execute('''
                        INSERT INTO user_vouchers (user_id, voucher_id, voucher_code, expires_at) 
                        VALUES (?, ?, ?, ?)
                    ''', (user_id, voucher['id'], voucher_code, expires_at))
                    conn.commit()
                
                available_vouchers.append({
                    'name': voucher['name'],
                    'description': voucher['description'],
                    'sponsor': voucher['sponsor'],
                    'value': voucher['value'],
                    'category': voucher['category']
                })
        
        # Get milestone eco rewards (10,000 and 50,000 points)
        milestone_rewards = []
        eco_rewards = conn.execute('''
            SELECT * FROM eco_rewards WHERE is_milestone = 1 AND is_active = 1 
            AND points_required <= ? ORDER BY points_required ASC
        ''', (total_points,)).fetchall()
        
        for reward in eco_rewards:
            milestone_rewards.append({
                'name': reward['name'],
                'description': reward['description'],
                'points_required': reward['points_required'],
                'reward_type': reward['reward_type'],
                'value': reward['value']
            })
        
        # Get certificates earned
        certificates = []
        if total_points >= 1000:
            certificates.append({
                'name': 'Environmental Champion Certificate',
                'description': 'Awarded for reaching 1000+ points in environmental activities',
                'issued_date': '12 Jan 2026',
                'certificate_id': f'ENV-{user_id}-2026'
            })
        if total_points >= 5000:
            certificates.append({
                'name': 'Eco Leadership Certificate',
                'description': 'Awarded for exceptional environmental leadership (5000+ points)',
                'issued_date': '15 Jan 2026',
                'certificate_id': f'ECO-{user_id}-2026'
            })
        
        # Prepare reward system data
        reward_system = {
            'total_points': total_points,
            'badges': earned_badges,
            'vouchers': available_vouchers,
            'milestone_rewards': milestone_rewards,
            'certificates': certificates,
            'next_badge': None,
            'next_voucher_points': ((total_points // 5000) + 1) * 5000,
            'voucher_progress': (total_points % 5000) / 5000 * 100
        }
        
        # Find next badge
        for badge in available_badges:
            if total_points < badge['points_required']:
                reward_system['next_badge'] = {
                    'name': badge['name'],
                    'points_required': badge['points_required'],
                    'points_needed': badge['points_required'] - total_points,
                    'progress': (total_points / badge['points_required']) * 100
                }
                break
        
        conn.close()
        return render_template('profile_minimal.html', user=user, stats=stats, reward_system=reward_system)
        
    except Exception as e:
        print(f"Profile error: {e}")
        flash('Error loading profile', 'error')
        return redirect(url_for('home'))

@app.route('/public-input')
def public_input():
    return render_template('public_input.html')

@app.route('/submit-report', methods=['POST'])
def submit_report():
    if request.method == 'POST':
        try:
            # Get form data
            title = request.form.get('title', '').strip()
            description = request.form.get('description', '').strip()
            city = request.form.get('city', '').strip()
            category = request.form.get('category', '').strip()
            severity = request.form.get('severity', 'medium')
            location_details = request.form.get('location_details', '').strip()
            
            # Optional fields
            reporter_name = request.form.get('reporter_name', '').strip()
            reporter_phone = request.form.get('reporter_phone', '').strip()
            reporter_email = request.form.get('reporter_email', '').strip()
            
            # Checkboxes
            anonymous = bool(request.form.get('anonymous'))
            urgent = bool(request.form.get('urgent'))
            follow_up = bool(request.form.get('follow_up'))
            
            # Validation
            if not all([title, description, city, category]):
                flash('Please fill in all required fields!', 'error')
                return redirect(url_for('public_input'))
            
            # Handle file upload
            evidence_files = []
            if 'evidence' in request.files:
                files = request.files.getlist('evidence')
                for file in files:
                    if file and file.filename:
                        filename = secure_filename(file.filename)
                        # Add timestamp to avoid conflicts
                        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_')
                        filename = timestamp + filename
                        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                        file.save(file_path)
                        evidence_files.append(filename)
            
            # Get user ID if logged in
            user_id = session.get('user_id')
            
            # Save to database
            conn = get_db_connection()
            cursor = conn.execute('''
                INSERT INTO reports (
                    user_id, title, description, city, category, severity, 
                    location_details, evidence_files, reporter_name, 
                    reporter_phone, reporter_email, anonymous, urgent, 
                    follow_up, status, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                user_id, title, description, city, category, severity,
                location_details, ','.join(evidence_files), reporter_name,
                reporter_phone, reporter_email, anonymous, urgent,
                follow_up, 'pending', datetime.now()
            ))
            
            report_id = cursor.lastrowid
            conn.commit()
            
            # Award points if user is logged in
            if user_id:
                points = 50  # Base points for report
                if urgent:
                    points += 25  # Bonus for urgent reports
                if evidence_files:
                    points += 25  # Bonus for evidence
                
                conn.execute('''
                    UPDATE users SET points = points + ? WHERE id = ?
                ''', (points, user_id))
                conn.commit()
                
                flash(f'Report submitted successfully! You earned {points} points. Report ID: #{report_id}', 'success')
            else:
                flash(f'Report submitted successfully! Report ID: #{report_id}', 'success')
            
            conn.close()
            
            # Send notification email (if configured)
            if reporter_email and follow_up:
                send_report_confirmation(reporter_email, report_id, title)
            
            return redirect(url_for('public_input'))
            
        except Exception as e:
            flash('Failed to submit report. Please try again.', 'error')
            print(f"Report submission error: {e}")
            return redirect(url_for('public_input'))
    
    return redirect(url_for('public_input'))

def send_report_confirmation(email, report_id, title):
    """Send email confirmation for report submission (placeholder)"""
    # This would integrate with an email service like SendGrid, AWS SES, etc.
    print(f"Sending confirmation email to {email} for report #{report_id}: {title}")
    # Implementation would go here

@app.route('/news')
def news():
    # Get theme from query parameter or default to 'all'
    theme = request.args.get('theme', 'all')
    
    # Comprehensive news data
    news_data = {
        'breaking_news': {
            'id': 'breaking-1',
            'title': 'Critical Air Pollution Alert Issued for Delhi NCR',
            'summary': 'AQI levels cross 400 mark as farm fires and vehicular emissions create hazardous conditions'
        },
        'air_trending': [
            {
                'id': '1',
                'title': 'Delhi Air Quality Improves After Rain',
                'summary': 'Recent rainfall has brought temporary relief to Delhi residents with AQI dropping from hazardous to moderate levels.',
                'category': 'air',
                'date': '2024-01-28',
                'source': 'Environmental Times',
                'views': '2.3K',
                'tags': ['Delhi', 'AirQuality', 'Rain', 'Pollution'],
                'image': '/static/images/delhi-air.jpg'
            },
            {
                'id': '3',
                'title': 'Mumbai Smog Levels Reach Critical Point',
                'summary': 'Industrial emissions and vehicle pollution create hazardous air conditions affecting millions of residents.',
                'category': 'air',
                'date': '2024-01-26',
                'source': 'Air Quality Monitor',
                'views': '3.1K',
                'tags': ['Mumbai', 'Smog', 'Industrial', 'Health'],
                'image': '/static/images/mumbai-smog.jpg'
            },
            {
                'id': '5',
                'title': 'Bangalore Traffic Pollution Spikes During Peak Hours',
                'summary': 'Vehicle emissions during rush hours contribute to 60% increase in PM2.5 levels across the city.',
                'category': 'air',
                'date': '2024-01-24',
                'source': 'Urban Air Watch',
                'views': '2.7K',
                'tags': ['Bangalore', 'Traffic', 'PM25', 'Emissions'],
                'image': '/static/images/bangalore-traffic.jpg'
            },
            {
                'id': '7',
                'title': 'Coal Power Plant Emissions Exceed Safety Limits',
                'summary': 'Thermal power plants in Jharkhand release dangerous levels of sulfur dioxide and particulate matter into atmosphere.',
                'category': 'air',
                'date': '2024-01-22',
                'source': 'Coal Watch India',
                'views': '2.1K',
                'tags': ['Coal', 'PowerPlant', 'SO2', 'Emissions'],
                'image': '/static/images/coal-plant.jpg'
            },
            {
                'id': '8',
                'title': 'Stubble Burning Season Begins in North India',
                'summary': 'Farmers in Punjab and Haryana start crop residue burning, contributing to severe air pollution across northern states.',
                'category': 'air',
                'date': '2024-01-21',
                'source': 'Agricultural Monitor',
                'views': '1.9K',
                'tags': ['StubbleBurning', 'Agriculture', 'PM25', 'NorthIndia'],
                'image': '/static/images/stubble-burning.jpg'
            },
            {
                'id': '9',
                'title': 'Electric Vehicle Adoption Reduces City Emissions',
                'summary': 'Pune reports 15% reduction in vehicular emissions as electric vehicle adoption increases among commuters.',
                'category': 'air',
                'date': '2024-01-20',
                'source': 'Green Transport News',
                'views': '1.7K',
                'tags': ['ElectricVehicles', 'Pune', 'Emissions', 'GreenTransport'],
                'image': '/static/images/ev-adoption.jpg'
            },
            {
                'id': '13',
                'title': 'Construction Dust Control Measures Implemented',
                'summary': 'New Delhi implements strict dust control measures at construction sites, reducing PM10 levels by 25%.',
                'category': 'air',
                'date': '2024-01-19',
                'source': 'Construction Monitor',
                'views': '1.4K',
                'tags': ['Construction', 'Dust', 'PM10', 'Delhi'],
                'image': '/static/images/construction-dust.jpg'
            },
            {
                'id': '14',
                'title': 'Industrial Air Filters Mandatory in Gujarat',
                'summary': 'Gujarat government mandates advanced air filtration systems in all industrial units to reduce emissions.',
                'category': 'air',
                'date': '2024-01-18',
                'source': 'Industrial News',
                'views': '1.6K',
                'tags': ['Gujarat', 'Industrial', 'AirFilters', 'Emissions'],
                'image': '/static/images/industrial-filters.jpg'
            }
        ],
        'air_success_stories': [
            {
                'id': 'success-1',
                'title': 'Mumbai Community Plants 10,000 Trees',
                'description': 'Local volunteers successfully completed massive plantation drive across 50 locations in Mumbai, creating green corridors and improving air quality.',
                'impact': '500 tons CO2 reduction annually',
                'participants': '2,500+',
                'duration': '6 months',
                'location': 'Mumbai, Maharashtra'
            },
            {
                'id': 'success-4',
                'title': 'Delhi School Installs Air Purification System',
                'description': 'Government school in Delhi installs innovative air purification towers, reducing PM2.5 levels by 40% in classrooms.',
                'impact': '2,000 students benefit daily',
                'participants': '50+ teachers and staff',
                'duration': '3 months',
                'location': 'New Delhi'
            },
            {
                'id': 'success-5',
                'title': 'Pune Implements Car-Free Sundays',
                'description': 'City-wide initiative encourages cycling and walking, reducing vehicular emissions by 30% on designated days.',
                'impact': '25% reduction in weekend pollution',
                'participants': '100,000+ citizens',
                'duration': '1 year',
                'location': 'Pune, Maharashtra'
            },
            {
                'id': 'success-6',
                'title': 'Hyderabad Implements Green Building Standards',
                'description': 'City mandates green building certification for all new constructions, reducing urban air pollution significantly.',
                'impact': '20% reduction in construction emissions',
                'participants': '200+ builders and architects',
                'duration': '1 year',
                'location': 'Hyderabad, Telangana'
            },
            {
                'id': 'success-7',
                'title': 'Chennai Metro Reduces Vehicle Emissions',
                'description': 'Expansion of metro network leads to 30% reduction in private vehicle usage and associated emissions.',
                'impact': '15,000 tons CO2 saved annually',
                'participants': '2 million daily commuters',
                'duration': '3 years',
                'location': 'Chennai, Tamil Nadu'
            }
        ],
        'air_government_initiatives': [
            {
                'id': 'gov-1',
                'title': 'National Clean Air Programme (NCAP)',
                'description': 'Comprehensive plan to reduce PM2.5 and PM10 concentrations by 20-30% by 2024 across 122 cities.',
                'status': 'active',
                'budget': '₹4,400 crores',
                'timeline': '2019-2024',
                'ministry': 'Ministry of Environment, Forest and Climate Change'
            },
            {
                'id': 'gov-3',
                'title': 'Green India Mission',
                'description': 'Mission to increase forest cover and improve ecosystem services while supporting livelihood security.',
                'status': 'active',
                'budget': '₹46,000 crores',
                'timeline': '2014-2030',
                'ministry': 'Ministry of Environment, Forest and Climate Change'
            },
            {
                'id': 'gov-4',
                'title': 'National Solar Mission',
                'description': 'Initiative to promote solar energy adoption and achieve 100 GW solar capacity by 2022.',
                'status': 'completed',
                'budget': '₹1,00,000 crores',
                'timeline': '2010-2022',
                'ministry': 'Ministry of New and Renewable Energy'
            },
            {
                'id': 'gov-5',
                'title': 'BS-VI Emission Standards',
                'description': 'Implementation of stricter vehicular emission norms to reduce air pollution from transportation sector.',
                'status': 'active',
                'budget': '₹2,500 crores',
                'timeline': '2020-2025',
                'ministry': 'Ministry of Road Transport and Highways'
            },
            {
                'id': 'gov-6',
                'title': 'National Electric Mobility Mission',
                'description': 'Comprehensive plan to promote electric vehicles and reduce vehicular emissions across India.',
                'status': 'active',
                'budget': '₹10,000 crores',
                'timeline': '2020-2030',
                'ministry': 'Ministry of Heavy Industries'
            },
            {
                'id': 'gov-7',
                'title': 'Industrial Emission Standards (BS-VI)',
                'description': 'Implementation of stricter emission norms for industries and vehicles to reduce air pollution.',
                'status': 'active',
                'budget': '₹5,000 crores',
                'timeline': '2020-2025',
                'ministry': 'Ministry of Environment, Forest and Climate Change'
            },
            {
                'id': 'gov-8',
                'title': 'National Air Quality Monitoring Programme',
                'description': 'Expansion of air quality monitoring network across 344 cities to track pollution levels.',
                'status': 'active',
                'budget': '₹3,000 crores',
                'timeline': '2019-2024',
                'ministry': 'Ministry of Environment, Forest and Climate Change'
            }
        ],
        'air_alerts': [
            {
                'id': 'alert-1',
                'title': 'Severe Air Pollution in Delhi NCR',
                'description': 'AQI levels have crossed 400 in multiple areas. Residents advised to limit outdoor activities and use air purifiers.',
                'severity': 'high',
                'location': 'Delhi, Gurgaon, Noida, Faridabad',
                'time_ago': '2 hours ago',
                'recommendations': [
                    'Avoid outdoor activities, especially for children and elderly',
                    'Use N95 masks when going outside',
                    'Keep windows closed and use air purifiers',
                    'Avoid morning walks and outdoor exercise'
                ]
            },
            {
                'id': 'alert-3',
                'title': 'Forest Fire Risk in Hill Stations',
                'description': 'Dry weather conditions have increased forest fire risk. Tourists and residents advised to exercise caution.',
                'severity': 'medium',
                'location': 'Himachal Pradesh, Uttarakhand',
                'time_ago': '1 day ago',
                'recommendations': [
                    'Avoid lighting fires in forest areas',
                    'Report any smoke or fire immediately',
                    'Follow forest department guidelines',
                    'Carry emergency contact numbers'
                ]
            },
            {
                'id': 'alert-4',
                'title': 'Industrial Emissions Exceed Limits in Gujarat',
                'description': 'Chemical factories in Vapi industrial area release toxic gases beyond permissible limits, affecting air quality.',
                'severity': 'high',
                'location': 'Vapi, Gujarat',
                'time_ago': '4 hours ago',
                'recommendations': [
                    'Residents should stay indoors during peak emission hours',
                    'Use air purifiers and keep windows closed',
                    'Report unusual odors to pollution control board',
                    'Seek medical attention for breathing difficulties'
                ]
            }
        ],
        'user_reports': [
            {
                'id': 'report-1',
                'title': 'Illegal Waste Dumping Near River',
                'description': 'Industrial waste being dumped directly into river causing water pollution and affecting aquatic life.',
                'reporter_name': 'Priya Sharma',
                'location': 'Yamuna Bank, Delhi',
                'date': '2024-01-28',
                'category': 'Water Pollution',
                'evidence_count': 3
            },
            {
                'id': 'report-2',
                'title': 'Air Pollution from Construction Site',
                'description': 'Construction activities without dust control measures causing severe air pollution in residential area.',
                'reporter_name': 'Rahul Kumar',
                'location': 'Sector 18, Gurgaon',
                'date': '2024-01-27',
                'category': 'Air Pollution',
                'evidence_count': 2
            },
            {
                'id': 'report-3',
                'title': 'Plastic Waste in Marine Area',
                'description': 'Large amounts of plastic waste washing up on beach, threatening marine ecosystem and tourism.',
                'reporter_name': 'Anita Singh',
                'location': 'Marina Beach, Chennai',
                'date': '2024-01-26',
                'category': 'Water Pollution',
                'evidence_count': 5
            },
            {
                'id': 'report-4',
                'title': 'Factory Emissions Polluting Air',
                'description': 'Chemical factory releasing toxic fumes without proper filtration, affecting nearby residential areas.',
                'reporter_name': 'Vikram Patel',
                'location': 'Industrial Area, Ahmedabad',
                'date': '2024-01-25',
                'category': 'Air Pollution',
                'evidence_count': 4
            },
            {
                'id': 'report-5',
                'title': 'Sewage Overflow in Residential Area',
                'description': 'Untreated sewage overflowing into streets and nearby water bodies, creating health hazards.',
                'reporter_name': 'Meera Reddy',
                'location': 'Hyderabad Old City',
                'date': '2024-01-24',
                'category': 'Water Pollution',
                'evidence_count': 6
            }
        ]
    }
    
    # Filter data based on theme - support both air and water themes
    if theme == 'air':
        filtered_data = {
            'breaking_news': news_data['breaking_news'],
            'trending': news_data['air_trending'],
            'success_stories': news_data['air_success_stories'],
            'government_initiatives': news_data['air_government_initiatives'],
            'alerts': news_data['air_alerts'],
            'user_reports': [r for r in news_data['user_reports'] if 'Air' in r['category']],
            'theme': 'air'
        }
    elif theme == 'water':
        # Water-specific news data
        water_breaking_news = {
            'id': 'breaking-water-1',
            'title': 'Ganga Water Quality Shows Significant Improvement',
            'summary': 'Latest monitoring reports show 40% improvement in water quality across major river stretches'
        }
        
        water_trending = [
            {
                'id': 'w1',
                'title': 'Yamuna River Cleanup Drive Shows Results',
                'summary': 'Community-led cleanup initiatives have removed 500 tons of waste from Yamuna riverbanks in Delhi.',
                'category': 'water',
                'date': '2024-01-28',
                'source': 'Water Conservation Times',
                'views': '1.8K',
                'tags': ['Yamuna', 'Cleanup', 'Delhi', 'Community'],
                'image': '/static/images/yamuna-cleanup.jpg'
            },
            {
                'id': 'w2',
                'title': 'Rainwater Harvesting Saves 50,000 Liters Daily',
                'summary': 'Residential communities in Bangalore implement rainwater harvesting systems with remarkable success.',
                'category': 'water',
                'date': '2024-01-27',
                'source': 'Sustainable Living',
                'views': '2.1K',
                'tags': ['Rainwater', 'Harvesting', 'Bangalore', 'Conservation'],
                'image': '/static/images/rainwater-harvesting.jpg'
            },
            {
                'id': 'w3',
                'title': 'Industrial Water Treatment Plant Reduces Pollution',
                'summary': 'New treatment facility in Gujarat processes 10 million liters daily, reducing industrial water pollution by 80%.',
                'category': 'water',
                'date': '2024-01-26',
                'source': 'Industrial Monitor',
                'views': '1.5K',
                'tags': ['Industrial', 'Treatment', 'Gujarat', 'Pollution'],
                'image': '/static/images/water-treatment.jpg'
            }
        ]
        
        water_success_stories = [
            {
                'id': 'water-success-1',
                'title': 'Chennai Community Revives Ancient Lake',
                'description': 'Local residents successfully restored a 200-year-old lake, improving groundwater levels and biodiversity.',
                'impact': '2 million liters water storage capacity',
                'participants': '800+ volunteers',
                'duration': '8 months',
                'location': 'Chennai, Tamil Nadu'
            },
            {
                'id': 'water-success-2',
                'title': 'Goa Beach Cleanup Removes 10 Tons Plastic',
                'description': 'Tourist and local collaboration results in massive beach cleanup, protecting marine ecosystem.',
                'impact': '5 beaches restored to pristine condition',
                'participants': '1,500+ volunteers',
                'duration': '2 months',
                'location': 'Goa'
            }
        ]
        
        water_government_initiatives = [
            {
                'id': 'water-gov-1',
                'title': 'Namami Gange Programme',
                'description': 'Comprehensive conservation mission to clean and rejuvenate River Ganga and its tributaries.',
                'status': 'active',
                'budget': '₹20,000 crores',
                'timeline': '2014-2026',
                'ministry': 'Ministry of Jal Shakti'
            },
            {
                'id': 'water-gov-2',
                'title': 'Jal Jeevan Mission',
                'description': 'Ensuring safe and adequate drinking water through individual household tap connections.',
                'status': 'active',
                'budget': '₹3.60 lakh crores',
                'timeline': '2019-2024',
                'ministry': 'Ministry of Jal Shakti'
            }
        ]
        
        water_alerts = [
            {
                'id': 'water-alert-1',
                'title': 'Groundwater Depletion in Punjab',
                'description': 'Excessive groundwater extraction for agriculture causing water table to drop rapidly.',
                'severity': 'medium',
                'location': 'Punjab, Haryana',
                'time_ago': '1 day ago',
                'recommendations': [
                    'Implement drip irrigation systems',
                    'Promote water-efficient crops',
                    'Install rainwater harvesting systems',
                    'Monitor groundwater usage'
                ]
            }
        ]
        
        filtered_data = {
            'breaking_news': water_breaking_news,
            'trending': water_trending,
            'success_stories': water_success_stories,
            'government_initiatives': water_government_initiatives,
            'alerts': water_alerts,
            'user_reports': [r for r in news_data['user_reports'] if 'Water' in r['category']],
            'theme': 'water'
        }
    else:
        # Show only air pollution content for general news page
        filtered_data = {
            'breaking_news': news_data['breaking_news'],
            'trending': news_data['air_trending'],
            'success_stories': news_data['air_success_stories'],
            'government_initiatives': news_data['air_government_initiatives'],
            'alerts': news_data['air_alerts'],
            'user_reports': [r for r in news_data['user_reports'] if 'Air' in r['category']],
            'theme': 'all'
        }
    
    return render_template('news.html', data=filtered_data)

@app.route('/contact')
def contact():
    # Comprehensive contact data
    contacts = {
        'pollution_boards': [
            {
                'id': 'cpcb',
                'name': 'Central Pollution Control Board',
                'jurisdiction': 'National',
                'phone': '011-43102030',
                'email': 'cpcb@nic.in',
                'website': 'https://cpcb.nic.in',
                'address': 'Parivesh Bhawan, East Arjun Nagar, Delhi 110032',
                'services': [
                    'Air quality monitoring',
                    'Water pollution control',
                    'Hazardous waste management',
                    'Environmental clearances',
                    'Pollution complaint handling'
                ]
            },
            {
                'id': 'dpcc',
                'name': 'Delhi Pollution Control Committee',
                'jurisdiction': 'Delhi NCR',
                'phone': '011-22305792',
                'email': 'dpcc@nic.in',
                'website': 'https://dpcc.delhigovt.nic.in',
                'address': '4th Floor, ISBT Building, Kashmere Gate, Delhi 110006',
                'services': [
                    'Local air quality monitoring',
                    'Industrial pollution control',
                    'Noise pollution complaints',
                    'Environmental impact assessments',
                    'Waste management oversight'
                ]
            },
            {
                'id': 'mpcb',
                'name': 'Maharashtra Pollution Control Board',
                'jurisdiction': 'Maharashtra',
                'phone': '022-26590298',
                'email': 'mpcb@maharashtra.gov.in',
                'website': 'https://mpcb.gov.in',
                'address': 'Kalpataru Point, 3rd Floor, Sion Circle, Mumbai 400022',
                'services': [
                    'Industrial emission monitoring',
                    'Coastal pollution control',
                    'Groundwater protection',
                    'Environmental audits',
                    'Public complaint resolution'
                ]
            },
            {
                'id': 'kspcb',
                'name': 'Karnataka State Pollution Control Board',
                'jurisdiction': 'Karnataka',
                'phone': '080-25589112',
                'email': 'kspcb@karnataka.gov.in',
                'website': 'https://kspcb.gov.in',
                'address': 'Parisara Bhavana, Church Street, Bangalore 560001',
                'services': [
                    'Lake pollution monitoring',
                    'IT industry compliance',
                    'Air quality assessment',
                    'Solid waste management',
                    'Environmental education'
                ]
            }
        ],
        'ngos': [
            {
                'id': 'cse',
                'name': 'Centre for Science and Environment',
                'focus_area': 'Research & Policy',
                'phone': '011-40616000',
                'email': 'cse@cseindia.org',
                'website': 'https://cseindia.org',
                'description': 'Leading environmental research and advocacy organization working on sustainable development.',
                'programs': ['Air Pollution', 'Water Management', 'Climate Change', 'Sustainable Agriculture']
            },
            {
                'id': 'greenpeace',
                'name': 'Greenpeace India',
                'focus_area': 'Environmental Campaigns',
                'phone': '080-41154861',
                'email': 'supporter.services.in@greenpeace.org',
                'website': 'https://greenpeace.org/india',
                'description': 'Global environmental campaigning organization fighting for a green and peaceful future.',
                'programs': ['Climate Action', 'Forest Protection', 'Ocean Conservation', 'Renewable Energy']
            },
            {
                'id': 'wwf',
                'name': 'WWF India',
                'focus_area': 'Wildlife Conservation',
                'phone': '011-41504786',
                'email': 'info@wwfindia.net',
                'website': 'https://wwfindia.org',
                'description': 'Working to conserve nature and reduce threats to the diversity of life on Earth.',
                'programs': ['Tiger Conservation', 'Marine Protection', 'Climate Solutions', 'Sustainable Living']
            },
            {
                'id': 'toxics',
                'name': 'Toxics Link',
                'focus_area': 'Chemical Safety',
                'phone': '011-24328006',
                'email': 'info@toxicslink.org',
                'website': 'https://toxicslink.org',
                'description': 'Environmental NGO working on issues related to toxics and waste management.',
                'programs': ['Waste Management', 'Chemical Safety', 'E-waste', 'Mercury Pollution']
            },
            {
                'id': 'chintan',
                'name': 'Chintan Environmental Research',
                'focus_area': 'Waste Management',
                'phone': '011-26692916',
                'email': 'info@chintan-india.org',
                'website': 'https://chintan-india.org',
                'description': 'Working towards environmental justice and zero waste through research and advocacy.',
                'programs': ['Zero Waste', 'Recycling', 'Waste Picker Rights', 'Circular Economy']
            }
        ],
        'faqs': [
            {
                'question': 'How do I report an environmental issue?',
                'answer': 'You can report environmental issues through our Public Voice section, contact relevant pollution control boards, or call emergency numbers for urgent matters. Make sure to provide detailed information, location, and evidence if possible.',
                'related_links': [
                    {'text': 'Report Issue', 'url': '/public-input'},
                    {'text': 'Emergency Contacts', 'url': '/contact#emergency'}
                ]
            },
            {
                'question': 'What should I do during high pollution days?',
                'answer': 'During high pollution days, limit outdoor activities, use N95 masks when going outside, keep windows closed, use air purifiers indoors, avoid morning walks, and stay hydrated. Children, elderly, and people with respiratory conditions should be extra careful.',
                'related_links': [
                    {'text': 'Air Quality Updates', 'url': '/air-pollution'},
                    {'text': 'Health Guidelines', 'url': '/news#alerts'}
                ]
            },
            {
                'question': 'How can I participate in environmental activities?',
                'answer': 'You can participate by joining our rewards program, completing environmental tasks, volunteering with NGOs, attending community events, and spreading awareness. Check our rewards section for available tasks and activities.',
                'related_links': [
                    {'text': 'View Tasks', 'url': '/rewards#tasks'},
                    {'text': 'Join Community', 'url': '/rewards#leaderboard'}
                ]
            },
            {
                'question': 'What is the INNOVENGERS points system?',
                'answer': 'Our points system rewards users for environmental actions like reporting issues, completing tasks, and participating in community activities. Points can be redeemed for eco-friendly rewards and certificates.',
                'related_links': [
                    {'text': 'Rewards Store', 'url': '/rewards'},
                    {'text': 'How to Earn Points', 'url': '/rewards#tasks'}
                ]
            },
            {
                'question': 'How do I contact pollution control authorities?',
                'answer': 'You can contact pollution control boards through phone, email, or their websites. For emergencies, call the national helpline 1800-11-0122. Each state has its own pollution control board with specific contact details.',
                'related_links': [
                    {'text': 'Board Contacts', 'url': '/contact#boards'},
                    {'text': 'Emergency Numbers', 'url': '/contact#emergency'}
                ]
            },
            {
                'question': 'Can I submit anonymous reports?',
                'answer': 'Yes, you can submit anonymous environmental reports through our platform. However, providing contact information helps authorities follow up and provides better resolution of issues.',
                'related_links': [
                    {'text': 'Submit Report', 'url': '/public-input'},
                    {'text': 'Privacy Policy', 'url': '/privacy'}
                ]
            }
        ]
    }
    return render_template('contact.html', contacts=contacts)

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']
        
        conn = get_db_connection()
        user = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
        conn.close()
        
        if user and check_password_hash(user['password'], password):
            session['user_id'] = user['id']
            session['username'] = user['name']
            flash('Login successful!', 'success')
            return redirect(url_for('profile'))
        else:
            flash('Invalid email or password!', 'error')
    
    return render_template('login.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        phone = request.form.get('phone', '')
        city = request.form.get('city')
        aadhaar = request.form.get('aadhaar', '')
        password = request.form.get('password')
        confirm_password = request.form.get('confirm_password')
        
        # Validation
        if not all([name, email, city, password, confirm_password]):
            flash('Please fill in all required fields!', 'error')
            return render_template('register.html')
        
        if password != confirm_password:
            flash('Passwords do not match!', 'error')
            return render_template('register.html')
        
        if len(password) < 6:
            flash('Password must be at least 6 characters long!', 'error')
            return render_template('register.html')
        
        if aadhaar and len(aadhaar) != 12:
            flash('Aadhaar number must be exactly 12 digits!', 'error')
            return render_template('register.html')
        
        conn = get_db_connection()
        
        try:
            # Check if user already exists
            existing_user = conn.execute('SELECT id FROM users WHERE email = ?', (email,)).fetchone()
            if existing_user:
                flash('Email already registered!', 'error')
                return render_template('register.html')
            
            # Create new user
            hashed_password = generate_password_hash(password)
            conn.execute('''
                INSERT INTO users (name, email, phone, city, aadhaar, password, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (name, email, phone, city, aadhaar, hashed_password, datetime.now()))
            conn.commit()
            
            flash('Registration successful! Please login.', 'success')
            return redirect(url_for('login'))
            
        except Exception as e:
            flash('Registration failed. Please try again.', 'error')
            print(f"Registration error: {e}")
            return render_template('register.html')
        finally:
            conn.close()
    
    return render_template('register.html')

@app.route('/logout')
def logout():
    session.clear()
    flash('Logged out successfully!', 'success')
    return redirect(url_for('home'))

# API endpoints for AJAX requests
@app.route('/api/aqi/<city>')
def api_aqi(city):
    # Mock API response
    aqi_values = {
        'delhi': 301,
        'mumbai': 178,
        'kolkata': 203,
        'chennai': 89,
        'bangalore': 67
    }
    return jsonify({
        'city': city.title(),
        'aqi': aqi_values.get(city.lower(), 100),
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/wqi/<source>')
def api_wqi(source):
    # Mock API response
    wqi_values = {
        'ganges': 34,
        'yamuna': 28,
        'narmada': 78,
        'godavari': 65,
        'krishna': 71
    }
    return jsonify({
        'source': source.title(),
        'wqi': wqi_values.get(source.lower(), 50),
        'timestamp': datetime.now().isoformat()
    })

# API Routes for session management
@app.route('/api/check-session', methods=['GET'])
def check_session():
    """Check if user is logged in"""
    return jsonify({
        'logged_in': 'user_id' in session,
        'user_id': session.get('user_id')
    })

# Task Management API Routes
@app.route('/start-task', methods=['POST'])
def start_task():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please login to start tasks'})
    
    try:
        import random
        
        data = request.get_json()
        user_id = session['user_id']
        
        # Define all available tasks for random assignment
        all_tasks = [
            # Air pollution tasks
            {
                'id': 1,
                'title': 'Install Air Purifying Plants Indoors',
                'description': 'Set up 10+ air-purifying plants in your home or office to naturally filter indoor air quality.',
                'category': 'air',
                'icon': '🪴',
                'points': 120,
                'difficulty': 'easy',
                'duration': '2-3 hours',
                'requirements': [
                    'Research best air-purifying plants',
                    'Purchase plants and suitable pots',
                    'Install in strategic locations',
                    'Submit before/after photos'
                ]
            },
            {
                'id': 2,
                'title': 'Conduct Vehicle Emission Awareness Campaign',
                'description': 'Educate 20+ people about vehicle emissions and promote eco-friendly transportation alternatives.',
                'category': 'air',
                'icon': '🚗',
                'points': 180,
                'difficulty': 'hard',
                'duration': '1 week',
                'requirements': [
                    'Create awareness materials',
                    'Organize community presentation',
                    'Distribute eco-transport information',
                    'Document participant feedback'
                ]
            },
            {
                'id': 3,
                'title': 'Monitor Industrial Air Pollution',
                'description': 'Document and report air pollution from nearby industrial areas using air quality monitoring tools.',
                'category': 'air',
                'icon': '🏭',
                'points': 160,
                'difficulty': 'medium',
                'duration': '5 days',
                'requirements': [
                    'Identify industrial pollution sources',
                    'Use air quality monitoring app',
                    'Record pollution levels daily',
                    'Submit detailed pollution report'
                ]
            },
            {
                'id': 4,
                'title': 'Organize Anti-Smoking Drive',
                'description': 'Launch a community campaign against smoking to reduce air pollution and promote public health.',
                'category': 'air',
                'icon': '🚭',
                'points': 200,
                'difficulty': 'hard',
                'duration': '2 weeks',
                'requirements': [
                    'Design anti-smoking posters',
                    'Organize awareness sessions',
                    'Distribute health information',
                    'Create smoke-free zones'
                ]
            },
            {
                'id': 5,
                'title': 'Conduct Air Quality Survey',
                'description': 'Monitor and document air quality in 5 different locations in your city for a week.',
                'category': 'air',
                'icon': '📊',
                'points': 130,
                'difficulty': 'medium',
                'duration': '1 week',
                'requirements': [
                    'Use AQI monitoring app',
                    'Visit 5 different locations',
                    'Record daily readings',
                    'Submit detailed report'
                ]
            },
            # Water pollution tasks
            {
                'id': 6,
                'title': 'Install Home Water Filtration System',
                'description': 'Set up a water filtration system at home and educate neighbors about water purification methods.',
                'category': 'water',
                'icon': '💧',
                'points': 150,
                'difficulty': 'medium',
                'duration': '4-5 hours',
                'requirements': [
                    'Research water filtration options',
                    'Install filtration system',
                    'Test water quality before/after',
                    'Share knowledge with 5+ neighbors'
                ]
            },
            {
                'id': 7,
                'title': 'Organize Beach/River Cleanup',
                'description': 'Lead a cleanup drive at a local water body. Collect and properly dispose of waste.',
                'category': 'water',
                'icon': '🏖️',
                'points': 120,
                'difficulty': 'medium',
                'duration': '2-3 hours',
                'requirements': [
                    'Gather 5+ volunteers',
                    'Bring cleanup supplies',
                    'Document waste collected',
                    'Submit impact photos'
                ]
            },
            {
                'id': 8,
                'title': 'Create Greywater Recycling System',
                'description': 'Build a system to recycle household greywater for garden irrigation and reduce water waste.',
                'category': 'water',
                'icon': '♻️',
                'points': 220,
                'difficulty': 'hard',
                'duration': '2-3 days',
                'requirements': [
                    'Design greywater collection system',
                    'Install pipes and storage tanks',
                    'Test system functionality',
                    'Calculate water savings'
                ]
            },
            {
                'id': 9,
                'title': 'Install Rainwater Harvesting System',
                'description': 'Set up a basic rainwater collection system at home or community building.',
                'category': 'water',
                'icon': '🌧️',
                'points': 200,
                'difficulty': 'hard',
                'duration': '1-2 days',
                'requirements': [
                    'Design collection system',
                    'Install gutters and storage',
                    'Test system functionality',
                    'Submit installation photos'
                ]
            },
            {
                'id': 10,
                'title': 'Water Quality Testing Initiative',
                'description': 'Test and document water quality in 5 different water sources in your area for a week.',
                'category': 'water',
                'icon': '🧪',
                'points': 130,
                'difficulty': 'medium',
                'duration': '1 week',
                'requirements': [
                    'Use water testing kit or app',
                    'Visit 5 different water sources',
                    'Record daily WQI readings',
                    'Submit detailed water quality report'
                ]
            },
            # Common tasks
            {
                'id': 11,
                'title': 'Create Environmental Awareness Video',
                'description': 'Make a 3-minute video about environmental issues in your area and share on social media.',
                'category': 'community',
                'icon': '🎥',
                'points': 100,
                'difficulty': 'easy',
                'duration': '2-3 hours',
                'requirements': [
                    'Create engaging content',
                    'Include environmental facts',
                    'Share on 2+ platforms',
                    'Submit link and analytics'
                ]
            },
            {
                'id': 12,
                'title': 'Start Community Composting Initiative',
                'description': 'Set up a composting system and teach 10 neighbors how to compost organic waste.',
                'category': 'waste',
                'icon': '🗂️',
                'points': 110,
                'difficulty': 'medium',
                'duration': '2-3 hours',
                'requirements': [
                    'Set up composting bin',
                    'Create instruction guide',
                    'Train 10 neighbors',
                    'Submit training photos'
                ]
            },
            {
                'id': 13,
                'title': 'Plastic-Free Week Challenge',
                'description': 'Live plastic-free for one week and document alternatives used.',
                'category': 'waste',
                'icon': '🚫',
                'points': 90,
                'difficulty': 'easy',
                'duration': '1 week',
                'requirements': [
                    'Avoid single-use plastics',
                    'Find eco-friendly alternatives',
                    'Track daily progress',
                    'Submit weekly report'
                ]
            },
            {
                'id': 14,
                'title': 'Energy Audit & Optimization',
                'description': 'Conduct energy audit of your home and implement 5 energy-saving measures.',
                'category': 'community',
                'icon': '⚡',
                'points': 160,
                'difficulty': 'medium',
                'duration': '3-4 hours',
                'requirements': [
                    'Audit current energy usage',
                    'Identify improvement areas',
                    'Implement 5 changes',
                    'Submit before/after data'
                ]
            },
            # Additional random tasks for variety
            {
                'id': 15,
                'title': 'Urban Tree Planting Initiative',
                'description': 'Plant 5 trees in your neighborhood and organize a community tree care program.',
                'category': 'air',
                'icon': '🌳',
                'points': 140,
                'difficulty': 'medium',
                'duration': '1 day',
                'requirements': [
                    'Get permission from local authorities',
                    'Purchase appropriate tree saplings',
                    'Plant trees with proper spacing',
                    'Create maintenance schedule'
                ]
            },
            {
                'id': 16,
                'title': 'Solar Panel Installation Advocacy',
                'description': 'Research and promote solar panel installation in your community.',
                'category': 'community',
                'icon': '☀️',
                'points': 180,
                'difficulty': 'hard',
                'duration': '1 week',
                'requirements': [
                    'Research solar panel benefits',
                    'Create presentation materials',
                    'Contact 10+ households',
                    'Submit advocacy report'
                ]
            },
            {
                'id': 17,
                'title': 'Organic Waste Reduction Program',
                'description': 'Implement a food waste reduction program in your household and neighborhood.',
                'category': 'waste',
                'icon': '🥬',
                'points': 125,
                'difficulty': 'medium',
                'duration': '2 weeks',
                'requirements': [
                    'Track current food waste',
                    'Implement reduction strategies',
                    'Teach neighbors waste reduction',
                    'Document waste reduction results'
                ]
            },
            {
                'id': 18,
                'title': 'Green Transportation Challenge',
                'description': 'Use only eco-friendly transportation (walking, cycling, public transport) for one week.',
                'category': 'air',
                'icon': '🚲',
                'points': 95,
                'difficulty': 'easy',
                'duration': '1 week',
                'requirements': [
                    'Plan eco-friendly routes',
                    'Track daily transportation',
                    'Calculate carbon savings',
                    'Submit weekly log'
                ]
            },
            {
                'id': 19,
                'title': 'Community Garden Establishment',
                'description': 'Start a community garden to promote local food production and reduce carbon footprint.',
                'category': 'community',
                'icon': '🌱',
                'points': 250,
                'difficulty': 'hard',
                'duration': '1 month',
                'requirements': [
                    'Find suitable location',
                    'Gather community volunteers',
                    'Set up garden infrastructure',
                    'Plant initial crops'
                ]
            },
            {
                'id': 20,
                'title': 'Eco-Friendly Home Cleaning Products',
                'description': 'Replace all chemical cleaning products with homemade eco-friendly alternatives.',
                'category': 'water',
                'icon': '🧽',
                'points': 85,
                'difficulty': 'easy',
                'duration': '1 day',
                'requirements': [
                    'Research eco-friendly recipes',
                    'Make natural cleaning products',
                    'Test effectiveness',
                    'Share recipes with neighbors'
                ]
            }
        ]
        
        conn = get_db_connection()
        
        # Get user's already assigned tasks to avoid duplicates
        user_tasks = conn.execute('''
            SELECT task_id FROM user_tasks WHERE user_id = ?
        ''', (user_id,)).fetchall()
        
        assigned_task_ids = [task['task_id'] for task in user_tasks]
        
        # Filter out already assigned tasks
        available_tasks = [task for task in all_tasks if task['id'] not in assigned_task_ids]
        
        if not available_tasks:
            return jsonify({'success': False, 'message': 'No more tasks available. You have completed all tasks!'})
        
        # Randomly select a task
        selected_task = random.choice(available_tasks)
        task_id = selected_task['id']
        task_title = selected_task['title']
        
        # Add task to user_tasks
        conn.execute('''
            INSERT INTO user_tasks (user_id, task_id, status, created_at)
            VALUES (?, ?, 'pending', ?)
        ''', (user_id, task_id, datetime.now()))
        conn.commit()
        conn.close()
        
        return jsonify({
            'success': True, 
            'message': f'Task "{task_title}" assigned successfully!',
            'task': selected_task
        })
        
    except Exception as e:
        print(f"Start task error: {e}")
        return jsonify({'success': False, 'message': 'Failed to assign task'})

@app.route('/join-water-conservation', methods=['POST'])
def join_water_conservation():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please login to join conservation drive'})
    
    try:
        data = request.get_json()
        conservation_type = data.get('conservation_type')
        user_id = session['user_id']
        
        if not conservation_type:
            return jsonify({'success': False, 'message': 'Please select a conservation activity'})
        
        conn = get_db_connection()
        
        # Check if user already joined water conservation
        existing_task = conn.execute('''
            SELECT id FROM user_tasks WHERE user_id = ? AND task_id = 'water-conservation'
        ''', (user_id,)).fetchone()
        
        if existing_task:
            return jsonify({'success': False, 'message': 'Already joined water conservation drive'})
        
        # Add water conservation task
        conn.execute('''
            INSERT INTO user_tasks (user_id, task_id, status, submission_notes, created_at)
            VALUES (?, 'water-conservation', 'pending', ?, ?)
        ''', (user_id, f'Conservation type: {conservation_type}', datetime.now()))
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Successfully joined water conservation drive'})
        
    except Exception as e:
        print(f"Join water conservation error: {e}")
        return jsonify({'success': False, 'message': 'Failed to join conservation drive'})

@app.route('/submit-task-completion', methods=['POST'])
def submit_task_completion():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please login to submit task completion'})
    
    try:
        user_id = session['user_id']
        task_id = request.form.get('task_id')
        completion_notes = request.form.get('completion_notes', '').strip()
        
        if not task_id:
            return jsonify({'success': False, 'message': 'Invalid task ID'})
        
        # Handle photo uploads
        uploaded_photos = []
        if 'proof_photos' in request.files:
            files = request.files.getlist('proof_photos')
            for file in files:
                if file and file.filename:
                    filename = secure_filename(file.filename)
                    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_')
                    filename = f"task_proof_{timestamp}{filename}"
                    file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                    file.save(file_path)
                    uploaded_photos.append(filename)
        
        if not uploaded_photos:
            return jsonify({'success': False, 'message': 'Please upload at least one proof photo'})
        
        conn = get_db_connection()
        
        # Update task status to completed
        conn.execute('''
            UPDATE user_tasks 
            SET status = 'completed', 
                submission_notes = ?, 
                evidence_file = ?, 
                completed_at = ?
            WHERE user_id = ? AND task_id = ?
        ''', (completion_notes, ','.join(uploaded_photos), datetime.now(), user_id, task_id))
        
        # Award points based on task
        task_points = {
            '1': 150, '2': 120, '3': 100, '4': 200, '5': 130,
            '6': 110, '7': 180, '8': 140, '9': 90, '10': 160,
            'water-conservation': 100, 'success-story': 75
        }
        
        points = task_points.get(str(task_id), 50)
        
        conn.execute('''
            UPDATE users SET points = points + ? WHERE id = ?
        ''', (points, user_id))
        
        conn.commit()
        conn.close()
        
        return jsonify({
            'success': True, 
            'message': f'Task completed successfully! You earned {points} points.',
            'points_earned': points
        })
        
    except Exception as e:
        print(f"Submit task completion error: {e}")
        return jsonify({'success': False, 'message': 'Failed to submit task completion'})

@app.route('/chatbot-query', methods=['POST'])
def chatbot_query():
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        language = data.get('language', 'en')
        
        if not user_message:
            return jsonify({'success': False, 'message': 'Please provide a message'})
        
        # Simple AI chatbot responses based on keywords
        response = generate_chatbot_response(user_message, language)
        
        return jsonify({
            'success': True,
            'response': response,
            'language': language
        })
        
    except Exception as e:
        print(f"Chatbot query error: {e}")
        return jsonify({'success': False, 'message': 'Failed to process query'})

def generate_chatbot_response(message, language='en'):
    """Generate contextual responses based on user message"""
    message_lower = message.lower()
    
    # Get current theme context (this would ideally come from the request, but for now we'll provide both)
    air_tasks = "🌳 **Tree Plantation**: Plant 5+ trees in your neighborhood (150 points)\n🎥 **Awareness Videos**: Create environmental content (100 points)\n📊 **Air Quality Survey**: Monitor pollution levels (130 points)\n♻️ **Composting**: Start waste recycling initiatives (110 points)\n🚲 **Car-Free Days**: Organize emission-free events (180 points)\n🌺 **Eco-Friendly Garden**: Create sustainable gardens (140 points)\n⚡ **Energy Audit**: Optimize home energy usage (160 points)"
    
    water_tasks = "🏖️ **Beach/River Cleanup**: Organize cleanup drives (120 points)\n🌧️ **Rainwater Harvesting**: Install water collection systems (200 points)\n🧪 **Water Quality Testing**: Monitor water quality levels (130 points)\n♻️ **Composting**: Start waste recycling initiatives (110 points)\n🎥 **Awareness Videos**: Create environmental content (100 points)\n⚡ **Energy Audit**: Optimize home energy usage (160 points)\n🚫 **Plastic-Free Challenge**: Live plastic-free for a week (90 points)"
    
    # Comprehensive responses in multiple languages
    responses = {
        'en': {
            'greeting': "Hello! I'm your INNOVENGERS environmental AI assistant. I'm here to help you protect our planet! How can I assist you with environmental tasks, pollution monitoring, or conservation efforts today?",
            'task_help': f"I can guide you through various environmental tasks:\n\n**🌬️ Air Pollution Tasks:**\n{air_tasks}\n\n**💧 Water Pollution Tasks:**\n{water_tasks}\n\nWhich task interests you most?",
            'air_task_help': f"I can guide you through air pollution tasks:\n\n{air_tasks}\n\nWhich task interests you most?",
            'water_task_help': f"I can guide you through water pollution tasks:\n\n{water_tasks}\n\nWhich task interests you most?",
            'air_pollution': "Air pollution is a serious environmental challenge in India:\n\n🏭 **Major Causes**:\n• Vehicle emissions (40%)\n• Industrial pollution (30%)\n• Construction dust (20%)\n• Crop burning (10%)\n\n🌱 **Solutions You Can Implement**:\n• Use public transportation or carpooling\n• Plant trees and maintain green spaces\n• Report pollution incidents through our platform\n• Support renewable energy initiatives\n• Avoid burning waste materials\n\n📊 **Current Status**: Check our Air Quality Dashboard for real-time AQI data across Indian cities.",
            'water_conservation': "Water conservation is crucial for India's future:\n\n💧 **Conservation Methods**:\n• Rainwater harvesting systems\n• Fixing leaks and drips immediately\n• Installing water-efficient fixtures\n• Recycling greywater for gardens\n• Protecting local water bodies\n\n🌊 **Community Actions**:\n• Organize river/lake cleanup drives\n• Install community water-saving devices\n• Educate neighbors about conservation\n• Report water pollution incidents\n\n📈 **Impact**: Our community has already saved 50+ million liters through conservation efforts!",
            'rewards': "Our INNOVENGERS rewards system motivates environmental action:\n\n🏆 **How to Earn Points**:\n• Complete environmental tasks (50-200 points each)\n• Report pollution issues (50 points + bonuses)\n• Participate in community drives (100+ points)\n• Share success stories (75 points)\n• Upload task completion photos (bonus points)\n\n🎁 **Available Rewards**:\n• Eco-friendly water bottles (500 points)\n• Organic cotton t-shirts (800 points)\n• Solar power banks (1200 points)\n• Environmental certificates (1000 points)\n• Tree plantation kits (1500 points)\n\n📊 **Your Progress**: Check the leaderboard to see your ranking among environmental champions!",
            'reporting': "Report environmental issues effectively through our platform:\n\n📝 **Reporting Process**:\n1. Go to 'Public Voice' section\n2. Select issue category (Air/Water/Waste/Noise)\n3. Provide detailed description and location\n4. Upload clear evidence photos\n5. Choose severity level (Low/Medium/High/Urgent)\n6. Submit with contact information\n\n📸 **Photo Guidelines**:\n• Take clear, well-lit images\n• Show the full scope of the problem\n• Include before/during/after shots if possible\n• Capture any visible damage or impact\n\n⚡ **Response Time**: Urgent reports are processed within 24 hours, regular reports within 3-5 days.",
            'proof': "Task completion requires proper documentation:\n\n📸 **Photo Requirements**:\n• **Before/After shots**: Show the transformation\n• **Process photos**: Document your work in progress\n• **Impact evidence**: Demonstrate measurable results\n• **Team photos**: Include volunteers if applicable\n• **Location context**: Show the area being improved\n\n✅ **Verification Process**:\n1. Upload minimum 2-3 clear photos\n2. Write detailed completion notes\n3. Include any measurements or data\n4. Submit within 7 days of task completion\n5. Await verification (usually 1-2 days)\n\n🏆 **Bonus Points**: High-quality documentation earns extra points!",
            'pollution_types': "Understanding different pollution types:\n\n🌬️ **Air Pollution**:\n• PM2.5 and PM10 particles\n• Nitrogen oxides (NOx)\n• Sulfur dioxide (SO2)\n• Carbon monoxide (CO)\n• Ozone (O3)\n\n💧 **Water Pollution**:\n• Industrial discharge\n• Sewage contamination\n• Agricultural runoff\n• Plastic waste\n• Chemical pollutants\n\n🔊 **Noise Pollution**:\n• Traffic noise\n• Industrial sounds\n• Construction activities\n• Loudspeakers\n\n♻️ **Waste Issues**:\n• Plastic accumulation\n• E-waste disposal\n• Organic waste management\n• Hazardous materials",
            'health_effects': "Environmental pollution affects human health:\n\n🫁 **Air Pollution Effects**:\n• Respiratory diseases (asthma, bronchitis)\n• Cardiovascular problems\n• Reduced lung function\n• Eye and throat irritation\n• Increased cancer risk\n\n💧 **Water Pollution Effects**:\n• Waterborne diseases (cholera, typhoid)\n• Gastrointestinal problems\n• Skin and eye infections\n• Neurological disorders\n• Kidney and liver damage\n\n👶 **Vulnerable Groups**:\n• Children and elderly\n• Pregnant women\n• People with existing health conditions\n• Outdoor workers\n\n🏥 **Protection**: Use masks during high pollution days, drink filtered water, and report health impacts.",
            'government_schemes': "Government environmental initiatives you can join:\n\n🌱 **National Programs**:\n• Swachh Bharat Mission (Clean India)\n• National Clean Air Programme (NCAP)\n• Namami Gange (River Cleaning)\n• Green India Mission\n• National Solar Mission\n\n🏆 **How to Participate**:\n• Register for local cleanup drives\n• Apply for solar subsidies\n• Join tree plantation campaigns\n• Report to pollution control boards\n• Participate in awareness programs\n\n💰 **Incentives Available**:\n• Subsidies for renewable energy\n• Rewards for waste segregation\n• Recognition certificates\n• Tax benefits for green initiatives",
            'default': "I'm your comprehensive environmental assistant! I can help you with:\n\n🌍 **Environmental Monitoring**: Air quality, water pollution, waste management\n🏆 **Task Guidance**: Step-by-step instructions for eco-friendly activities\n📊 **Data & Statistics**: Real-time pollution data and trends\n🎯 **Rewards System**: Points, achievements, and eco-friendly prizes\n📝 **Issue Reporting**: How to effectively report environmental problems\n💡 **Tips & Solutions**: Practical advice for sustainable living\n🏥 **Health Information**: Pollution effects and protection measures\n🏛️ **Government Schemes**: Available programs and incentives\n\nWhat specific environmental topic would you like to explore?"
        },
        'hi': {
            'greeting': "नमस्ते! मैं आपका INNOVENGERS पर्यावरण AI सहायक हूं। मैं यहां हमारे ग्रह की रक्षा में आपकी मदद के लिए हूं! आज मैं पर्यावरणीय कार्यों, प्रदूषण निगरानी, या संरक्षण प्रयासों में कैसे सहायता कर सकता हूं?",
            'task_help': "मैं विभिन्न पर्यावरणीय कार्यों में आपका मार्गदर्शन कर सकता हूं:\n\n**🌬️ वायु प्रदूषण कार्य:**\n🌳 **वृक्षारोपण**: अपने पड़ोस में 5+ पेड़ लगाएं (150 अंक)\n🎥 **जागरूकता वीडियो**: पर्यावरणीय सामग्री बनाएं (100 अंक)\n📊 **वायु गुणवत्ता सर्वेक्षण**: प्रदूषण स्तर की निगरानी करें (130 अंक)\n♻️ **कंपोस्टिंग**: अपशिष्ट पुनर्चक्रण पहल शुरू करें (110 अंक)\n🚲 **कार-मुक्त दिन**: उत्सर्जन-मुक्त कार्यक्रम आयोजित करें (180 अंक)\n\n**💧 जल प्रदूषण कार्य:**\n🏖️ **समुद्र तट/नदी सफाई**: सफाई अभियान आयोजित करें (120 अंक)\n🌧️ **वर्षा जल संचयन**: जल संग्रह प्रणाली स्थापित करें (200 अंक)\n🧪 **जल गुणवत्ता परीक्षण**: जल गुणवत्ता स्तर की निगरानी करें (130 अंक)\n\nकौन सा कार्य आपको सबसे दिलचस्प लगता है?",
            'air_pollution': "वायु प्रदूषण भारत में एक गंभीर पर्यावरणीय चुनौती है:\n\n🏭 **मुख्य कारण**:\n• वाहन उत्सर्जन (40%)\n• औद्योगिक प्रदूषण (30%)\n• निर्माण धूल (20%)\n• फसल जलाना (10%)\n\n🌱 **समाधान जो आप लागू कर सकते हैं**:\n• सार्वजनिक परिवहन या कारपूलिंग का उपयोग करें\n• पेड़ लगाएं और हरित स्थानों का रखरखाव करें\n• हमारे प्लेटफॉर्म के माध्यम से प्रदूषण की घटनाओं की रिपोर्ट करें\n• नवीकरणीय ऊर्जा पहलों का समर्थन करें\n• अपशिष्ट सामग्री जलाने से बचें\n\n📊 **वर्तमान स्थिति**: भारतीय शहरों में वास्तविक समय AQI डेटा के लिए हमारा वायु गुणवत्ता डैशबोर्ड देखें।",
            'water_conservation': "जल संरक्षण भारत के भविष्य के लिए महत्वपूर्ण है:\n\n💧 **संरक्षण विधियां**:\n• वर्षा जल संचयन प्रणाली\n• रिसाव और टपकने को तुरंत ठीक करना\n• जल-कुशल फिक्स्चर स्थापित करना\n• बगीचों के लिए ग्रे वाटर का पुनर्चक्रण\n• स्थानीय जल निकायों की सुरक्षा\n\n🌊 **सामुदायिक कार्य**:\n• नदी/झील सफाई अभियान आयोजित करें\n• सामुदायिक जल-बचत उपकरण स्थापित करें\n• पड़ोसियों को संरक्षण के बारे में शिक्षित करें\n• जल प्रदूषण की घटनाओं की रिपोर्ट करें\n\n📈 **प्रभाव**: हमारे समुदाय ने संरक्षण प्रयासों के माध्यम से पहले ही 50+ मिलियन लीटर बचाया है!",
            'rewards': "हमारी INNOVENGERS पुरस्कार प्रणाली पर्यावरणीय कार्रवाई को प्रेरित करती है:\n\n🏆 **अंक कैसे कमाएं**:\n• पर्यावरणीय कार्य पूरे करें (प्रत्येक 50-200 अंक)\n• प्रदूषण के मुद्दों की रिपोर्ट करें (50 अंक + बोनस)\n• सामुदायिक अभियानों में भाग लें (100+ अंक)\n• सफलता की कहानियां साझा करें (75 अंक)\n• कार्य पूर्णता फोटो अपलोड करें (बोनस अंक)\n\n🎁 **उपलब्ध पुरस्कार**:\n• पर्यावरण-अनुकूल पानी की बोतलें (500 अंक)\n• जैविक कपास टी-शर्ट (800 अंक)\n• सोलर पावर बैंक (1200 अंक)\n• पर्यावरणीय प्रमाणपत्र (1000 अंक)\n• वृक्षारोपण किट (1500 अंक)\n\n📊 **आपकी प्रगति**: पर्यावरणीय चैंपियनों के बीच अपनी रैंकिंग देखने के लिए लीडरबोर्ड देखें!",
            'reporting': "हमारे प्लेटफॉर्म के माध्यम से पर्यावरणीय मुद्दों की प्रभावी रिपोर्ट करें:\n\n📝 **रिपोर्टिंग प्रक्रिया**:\n1. 'पब्लिक वॉइस' सेक्शन में जाएं\n2. मुद्दा श्रेणी चुनें (वायु/जल/अपशिष्ट/शोर)\n3. विस्तृत विवरण और स्थान प्रदान करें\n4. स्पष्ट साक्ष्य फोटो अपलोड करें\n5. गंभीरता स्तर चुनें (कम/मध्यम/उच्च/तत्काल)\n6. संपर्क जानकारी के साथ सबमिट करें\n\n📸 **फोटो दिशानिर्देश**:\n• स्पष्ट, अच्छी तरह से प्रकाशित छवियां लें\n• समस्या का पूरा दायरा दिखाएं\n• यदि संभव हो तो पहले/दौरान/बाद के शॉट्स शामिल करें\n• किसी भी दिखाई देने वाली क्षति या प्रभाव को कैप्चर करें\n\n⚡ **प्रतिक्रिया समय**: तत्काल रिपोर्टों को 24 घंटों के भीतर, नियमित रिपोर्टों को 3-5 दिनों के भीतर संसाधित किया जाता है।",
            'proof': "कार्य पूर्णता के लिए उचित दस्तावेजीकरण की आवश्यकता होती है:\n\n📸 **फोटो आवश्यकताएं**:\n• **पहले/बाद के शॉट्स**: परिवर्तन दिखाएं\n• **प्रक्रिया फोटो**: प्रगति में अपने काम का दस्तावेजीकरण करें\n• **प्रभाव साक्ष्य**: मापने योग्य परिणाम प्रदर्शित करें\n• **टीम फोटो**: यदि लागू हो तो स्वयंसेवकों को शामिल करें\n• **स्थान संदर्भ**: सुधार किए जा रहे क्षेत्र को दिखाएं\n\n✅ **सत्यापन प्रक्रिया**:\n1. न्यूनतम 2-3 स्पष्ट फोटो अपलोड करें\n2. विस्तृत पूर्णता नोट्स लिखें\n3. कोई भी माप या डेटा शामिल करें\n4. कार्य पूर्णता के 7 दिनों के भीतर सबमिट करें\n5. सत्यापन की प्रतीक्षा करें (आमतौर पर 1-2 दिन)\n\n🏆 **बोनस अंक**: उच्च गुणवत्ता वाले दस्तावेजीकरण से अतिरिक्त अंक मिलते हैं!",
            'default': "मैं आपका व्यापक पर्यावरणीय सहायक हूं! मैं आपकी मदद कर सकता हूं:\n\n🌍 **पर्यावरणीय निगरानी**: वायु गुणवत्ता, जल प्रदूषण, अपशिष्ट प्रबंधन\n🏆 **कार्य मार्गदर्शन**: पर्यावरण-अनुकूल गतिविधियों के लिए चरणबद्ध निर्देश\n📊 **डेटा और आंकड़े**: वास्तविक समय प्रदूषण डेटा और रुझान\n🎯 **पुरस्कार प्रणाली**: अंक, उपलब्धियां, और पर्यावरण-अनुकूल पुरस्कार\n📝 **मुद्दा रिपोर्टिंग**: पर्यावरणीय समस्याओं की प्रभावी रिपोर्ट कैसे करें\n💡 **सुझाव और समाधान**: टिकाऊ जीवन के लिए व्यावहारिक सलाह\n🏥 **स्वास्थ्य जानकारी**: प्रदूषण प्रभाव और सुरक्षा उपाय\n🏛️ **सरकारी योजनाएं**: उपलब्ध कार्यक्रम और प्रोत्साहन\n\nआप किस विशिष्ट पर्यावरणीय विषय का अन्वेषण करना चाहेंगे?"
        },
        'es': {
            'greeting': "¡Hola! Soy tu asistente ambiental AI de INNOVENGERS. ¡Estoy aquí para ayudarte a proteger nuestro planeta! ¿Cómo puedo asistirte hoy con tareas ambientales, monitoreo de contaminación o esfuerzos de conservación?",
            'task_help': "Puedo guiarte a través de varias tareas ambientales:\n\n**🌬️ Tareas de Contaminación del Aire:**\n🌳 **Plantación de Árboles**: Planta 5+ árboles en tu vecindario (150 puntos)\n🎥 **Videos de Concienciación**: Crea contenido ambiental (100 puntos)\n📊 **Encuestas de Calidad del Aire**: Monitorea niveles de contaminación (130 puntos)\n♻️ **Compostaje**: Inicia iniciativas de reciclaje de residuos (110 puntos)\n🚲 **Días Sin Autos**: Organiza eventos libres de emisiones (180 puntos)\n\n**💧 Tareas de Contaminación del Agua:**\n🏖️ **Limpieza de Playas/Ríos**: Organiza campañas de limpieza (120 puntos)\n🌧️ **Recolección de Agua de Lluvia**: Instala sistemas de recolección (200 puntos)\n🧪 **Pruebas de Calidad del Agua**: Monitorea niveles de calidad del agua (130 puntos)\n\n¿Qué tarea te interesa más?",
            'air_pollution': "La contaminación del aire es un desafío ambiental serio:\n\n🏭 **Principales Causas**:\n• Emisiones vehiculares (40%)\n• Contaminación industrial (30%)\n• Polvo de construcción (20%)\n• Quema de cultivos (10%)\n\n🌱 **Soluciones que Puedes Implementar**:\n• Usa transporte público o comparte vehículo\n• Planta árboles y mantén espacios verdes\n• Reporta incidentes de contaminación\n• Apoya iniciativas de energía renovable\n• Evita quemar materiales de desecho\n\n📊 **Estado Actual**: Consulta nuestro Panel de Calidad del Aire para datos AQI en tiempo real.",
            'water_conservation': "La conservación del agua es crucial para el futuro:\n\n💧 **Métodos de Conservación**:\n• Sistemas de recolección de agua de lluvia\n• Reparar fugas inmediatamente\n• Instalar accesorios eficientes en agua\n• Reciclar agua gris para jardines\n• Proteger cuerpos de agua locales\n\n🌊 **Acciones Comunitarias**:\n• Organizar campañas de limpieza de ríos/lagos\n• Instalar dispositivos comunitarios de ahorro de agua\n• Educar a vecinos sobre conservación\n• Reportar incidentes de contaminación del agua\n\n📈 **Impacto**: ¡Nuestra comunidad ya ha ahorrado 50+ millones de litros!",
            'rewards': "Nuestro sistema de recompensas INNOVENGERS motiva la acción ambiental:\n\n🏆 **Cómo Ganar Puntos**:\n• Completa tareas ambientales (50-200 puntos cada una)\n• Reporta problemas de contaminación (50 puntos + bonos)\n• Participa en campañas comunitarias (100+ puntos)\n• Comparte historias de éxito (75 puntos)\n• Sube fotos de finalización de tareas (puntos bonus)\n\n🎁 **Recompensas Disponibles**:\n• Botellas de agua ecológicas (500 puntos)\n• Camisetas de algodón orgánico (800 puntos)\n• Bancos de energía solar (1200 puntos)\n• Certificados ambientales (1000 puntos)\n• Kits de plantación de árboles (1500 puntos)\n\n📊 **Tu Progreso**: ¡Consulta la tabla de clasificación para ver tu ranking!",
            'reporting': "Reporta problemas ambientales efectivamente:\n\n📝 **Proceso de Reporte**:\n1. Ve a la sección 'Voz Pública'\n2. Selecciona categoría (Aire/Agua/Residuos/Ruido)\n3. Proporciona descripción detallada y ubicación\n4. Sube fotos de evidencia claras\n5. Elige nivel de severidad\n6. Envía con información de contacto\n\n📸 **Guías de Fotos**:\n• Toma imágenes claras y bien iluminadas\n• Muestra el alcance completo del problema\n• Incluye tomas antes/durante/después si es posible\n• Captura cualquier daño visible\n\n⚡ **Tiempo de Respuesta**: Reportes urgentes procesados en 24 horas.",
            'proof': "La finalización de tareas requiere documentación adecuada:\n\n📸 **Requisitos de Fotos**:\n• **Tomas Antes/Después**: Muestra la transformación\n• **Fotos del Proceso**: Documenta tu trabajo en progreso\n• **Evidencia de Impacto**: Demuestra resultados medibles\n• **Fotos del Equipo**: Incluye voluntarios si aplica\n• **Contexto de Ubicación**: Muestra el área mejorada\n\n✅ **Proceso de Verificación**:\n1. Sube mínimo 2-3 fotos claras\n2. Escribe notas detalladas de finalización\n3. Incluye mediciones o datos\n4. Envía dentro de 7 días\n5. Espera verificación (1-2 días)\n\n🏆 **Puntos Bonus**: ¡Documentación de alta calidad gana puntos extra!",
            'default': "¡Soy tu asistente ambiental integral! Puedo ayudarte con:\n\n🌍 **Monitoreo Ambiental**: Calidad del aire, contaminación del agua, gestión de residuos\n🏆 **Guía de Tareas**: Instrucciones paso a paso para actividades ecológicas\n📊 **Datos y Estadísticas**: Datos de contaminación en tiempo real y tendencias\n🎯 **Sistema de Recompensas**: Puntos, logros y premios ecológicos\n📝 **Reporte de Problemas**: Cómo reportar efectivamente problemas ambientales\n💡 **Consejos y Soluciones**: Consejos prácticos para vida sostenible\n🏥 **Información de Salud**: Efectos de contaminación y medidas de protección\n🏛️ **Programas Gubernamentales**: Programas e incentivos disponibles\n\n¿Qué tema ambiental específico te gustaría explorar?"
        },
        'fr': {
            'greeting': "Bonjour! Je suis votre assistant environnemental IA INNOVENGERS. Je suis là pour vous aider à protéger notre planète! Comment puis-je vous aider aujourd'hui avec les tâches environnementales, la surveillance de la pollution ou les efforts de conservation?",
            'task_help': "Je peux vous guider à travers diverses tâches environnementales:\n\n🌳 **Plantation d'Arbres**: Plantez 5+ arbres dans votre quartier (150 points)\n🏖️ **Nettoyage de Plages/Rivières**: Organisez des campagnes de nettoyage (120 points)\n🎥 **Vidéos de Sensibilisation**: Créez du contenu environnemental (100 points)\n🌧️ **Collecte d'Eau de Pluie**: Installez des systèmes de collecte (200 points)\n📊 **Enquêtes sur la Qualité de l'Air**: Surveillez les niveaux de pollution (130 points)\n♻️ **Compostage**: Lancez des initiatives de recyclage des déchets (110 points)\n🚲 **Journées Sans Voiture**: Organisez des événements sans émissions (180 points)\n\nQuelle tâche vous intéresse le plus?",
            'default': "Je suis votre assistant environnemental complet! Je peux vous aider avec:\n\n🌍 **Surveillance Environnementale**: Qualité de l'air, pollution de l'eau, gestion des déchets\n🏆 **Guide des Tâches**: Instructions étape par étape pour les activités écologiques\n📊 **Données et Statistiques**: Données de pollution en temps réel et tendances\n🎯 **Système de Récompenses**: Points, réalisations et prix écologiques\n📝 **Signalement de Problèmes**: Comment signaler efficacement les problèmes environnementaux\n💡 **Conseils et Solutions**: Conseils pratiques pour une vie durable\n🏥 **Informations Santé**: Effets de la pollution et mesures de protection\n🏛️ **Programmes Gouvernementaux**: Programmes et incitations disponibles\n\nQuel sujet environnemental spécifique aimeriez-vous explorer?"
        },
        'de': {
            'greeting': "Hallo! Ich bin Ihr INNOVENGERS Umwelt-KI-Assistent. Ich bin hier, um Ihnen beim Schutz unseres Planeten zu helfen! Wie kann ich Ihnen heute bei Umweltaufgaben, Verschmutzungsüberwachung oder Naturschutzmaßnahmen helfen?",
            'task_help': "Ich kann Sie durch verschiedene Umweltaufgaben führen:\n\n🌳 **Baumpflanzung**: Pflanzen Sie 5+ Bäume in Ihrer Nachbarschaft (150 Punkte)\n🏖️ **Strand-/Flussreinigung**: Organisieren Sie Reinigungskampagnen (120 Punkte)\n🎥 **Aufklärungs-Videos**: Erstellen Sie Umweltinhalte (100 Punkte)\n🌧️ **Regenwassersammlung**: Installieren Sie Sammelsysteme (200 Punkte)\n📊 **Luftqualitäts-Umfragen**: Überwachen Sie Verschmutzungsgrade (130 Punkte)\n♻️ **Kompostierung**: Starten Sie Abfallrecycling-Initiativen (110 Punkte)\n🚲 **Autofreie Tage**: Organisieren Sie emissionsfreie Veranstaltungen (180 Punkte)\n\nWelche Aufgabe interessiert Sie am meisten?",
            'default': "Ich bin Ihr umfassender Umweltassistent! Ich kann Ihnen helfen mit:\n\n🌍 **Umweltüberwachung**: Luftqualität, Wasserverschmutzung, Abfallmanagement\n🏆 **Aufgaben-Anleitung**: Schritt-für-Schritt-Anleitungen für umweltfreundliche Aktivitäten\n📊 **Daten und Statistiken**: Echtzeit-Verschmutzungsdaten und Trends\n🎯 **Belohnungssystem**: Punkte, Erfolge und umweltfreundliche Preise\n📝 **Problem-Meldung**: Wie man Umweltprobleme effektiv meldet\n💡 **Tipps und Lösungen**: Praktische Ratschläge für nachhaltiges Leben\n🏥 **Gesundheitsinformationen**: Verschmutzungseffekte und Schutzmaßnahmen\n🏛️ **Regierungsprogramme**: Verfügbare Programme und Anreize\n\nWelches spezifische Umweltthema möchten Sie erkunden?"
        },
        'pt': {
            'greeting': "Olá! Sou seu assistente ambiental IA INNOVENGERS. Estou aqui para ajudá-lo a proteger nosso planeta! Como posso ajudá-lo hoje com tarefas ambientais, monitoramento de poluição ou esforços de conservação?",
            'task_help': "Posso guiá-lo através de várias tarefas ambientais:\n\n🌳 **Plantio de Árvores**: Plante 5+ árvores em seu bairro (150 pontos)\n🏖️ **Limpeza de Praias/Rios**: Organize campanhas de limpeza (120 pontos)\n🎥 **Vídeos de Conscientização**: Crie conteúdo ambiental (100 pontos)\n🌧️ **Coleta de Água da Chuva**: Instale sistemas de coleta (200 pontos)\n📊 **Pesquisas de Qualidade do Ar**: Monitore níveis de poluição (130 pontos)\n♻️ **Compostagem**: Inicie iniciativas de reciclagem de resíduos (110 pontos)\n🚲 **Dias Sem Carro**: Organize eventos livres de emissões (180 pontos)\n\nQual tarefa mais lhe interessa?",
            'default': "Sou seu assistente ambiental abrangente! Posso ajudá-lo com:\n\n🌍 **Monitoramento Ambiental**: Qualidade do ar, poluição da água, gestão de resíduos\n🏆 **Guia de Tarefas**: Instruções passo a passo para atividades ecológicas\n📊 **Dados e Estatísticas**: Dados de poluição em tempo real e tendências\n🎯 **Sistema de Recompensas**: Pontos, conquistas e prêmios ecológicos\n📝 **Relatório de Problemas**: Como relatar efetivamente problemas ambientais\n💡 **Dicas e Soluções**: Conselhos práticos para vida sustentável\n🏥 **Informações de Saúde**: Efeitos da poluição e medidas de proteção\n🏛️ **Programas Governamentais**: Programas e incentivos disponíveis\n\nQue tópico ambiental específico você gostaria de explorar?"
        },
        'ja': {
            'greeting': "こんにちは！私はあなたのINNOVENGERS環境AIアシスタントです。私たちの地球を守るお手伝いをします！今日は環境タスク、汚染監視、または保全活動についてどのようにお手伝いできますか？",
            'task_help': "様々な環境タスクをご案内できます:\n\n🌳 **植樹**: 近所に5本以上の木を植える（150ポイント）\n🏖️ **海岸/川の清掃**: 清掃キャンペーンを組織する（120ポイント）\n🎥 **啓発ビデオ**: 環境コンテンツを作成する（100ポイント）\n🌧️ **雨水収集**: 収集システムを設置する（200ポイント）\n📊 **大気質調査**: 汚染レベルを監視する（130ポイント）\n♻️ **堆肥化**: 廃棄物リサイクル活動を開始する（110ポイント）\n🚲 **車なしの日**: 排出ゼロイベントを組織する（180ポイント）\n\nどのタスクに最も興味がありますか？",
            'default': "私はあなたの包括的な環境アシスタントです！以下についてお手伝いできます:\n\n🌍 **環境監視**: 大気質、水質汚染、廃棄物管理\n🏆 **タスクガイド**: エコフレンドリーな活動のステップバイステップ指示\n📊 **データと統計**: リアルタイム汚染データとトレンド\n🎯 **報酬システム**: ポイント、実績、エコフレンドリーな賞品\n📝 **問題報告**: 環境問題を効果的に報告する方法\n💡 **ヒントと解決策**: 持続可能な生活のための実用的なアドバイス\n🏥 **健康情報**: 汚染の影響と保護対策\n🏛️ **政府プログラム**: 利用可能なプログラムとインセンティブ\n\nどの特定の環境トピックを探索したいですか？"
        },
        'ko': {
            'greeting': "안녕하세요! 저는 당신의 INNOVENGERS 환경 AI 어시스턴트입니다. 우리 지구를 보호하는 데 도움을 드리기 위해 여기 있습니다! 오늘 환경 작업, 오염 모니터링 또는 보전 노력에 대해 어떻게 도움을 드릴까요?",
            'task_help': "다양한 환경 작업을 안내해 드릴 수 있습니다:\n\n🌳 **나무 심기**: 동네에 5그루 이상의 나무 심기 (150포인트)\n🏖️ **해변/강 청소**: 청소 캠페인 조직하기 (120포인트)\n🎥 **인식 개선 비디오**: 환경 콘텐츠 만들기 (100포인트)\n🌧️ **빗물 수집**: 수집 시스템 설치하기 (200포인트)\n📊 **대기질 조사**: 오염 수준 모니터링 (130포인트)\n♻️ **퇴비화**: 폐기물 재활용 이니셔티브 시작 (110포인트)\n🚲 **차 없는 날**: 무배출 이벤트 조직 (180포인트)\n\n어떤 작업에 가장 관심이 있으신가요?",
            'default': "저는 당신의 종합적인 환경 어시스턴트입니다! 다음과 같은 도움을 드릴 수 있습니다:\n\n🌍 **환경 모니터링**: 대기질, 수질 오염, 폐기물 관리\n🏆 **작업 가이드**: 친환경 활동을 위한 단계별 지침\n📊 **데이터 및 통계**: 실시간 오염 데이터 및 트렌드\n🎯 **보상 시스템**: 포인트, 성취, 친환경 상품\n📝 **문제 신고**: 환경 문제를 효과적으로 신고하는 방법\n💡 **팁 및 솔루션**: 지속 가능한 생활을 위한 실용적인 조언\n🏥 **건강 정보**: 오염 영향 및 보호 조치\n🏛️ **정부 프로그램**: 이용 가능한 프로그램 및 인센티브\n\n어떤 특정 환경 주제를 탐색하고 싶으신가요?"
        }
    }
    
    lang_responses = responses.get(language, responses['en'])
    
    # Enhanced keyword matching with more comprehensive responses
    if any(word in message_lower for word in ['hello', 'hi', 'hey', 'namaste', 'hola', 'bonjour', 'hallo', 'olá', 'こんにちは', '안녕하세요', 'नमस्ते']):
        return lang_responses['greeting']
    elif any(word in message_lower for word in ['task', 'help', 'what can', 'how to', 'guide', 'instruction', 'कार्य', 'मदद', 'tarea', 'ayuda', 'tâche', 'aide', 'aufgabe', 'hilfe', 'tarefa', 'ajuda', 'タスク', 'ヘルプ', '작업', '도움']):
        return lang_responses['task_help']
    elif any(word in message_lower for word in ['air', 'pollution', 'aqi', 'smog', 'dust', 'emission', 'वायु', 'प्रदूषण', 'aire', 'contaminación', 'air', 'luft', 'verschmutzung', 'ar', 'poluição', '大気', '汚染', '공기', '오염']):
        return lang_responses.get('air_pollution', lang_responses['default'])
    elif any(word in message_lower for word in ['water', 'conservation', 'save water', 'rainwater', 'जल', 'संरक्षण', 'agua', 'conservación', 'eau', 'wasser', 'água', '水', '물', '보존']):
        return lang_responses.get('water_conservation', lang_responses['default'])
    elif any(word in message_lower for word in ['reward', 'points', 'earn', 'redeem', 'prize', 'पुरस्कार', 'अंक', 'recompensa', 'puntos', 'récompense', 'belohnung', 'recompensa', 'pontos', '報酬', 'ポイント', '보상', '포인트']):
        return lang_responses.get('rewards', lang_responses['default'])
    elif any(word in message_lower for word in ['report', 'complaint', 'issue', 'problem', 'रिपोर्ट', 'समस्या', 'reportar', 'problema', 'signaler', 'problème', 'melden', 'problem', 'relatar', 'problema', '報告', '問題', '신고', '문제']):
        return lang_responses.get('reporting', lang_responses['default'])
    elif any(word in message_lower for word in ['proof', 'photo', 'evidence', 'upload', 'document', 'साक्ष्य', 'फोटो', 'evidencia', 'foto', 'preuve', 'beweis', 'evidência', '証拠', '写真', '증거', '사진']):
        return lang_responses.get('proof', lang_responses['default'])
    elif any(word in message_lower for word in ['health', 'effect', 'disease', 'impact', 'स्वास्थ्य', 'प्रभाव', 'salud', 'efecto', 'santé', 'effet', 'gesundheit', 'auswirkung', 'saúde', 'efeito', '健康', '影響', '건강', '영향']):
        return lang_responses.get('health_effects', lang_responses['default'])
    elif any(word in message_lower for word in ['government', 'scheme', 'program', 'policy', 'सरकार', 'योजना', 'gobierno', 'programa', 'gouvernement', 'programme', 'regierung', 'programm', 'governo', 'programa', '政府', 'プログラム', '정부', '프로그램']):
        return lang_responses.get('government_schemes', lang_responses['default'])
    elif any(word in message_lower for word in ['pollution type', 'types', 'kind', 'category', 'प्रकार', 'tipo', 'type', 'art', 'tipo', 'タイプ', '종류']):
        return lang_responses.get('pollution_types', lang_responses['default'])
    else:
        return lang_responses['default']
@app.route('/submit-success-story', methods=['POST'])
def submit_success_story():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please login to submit success story'})
    
    try:
        user_id = session['user_id']
        story_title = request.form.get('story_title', '').strip()
        story_category = request.form.get('story_category', '').strip()
        story_content = request.form.get('story_content', '').strip()
        story_impact = request.form.get('story_impact', '').strip()
        allow_sharing = bool(request.form.get('allow_sharing'))
        
        if not all([story_title, story_category, story_content]):
            return jsonify({'success': False, 'message': 'Please fill in all required fields'})
        
        # Handle photo uploads
        uploaded_photos = []
        if 'story_photos' in request.files:
            files = request.files.getlist('story_photos')
            for file in files:
                if file and file.filename:
                    filename = secure_filename(file.filename)
                    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_')
                    filename = timestamp + filename
                    file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                    file.save(file_path)
                    uploaded_photos.append(filename)
        
        conn = get_db_connection()
        
        # Save success story (you might want a separate table for this)
        conn.execute('''
            INSERT INTO user_tasks (user_id, task_id, status, submission_notes, evidence_file, points_earned, completed_at, created_at)
            VALUES (?, 'success-story', 'completed', ?, ?, 75, ?, ?)
        ''', (user_id, 
              f'Title: {story_title}\nCategory: {story_category}\nContent: {story_content}\nImpact: {story_impact}\nSharing: {allow_sharing}',
              ','.join(uploaded_photos),
              datetime.now(),
              datetime.now()))
        
        # Award points
        conn.execute('''
            UPDATE users SET points = points + 75 WHERE id = ?
        ''', (user_id,))
        
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Success story submitted successfully! You earned 75 points.'})
        
    except Exception as e:
        print(f"Submit success story error: {e}")
        return jsonify({'success': False, 'message': 'Failed to submit success story'})

@app.route('/claim-reward', methods=['POST'])
def claim_reward():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please login to claim rewards'})
    
    try:
        data = request.get_json()
        reward_id = data.get('reward_id')
        reward_name = data.get('reward_name')
        points_cost = data.get('points_cost')
        user_id = session['user_id']
        
        conn = get_db_connection()
        user = conn.execute('SELECT points FROM users WHERE id = ?', (user_id,)).fetchone()
        
        if not user or user['points'] < points_cost:
            return jsonify({'success': False, 'message': 'Insufficient points'})
        
        # Deduct points and record reward claim
        conn.execute('''
            UPDATE users SET points = points - ? WHERE id = ?
        ''', (points_cost, user_id))
        
        conn.execute('''
            INSERT INTO user_rewards (user_id, reward_id, status, claimed_at)
            VALUES (?, ?, 'pending', ?)
        ''', (user_id, reward_id, datetime.now()))
        
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': f'Reward "{reward_name}" claimed successfully!'})
        
    except Exception as e:
        print(f"Claim reward error: {e}")
        return jsonify({'success': False, 'message': 'Failed to claim reward'})

@app.route('/rewards')
def rewards():
    # Get theme from query parameter or localStorage (will be handled by frontend)
    theme = request.args.get('theme', 'air')
    
    # Air pollution specific tasks
    air_tasks = [
        {
            'id': 1,
            'title': 'Install Air Purifying Plants Indoors',
            'description': 'Set up 10+ air-purifying plants in your home or office to naturally filter indoor air quality.',
            'category': 'air',
            'icon': '🪴',
            'points': 120,
            'difficulty': 'easy',
            'duration': '2-3 hours',
            'requirements': [
                'Research best air-purifying plants',
                'Purchase plants and suitable pots',
                'Install in strategic locations',
                'Submit before/after photos'
            ]
        },
        {
            'id': 2,
            'title': 'Conduct Vehicle Emission Awareness Campaign',
            'description': 'Educate 20+ people about vehicle emissions and promote eco-friendly transportation alternatives.',
            'category': 'air',
            'icon': '🚗',
            'points': 180,
            'difficulty': 'hard',
            'duration': '1 week',
            'requirements': [
                'Create awareness materials',
                'Organize community presentation',
                'Distribute eco-transport information',
                'Document participant feedback'
            ]
        },
        {
            'id': 3,
            'title': 'Monitor Industrial Air Pollution',
            'description': 'Document and report air pollution from nearby industrial areas using air quality monitoring tools.',
            'category': 'air',
            'icon': '🏭',
            'points': 160,
            'difficulty': 'medium',
            'duration': '5 days',
            'requirements': [
                'Identify industrial pollution sources',
                'Use air quality monitoring app',
                'Record pollution levels daily',
                'Submit detailed pollution report'
            ]
        },
        {
            'id': 4,
            'title': 'Organize Anti-Smoking Drive',
            'description': 'Launch a community campaign against smoking to reduce air pollution and promote public health.',
            'category': 'air',
            'icon': '🚭',
            'points': 200,
            'difficulty': 'hard',
            'duration': '2 weeks',
            'requirements': [
                'Design anti-smoking posters',
                'Organize awareness sessions',
                'Distribute health information',
                'Create smoke-free zones'
            ]
        },
        {
            'id': 5,
            'title': 'Conduct Air Quality Survey',
            'description': 'Monitor and document air quality in 5 different locations in your city for a week.',
            'category': 'air',
            'icon': '📊',
            'points': 130,
            'difficulty': 'medium',
            'duration': '1 week',
            'requirements': [
                'Use AQI monitoring app',
                'Visit 5 different locations',
                'Record daily readings',
                'Submit detailed report'
            ]
        }
    ]
    
    # Water pollution specific tasks
    water_tasks = [
        {
            'id': 6,
            'title': 'Install Home Water Filtration System',
            'description': 'Set up a water filtration system at home and educate neighbors about water purification methods.',
            'category': 'water',
            'icon': '💧',
            'points': 150,
            'difficulty': 'medium',
            'duration': '4-5 hours',
            'requirements': [
                'Research water filtration options',
                'Install filtration system',
                'Test water quality before/after',
                'Share knowledge with 5+ neighbors'
            ]
        },
        {
            'id': 7,
            'title': 'Organize Beach/River Cleanup',
            'description': 'Lead a cleanup drive at a local water body. Collect and properly dispose of waste.',
            'category': 'water',
            'icon': '🏖️',
            'points': 120,
            'difficulty': 'medium',
            'duration': '2-3 hours',
            'requirements': [
                'Gather 5+ volunteers',
                'Bring cleanup supplies',
                'Document waste collected',
                'Submit impact photos'
            ]
        },
        {
            'id': 8,
            'title': 'Create Greywater Recycling System',
            'description': 'Build a system to recycle household greywater for garden irrigation and reduce water waste.',
            'category': 'water',
            'icon': '♻️',
            'points': 220,
            'difficulty': 'hard',
            'duration': '2-3 days',
            'requirements': [
                'Design greywater collection system',
                'Install pipes and storage tanks',
                'Test system functionality',
                'Calculate water savings'
            ]
        },
        {
            'id': 9,
            'title': 'Install Rainwater Harvesting System',
            'description': 'Set up a basic rainwater collection system at home or community building.',
            'category': 'water',
            'icon': '🌧️',
            'points': 200,
            'difficulty': 'hard',
            'duration': '1-2 days',
            'requirements': [
                'Design collection system',
                'Install gutters and storage',
                'Test system functionality',
                'Submit installation photos'
            ]
        },
        {
            'id': 10,
            'title': 'Water Quality Testing Initiative',
            'description': 'Test and document water quality in 5 different water sources in your area for a week.',
            'category': 'water',
            'icon': '🧪',
            'points': 130,
            'difficulty': 'medium',
            'duration': '1 week',
            'requirements': [
                'Use water testing kit or app',
                'Visit 5 different water sources',
                'Record daily WQI readings',
                'Submit detailed water quality report'
            ]
        }
    ]
    
    # Community and waste management tasks (available in both themes)
    common_tasks = [
        {
            'id': 11,
            'title': 'Create Environmental Awareness Video',
            'description': 'Make a 3-minute video about environmental issues in your area and share on social media.',
            'category': 'community',
            'icon': '🎥',
            'points': 100,
            'difficulty': 'easy',
            'duration': '2-3 hours',
            'requirements': [
                'Create engaging content',
                'Include environmental facts',
                'Share on 2+ platforms',
                'Submit link and analytics'
            ]
        },
        {
            'id': 12,
            'title': 'Start Community Composting Initiative',
            'description': 'Set up a composting system and teach 10 neighbors how to compost organic waste.',
            'category': 'waste',
            'icon': '🗂️',
            'points': 110,
            'difficulty': 'medium',
            'duration': '2-3 hours',
            'requirements': [
                'Set up composting bin',
                'Create instruction guide',
                'Train 10 neighbors',
                'Submit training photos'
            ]
        },
        {
            'id': 13,
            'title': 'Plastic-Free Week Challenge',
            'description': 'Live plastic-free for one week and document alternatives used.',
            'category': 'waste',
            'icon': '🚫',
            'points': 90,
            'difficulty': 'easy',
            'duration': '1 week',
            'requirements': [
                'Avoid single-use plastics',
                'Find eco-friendly alternatives',
                'Track daily progress',
                'Submit weekly report'
            ]
        },
        {
            'id': 14,
            'title': 'Energy Audit & Optimization',
            'description': 'Conduct energy audit of your home and implement 5 energy-saving measures.',
            'category': 'community',
            'icon': '⚡',
            'points': 160,
            'difficulty': 'medium',
            'duration': '3-4 hours',
            'requirements': [
                'Audit current energy usage',
                'Identify improvement areas',
                'Implement 5 changes',
                'Submit before/after data'
            ]
        }
    ]
    
    # Build available_tasks based on theme filtering (handled by frontend)
    available_tasks = []
    
    # Add theme-specific tasks
    available_tasks.extend(air_tasks)
    available_tasks.extend(water_tasks)
    
    # Add common tasks
    available_tasks.extend(common_tasks)
    
    # Mock leaderboard data
    leaderboard = [
        {'name': 'Priya Sharma', 'city': 'Delhi', 'points': 2450, 'tasks_completed': 18},
        {'name': 'Rahul Kumar', 'city': 'Mumbai', 'points': 2180, 'tasks_completed': 15},
        {'name': 'Anita Singh', 'city': 'Bangalore', 'points': 1950, 'tasks_completed': 14},
        {'name': 'Vikram Patel', 'city': 'Pune', 'points': 1720, 'tasks_completed': 12},
        {'name': 'Sneha Gupta', 'city': 'Chennai', 'points': 1580, 'tasks_completed': 11},
        {'name': 'Arjun Reddy', 'city': 'Hyderabad', 'points': 1420, 'tasks_completed': 10},
        {'name': 'Kavya Nair', 'city': 'Kochi', 'points': 1290, 'tasks_completed': 9},
        {'name': 'Rohit Jain', 'city': 'Jaipur', 'points': 1150, 'tasks_completed': 8}
    ]
    
    # Mock rewards data
    rewards = [
        {
            'id': 1,
            'name': 'Eco-Friendly Water Bottle',
            'description': 'Premium stainless steel water bottle with INNOVENGERS branding',
            'points_cost': 500,
            'icon': '🍶',
            'rank_requirement': None
        },
        {
            'id': 2,
            'name': 'Organic Cotton T-Shirt',
            'description': 'Comfortable organic cotton t-shirt with environmental message',
            'points_cost': 800,
            'icon': '👕',
            'rank_requirement': None
        },
        {
            'id': 3,
            'name': 'Solar Power Bank',
            'description': 'Portable solar-powered charging device for your electronics',
            'points_cost': 1200,
            'icon': '🔋',
            'rank_requirement': 50
        },
        {
            'id': 4,
            'name': 'Environmental Champion Certificate',
            'description': 'Official certificate recognizing your environmental contributions',
            'points_cost': 1000,
            'icon': '🏆',
            'rank_requirement': 25
        },
        {
            'id': 5,
            'name': 'Bamboo Cutlery Set',
            'description': 'Sustainable bamboo cutlery set with carrying case',
            'points_cost': 600,
            'icon': '🍴',
            'rank_requirement': None
        },
        {
            'id': 6,
            'name': 'Tree Plantation Kit',
            'description': 'Complete kit with 10 saplings, tools, and planting guide',
            'points_cost': 1500,
            'icon': '🌱',
            'rank_requirement': 20
        }
    ]
    
    # Get user stats if logged in
    user_stats = {}
    user_active_tasks = []
    user_completed_tasks = []
    
    if 'user_id' in session:
        conn = get_db_connection()
        user_id = session['user_id']
        
        # Get user stats
        user = conn.execute('SELECT points FROM users WHERE id = ?', (user_id,)).fetchone()
        if user:
            user_stats['points'] = user['points']
            
            # Calculate rank
            rank_query = conn.execute('''
                SELECT COUNT(*) + 1 as rank FROM users 
                WHERE points > (SELECT points FROM users WHERE id = ?)
            ''', (user_id,)).fetchone()
            user_stats['rank'] = rank_query['rank'] if rank_query else 1
            
            # Get completed tasks count
            tasks_count = conn.execute('''
                SELECT COUNT(*) as count FROM user_tasks 
                WHERE user_id = ? AND status = 'completed'
            ''', (user_id,)).fetchone()
            user_stats['tasks_completed'] = tasks_count['count'] if tasks_count else 0
        
        # Get user's active and completed tasks
        user_tasks = conn.execute('''
            SELECT task_id, status FROM user_tasks WHERE user_id = ?
        ''', (user_id,)).fetchall()
        
        for task in user_tasks:
            if task['status'] == 'completed':
                user_completed_tasks.append(task['task_id'])
            else:
                user_active_tasks.append(task['task_id'])
        
        conn.close()
    
    data = {
        'available_tasks': available_tasks,
        'leaderboard': leaderboard,
        'rewards': rewards
    }
    
    return render_template('rewards.html', 
                         data=data, 
                         user_stats=user_stats,
                         user_active_tasks=user_active_tasks,
                         user_completed_tasks=user_completed_tasks)

@app.route('/my-reports')
def my_reports():
    if 'user_id' not in session:
        flash('Please login to view your reports', 'error')
        return redirect(url_for('login'))
    
    user_id = session['user_id']
    conn = get_db_connection()
    
    # Get user's reports
    reports = conn.execute('''
        SELECT * FROM reports WHERE user_id = ? ORDER BY created_at DESC
    ''', (user_id,)).fetchall()
    
    # Calculate stats
    stats = {
        'total_reports': len(reports),
        'resolved_reports': len([r for r in reports if r['status'] == 'resolved']),
        'investigating_reports': len([r for r in reports if r['status'] == 'investigating']),
        'pending_reports': len([r for r in reports if r['status'] == 'pending']),
        'points_earned': len(reports) * 50  # Base points per report
    }
    
    conn.close()
    
    return render_template('my_reports.html', reports=reports, stats=stats)

@app.route('/debug')
def debug_info():
    """Debug route to check system status"""
    if not app.debug:
        return "Debug mode is disabled", 403
    
    debug_data = {
        'database_exists': os.path.exists('innovengers.db'),
        'session_data': dict(session),
        'routes': [rule.rule for rule in app.url_map.iter_rules()],
        'static_files': {
            'base.css': os.path.exists('static/css/base.css'),
            'home.css': os.path.exists('static/css/home.css'),
            'chatbot.css': os.path.exists('static/css/chatbot.css'),
            'dashboard.css': os.path.exists('static/css/dashboard.css'),
            'base.js': os.path.exists('static/js/base.js'),
            'home.js': os.path.exists('static/js/home.js'),
            'chatbot.js': os.path.exists('static/js/chatbot.js'),
        },
        'templates': {
            'base.html': os.path.exists('templates/base.html'),
            'index.html': os.path.exists('templates/index.html'),
            'profile.html': os.path.exists('templates/profile.html'),
            'login.html': os.path.exists('templates/login.html'),
            'register.html': os.path.exists('templates/register.html'),
        }
    }
    
    return f"<pre>{json.dumps(debug_data, indent=2)}</pre>"

@app.route('/init-db')
def init_database():
    """Initialize database with schema and sample data"""
    try:
        init_db()
        
        # Initialize the new reward system data
        conn = get_db_connection()
        
        # Check if badges already exist
        existing_badges = conn.execute('SELECT COUNT(*) as count FROM badges').fetchone()
        if existing_badges['count'] == 0:
            # Insert badges
            conn.execute('''
                INSERT INTO badges (name, description, icon, points_required, badge_type, color) VALUES
                ('Bronze Environmental Champion', 'Awarded for reaching 1000 points in environmental activities', '🥉', 1000, 'bronze', '#CD7F32'),
                ('Silver Environmental Guardian', 'Awarded for reaching 2000 points in environmental activities', '🥈', 2000, 'silver', '#C0C0C0'),
                ('Gold Environmental Hero', 'Awarded for reaching 3000 points in environmental activities', '🥇', 3000, 'gold', '#FFD700')
            ''')
            
            # Insert vouchers
            conn.execute('''
                INSERT INTO vouchers (name, description, sponsor, value, points_required, category) VALUES
                ('Eco Store Discount', '20% off on eco-friendly products', 'GreenMart', '20% OFF', 5000, 'eco_products'),
                ('Organic Food Voucher', '₹500 off on organic groceries', 'OrganicBazaar', '₹500', 5000, 'food'),
                ('Green Transport Credit', 'Free metro/bus rides worth ₹300', 'City Transport', '₹300', 5000, 'transport'),
                ('Sustainable Fashion Discount', '25% off on sustainable clothing', 'EcoWear', '25% OFF', 5000, 'shopping'),
                ('Plant Nursery Voucher', '₹1000 credit for plants and gardening supplies', 'Green Nursery', '₹1000', 5000, 'eco_products'),
                ('Renewable Energy Discount', '15% off on solar panels and accessories', 'SolarTech', '15% OFF', 5000, 'eco_products')
            ''')
            
            # Insert eco rewards
            conn.execute('''
                INSERT INTO eco_rewards (name, description, points_required, reward_type, value, is_milestone) VALUES
                ('Premium Air Purifier', 'High-efficiency HEPA air purifier for home use', 10000, 'eco_product', '₹15,000 value', 1),
                ('Solar Water Heater', 'Complete solar water heating system installation', 10000, 'eco_product', '₹25,000 value', 1),
                ('Electric Bicycle', 'Eco-friendly electric bicycle for sustainable transport', 10000, 'eco_product', '₹30,000 value', 1),
                ('Rainwater Harvesting System', 'Complete rainwater harvesting setup for homes', 10000, 'eco_product', '₹20,000 value', 1),
                ('Organic Farming Kit', 'Complete kit for starting organic farming at home', 50000, 'eco_product', '₹50,000 value', 1),
                ('Solar Panel Installation', 'Complete solar panel system for home energy', 50000, 'eco_product', '₹1,00,000 value', 1),
                ('Electric Vehicle Subsidy', 'Subsidy voucher for purchasing electric vehicles', 50000, 'eco_product', '₹75,000 subsidy', 1),
                ('Green Building Consultation', 'Professional consultation for eco-friendly home design', 50000, 'experience', '₹25,000 value', 1)
            ''')
            
            conn.commit()
        
        conn.close()
        flash('Database initialized successfully with unified reward system!', 'success')
        return redirect(url_for('home'))
    except Exception as e:
        flash(f'Database initialization failed: {str(e)}', 'error')
        return redirect(url_for('home'))

@app.route('/test-rewards')
def test_rewards():
    """Test route to add sample points for testing the reward system"""
    if 'user_id' not in session:
        flash('Please login first', 'error')
        return redirect(url_for('login'))
    
    try:
        conn = get_db_connection()
        user_id = session['user_id']
        
        # Add 1500 test points to the user
        conn.execute('UPDATE users SET points = points + 1500 WHERE id = ?', (user_id,))
        conn.commit()
        conn.close()
        
        flash('Added 1500 test points! Check your profile to see the unified reward system.', 'success')
        return redirect(url_for('profile'))
    except Exception as e:
        flash(f'Error adding test points: {str(e)}', 'error')
        return redirect(url_for('home'))

if __name__ == '__main__':
    print("🚀 Starting INNOVENGERS application...")
    # Initialize database if it doesn't exist
    if not os.path.exists('innovengers.db'):
        print("📊 Database not found. Initializing...")
        try:
            init_db()
            print("✅ Database initialized successfully!")
        except Exception as e:
            print(f"❌ Database initialization failed: {e}")
    else:
        print("✅ Database found")
    
    print("🌐 Starting Flask server on http://127.0.0.1:5004")
    app.run(debug=True, port=5004, host='127.0.0.1')