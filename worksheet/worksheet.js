function zhuyin(value) {
  const ending = value.slice(-1);
  const marked = 'ˊˇˋ˙?'.includes(ending);
  const glyphs = Array.from(marked ? value.slice(0, -1) : value);
  const blank = '<span class="blank" role="img" aria-label="填寫格"></span>';
  const tone = ending === '?' ? '<span class="tone blank" role="img" aria-label="聲調填寫格"></span>'
    : ending === '˙' ? '' : marked ? `<span class="tone">${ending}</span>` : '';
  return `<span class="syllable">${ending === '˙' ? '<span class="light">˙</span>' : ''}<span class="symbols">${glyphs.map(glyph => glyph === '_' ? blank : `<span>${glyph}</span>`).join('')}</span>${tone}</span>`;
}

