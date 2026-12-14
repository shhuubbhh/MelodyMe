export function formatDate(dateString) {
  if (!dateString) return 'Just now';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatSeconds(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'MM';
}

export function generateWaveformHeights(seed = 'melody', count = 36) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const bars = [];
  for (let i = 0; i < count; i += 1) {
    const val = Math.abs(Math.sin(hash * 0.01 + i * 0.55) * 0.7 + Math.cos(i * 0.9) * 0.3);
    bars.push(Math.max(20, Math.min(98, Math.round(val * 95))));
  }
  return bars;
}

export function pickCoverVariant(genre = '') {
  const map = {
    Acoustic: 'violet-rose',
    Pop: 'indigo-fuchsia',
    Romantic: 'violet-rose',
    Classical: 'midnight-lavender',
    Bollywood: 'plum-gold',
    Folk: 'navy-violet',
    'R&B': 'indigo-fuchsia',
    Rock: 'navy-violet',
    'Hip-Hop': 'plum-gold',
    Devotional: 'midnight-lavender',
  };
  return map[genre] || 'violet-rose';
}

export function buildGeneratedLyrics(payload) {
  const name = payload.recipientName || 'Someone Special';
  const occasion = payload.occasion || 'Special Moment';
  const emotion = payload.emotions?.[0] || 'Love';
  const memorySnippet = (payload.memories || '').split(/[.,\n]/)[0]?.trim();
  const memoryLine = memorySnippet
    ? memorySnippet.charAt(0).toUpperCase() + memorySnippet.slice(1)
    : 'All the quiet moments we hold inside';

  return [
    {
      section: 'Verse 1',
      text: `${memoryLine},\nWritten softly into time.\nFor ${name}, this melody starts to glow,\nWith every ${emotion.toLowerCase()} note we know.`,
    },
    {
      section: 'Chorus',
      text: `Happy ${occasion}, ${name}, this song is yours,\nEchoing beyond all closed doors.\nEvery memory, every word so true,\nTurns into music made just for you.`,
    },
    {
      section: 'Verse 2',
      text: `Through ${payload.genre || 'gentle'} rhythms and honest grace,\nNothing else could ever take your place.\nCarried in ${payload.language || 'clear'} harmony,\nA lifelong gift from my heart to thee.`,
    },
    {
      section: 'Bridge',
      text: `Hold this tune whenever skies turn grey,\nYou are celebrated more than words can say.`,
    },
  ];
}

