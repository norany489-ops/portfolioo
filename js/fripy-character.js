/* ================================
   FRIPY CHARACTER SYSTEM
   Manages character animations, greetings, and reactions
   ================================ */

class FripyCharacter {
  constructor() {
    this.greetings = {
      morning: [
        'صباح الخير! جاهز لتبدأ يومك بنشاط؟',
        'Good morning! Ready to learn?',
        'يلا نبدأ الصباح بتمارين حلوة!',
        'Let\'s start the day with energy!'
      ],
      afternoon: [
        'أهلاً! يلا نكمل التقدم اللي بدأناه',
        'Hey there! Let\'s continue learning!',
        'وقت ممتاز للتعلم! يلا',
        'Perfect time to practice!'
      ],
      evening: [
        'مساء الخير! لسه في وقت نتعلم',
        'Good evening! Still time to learn!',
        'ممتاز إنك هنا! يلا نكمل',
        'Great to see you! Let\'s go!'
      ]
    };

    this.encouragements = [
      'أنت رائع! 🌟',
      'You did it! ⭐',
      'شاطر! استمر كده 🎉',
      'Amazing work! 🚀',
      'برافو! 👏',
      'Great job! 💪',
      'عبقري! 🏆',
      'Fantastic! 🎊',
      'ممتاز جداً! 💯',
      'You\'re a star! ✨'
    ];

    this.currentMood = 'happy';
    this.element = null;
  }

  // Get time-based greeting
  getTimeBasedGreeting() {
    const hour = new Date().getHours();
    let period;

    if (hour >= 5 && hour < 12) {
      period = 'morning';
    } else if (hour >= 12 && hour < 18) {
      period = 'afternoon';
    } else {
      period = 'evening';
    }

    const greetings = this.greetings[period];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // Get random encouragement
  getEncouragement() {
    return this.encouragements[Math.floor(Math.random() * this.encouragements.length)];
  }

  // Initialize Fripy on page
  init(containerId) {
    this.element = document.getElementById(containerId);
    if (this.element) {
      this.element.classList.add('fripy-float');
    }
  }

  // Wave animation
  wave() {
    if (this.element) {
      this.element.classList.remove('fripy-wave');
      void this.element.offsetWidth; // Trigger reflow
      this.element.classList.add('fripy-wave');
      setTimeout(() => {
        this.element.classList.remove('fripy-wave');
      }, 1000);
    }
  }

  // Jump animation
  jump() {
    if (this.element) {
      this.element.classList.remove('fripy-jump');
      void this.element.offsetWidth;
      this.element.classList.add('fripy-jump');
      setTimeout(() => {
        this.element.classList.remove('fripy-jump');
      }, 600);
    }
  }

  // Clap animation
  clap() {
    if (this.element) {
      this.element.classList.remove('fripy-clap');
      void this.element.offsetWidth;
      this.element.classList.add('fripy-clap');
      setTimeout(() => {
        this.element.classList.remove('fripy-clap');
      }, 500);
    }
  }

  // Change Fripy image
  changeExpression(expression) {
    if (this.element) {
      const img = this.element.querySelector('img');
      if (img) {
        switch(expression) {
          case 'celebrating':
            img.src = 'assets/images/fripy/fripy-celebrating.png';
            this.clap();
            break;
          case 'encouraging':
            img.src = 'assets/images/fripy/fripy-encouraging.png';
            this.wave();
            break;
          default:
            img.src = 'assets/images/fripy/fripy-main.png';
        }
      }
    }
  }

  // Show encouragement with animation
  showEncouragement() {
    const message = this.getEncouragement();
    this.changeExpression('celebrating');
    this.displayMessage(message);
    
    // Create celebration effect
    this.createCelebration();
    
    // Reset after 3 seconds
    setTimeout(() => {
      this.changeExpression('main');
    }, 3000);
  }

  // Display message bubble
  displayMessage(message) {
    const bubble = document.createElement('div');
    bubble.className = 'fripy-message-bubble fade-in';
    bubble.textContent = message;
    bubble.style.cssText = `
      position: absolute;
      top: -60px;
      left: 50%;
      transform: translateX(-50%);
      background: white;
      padding: 12px 20px;
      border-radius: 20px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
      font-family: var(--font-heading);
      font-weight: 600;
      white-space: nowrap;
      z-index: 10;
    `;

    if (this.element) {
      this.element.style.position = 'relative';
      this.element.appendChild(bubble);

      setTimeout(() => {
        bubble.remove();
      }, 3000);
    }
  }

  // Create celebration confetti effect
  createCelebration() {
    const container = document.createElement('div');
    container.className = 'celebration';
    document.body.appendChild(container);

    const colors = ['#4F46E5', '#FBBF24', '#A855F7', '#FB923C', '#EC4899', '#10B981'];
    
    for (let i = 0; i < 30; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 0.5 + 's';
      container.appendChild(confetti);
    }

    setTimeout(() => {
      container.remove();
    }, 3000);
  }
}

// Create global Fripy instance
const fripy = new FripyCharacter();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FripyCharacter;
}
