
// Supabase client — guest name and blessing tracking
// Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.local file
import { createClient } from '@supabase/supabase-js';
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
console.log('Supabase config:', {
  urlLoaded: !!SUPABASE_URL,
  keyLoaded: !!SUPABASE_ANON_KEY,
});
export const SUPABASE_CONFIGURED = !!(SUPABASE_URL && SUPABASE_ANON_KEY);
export const supabase = SUPABASE_CONFIGURED
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!)
  : null;

export interface GuestVisit {
  id?: string;
  guest_name: string;
  guest_message?: string | null;
  created_at?: string;
  invitation_generated: boolean;
  session_id?: string;
}

export async function saveGuestVisit(
  guestName: string,
  guestMessage: string = ''
): Promise<{ success: boolean; error?: string }> {
  if (!SUPABASE_CONFIGURED) {
    console.info('[Demo] Guest visit recorded:', {
      name: guestName,
      message: guestMessage,
      date: new Date().toISOString(),
    });
    return { success: true };
  }

  try {
    const sessionId = sessionStorage.getItem('weddingSessionId') ||
      (() => {
        const id = crypto.randomUUID();
        sessionStorage.setItem('weddingSessionId', id);
        return id;
      })();

    const response = await fetch(`${SUPABASE_URL}/rest/v1/guest_visits`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY!,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify({
        guest_name: guestName.trim(),
        guest_message: guestMessage.trim(),
        invitation_generated: true,
        session_id: sessionId,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return { success: false, error: err };
    }

    return { success: true };
  } catch (err) {
    return { success: false, error: String(err) };
  }
}


export async function fetchGuestVisits(): Promise<GuestVisit[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('guest_visits')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching guest visits:', error.message);
    return [];
  }

  return data as GuestVisit[];
}
