'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function markComplete(noteId: number) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not signed in');

  await supabase.from('progress').upsert({ user_id: user.id, note_id: noteId });
  revalidatePath('/hub');
}
