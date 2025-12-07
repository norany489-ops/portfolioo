/* ================================
   FRIPY CELEBRATION SYSTEM
   Handles Egyptian dialect encouragement and visual effects
   ================================ */

const FripyCelebration = {
    // Egyptian Dialect Phrases
    phrases: [
        "عاش يا بطل! الله عليك!",
        "ممتاز جداً! شاطر!",
        "أيوة كده! استمر يا وحش!",
        "برافو عليك! هايل يا بطل!",
        "الله ينور! شغل عالي!"
    ],

    // Trigger celebration
    celebrateEgyptianStyle: function () {
        if (typeof fripy === 'undefined') {
            console.error('Fripy character system not loaded!');
            return;
        }

        const phrase = this.phrases[Math.floor(Math.random() * this.phrases.length)];

        // 1. Visual Animation
        fripy.changeExpression('celebrating');
        fripy.createCelebration();
        fripy.displayMessage(phrase);

        // 2. Audio (Egyptian Dialect)
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(phrase);
        utterance.lang = 'ar-SA'; // Best approximation available in most browsers
        utterance.rate = 1.0;
        utterance.pitch = 1.1;
        window.speechSynthesis.speak(utterance);

        // Reset expression after delay
        setTimeout(() => {
            fripy.changeExpression('main');
        }, 3000);
    }
};

// Global helper for easy access
function celebrateEgyptianStyle() {
    FripyCelebration.celebrateEgyptianStyle();
}
