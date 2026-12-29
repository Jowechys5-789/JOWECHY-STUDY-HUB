import { createClient } from '@/lib/supabase/server';
import QuizClient from './QuizClient';

export default async function QuizPage() {
  const supabase = await createClient();
  // Answers are not selected here; the database hides answer_index from students
  const { data } = await supabase
    .from('quiz_questions')
    .select('id, subject, question, options')
    .limit(10);

  return <QuizClient questions={data ?? []} />;
}
