import { createSignal } from "solid-js";
import "./app.css";

export default function App() {
  const [currentAnswer, setCurrentAnswer] = createSignal("");
  const [isAnimating, setIsAnimating] = createSignal(false);

  const magic8BallAnswers = [
    "It is certain",
    "It is decidedly so",
    "Without a doubt",
    "Yes definitely",
    "You may rely on it",
    "As I see it, yes",
    "Most likely",
    "Outlook good",
    "Yes",
    "Signs point to yes",
    "Reply hazy, try again",
    "Ask again later",
    "Better not tell you now",
    "Cannot predict now",
    "Concentrate and ask again",
    "Don't count on it",
    "My reply is no",
    "My sources say no",
    "Outlook not so good",
    "Very doubtful"
  ];

  const askMagic8Ball = () => {
    setIsAnimating(true);
    setCurrentAnswer("");
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * magic8BallAnswers.length);
      setCurrentAnswer(magic8BallAnswers[randomIndex]);
      setIsAnimating(false);
    }, 500);
  };

  return (
    <main>
      <h1>Magic 8 Ball</h1>
      <div class="magic8ball-container">
        <button 
          class="magic8ball" 
          onClick={askMagic8Ball}
          type="button"
          disabled={isAnimating()}
        >
          <div class="answer-window">
            <div class={`answer ${currentAnswer() ? 'visible' : ''}`}>
              {currentAnswer()}
            </div>
          </div>
        </button>
      </div>
      <p class="instruction">
        Think of a question and click the Magic 8 Ball for your answer
      </p>
    </main>
  );
}
