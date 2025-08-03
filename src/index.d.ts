export interface CosmicQuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  category?: string;
}

export interface CosmicQuizOptions {
  questions: CosmicQuizQuestion[];
  onComplete?: (result: QuizResult) => void;
  onAnswer?: (answer: AnswerEvent) => void;
  soundEnabled?: boolean;
  particleEnabled?: boolean;
  rotationSpeed?: number;
  theme?: 'cosmic' | 'minimal' | 'neon' | 'custom';
  locale?: string;
  customStyles?: string;
  showProgress?: boolean;
  showScore?: boolean;
  autoAdvance?: boolean;
  advanceDelay?: number;
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  timeSpent?: number;
  answers?: AnswerEvent[];
}

export interface AnswerEvent {
  questionIndex: number;
  selectedAnswer: number;
  isCorrect: boolean;
  score: number;
  timeSpent?: number;
}

export interface CosmicQuizState {
  currentQuestion: number;
  score: number;
  selectedAnswer: number | null;
  isTransitioning: boolean;
  showResult: boolean;
  particles: Particle[];
  rotationAngle: number;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

export declare class CosmicQuiz {
  constructor(container: string | HTMLElement, options: CosmicQuizOptions);
  
  container: HTMLElement;
  options: CosmicQuizOptions;
  state: CosmicQuizState;
  audioContext: AudioContext | null;
  animationFrame: number | null;
  
  init(): void;
  injectStyles(): void;
  startRotation(): void;
  updateRotation(): void;
  playSound(frequency?: number, duration?: number): void;
  createParticles(x: number, y: number, isCorrect: boolean): void;
  animateParticles(): void;
  renderParticles(): void;
  handleAnswer(answerIndex: number, event: Event): void;
  showResults(): void;
  reset(): void;
  render(): void;
  renderResult(): void;
  destroy(): void;
}

// React component props
export interface CosmicQuizReactProps extends CosmicQuizOptions {
  className?: string;
  style?: React.CSSProperties;
}

// React component
export declare const CosmicQuizReact: React.FC<CosmicQuizReactProps>;

export default CosmicQuiz;