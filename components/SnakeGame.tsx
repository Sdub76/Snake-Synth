import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Coordinate, Direction } from '../types';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
  gameActive: boolean;
}

const GRID_SIZE = 20;
const CANVAS_SIZE = 400; 
const TILE_SIZE = CANVAS_SIZE / GRID_SIZE;
const SPEED = 80;

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange, gameActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Game State
  const [snake, setSnake] = useState<Coordinate[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Coordinate>({ x: 15, y: 10 });
  const [direction, setDirection] = useState<Direction>(Direction.RIGHT);
  const [nextDirection, setNextDirection] = useState<Direction>(Direction.RIGHT);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);

  // Input Handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      switch (e.key) {
        case 'ArrowUp':
          if (direction !== Direction.DOWN) setNextDirection(Direction.UP);
          break;
        case 'ArrowDown':
          if (direction !== Direction.UP) setNextDirection(Direction.DOWN);
          break;
        case 'ArrowLeft':
          if (direction !== Direction.RIGHT) setNextDirection(Direction.LEFT);
          break;
        case 'ArrowRight':
          if (direction !== Direction.LEFT) setNextDirection(Direction.RIGHT);
          break;
        case ' ': // Spacebar to restart or pause
           if (gameOver) {
             resetGame();
           } else {
             setIsPaused(prev => !prev);
           }
           break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameOver]);

  const generateFood = useCallback((): Coordinate => {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood());
    setDirection(Direction.RIGHT);
    setNextDirection(Direction.RIGHT);
    setGameOver(false);
    setIsPaused(false);
    setScore(0);
    onScoreChange(0);
  };

  useEffect(() => {
    if (gameOver || !gameActive || isPaused) return;

    const moveSnake = () => {
      setDirection(nextDirection);
      
      const head = snake[0];
      const newHead = { ...head };

      switch (nextDirection) {
        case Direction.UP: newHead.y -= 1; break;
        case Direction.DOWN: newHead.y += 1; break;
        case Direction.LEFT: newHead.x -= 1; break;
        case Direction.RIGHT: newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || 
        newHead.x >= GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= GRID_SIZE ||
        snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameOver(true);
        if (score > highScore) setHighScore(score);
        return;
      }

      const newSnake = [newHead, ...snake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(prev => {
          const newScore = prev + 1;
          onScoreChange(newScore);
          return newScore;
        });
        setFood(generateFood());
      } else {
        newSnake.pop(); 
      }

      setSnake(newSnake);
    };

    const gameInterval = setInterval(moveSnake, SPEED);
    return () => clearInterval(gameInterval);
  }, [snake, nextDirection, gameOver, gameActive, isPaused, food, generateFood, onScoreChange, score, highScore]);

  // Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background (Very dark gray for contrast)
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw Grid (Matrix style)
    ctx.strokeStyle = '#003300';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * TILE_SIZE, 0);
      ctx.lineTo(i * TILE_SIZE, CANVAS_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * TILE_SIZE);
      ctx.lineTo(CANVAS_SIZE, i * TILE_SIZE);
      ctx.stroke();
    }

    // Draw Food (Magenta Pulse)
    ctx.fillStyle = '#FF00FF';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#FF00FF';
    ctx.fillRect(
      food.x * TILE_SIZE + 2,
      food.y * TILE_SIZE + 2,
      TILE_SIZE - 4,
      TILE_SIZE - 4
    );

    // Draw Snake (Cyan with white core)
    ctx.shadowBlur = 0;
    snake.forEach((segment, index) => {
        const isHead = index === 0;
        
        // Head
        if (isHead) {
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#00FFFF';
        } else {
          // Tail segments
          ctx.fillStyle = '#00FFFF';
          ctx.shadowBlur = 0;
        }

        ctx.fillRect(
            segment.x * TILE_SIZE + 1,
            segment.y * TILE_SIZE + 1,
            TILE_SIZE - 2,
            TILE_SIZE - 2
        );
    });
    
    // Reset shadow
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="relative group w-full h-full">
       {/* Inner CRT Vignette Overlay for the game specifically */}
       <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,transparent_50%,rgba(0,0,0,0.8)_100%)] z-10"></div>
       
      <canvas 
        ref={canvasRef} 
        width={CANVAS_SIZE} 
        height={CANVAS_SIZE}
        className="block w-full h-full object-contain"
      />
      
      {/* Game Over Overlay */}
      {gameOver && (
        <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
          <h2 className="text-4xl font-pixel text-red-600 mb-4 animate-pulse">FATAL ERROR</h2>
          <div className="border border-red-600 p-2 mb-4">
             <p className="text-white font-terminal text-xl">SCORE_DUMP: {score}</p>
          </div>
          <button 
            onClick={resetGame}
            className="px-4 py-2 bg-red-600 text-black font-pixel text-xs hover:bg-white transition-colors"
          >
            > REBOOT_SYSTEM
          </button>
        </div>
      )}

      {/* Paused Overlay */}
      {isPaused && !gameOver && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20">
          <p className="text-neon-yellow font-pixel text-2xl animate-pulse">SYSTEM_HALTED</p>
        </div>
      )}

      {/* Start Overlay */}
      {!gameActive && !gameOver && !isPaused && snake.length === 1 && (
           <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20">
           <p className="text-neon-cyan font-pixel text-xs animate-bounce text-center leading-relaxed">
             AWAITING<br/>AUDIO<br/>INPUT
           </p>
         </div>
      )}
      
      {/* High Score Floating Text */}
      <div className="absolute top-2 right-2 font-pixel text-[10px] text-gray-500 z-20">
        HI_VAL: {highScore}
      </div>
    </div>
  );
};

export default SnakeGame;