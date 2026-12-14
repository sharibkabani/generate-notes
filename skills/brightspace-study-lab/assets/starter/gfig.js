/* Loaded before data.js so content strings can call GFIG(...). */
/* ---------- graph figures: GFIG({e:'a-b:4 b>c#hl', pos:{a:[0,0],b:[2,0],c:[1,1]}, labels:{a:'d=0'}, cap:'...'}) ----------
   Draw a real graph wherever a question or note lists edges as text. '-' undirected, '>' directed, ':w' weight, '#hl' highlight.
   Colours come from CSS classes on theme tokens, so it follows dark mode with no redraw. Never highlight the answer in a question figure. */
window.GFIG = function(g){
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const P=g.pos, xs=Object.values(P).map(p=>p[0]), ys=Object.values(P).map(p=>p[1]), U=g.unit||80, R=17, pad=R+24;
  const X=x=>(x-Math.min(...xs))*U+pad, Y=y=>(y-Math.min(...ys))*U+pad;
  const W=(Math.max(...xs)-Math.min(...xs))*U+2*pad, H=(Math.max(...ys)-Math.min(...ys))*U+2*pad;
  const id='ah'+Math.random().toString(36).slice(2,7);
  const edges=(g.e||'').trim().split(/\s+/).filter(Boolean).map(tok=>{
    const m=tok.match(/^([^->:#]+)([->])([^:#]+)(?::([^#]+))?(?:#(\w+))?$/); if(!m) throw new Error('GFIG edge: '+tok);
    const [,u,d,v,w,cls]=m, x1=X(P[u][0]),y1=Y(P[u][1]),x2=X(P[v][0]),y2=Y(P[v][1]), L=Math.hypot(x2-x1,y2-y1)||1, ux=(x2-x1)/L, uy=(y2-y1)/L;
    return `<line class="ge ${cls||''}" x1="${x1+ux*R}" y1="${y1+uy*R}" x2="${x2-ux*(R+(d==='>'?3:0))}" y2="${y2-uy*(R+(d==='>'?3:0))}" ${d==='>'?`marker-end="url(#${id})"`:''}/>`+
      (w!=null?`<text class="gw" x="${(x1+x2)/2-uy*12}" y="${(y1+y2)/2+ux*12+4}" text-anchor="middle">${esc(w)}</text>`:''); }).join('');
  const nodes=Object.keys(P).map(n=>`<circle class="gn" cx="${X(P[n][0])}" cy="${Y(P[n][1])}" r="${R}"/><text class="gl" x="${X(P[n][0])}" y="${Y(P[n][1])+5}" text-anchor="middle">${esc(n)}</text>`+
    (g.labels&&g.labels[n]!=null?`<text class="gw" x="${X(P[n][0])}" y="${Y(P[n][1])+R+15}" text-anchor="middle">${esc(g.labels[n])}</text>`:'')).join('');
  return `<figure class="gfig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(g.alt||g.cap||'Graph')}" style="max-width:${Math.min(W,520)}px">
    <defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="ga" d="M0 0L10 5L0 10z"/></marker></defs>${edges}${nodes}</svg>${g.cap?`<figcaption>${g.cap}</figcaption>`:''}</figure>`;
};
