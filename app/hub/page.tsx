import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { markComplete } from './actions';

export default async function HubPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const [notes, papers, timetable, progress] = await Promise.all([
    supabase.from('notes').select('id, subject, title, body').order('subject'),
    supabase.from('papers').select('id, subject, year, file_path').order('year', { ascending: false }),
    supabase.from('timetable').select('id, day, start_time, end_time, course, room').order('day').order('start_time'),
    supabase.from('progress').select('note_id')
  ]);

  const done = new Set((progress.data ?? []).map(p => p.note_id));

  return (
    <main>
      <img src="/emblem.png" alt="JOWECHY'S STUDY HUB logo" style={{ display: 'block', width: 260, maxWidth: '100%', margin: '0 auto 16px', borderRadius: 12 }} />
      <p><Link href="/hub/quiz">Start a quiz</Link></p>

      <section>
        <h2>Timetable</h2>
        <ul>
          {(timetable.data ?? []).map(t => (
            <li key={t.id}>
              {t.day} {t.start_time.slice(0, 5)}–{t.end_time.slice(0, 5)}: {t.course}{t.room ? ` (${t.room})` : ''}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Notes</h2>
        {(notes.data ?? []).map(n => (
          <article key={n.id}>
            <h3>{n.subject}: {n.title}</h3>
            <p style={{ whiteSpace: 'pre-wrap' }}>{n.body}</p>
            <form action={markComplete.bind(null, n.id)}>
              <button disabled={done.has(n.id)}>{done.has(n.id) ? 'Done ✓' : 'Mark as done'}</button>
            </form>
          </article>
        ))}
      </section>

      <section>
        <h2>Past papers</h2>
        <ul>
          {(papers.data ?? []).map(p => (
            <li key={p.id}>{p.subject} {p.year} ({p.file_path})</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
