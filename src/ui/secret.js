// A code that is as good as what it opens, on a screen that others may be watching: whoever streams the game shows all of it. So it is covered until somebody presses, and can be copied without being seen.
const COVER = '•';
/** As long as the code, and nothing of it. */
export const covered = (code) => code.replace(/[^-]/g, COVER);
export const SHOW = 'Εμφάνιση', HIDE = 'Απόκρυψη', COPY = 'Αντιγραφή';

/** The code with its two buttons. It is not in the page before it is shown. name: what stands over it. onShow(on): it has been shown, or covered again. */
export function secret(code, name = '', onShow) {
  const e = document.createElement('div');
  e.className = 'secret';
  e.innerHTML = `${name ? `<span>${name}</span>` : ''}<strong></strong><p><button type="button">${SHOW}</button><button type="button">${COPY}</button></p>`;
  const text = e.querySelector('strong'), [eye, copy] = e.querySelectorAll('button');
  let on = false, back;
  text.textContent = covered(code);
  eye.onclick = () => {
    on = !on;
    text.textContent = on ? code : covered(code);
    eye.textContent = on ? HIDE : SHOW;
    onShow?.(on);
  };
  copy.onclick = async () => {
    const did = await navigator.clipboard?.writeText(code).then(() => true, () => false);
    copy.textContent = did ? 'Αντιγράφηκε' : 'Δεν έγινε'; // then they press the other one, and not we for them
    clearTimeout(back);
    back = setTimeout(() => (copy.textContent = COPY), 3000);
  };
  return e;
}
