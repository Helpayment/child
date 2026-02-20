/**
 * TTS 模块：Web Speech API 封装
 * 优先选择童声/年轻声或清晰英文声，提供 speak / stop，单次只播一首。
 */

let selectedVoice = null
let voicesLoaded = false

function loadVoices() {
  if (voicesLoaded) return
  const voices = window.speechSynthesis?.getVoices() ?? []
  const enVoices = voices.filter((v) => v.lang.startsWith('en'))
  // 优先：名称含 child / kids / young（童声/儿童向）
  const childLike = enVoices.find((v) =>
    /child|kids|young|samantha|karen|victoria|fiona|alice|emily|susan/i.test(v.name)
  )
  // 其次：英文女声（更接近童声质感）
  const enFemale = enVoices.find((v) =>
    /female|woman|samantha|karen|victoria|fiona|alice|emily|susan|female/i.test(v.name)
  )
  selectedVoice = childLike ?? enFemale ?? enVoices[0] ?? voices[0]
  voicesLoaded = true
}

// Chrome 需在 voiceschanged 后再取一次
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    voicesLoaded = false
    loadVoices()
  }
}

/**
 * 将歌词拆成短句（按换行或句号/问号/感叹号），便于每句不同音高语速
 */
function splitIntoPhrases(text) {
  const raw = (text || '').trim()
  if (!raw) return []
  const byLine = raw.split(/\n+/).map((s) => s.trim()).filter(Boolean)
  const phrases = []
  for (const line of byLine) {
    const parts = line.split(/(?<=[.!?])\s+/)
    if (parts.length > 1) {
      parts.forEach((p) => {
        if (p.trim()) phrases.push(p.trim())
      })
    } else if (line.length > 80) {
      line.split(/(?<=[.!?,])\s+/).forEach((p) => {
        if (p.trim()) phrases.push(p.trim())
      })
    } else {
      phrases.push(line)
    }
  }
  return phrases
}

/** 抑扬顿挫：每句交替的音高与语速（语速偏慢，适合幼儿） */
const PITCH_VARIETY = [1.15, 1.28, 1.2, 1.32, 1.18, 1.25]
const RATE_VARIETY = [0.68, 0.72, 0.7, 0.74, 0.69, 0.71]

/**
 * 朗读一段文本（会先停止当前朗读）
 * 按句/行拆分，每句用不同音高和语速，形成抑扬顿挫
 * @param {string} text - 歌词或任意英文文本
 * @param {object} [opts] - rate 语速 0.1–10，pitch 音高 0–2（作为基准，实际会按句变化）
 */
export function speak(text, opts = {}) {
  const synth = window.speechSynthesis
  if (!synth) return
  synth.cancel()
  loadVoices()
  const phrases = splitIntoPhrases(text)
  if (phrases.length === 0) return
  phrases.forEach((phrase, i) => {
    const u = new SpeechSynthesisUtterance(phrase)
    u.rate = RATE_VARIETY[i % RATE_VARIETY.length]
    u.pitch = PITCH_VARIETY[i % PITCH_VARIETY.length]
    u.lang = 'en-US'
    if (selectedVoice) u.voice = selectedVoice
    synth.speak(u)
  })
}

/**
 * 停止当前朗读
 */
export function stop() {
  if (window.speechSynthesis) window.speechSynthesis.cancel()
}

/**
 * 是否正在播放
 */
export function isSpeaking() {
  return !!(window.speechSynthesis && window.speechSynthesis.speaking)
}
