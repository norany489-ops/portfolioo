/* ================================
   FRIPY APP - Main Application Logic
   ================================ */

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎉 Fripy App Loaded!');
  
  // Initialize Fripy character
  initializeFripy();
  
  // Initialize progress tracking
  initializeProgress();
  
  // Initialize scroll animations
  initScrollAnimations();
  
  // Add event listeners
  attachEventListeners();
});

// Initialize Fripy character on page
function initializeFripy() {
  const fripyContainer = document.getElementById('fripy-character');
  
  if (fripyContainer) {
    fripy.init('fripy-character');
    
    // Show greeting after a short delay
    setTimeout(() => {
      const greeting = fripy.getTimeBasedGreeting();
      const greetingElement = document.getElementById('fripy-greeting');
      if (greetingElement) {
        greetingElement.textContent = greeting;
        greetingElement.classList.add('fade-in');
      }
      
      // Wave animation
      fripy.wave();
    }, 500);
  }
}

// Initialize progress displays
function initializeProgress() {
  const stats = progressTracker.getStats();
  
  // Update stat counters
  updateStatCounter('stat-videos', stats.videos);
  updateStatCounter('stat-streak', stats.streak);
  updateStatCounter('stat-badges', stats.badges);
  
  // Update progress bars
  updateSectionProgress('reflexes', stats.reflexProgress);
  updateSectionProgress('arabic', stats.arabicProgress);
  updateSectionProgress('english', stats.englishProgress);
}

// Update a stat counter with animation
function updateStatCounter(elementId, value) {
  const element = document.getElementById(elementId);
  if (element) {
    animateCounter(element, value, 1000);
  }
}

// Update section progress bar
function updateSectionProgress(section, percentage) {
  const progressBar = document.getElementById(`progress-${section}`);
  if (progressBar) {
    updateProgressBar(progressBar, percentage);
  }
}

// Attach event listeners
function attachEventListeners() {
  // Course completion buttons
  document.querySelectorAll('.btn-complete').forEach(button => {
    button.addEventListener('click', handleCourseComplete);
  });
  
  // Navigation links
  document.querySelectorAll('[data-navigate]').forEach(link => {
    link.addEventListener('click', handleNavigation);
  });
  
  // Card hover effects
  document.querySelectorAll('.card-clickable').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('hover-lift');
    });
  });
}

// Handle course completion
function handleCourseComplete(event) {
  const button = event.currentTarget;
  const courseId = button.dataset.courseId;
  const section = button.dataset.section;
  
  let completed = false;
  
  if (section === 'reflexes') {
    completed = progressTracker.completeReflexCourse(parseInt(courseId));
  } else if (section === 'arabic' || section === 'english') {
    completed = progressTracker.completeLesson(section, parseInt(courseId));
  }
  
  if (completed) {
    // Show Fripy celebration
    fripy.showEncouragement();
    
    // Play sound
    playSuccessSound();
    
    // Update button
    button.textContent = '✓ مكتمل / Completed';
    button.disabled = true;
    button.classList.remove('btn-primary');
    button.classList.add('btn-success');
    
    // Check for new badges
    const newBadges = progressTracker.checkBadges();
    if (newBadges.length > 0) {
      showBadgeNotification(newBadges[newBadges.length - 1]);
    }
    
    // Update all progress displays
    initializeProgress();
  } else {
    showToast('لقد أكملت هذا من قبل! / Already completed!', 'info');
  }
}

// Show badge notification
function showBadgeNotification(badge) {
  const notification = document.createElement('div');
  notification.className = 'badge-notification scale-in';
  notification.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 40px;
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-xl);
    text-align: center;
    z-index: 10000;
    max-width: 400px;
  `;
  
  notification.innerHTML = `
    <div style="font-size: 4rem; margin-bottom: 20px;">${badge.icon}</div>
    <h2 style="margin-bottom: 10px;">شارة جديدة! / New Badge!</h2>
    <h3 style="color: var(--color-primary);">${badge.name} / ${badge.nameEn}</h3>
    <p style="color: var(--color-gray-600); margin-top: 10px;">${badge.description}</p>
  `;
  
  // Add backdrop
  const backdrop = document.createElement('div');
  backdrop.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    z-index: 9999;
  `;
  
  document.body.appendChild(backdrop);
  document.body.appendChild(notification);
  
  // Remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease-out';
    backdrop.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => {
      notification.remove();
      backdrop.remove();
    }, 300);
  }, 4000);
  
  // Click to dismiss
  backdrop.addEventListener('click', () => {
    notification.remove();
    backdrop.remove();
  });
}

// Handle navigation
function handleNavigation(event) {
  event.preventDefault();
  const target = event.currentTarget.dataset.navigate;
  window.location.href = target;
}

// Keyboard shortcuts (optional enhancement)
document.addEventListener('keydown', (event) => {
  // Press 'f' to make Fripy wave
  if (event.key === 'f' || event.key === 'ف') {
    fripy.wave();
  }
  
  // Press 'c' to show celebration
  if (event.key === 'c') {
    fripy.showEncouragement();
  }
});

// Add fadeOut animation if not exists
if (!document.querySelector('style[data-fadeout]')) {
  const style = document.createElement('style');
  style.setAttribute('data-fadeout', 'true');
  style.textContent = `
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}
