// Initialize sample courses data
const sampleCourses = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        description: "Learn the basics of HTML, CSS, and JavaScript to build modern websites",
        instructor: "Sarah Johnson",
        duration: "8 weeks",
        level: "Beginner",
        icon: "🌐",
        lessons: [
            "Introduction to Web Development",
            "HTML Basics and Structure",
            "CSS Styling and Layouts",
            "JavaScript Fundamentals",
            "Responsive Design Principles",
            "Building Your First Website",
            "Deploying to the Web",
            "Final Project"
        ]
    },
    {
        id: 2,
        title: "Python Programming",
        description: "Master Python programming from basics to advanced concepts",
        instructor: "Michael Chen",
        duration: "10 weeks",
        level: "Beginner",
        icon: "🐍",
        lessons: [
            "Python Setup and Basics",
            "Variables and Data Types",
            "Control Flow and Loops",
            "Functions and Modules",
            "Object-Oriented Programming",
            "File Handling",
            "Error Handling",
            "Libraries and Packages",
            "Project: Build a CLI Application",
            "Final Assessment"
        ]
    },
    {
        id: 3,
        title: "Data Science Essentials",
        description: "Dive into data analysis, visualization, and machine learning basics",
        instructor: "Dr. Emily Rodriguez",
        duration: "12 weeks",
        level: "Intermediate",
        icon: "📊",
        lessons: [
            "Introduction to Data Science",
            "Statistics Fundamentals",
            "Data Collection and Cleaning",
            "Exploratory Data Analysis",
            "Data Visualization",
            "Introduction to Machine Learning",
            "Supervised Learning",
            "Unsupervised Learning",
            "Model Evaluation",
            "Real-World Projects",
            "Advanced Topics",
            "Capstone Project"
        ]
    },
    {
        id: 4,
        title: "Digital Marketing Mastery",
        description: "Learn modern digital marketing strategies and tools",
        instructor: "Jessica Martinez",
        duration: "6 weeks",
        level: "Beginner",
        icon: "📱",
        lessons: [
            "Digital Marketing Overview",
            "Social Media Marketing",
            "Content Marketing",
            "SEO Fundamentals",
            "Email Marketing",
            "Analytics and Metrics"
        ]
    },
    {
        id: 5,
        title: "Mobile App Development",
        description: "Build native mobile applications for iOS and Android",
        instructor: "David Park",
        duration: "14 weeks",
        level: "Advanced",
        icon: "📱",
        lessons: [
            "Mobile Development Introduction",
            "UI/UX Design Principles",
            "React Native Basics",
            "State Management",
            "Navigation",
            "API Integration",
            "Device Features",
            "Performance Optimization",
            "Testing",
            "Publishing Apps",
            "App Store Guidelines",
            "Monetization Strategies",
            "Project Work",
            "Final Presentation"
        ]
    },
    {
        id: 6,
        title: "Graphic Design Fundamentals",
        description: "Master the principles of visual design and digital illustration",
        instructor: "Amanda Lee",
        duration: "8 weeks",
        level: "Beginner",
        icon: "🎨",
        lessons: [
            "Design Principles",
            "Color Theory",
            "Typography",
            "Layout and Composition",
            "Design Software Tools",
            "Branding Basics",
            "Portfolio Creation",
            "Client Projects"
        ]
    }
];

// Initialize courses in localStorage if not exists
function initializeCourses() {
    if (!localStorage.getItem('courses')) {
        localStorage.setItem('courses', JSON.stringify(sampleCourses));
    }
}

// Authentication functions
function signup(name, email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email already exists' };
    }
    
    const user = {
        id: Date.now(),
        name,
        email,
        password,
        enrolledCourses: [],
        completedCourses: []
    };
    
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true, message: 'Account created successfully!' };
}

function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, user };
    }
    
    return { success: false, message: 'Invalid email or password' };
}

function logout() {
    localStorage.removeItem('currentUser');
    
    document.getElementById('loginForm').reset();
    document.getElementById('signupForm').reset();
    document.getElementById('loginMessage').classList.remove('error', 'success');
    document.getElementById('loginMessage').style.display = 'none';
    document.getElementById('signupMessage').classList.remove('error', 'success');
    document.getElementById('signupMessage').style.display = 'none';
    
    document.querySelector('.auth-tab[data-tab="login"]').classList.add('active');
    document.querySelector('.auth-tab[data-tab="signup"]').classList.remove('active');
    document.getElementById('loginForm').classList.add('active');
    document.getElementById('signupForm').classList.remove('active');
    
    showPage('landing');
    document.getElementById('navbar').classList.remove('visible');
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

function updateCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
        users[index] = user;
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// Course functions
function getCourses() {
    return JSON.parse(localStorage.getItem('courses') || '[]');
}

function getCourse(courseId) {
    const courses = getCourses();
    return courses.find(c => c.id === parseInt(courseId));
}

function enrollCourse(courseId) {
    const user = getCurrentUser();
    if (!user) return;
    
    if (!user.enrolledCourses.includes(courseId)) {
        user.enrolledCourses.push(courseId);
        updateCurrentUser(user);
    }
}

function completeCourse(courseId) {
    const user = getCurrentUser();
    if (!user) return;
    
    if (!user.completedCourses.includes(courseId)) {
        user.completedCourses.push(courseId);
        updateCurrentUser(user);
    }
}

function isCourseEnrolled(courseId) {
    const user = getCurrentUser();
    return user && user.enrolledCourses.includes(courseId);
}

function isCourseCompleted(courseId) {
    const user = getCurrentUser();
    return user && user.completedCourses.includes(courseId);
}

// UI functions
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const pageMap = {
        'landing': 'landingPage',
        'welcome': 'welcomePage',
        'auth': 'authPage',
        'courses': 'coursesPage',
        'courseDetail': 'courseDetailPage',
        'dashboard': 'dashboardPage'
    };
    
    document.getElementById(pageMap[pageName]).classList.add('active');
    
    if (pageName !== 'auth' && pageName !== 'landing' && pageName !== 'welcome') {
        document.getElementById('navbar').classList.add('visible');
    } else {
        document.getElementById('navbar').classList.remove('visible');
    }
    
    if (pageName === 'courses') {
        renderCourses();
    } else if (pageName === 'dashboard') {
        renderDashboard();
    }
}

function showMessage(elementId, message, type) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.className = `form-message ${type}`;
}

function renderCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    const courses = getCourses();
    
    coursesGrid.innerHTML = courses.map(course => `
        <div class="course-card" onclick="showCourseDetail(${course.id})">
            <div class="course-image">${course.icon}</div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span>⏱️ ${course.duration}</span>
                    <span>📚 ${course.level}</span>
                </div>
                ${isCourseCompleted(course.id) ? 
                    '<span class="course-status completed">✓ Completed</span>' : 
                    isCourseEnrolled(course.id) ? 
                    '<span class="course-status in-progress">In Progress</span>' : 
                    ''
                }
            </div>
        </div>
    `).join('');
}

function showCourseDetail(courseId) {
    const course = getCourse(courseId);
    if (!course) return;
    
    const isEnrolled = isCourseEnrolled(courseId);
    const isCompleted = isCourseCompleted(courseId);
    
    const courseDetail = document.getElementById('courseDetail');
    courseDetail.innerHTML = `
        <div class="course-detail-header">
            <div style="font-size: 4rem; text-align: center; margin-bottom: 1rem;">${course.icon}</div>
            <h1 class="course-detail-title">${course.title}</h1>
            <div class="course-detail-meta">
                <span>👨‍🏫 Instructor: ${course.instructor}</span>
                <span>⏱️ Duration: ${course.duration}</span>
                <span>📚 Level: ${course.level}</span>
            </div>
            ${isCompleted ? '<span class="course-status completed">✓ Completed</span>' : ''}
        </div>
        <div class="course-detail-description">
            <h2>About this course</h2>
            <p>${course.description}</p>
        </div>
        <div class="lessons-section">
            <h2>Course Content (${course.lessons.length} lessons)</h2>
            <ul class="lesson-list">
                ${course.lessons.map((lesson, index) => `
                    <li class="lesson-item">
                        <div class="lesson-number">${index + 1}</div>
                        <div class="lesson-title">${lesson}</div>
                    </li>
                `).join('')}
            </ul>
        </div>
        <div class="course-actions">
            <button class="btn btn-outline" onclick="backToCourses()">← Back to Courses</button>
            ${!isEnrolled ? 
                `<button class="btn btn-primary" onclick="enrollInCourse(${courseId})">Enroll Now</button>` :
                !isCompleted ?
                `<button class="btn btn-secondary" onclick="markCourseComplete(${courseId})">Mark as Completed</button>` :
                ''
            }
        </div>
    `;
    
    showPage('courseDetail');
}

function backToCourses() {
    renderCourses();
    showPage('courses');
}

function enrollInCourse(courseId) {
    enrollCourse(courseId);
    showCourseDetail(courseId);
}

function markCourseComplete(courseId) {
    completeCourse(courseId);
    showCourseDetail(courseId);
    alert('Congratulations! You have completed this course! 🎉');
}

function renderDashboard() {
    const user = getCurrentUser();
    if (!user) return;
    
    document.getElementById('userWelcome').textContent = `Welcome back, ${user.name}!`;
    
    const courses = getCourses();
    const enrolledCourses = courses.filter(c => user.enrolledCourses.includes(c.id));
    const completedCount = user.completedCourses.length;
    const inProgressCount = user.enrolledCourses.length - completedCount;
    
    document.getElementById('dashboardStats').innerHTML = `
        <div class="stat-card">
            <div class="stat-value">${user.enrolledCourses.length}</div>
            <div class="stat-label">Total Enrolled</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${inProgressCount}</div>
            <div class="stat-label">In Progress</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${completedCount}</div>
            <div class="stat-label">Completed</div>
        </div>
    `;
    
    const dashboardCourses = document.getElementById('dashboardCourses');
    
    if (enrolledCourses.length === 0) {
        dashboardCourses.innerHTML = `
            <div class="empty-state">
                <h3>No courses yet</h3>
                <p>Start learning by enrolling in a course!</p>
                <button class="btn btn-primary" onclick="showPage('courses')" style="margin-top: 1rem; width: auto;">Browse Courses</button>
            </div>
        `;
    } else {
        dashboardCourses.innerHTML = enrolledCourses.map(course => `
            <div class="course-card" onclick="showCourseDetail(${course.id})">
                <div class="course-image">${course.icon}</div>
                <div class="course-content">
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-description">${course.description}</p>
                    <div class="course-meta">
                        <span>⏱️ ${course.duration}</span>
                        <span>📚 ${course.level}</span>
                    </div>
                    ${isCourseCompleted(course.id) ? 
                        '<span class="course-status completed">✓ Completed</span>' : 
                        '<span class="course-status in-progress">In Progress</span>'
                    }
                </div>
            </div>
        `).join('');
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeCourses();
    
    const currentUser = getCurrentUser();
    if (currentUser) {
        showPage('courses');
        renderCourses();
    } else {
        showPage('landing');
    }
    
    // Auth tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(tabName + 'Form').classList.add('active');
        });
    });
    
    // Login form
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const result = login(email, password);
        
        if (result.success) {
            showMessage('loginMessage', result.message || 'Login successful!', 'success');
            setTimeout(() => {
                showPage('courses');
                renderCourses();
            }, 500);
        } else {
            showMessage('loginMessage', result.message, 'error');
        }
    });
    
    // Signup form
    document.getElementById('signupForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        
        const result = signup(name, email, password);
        
        if (result.success) {
            showMessage('signupMessage', result.message, 'success');
            setTimeout(() => {
                document.querySelector('.auth-tab[data-tab="login"]').click();
                document.getElementById('loginEmail').value = email;
            }, 1000);
        } else {
            showMessage('signupMessage', result.message, 'error');
        }
    });
    
    // Navigation
    document.querySelectorAll('.nav-link[data-page]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            
            if (page === 'courses') {
                renderCourses();
                showPage('courses');
            } else if (page === 'dashboard') {
                renderDashboard();
                showPage('dashboard');
            }
        });
    });
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault();
        logout();
    });
});
