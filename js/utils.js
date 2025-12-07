/* ================================
   FRIPY UTILITIES
   Helper functions for common tasks
   ================================ */

// Format numbers with Arabic/English support
function formatNumber(num, lang = 'en') {
  if (lang === 'ar') {
    const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return String(num).split('').map(d => arabicNumbers[parseInt(d)] || d).join('');
  }
  return num.toString();
}

// Get time of day
function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'afternoon';
  return 'evening';
}

// Animate counter from 0 to target
function animateCounter(element, target, duration = 1000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = Math.round(target);
      clearInterval(timer);
    } else {
      element.textContent = Math.round(current);
    }
  }, 16);
}

// Update progress bar with animation
function updateProgressBar(barElement, percentage) {
  const fillElement = barElement.querySelector('.progress-fill');
  if (fillElement) {
    setTimeout(() => {
      fillElement.style.width = percentage + '%';
    }, 100);
  }

  // Update indicator if exists
  const indicator = barElement.querySelector('.fripy-indicator');
  if (indicator) {
    setTimeout(() => {
      indicator.style.left = percentage + '%';
    }, 100);
  }
}

// Show toast notification
function showToast(message, type = 'success', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = 'toast slide-down';
  
  const colors = {
    success: 'var(--color-accent-green)',
    error: 'var(--color-accent-pink)',
    info: 'var(--color-primary)'
  };
  
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${colors[type] || colors.info};
    color: white;
    padding: 16px 24px;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    font-family: var(--font-heading);
    font-weight: 600;
    z-index: 10000;
    max-width: 300px;
  `;
  
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideUp 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Shuffle array
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Lazy load animations when scrolling
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-animate]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const animation = entry.target.dataset.animate;
        entry.target.classList.add(animation);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  elements.forEach(el => observer.observe(el));
}

// Format date in Arabic/English
function formatDate(date, lang = 'en') {
  const d = new Date(date);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  
  if (lang === 'ar') {
    return d.toLocaleDateString('ar-SA', options);
  }
  return d.toLocaleDateString('en-US', options);
}

// Play success sound (optional)
function playSuccessSound() {
  // Create a simple beep using Web Audio API
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800;
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}

// Copy to clipboard
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('تم النسخ! / Copied!', 'success');
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
}

// Local storage helpers
const storage = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage error:', e);
      return false;
    }
  },
  
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error('Storage error:', e);
      return defaultValue;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('Storage error:', e);
      return false;
    }
  }
};

// Export utilities
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    formatNumber,
    getTimeOfDay,
    animateCounter,
    updateProgressBar,
    showToast,
    generateId,
    shuffleArray,
    debounce,
    isInViewport,
    initScrollAnimations,
    formatDate,
    playSuccessSound,
    copyToClipboard,
    storage
  };
}
