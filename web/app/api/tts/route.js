import * as sdk from 'microsoft-cognitiveservices-speech-sdk';
import { json, escapeXml, limited } from '../../../lib/util.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* Giọng đọc Azure kèm mốc viseme (khẩu hình) và mốc từng từ, đo bằng mili giây trên đúng file âm thanh trả về. */
const VOICES = { 'zh-CN': 'zh-CN-XiaoxiaoNeural', 'vi-VN': 'vi-VN-HoaiMyNeural' };
const cache = new Map();

export async function POST(req) {
  if (!process.env.AZURE_SPEECH_KEY) return json({ error: 'tts_off' }, 503);
  if (limited(req, 90)) return json({ error: 'rate_limited' }, 429);
  const { text = '', lang = 'zh-CN', rate = 1 } = await req.json().catch(() => ({}));
  const t = String(text).trim().slice(0, 800);
  if (!t || !VOICES[lang]) return json({ error: 'bad_request' }, 400);
  const r = Math.min(1.5, Math.max(0.5, Number(rate) || 1));
  const key = `${lang}|${r}|${t}`;
  if (cache.has(key)) return json(cache.get(key));

  const cfg = sdk.SpeechConfig.fromSubscription(process.env.AZURE_SPEECH_KEY, process.env.AZURE_SPEECH_REGION || 'southeastasia');
  cfg.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3;
  const synth = new sdk.SpeechSynthesizer(cfg, null);
  const visemes = [], words = [];
  synth.visemeReceived = (_, e) => visemes.push({ t: Math.round(e.audioOffset / 1e4), id: e.visemeId });
  synth.wordBoundary = (_, e) => words.push({ t: Math.round(e.audioOffset / 1e4), d: Math.round((e.duration || 0) / 1e4), text: e.text, i: e.textOffset });
  const pct = Math.round((r - 1) * 100);
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${lang}"><voice name="${VOICES[lang]}"><prosody rate="${pct >= 0 ? '+' : ''}${pct}%">${escapeXml(t)}</prosody></voice></speak>`;
  try {
    const result = await new Promise((res, rej) => synth.speakSsmlAsync(ssml, x => { synth.close(); res(x); }, e => { synth.close(); rej(e); }));
    if (result.reason !== sdk.ResultReason.SynthesizingAudioCompleted) return json({ error: 'tts_failed', detail: result.errorDetails }, 502);
    const out = { audio: Buffer.from(result.audioData).toString('base64'), mime: 'audio/mpeg', visemes, words, ms: Math.round(result.audioDuration / 1e4) };
    if (cache.size > 800) cache.delete(cache.keys().next().value);
    cache.set(key, out);
    return json(out);
  } catch (e) {
    return json({ error: 'tts_failed', detail: String(e) }, 502);
  }
}
