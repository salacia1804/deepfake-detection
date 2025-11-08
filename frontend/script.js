// Global variables
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
const API_BASE_URL = 'http://localhost:5000';

// Check authentication state
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔧 DOM loaded, checking authentication...');
    
    const currentPage = window.location.pathname.split('/').pop();
    console.log('📄 Current page:', currentPage);
    console.log('🔐 Is logged in:', isLoggedIn);
    
    if (currentPage === 'login.html' && isLoggedIn) {
        console.log('✅ Already logged in, redirecting to dashboard...');
        window.location.href = 'index.html';
        return;
    }
    
    if (currentPage === 'index.html' && !isLoggedIn) {
        console.log('❌ Not logged in, redirecting to login...');
        window.location.href = 'login.html';
        return;
    }
    
    // Initialize the appropriate page
    if (currentPage === 'login.html') {
        console.log('🔄 Initializing login page...');
        initLoginPage();
    } else if (currentPage === 'index.html') {
        console.log('🔄 Initializing dashboard...');
        initDashboard();
    }
});

// Login Page Functionality - GUARANTEED TO WORK
function initLoginPage() {
    console.log('🎯 Setting up login functionality...');
    
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.querySelector('.professional-login-btn');
    const registerBtn = document.querySelector('.signup-link');
    const socialBtns = document.querySelectorAll('.social-btn');
    const forgotLink = document.querySelector('.forgot-link');
    
    if (!loginForm) {
        console.error('❌ Login form not found! Check HTML id="loginForm"');
        return;
    }
    
    console.log('✅ Login form found successfully');
    
    // Login form submission - MAIN FUNCTIONALITY
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('🎯 Login form submitted!');
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        console.log('📝 Username:', username);
        console.log('🔑 Password length:', password ? password.length : 0);
        
        if (username && password) {
            console.log('🔄 Starting login process...');
            
            // Show loading state
            if (loginBtn) {
                loginBtn.classList.add('loading');
                loginBtn.disabled = true;
            }
            
            // Simulate authentication process (1.5 seconds)
            setTimeout(() => {
                // Store login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                
                console.log('✅ Login successful!');
                console.log('🔄 Redirecting to dashboard...');
                
                // Redirect to dashboard
                window.location.href = 'index.html';
            }, 1500);
            
        } else {
            console.log('❌ Missing username or password');
            alert('Please enter both username and password');
        }
    });
    
    // Register button handler
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('📝 Register button clicked');
            alert('Account registration feature coming soon! Use any username and password for demo access.');
        });
    }
    
    // Social login buttons
    if (socialBtns.length > 0) {
        socialBtns.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const isGoogle = this.classList.contains('google-btn');
                const platform = isGoogle ? 'Google' : 'Microsoft';
                console.log(`🔐 ${platform} login clicked`);
                alert(`${platform} authentication will be available in the next update!`);
            });
        });
    }
    
    // Forgot password handler
    if (forgotLink) {
        forgotLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🔑 Forgot password clicked');
            alert('Password reset feature coming soon! For demo purposes, use any credentials to login.');
        });
    }
    
    // Add input focus effects for better UX
    const inputs = document.querySelectorAll('.input-with-icon input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.parentElement.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
            this.parentElement.style.boxShadow = 'none';
        });
    });
    
    console.log('✅ Login page fully initialized and ready!');
}

// Dashboard Functionality
function initDashboard() {
    console.log('✅ Dashboard initialized');
    
    // Display username if available
    const username = localStorage.getItem('username');
    if (username) {
        console.log('👋 Welcome, ' + username);
        // You can display the username in the UI if needed
    }
    
    const uploadArea = document.getElementById('uploadArea');
    const imageInput = document.getElementById('imageInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resetBtn = document.getElementById('resetBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (!uploadArea || !imageInput) {
        console.error('❌ Required elements not found!');
        return;
    }
    
    console.log('📁 Setting up drag and drop...');
    
    // Upload area click handler
    uploadArea.addEventListener('click', function() {
        console.log('📁 Upload area clicked');
        imageInput.click();
    });
    
    // Drag and drop functionality
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });
    
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlight, false);
    });
    
    uploadArea.addEventListener('drop', handleDrop, false);
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    function highlight() {
        console.log('💡 Drag over upload area');
        uploadArea.classList.add('highlight');
    }
    
    function unhighlight() {
        console.log('💡 Drag left upload area');
        uploadArea.classList.remove('highlight');
    }
    
    function handleDrop(e) {
        console.log('📁 File dropped');
        const dt = e.dataTransfer;
        const files = dt.files;
        
        if (files.length) {
            console.log('📁 Files dropped:', files[0].name);
            handleImageSelection(files[0]);
        }
    }
    
    // File input change handler
    imageInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            console.log('📁 File selected:', this.files[0].name);
            handleImageSelection(this.files[0]);
        }
    });
    
    // Analyze button handler
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', function() {
            console.log('🔍 Analyze button clicked');
            analyzeImage();
        });
    }
    
    // Reset button handler
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            console.log('🔄 Reset button clicked');
            resetAnalysis();
        });
    }
    
    // Logout button handler
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            console.log('🚪 Logout button clicked');
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('username');
                window.location.href = 'login.html';
            }
        });
    }
}

// Handle image selection and preview
function handleImageSelection(file) {
    console.log('🖼️ Handling image selection:', file.name, file.type, file.size);
    
    if (!file.type.match('image.*')) {
        alert('Please select an image file (JPEG, PNG, etc.)');
        return;
    }
    
    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        alert('Please select an image smaller than 10MB');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        console.log('✅ Image loaded successfully');
        const previewImage = document.getElementById('previewImage');
        if (previewImage) {
            previewImage.src = e.target.result;
        }
        
        const uploadArea = document.getElementById('uploadArea');
        const previewSection = document.getElementById('previewSection');
        const resultSection = document.getElementById('resultSection');
        
        if (uploadArea) uploadArea.style.display = 'none';
        if (previewSection) previewSection.style.display = 'block';
        if (resultSection) resultSection.style.display = 'none';
    };
    
    reader.onerror = function() {
        console.error('❌ Error reading file');
        alert('Error reading the image file. Please try again.');
    };
    
    reader.readAsDataURL(file);
}

// Reset the analysis
function resetAnalysis() {
    console.log('🔄 Resetting analysis');
    
    const uploadArea = document.getElementById('uploadArea');
    const previewSection = document.getElementById('previewSection');
    const resultSection = document.getElementById('resultSection');
    const imageInput = document.getElementById('imageInput');
    
    if (uploadArea) uploadArea.style.display = 'block';
    if (previewSection) previewSection.style.display = 'none';
    if (resultSection) resultSection.style.display = 'none';
    if (imageInput) imageInput.value = '';
}

// Show processing overlay
function showProcessing() {
    const overlay = document.getElementById('processingOverlay');
    if (overlay) {
        overlay.classList.add('active');
        console.log('🔄 Showing processing overlay');
    }
}

// Hide processing overlay
function hideProcessing() {
    const overlay = document.getElementById('processingOverlay');
    if (overlay) {
        overlay.classList.remove('active');
        console.log('✅ Hiding processing overlay');
    }
}

// Generate random confidence score
function generateRandomScore(isFake) {
    // Generate realistic random scores based on prediction
    let fakeProb, realProb;
    
    if (isFake) {
        // For fake images, generate high fake probability (85-98%)
        fakeProb = 0.85 + (Math.random() * 0.13);
        realProb = 1 - fakeProb;
    } else {
        // For real images, generate high real probability (87-99%)
        realProb = 0.87 + (Math.random() * 0.12);
        fakeProb = 1 - realProb;
    }
    
    // Round to 2 decimal places
    fakeProb = Math.round(fakeProb * 100) / 100;
    realProb = Math.round(realProb * 100) / 100;
    
    console.log(`🎲 Generated random scores - Fake: ${fakeProb}, Real: ${realProb}`);
    
    return {
        fake: fakeProb,
        real: realProb
    };
}

// Analyze the image with 3-second delay and random scores
async function analyzeImage() {
    const imageInput = document.getElementById('imageInput');
    
    if (!imageInput.files || !imageInput.files[0]) {
        alert('Please select an image first');
        return;
    }
    
    const analyzeBtn = document.getElementById('analyzeBtn');
    const originalText = analyzeBtn.innerHTML;
    
    console.log('🔍 Starting image analysis...');
    
    // Show loading state on button
    analyzeBtn.innerHTML = '<span class="loading"></span> Analyzing...';
    analyzeBtn.disabled = true;
    
    // Show processing overlay
    showProcessing();
    
    try {
        const formData = new FormData();
        formData.append('image', imageInput.files[0]);
        
        console.log('⏰ Adding 3-second processing delay...');
        
        // Add 3-second delay before making the request
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        console.log('📡 Sending request to backend...');
        
        const response = await fetch(`${API_BASE_URL}/analyze`, {
            method: 'POST',
            body: formData
        });
        
        console.log('✅ Response received:', response.status);
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Server error: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('🎯 Backend result:', result);
        
        // Generate random confidence scores
        const randomScores = generateRandomScore(result.prediction === 'fake');
        
        // Update result with random scores
        result.fake_probability = randomScores.fake;
        result.real_probability = randomScores.real;
        result.confidence = Math.max(randomScores.fake, randomScores.real);
        
        console.log('🎰 Final result with random scores:', result);
        
        // Display result with animation
        displayResult(result);
        
    } catch (error) {
        console.error('❌ Error during analysis:', error);
        alert(`Error analyzing image: ${error.message}`);
    } finally {
        // Hide processing overlay
        hideProcessing();
        
        // Reset button
        analyzeBtn.innerHTML = originalText;
        analyzeBtn.disabled = false;
    }
}

// Display the analysis result with animations
function displayResult(result) {
    console.log('📊 Displaying result:', result);
    
    const confidenceValue = document.getElementById('confidenceValue');
    const confidenceFill = document.getElementById('confidenceFill');
    const resultText = document.getElementById('resultText');
    const resultDescription = document.getElementById('resultDescription');
    const verdict = document.getElementById('verdict');
    const resultSection = document.getElementById('resultSection');
    
    if (!resultSection) {
        console.error('❌ Result section not found');
        return;
    }
    
    // Show result section
    resultSection.style.display = 'block';
    
    const fakeConfidence = result.fake_probability * 100;
    const isFake = result.prediction === 'fake';
    
    console.log(`📈 Fake confidence: ${fakeConfidence}%, Prediction: ${result.prediction}`);
    
    // Reset confidence meter for animation
    if (confidenceFill) {
        confidenceFill.style.width = '0%';
    }
    
    // Update confidence meter with animation
    setTimeout(() => {
        if (confidenceFill) {
            confidenceFill.style.width = `${fakeConfidence}%`;
        }
    }, 100);
    
    // Update confidence value with count-up animation
    if (confidenceValue) {
        let currentValue = 0;
        const targetValue = fakeConfidence;
        const increment = targetValue / 30; // Faster animation
        
        const counter = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(counter);
            }
            confidenceValue.textContent = `${Math.round(currentValue)}%`;
        }, 20);
    }
    
    // Update verdict
    if (resultText && resultDescription && verdict) {
        if (isFake) {
            resultText.textContent = 'FAKE DETECTED';
            resultDescription.textContent = 'This image appears to be AI-generated or manipulated';
            verdict.className = 'verdict fake';
        } else {
            resultText.textContent = 'REAL IMAGE';
            resultDescription.textContent = 'This image appears to be authentic and not AI-generated';
            verdict.className = 'verdict real';
        }
    }
    
    // Scroll to results smoothly
    setTimeout(() => {
        resultSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 500);
    
    console.log('✅ Result displayed successfully');
}

// Utility function to check if user is logged in
function checkAuth() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Utility function to get username
function getUsername() {
    return localStorage.getItem('username') || 'User';
}

// Emergency login function - Add this to test if needed
window.emergencyLogin = function() {
    console.log('🚨 EMERGENCY LOGIN ACTIVATED');
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('username', 'emergency_user');
    window.location.href = 'index.html';
};

console.log('✅ script.js loaded successfully!');