"use client";

import { useEffect, useRef, useState } from "react";
import { TIME_OUT, type Pick, type Step } from "@/lib/quest";
import { useReaction } from "@/lib/use-reaction";
import Art from "./Art";

type Of<K extends Step["kind"]> = Extract<Step, { kind: K }>;
type Done = (pick: Pick) => void;

export function ChoiceStep({ step, seconds, onDone }: { step: Of<"choice">; seconds?: number; onDone: Done }) {
  const { picked, react } = useReaction(450);
  const pictures = step.options.every((o) => o.image);
  return (
    <>
      {seconds && <Countdown seconds={seconds} onEnd={() => picked === null && onDone(TIME_OUT)} />}
      <div className={`${pictures ? "doors" : "answers"} ${picked === null ? "" : "reacting"}`}>
        {step.options.map((option, i) => (
          <button key={option.text} type="button" className={`${pictures ? "door" : "answer"} ${picked === i ? "chosen" : ""}`} onClick={() => react(i, () => onDone(i))}>
            {option.image && <Art src={option.image} />}
            {option.text}
          </button>
        ))}
      </div>
    </>
  );
}

function Countdown({ seconds, onEnd }: { seconds: number; onEnd: () => void }) {
  const [left, setLeft] = useState(seconds);
  const end = useRef(onEnd);
  end.current = onEnd;

  useEffect(() => {
    const until = Date.now() + seconds * 1000;
    const timer = setInterval(() => {
      const now = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      setLeft(now);
      if (now === 0) {
        clearInterval(timer);
        end.current();
      }
    }, 200);
    return () => clearInterval(timer);
  }, [seconds]);

  return (
    <div className="countdown" role="timer">
      <span style={{ width: `${(left / seconds) * 100}%` }} />
      <strong>{left}</strong>
    </div>
  );
}

export function PlanStep({ step, onDone }: { step: Of<"plan">; onDone: Done }) {
  const [chosen, setChosen] = useState<number[]>([]);
  const left = step.hours - chosen.reduce((sum, i) => sum + step.tasks[i].hours, 0);

  return (
    <div className="answers">
      <p className="meter" aria-live="polite">Hours left: <strong>{left}</strong></p>
      <div className="tasks">
        {step.tasks.map((task, i) => {
          const on = chosen.includes(i);
          return (
            <button
              key={task.text}
              type="button"
              className="answer task"
              aria-pressed={on}
              disabled={!on && task.hours > left}
              onClick={() => setChosen(on ? chosen.filter((n) => n !== i) : [...chosen, i])}
            >
              {task.text}<span>{task.hours} h</span>
            </button>
          );
        })}
      </div>
      <button type="button" className="button" disabled={!chosen.length} onClick={() => onDone(chosen)}>Start the day</button>
    </div>
  );
}

export function ShareStep({ step, onDone }: { step: Of<"share">; onDone: Done }) {
  const [coins, setCoins] = useState(() => step.people.map(() => 0));
  const left = step.coins - coins.reduce((sum, n) => sum + n, 0);
  const change = (who: number, by: number) => setCoins(coins.map((n, i) => (i === who ? n + by : n)));

  return (
    <div className="answers">
      <p className="meter" aria-live="polite">Coins left: <strong>{left}</strong></p>
      {step.people.map((person, i) => (
        <div key={person.text} className="coins">
          <span>{person.text}</span>
          <button type="button" aria-label={`One coin less for ${person.text}`} disabled={!coins[i]} onClick={() => change(i, -1)}>−</button>
          <strong>{coins[i]}</strong>
          <button type="button" aria-label={`One coin more for ${person.text}`} disabled={!left} onClick={() => change(i, 1)}>+</button>
        </div>
      ))}
      <button type="button" className="button" disabled={left > 0} onClick={() => onDone(coins)}>
        {left > 0 ? "Share every coin" : "That’s fair"}
      </button>
    </div>
  );
}

/** Tap the items from most to least important. Tap a chosen item again to take it back. */
export function RankStep({ step, onDone }: { step: Of<"rank">; onDone: Done }) {
  const [order, setOrder] = useState<number[]>([]);
  const done = order.length === step.items.length;
  return (
    <div className="answers">
      <p className="meter" aria-live="polite">{done ? "Your order is ready." : `Tap your number ${order.length + 1}.`}</p>
      <div className="tasks">
        {step.items.map((item, i) => {
          const place = order.indexOf(i);
          return (
            <button key={item.text} type="button" className="answer task rank" aria-pressed={place >= 0} onClick={() => setOrder(place >= 0 ? order.slice(0, place) : [...order, i])}>
              {item.text}
              <span>{place >= 0 ? `#${place + 1}` : ""}</span>
            </button>
          );
        })}
      </div>
      <button type="button" className="button" disabled={!done} onClick={() => onDone(order)}>That’s my order</button>
      {order.length > 0 && <button type="button" className="text-button" onClick={() => setOrder([])}>Start the order again</button>}
    </div>
  );
}
