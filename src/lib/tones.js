// Saturated, flat colour blocks in the spirit of the Accenture card decks.
// `soft` is the block background, `text` the label colour, `border` the outline.
export const tones = {
  violet: {
    soft: 'bg-[#0b0b0c]',
    softer: 'bg-[#1c1c1f]',
    text: 'text-white',
    border: 'border-[#0b0b0c]',
    dot: 'bg-[#73737c]',
    line: 'bg-[#73737c]',
  },
  magenta: {
    soft: 'bg-[#c4008f]',
    softer: 'bg-[#8f0068]',
    text: 'text-white',
    border: 'border-[#c4008f]',
    dot: 'bg-[#ff7ad9]',
    line: 'bg-[#ff7ad9]',
  },
  navy: {
    soft: 'bg-[#120a3a]',
    softer: 'bg-[#0b0627]',
    text: 'text-white',
    border: 'border-[#2a1f66]',
    dot: 'bg-[#8b7bff]',
    line: 'bg-[#8b7bff]',
  },
  cyan: {
    soft: 'bg-[#0b4a55]',
    softer: 'bg-[#073640]',
    text: 'text-white',
    border: 'border-[#116373]',
    dot: 'bg-[#5de0f5]',
    line: 'bg-[#5de0f5]',
  },
  amber: {
    soft: 'bg-[#8a4b00]',
    softer: 'bg-[#653700]',
    text: 'text-white',
    border: 'border-[#a85c00]',
    dot: 'bg-[#ffc46b]',
    line: 'bg-[#ffc46b]',
  },
  slate: {
    soft: 'bg-[#1c1c24]',
    softer: 'bg-[#14141b]',
    text: 'text-white',
    border: 'border-[#33333f]',
    dot: 'bg-[#9aa0b4]',
    line: 'bg-[#9aa0b4]',
  },
}

export const getTone = (name) => tones[name] ?? tones.violet
