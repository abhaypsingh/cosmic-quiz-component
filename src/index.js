// Cosmic Quiz Component - Universal JavaScript Implementation
// Can be used with React, Preact, Vue, or vanilla JavaScript

export class CosmicQuiz {
  constructor(container, options = {}) {
    this.container = typeof container === 'string' 
      ? document.querySelector(container) 
      : container;
    
    this.options = {
      questions: options.questions || [],
      onComplete: options.onComplete || (() => {}),
      onAnswer: options.onAnswer || (() => {}),
      soundEnabled: options.soundEnabled !== false,
      particleEnabled: options.particleEnabled !== false,
      rotationSpeed: options.rotationSpeed || 0.5,
      theme: options.theme || 'cosmic',
      locale: options.locale || 'en',
      ...options
    };
    
    this.state = {
      currentQuestion: 0,
      score: 0,
      selectedAnswer: null,
      isTransitioning: false,
      showResult: false,
      particles: [],
      rotationAngle: 0
    };
    
    this.audioContext = null;
    this.animationFrame = null;
    
    this.init();
  }
  
  init() {
    if (!this.container) {
      throw new Error('CosmicQuiz: Container element not found');
    }
    
    // Initialize audio context
    if (this.options.soundEnabled && typeof window !== 'undefined' && window.AudioContext) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    // Add base styles
    this.injectStyles();
    
    // Start rotation animation
    this.startRotation();
    
    // Render initial state
    this.render();
  }
  
  injectStyles() {
    if (document.getElementById('cosmic-quiz-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'cosmic-quiz-styles';
    style.textContent = `
      .cosmic-quiz-container {
        position: relative;
        width: 100%;
        height: 100vh;
        min-height: 600px;
        background: radial-gradient(ellipse at center, #0f172a 0%, #020617 100%);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      
      .cosmic-quiz-container * {
        box-sizing: border-box;
      }
      
      .cq-loading {
        text-align: center;
        color: #60a5fa;
      }
      
      .cq-mandala-center {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, #1e3a8a20 0%, transparent 70%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
        border: 1px solid #60a5fa20;
      }
      
      .cq-question-text {
        color: #e0e7ff;
        font-size: 1.1rem;
        text-align: center;
        line-height: 1.6;
        text-shadow: 0 0 10px #60a5fa40;
      }
      
      .cq-options-circle {
        position: absolute;
        width: 600px;
        height: 600px;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
      
      .cq-option-container {
        position: absolute;
        top: 50%;
        left: 50%;
        margin: -40px 0 0 -120px;
        transition: all 0.3s ease;
      }
      
      .cq-option-orb {
        width: 240px;
        height: 80px;
        background: linear-gradient(135deg, #1e3a8a40 0%, #312e8140 100%);
        border: 2px solid #60a5fa30;
        border-radius: 40px;
        color: #e0e7ff;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        padding: 0 1.5rem;
        font-size: 0.95rem;
      }
      
      .cq-option-orb:hover {
        border-color: #60a5fa;
        transform: scale(1.05);
        box-shadow: 0 0 30px #60a5fa40;
      }
      
      .cq-option-orb.selected {
        border-color: #60a5fa;
        background: linear-gradient(135deg, #2563eb40 0%, #4c1d9540 100%);
      }
      
      .cq-option-orb.correct {
        border-color: #4ade80;
        background: linear-gradient(135deg, #16a34a40 0%, #14532d40 100%);
      }
      
      .cq-option-orb.wrong {
        border-color: #f87171;
        background: linear-gradient(135deg, #dc262640 0%, #7f1d1d40 100%);
      }
      
      .cq-option-letter {
        font-size: 1.5rem;
        font-weight: bold;
        color: #60a5fa;
        margin-right: 1rem;
      }
      
      .cq-particle {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
        transition: opacity 0.5s ease;
      }
      
      .cq-progress-ring {
        position: absolute;
        top: 20px;
        right: 20px;
        width: 80px;
        height: 80px;
      }
      
      .cq-score {
        position: absolute;
        top: 20px;
        left: 20px;
        width: 80px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle, #60a5fa40 0%, transparent 70%);
        border-radius: 50%;
        font-size: 2rem;
        font-weight: bold;
        color: #60a5fa;
      }
      
      .cq-result {
        text-align: center;
        color: #e0e7ff;
        padding: 2rem;
      }
      
      .cq-result-title {
        font-size: 2.5rem;
        margin-bottom: 2rem;
      }
      
      .cq-result-score {
        font-size: 3rem;
        color: #60a5fa;
        margin: 2rem 0;
      }
      
      .cq-button {
        padding: 1rem 2rem;
        background: linear-gradient(135deg, #2563eb 0%, #4c1d95 100%);
        border: none;
        border-radius: 30px;
        color: white;
        font-size: 1rem;
        cursor: pointer;
        transition: all 0.3s ease;
        margin: 0.5rem;
      }
      
      .cq-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px #2563eb60;
      }
      
      @media (max-width: 768px) {
        .cq-mandala-center {
          width: 200px;
          height: 200px;
          padding: 1rem;
        }
        
        .cq-options-circle {
          width: 400px;
          height: 400px;
        }
        
        .cq-option-orb {
          width: 180px;
          height: 60px;
          font-size: 0.8rem;
        }
        
        .cq-option-container {
          margin: -30px 0 0 -90px;
        }
      }
    `;
    
    document.head.appendChild(style);
  }
  
  startRotation() {
    const animate = () => {
      this.state.rotationAngle = (this.state.rotationAngle + this.options.rotationSpeed) % 360;
      this.updateRotation();
      this.animationFrame = requestAnimationFrame(animate);
    };
    animate();
  }
  
  updateRotation() {
    const circle = this.container.querySelector('.cq-options-circle');
    if (circle) {
      circle.style.transform = `translate(-50%, -50%) rotate(${this.state.rotationAngle}deg)`;
      
      // Counter-rotate option text to keep it readable
      const options = circle.querySelectorAll('.cq-option-container');
      options.forEach((option, index) => {
        const angle = (360 / options.length) * index;
        option.style.transform = `rotate(${angle}deg) translateY(-200px) rotate(-${angle + this.state.rotationAngle}deg)`;
      });
    }
  }
  
  playSound(frequency = 440, duration = 0.2) {
    if (!this.audioContext || !this.options.soundEnabled) return;
    
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
    
    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }
  
  createParticles(x, y, isCorrect) {
    if (!this.options.particleEnabled) return;
    
    const particles = [];
    const count = isCorrect ? 30 : 15;
    
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const velocity = 2 + Math.random() * 3;
      
      particles.push({
        id: Date.now() + i,
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: 1,
        color: isCorrect ? '#4ade80' : '#f87171',
        size: 3 + Math.random() * 4
      });
    }
    
    this.state.particles = [...this.state.particles, ...particles];
    this.animateParticles();
  }
  
  animateParticles() {
    const animate = () => {
      this.state.particles = this.state.particles
        .map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.1,
          life: p.life - 0.02
        }))
        .filter(p => p.life > 0);
      
      this.renderParticles();
      
      if (this.state.particles.length > 0) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  }
  
  renderParticles() {
    const container = this.container.querySelector('.cq-particles-container');
    if (!container) return;
    
    container.innerHTML = this.state.particles
      .map(p => `
        <div class="cq-particle" style="
          left: ${p.x}px;
          top: ${p.y}px;
          width: ${p.size}px;
          height: ${p.size}px;
          background-color: ${p.color};
          opacity: ${p.life};
          box-shadow: 0 0 ${p.size * 2}px ${p.color};
        "></div>
      `)
      .join('');
  }
  
  handleAnswer(answerIndex, event) {
    if (this.state.selectedAnswer !== null) return;
    
    const rect = event.target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    this.state.selectedAnswer = answerIndex;
    const question = this.options.questions[this.state.currentQuestion];
    const isCorrect = question.correctAnswer === answerIndex;
    
    if (isCorrect) {
      this.state.score++;
      this.playSound(523.25, 0.4); // C5
    } else {
      this.playSound(261.63, 0.2); // C4
    }
    
    this.createParticles(x, y, isCorrect);
    
    // Trigger callback
    this.options.onAnswer({
      questionIndex: this.state.currentQuestion,
      selectedAnswer: answerIndex,
      isCorrect,
      score: this.state.score
    });
    
    // Update UI
    this.render();
    
    // Move to next question after delay
    setTimeout(() => {
      if (this.state.currentQuestion < this.options.questions.length - 1) {
        this.state.currentQuestion++;
        this.state.selectedAnswer = null;
        this.render();
      } else {
        this.showResults();
      }
    }, 1500);
  }
  
  showResults() {
    this.state.showResult = true;
    this.render();
    
    this.options.onComplete({
      score: this.state.score,
      total: this.options.questions.length,
      percentage: (this.state.score / this.options.questions.length) * 100
    });
  }
  
  reset() {
    this.state = {
      currentQuestion: 0,
      score: 0,
      selectedAnswer: null,
      isTransitioning: false,
      showResult: false,
      particles: [],
      rotationAngle: this.state.rotationAngle
    };
    this.render();
  }
  
  render() {
    if (this.state.showResult) {
      this.renderResult();
      return;
    }
    
    const question = this.options.questions[this.state.currentQuestion];
    if (!question) {
      this.container.innerHTML = '<div class="cq-loading">No questions available</div>';
      return;
    }
    
    this.container.innerHTML = `
      <div class="cosmic-quiz-container">
        <div class="cq-particles-container"></div>
        
        <div class="cq-score">${this.state.score}</div>
        
        <div class="cq-progress-ring">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#1e40af20" stroke-width="2"/>
            <circle cx="50" cy="50" r="45" fill="none" stroke="#60a5fa" stroke-width="2"
              stroke-dasharray="${(this.state.currentQuestion / this.options.questions.length) * 283} 283"
              transform="rotate(-90 50 50)"/>
          </svg>
        </div>
        
        <div class="cq-mandala-center">
          <div class="cq-question-text">${question.question}</div>
        </div>
        
        <div class="cq-options-circle">
          ${question.options.map((option, index) => `
            <div class="cq-option-container">
              <button class="cq-option-orb ${
                this.state.selectedAnswer === index ? 'selected' : ''
              } ${
                this.state.selectedAnswer !== null && question.correctAnswer === index ? 'correct' : ''
              } ${
                this.state.selectedAnswer === index && question.correctAnswer !== index ? 'wrong' : ''
              }" onclick="cosmicQuizInstance.handleAnswer(${index}, event)">
                <span class="cq-option-letter">${String.fromCharCode(65 + index)}</span>
                <span>${option}</span>
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    
    // Store instance reference for event handlers
    window.cosmicQuizInstance = this;
    
    // Update rotation
    this.updateRotation();
  }
  
  renderResult() {
    const percentage = (this.state.score / this.options.questions.length) * 100;
    
    this.container.innerHTML = `
      <div class="cosmic-quiz-container">
        <div class="cq-result">
          <h2 class="cq-result-title">Journey Complete!</h2>
          <div class="cq-result-score">${this.state.score} / ${this.options.questions.length}</div>
          <p>${
            percentage >= 80 ? 'Outstanding cosmic knowledge!' :
            percentage >= 60 ? 'Good journey through the cosmos!' :
            'Continue exploring the universe!'
          }</p>
          <button class="cq-button" onclick="cosmicQuizInstance.reset()">Begin Again</button>
        </div>
      </div>
    `;
  }
  
  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    if (this.audioContext) {
      this.audioContext.close();
    }
    this.container.innerHTML = '';
    delete window.cosmicQuizInstance;
  }
}

// React/Preact wrapper
export function CosmicQuizReact({ questions, onComplete, onAnswer, ...props }) {
  const containerRef = React.useRef(null);
  const quizRef = React.useRef(null);
  
  React.useEffect(() => {
    if (containerRef.current && questions.length > 0) {
      quizRef.current = new CosmicQuiz(containerRef.current, {
        questions,
        onComplete,
        onAnswer,
        ...props
      });
    }
    
    return () => {
      if (quizRef.current) {
        quizRef.current.destroy();
      }
    };
  }, [questions]);
  
  return React.createElement('div', { ref: containerRef, style: { width: '100%', height: '100%' } });
}

// Export everything
export default CosmicQuiz;