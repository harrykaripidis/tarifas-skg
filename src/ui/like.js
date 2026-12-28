// «Μου αρέσει» under a piece of the game's news: on the page about them in the menu (menu.js) and on /nea (app/(text)/nea/like.tsx).
/** A thumb up, on 20 by 20. */
export const THUMB = 'M2.5 9h3v8h-3zM5.5 9.6 9 2.5c1.4 0 2.3 1 2.1 2.4L10.6 8h4.9c1.2 0 2 1.1 1.7 2.2l-1.5 5.4c-.2.8-1 1.4-1.8 1.4H5.5';
/** How it stands once somebody has pressed it, before the server has said so. */
export const pressed = ({ likes, mine }) => ({ likes: Math.max(0, likes + (mine ? -1 : 1)), mine: !mine });
/** Tells the server, which says how it stands now (app/updates/route.ts). Null: it did not hear. */
export const like = (id, on) => fetch('/updates', { method: 'POST', body: JSON.stringify({ id, on }) }).then((r) => (r.ok ? r.json() : null)).catch(() => null);

/** The button for a page without React. is: { id, likes, mine } */
export function likeButton(is) {
  const b = document.createElement('button'), n = document.createElement('b');
  b.type = 'button';
  b.className = 'like';
  b.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${THUMB}"/></svg>Μου αρέσει`;
  b.append(' ', n);
  let now = is, busy = false;
  const show = (to) => {
    now = to;
    b.setAttribute('aria-pressed', to.mine);
    n.textContent = to.likes || '';
  };
  show(is);
  b.onclick = async () => {
    if (busy) return;
    const was = now;
    busy = true;
    show(pressed(was));
    show((await like(is.id, now.mine)) || was);
    busy = false;
  };
  return b;
}
