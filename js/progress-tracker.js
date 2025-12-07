/* ================================
   PROGRESS TRACKER
   Manages user progress, streaks, badges, and achievements
   ================================ */

class ProgressTracker {
  constructor() {
    this.storageKey = 'fripy_progress';
    this.data = this.loadProgress();
  }

  // Load progress from localStorage
  loadProgress() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      return JSON.parse(saved);
    }
    
    // Default progress structure
    return {
      user: {
        name: 'صديق فريبي',
        joinDate: new Date().toISOString(),
        lastVisit: new Date().toISOString()
      },
      reflexes: {
        completed: [],
        total: 20,
        currentCourse: 1
      },
      learning: {
        arabic: {
          completed: [],
          total: 15,
          currentLesson: 1
        },
        english: {
          completed: [],
          total: 15,
          currentLesson: 1
        }
      },
      stats: {
        totalVideos: 0,
        totalExercises: 0,
        streak: 0,
        lastActiveDate: new Date().toISOString().split('T')[0],
        totalMinutes: 0
      },
      badges: []
    };
  }

  // Save progress to localStorage
  saveProgress() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.data));
  }

  // Mark a reflex course as complete
  completeReflexCourse(courseId) {
    if (!this.data.reflexes.completed.includes(courseId)) {
      this.data.reflexes.completed.push(courseId);
      this.data.stats.totalVideos++;
      this.data.stats.totalExercises++;
      this.updateStreak();
      this.checkBadges();
      this.saveProgress();
      return true;
    }
    return false;
  }

  // Mark a learning lesson as complete
  completeLesson(language, lessonId) {
    const lessons = this.data.learning[language];
    if (lessons && !lessons.completed.includes(lessonId)) {
      lessons.completed.push(lessonId);
      this.data.stats.totalVideos++;
      this.updateStreak();
      this.checkBadges();
      this.saveProgress();
      return true;
    }
    return false;
  }

  // Update streak
  updateStreak() {
    const today = new Date().toISOString().split('T')[0];
    const lastActive = this.data.stats.lastActiveDate;
    
    if (lastActive === today) {
      // Same day, streak continues
      return;
    }
    
    const lastDate = new Date(lastActive);
    const todayDate = new Date(today);
    const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // Consecutive day
      this.data.stats.streak++;
    } else if (diffDays > 1) {
      // Streak broken
      this.data.stats.streak = 1;
    }
    
    this.data.stats.lastActiveDate = today;
    this.data.user.lastVisit = new Date().toISOString();
  }

  // Check and award badges
  checkBadges() {
    const badges = [];
    
    // Streak badges
    if (this.data.stats.streak >= 7 && !this.hasBadge('streak-7')) {
      badges.push({
        id: 'streak-7',
        name: 'ملك الالتزام',
        nameEn: 'Commitment King',
        icon: '👑',
        description: '7 يوم متتالي'
      });
    }
    
    // Video completion badges
    if (this.data.stats.totalVideos >= 5 && !this.hasBadge('videos-5')) {
      badges.push({
        id: 'videos-5',
        name: 'صاروخ التركيز',
        nameEn: 'Focus Rocket',
        icon: '🚀',
        description: 'أكملت 5 فيديوهات'
      });
    }
    
    if (this.data.stats.totalVideos >= 10 && !this.hasBadge('videos-10')) {
      badges.push({
        id: 'videos-10',
        name: 'بطل الحركة',
        nameEn: 'Movement Champion',
        icon: '🏆',
        description: 'أكملت 10 فيديوهات'
      });
    }
    
    // Reflex course badges
    if (this.data.reflexes.completed.length >= 5 && !this.hasBadge('reflex-5')) {
      badges.push({
        id: 'reflex-5',
        name: 'عبقري اليوم',
        nameEn: 'Today\'s Genius',
        icon: '⭐',
        description: 'أكملت 5 كورسات انعكاسات'
      });
    }
    
    // Award new badges
    badges.forEach(badge => {
      this.data.badges.push(badge);
    });
    
    return badges;
  }

  // Check if user has a badge
  hasBadge(badgeId) {
    return this.data.badges.some(badge => badge.id === badgeId);
  }

  // Get progress percentage for a section
  getProgressPercentage(section) {
    switch(section) {
      case 'reflexes':
        return Math.round((this.data.reflexes.completed.length / this.data.reflexes.total) * 100);
      case 'arabic':
        return Math.round((this.data.learning.arabic.completed.length / this.data.learning.arabic.total) * 100);
      case 'english':
        return Math.round((this.data.learning.english.completed.length / this.data.learning.english.total) * 100);
      default:
        return 0;
    }
  }

  // Check if course/lesson is completed
  isCompleted(section, id) {
    switch(section) {
      case 'reflexes':
        return this.data.reflexes.completed.includes(id);
      case 'arabic':
        return this.data.learning.arabic.completed.includes(id);
      case 'english':
        return this.data.learning.english.completed.includes(id);
      default:
        return false;
    }
  }

  // Get all stats
  getStats() {
    return {
      videos: this.data.stats.totalVideos,
      exercises: this.data.stats.totalExercises,
      streak: this.data.stats.streak,
      badges: this.data.badges.length,
      reflexProgress: this.getProgressPercentage('reflexes'),
      arabicProgress: this.getProgressPercentage('arabic'),
      englishProgress: this.getProgressPercentage('english')
    };
  }

  // Reset all progress (for testing)
  reset() {
    localStorage.removeItem(this.storageKey);
    this.data = this.loadProgress();
  }
}

// Create global progress tracker instance
const progressTracker = new ProgressTracker();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ProgressTracker;
}
