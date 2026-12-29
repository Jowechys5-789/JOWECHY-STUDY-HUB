'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

type Question = { id: number; subject: string; question: string; options: string[] };

export default function QuizClient({ questions }: { questions: Question[] }) {
  const supabase = createClient();
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  if (questions.length === 0) return <p>No quiz questions yet. <Link href="/hub">Back</Link></p>;

  const q = questions[i];

  async function choose(choice: number) {
    if (picked !== null) return;
    setPicked(choice);

    const { data: correct } = await supabase.rpc('check_answer', { qid: q.id, choice });
    const newScore = score + (correct ? 1 : 0);
    setScore(newScore);

    setTimeout(async () => {
      setPicked(null);
      if (i + 1 < questions.length) {
        setI(i + 1);
      } else {
        setDone(true);
        await supabase.from('quiz_attempts').insert({ subject: 'quiz', score: newScore, total: questions.length });
      }
    }, 900);
  }

  if (done) {
    return (
      <main>
        <h1>Quiz finished</h1>
        <p>You scored {score} out of {questions.length}. Your result has been saved.</p>
        <Link href="/hub">Back to JOWECHY'S STUDY HUB</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Quiz: question {i + 1} of {questions.length}</h1>
      <p>{q.question}</p>
      <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
        {q.options.map((opt, idx) => (
          <button key={idx} onClick={() => choose(idx)} disabled={picked !== null}>
            {opt}
          </button>
        ))}
      </div>
    </main>
  );
}
