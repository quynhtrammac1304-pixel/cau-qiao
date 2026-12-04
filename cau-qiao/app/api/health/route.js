import { json } from '../../../lib/util.js';
export const dynamic = 'force-dynamic';
export function GET() {
  const e = process.env;
  return json({ ok: true, tts: !!e.AZURE_SPEECH_KEY, translate: !!e.AZURE_TRANSLATOR_KEY, youtube: !!e.YOUTUBE_API_KEY, library: !!(e.SUPABASE_URL && e.SUPABASE_SERVICE_ROLE_KEY) });
}
