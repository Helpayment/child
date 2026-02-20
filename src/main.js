import './style.css'
import { CATEGORIES, SONGS } from './data/songs.js'
import { speak, stop, isSpeaking } from './tts.js'

const BGM_SRC = '/audio/bgm.mp3'

let currentCategory = 'all'
let playingId = null
let speakingCheckTimer = null

function getBgmAudio() {
  const el = document.getElementById('bgm')
  if (el && !el.src) {
    el.src = BGM_SRC
    el.volume = 0.25
  }
  return el
}

function startBgm() {
  const bgm = getBgmAudio()
  if (bgm) {
    bgm.volume = 0.25
    bgm.play().catch(() => {})
  }
}

function stopBgm() {
  const bgm = document.getElementById('bgm')
  if (bgm) {
    bgm.pause()
    bgm.currentTime = 0
  }
}

function showLyrics(song) {
  const panel = document.getElementById('lyricsPanel')
  const titleEl = document.getElementById('lyricsTitle')
  const textEl = document.getElementById('lyricsText')
  if (!panel || !song) return
  if (titleEl) titleEl.textContent = song.title
  if (textEl) textEl.innerHTML = song.lyrics.split('\n').map((line) => `<p class="lyrics-line">${line.trim() || '<br>'}</p>`).join('')
  panel.hidden = false
}

function hideLyrics() {
  const panel = document.getElementById('lyricsPanel')
  if (panel) panel.hidden = true
}

function getFilteredSongs() {
  if (currentCategory === 'all') return [...SONGS].sort((a, b) => (a.order || 0) - (b.order || 0))
  return SONGS.filter((s) => s.category === currentCategory).sort((a, b) => (a.order || 0) - (b.order || 0))
}

function renderTabs() {
  const container = document.getElementById('tabs')
  if (!container) return
  container.innerHTML = CATEGORIES.map(
    (c) =>
      `<button type="button" class="tab ${currentCategory === c.id ? 'active' : ''}" data-category="${c.id}">${c.label}</button>`
  ).join('')
  container.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category
      renderTabs()
      renderCards()
    })
  })
}

function renderCards() {
  const container = document.getElementById('cards')
  const stopBar = document.getElementById('stopBar')
  if (!container) return
  const list = getFilteredSongs()
  container.innerHTML = list
    .map(
      (s) => `
    <article class="card" data-id="${s.id}" role="button" tabindex="0">
      <div class="card-image-wrap">
        <img src="${s.imageUrl}" alt="" class="card-image" loading="lazy" />
        <span class="card-play-hint">Click to play</span>
      </div>
      <h2 class="card-title">${s.title}</h2>
    </article>
  `
    )
    .join('')

  container.querySelectorAll('.card').forEach((card) => {
    const id = card.dataset.id
    const song = SONGS.find((s) => s.id === id)
    if (!song) return
    const play = () => {
      if (speakingCheckTimer) clearInterval(speakingCheckTimer)
      speakingCheckTimer = null
      stop()
      stopBgm()
      playingId = id
      if (stopBar) stopBar.hidden = false
      card.classList.add('playing')
      showLyrics(song)
      startBgm()
      speak(song.lyrics)
      speakingCheckTimer = setInterval(() => {
        if (!isSpeaking()) {
          if (speakingCheckTimer) clearInterval(speakingCheckTimer)
          speakingCheckTimer = null
          playingId = null
          document.querySelectorAll('.card.playing').forEach((el) => el.classList.remove('playing'))
          if (stopBar) stopBar.hidden = true
          stopBgm()
          hideLyrics()
        }
      }, 500)
    }
    card.addEventListener('click', play)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        play()
      }
    })
  })
}

function setupStopButton() {
  const btn = document.getElementById('btnStop')
  const stopBar = document.getElementById('stopBar')
  if (!btn || !stopBar) return
  btn.addEventListener('click', () => {
    stop()
    playingId = null
    stopBar.hidden = true
    stopBgm()
    hideLyrics()
    document.querySelectorAll('.card.playing').forEach((el) => el.classList.remove('playing'))
  })
}

// 初始化
renderTabs()
renderCards()
setupStopButton()
