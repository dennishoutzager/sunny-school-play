/* empty css                   */import{i as e}from"./index-CWmFRESi.js";var t={all:`🎲 Alle woorden`,easy:`🌱 Makkelijk (3–5)`,medium:`🌿 Normaal (6–8)`,hard:`🌳 Moeilijk (9+)`};function n(e,t){let n=`#f7f3e6`,r=t=>e>=t,i=t===`won`?`<circle cx="136" cy="56" r="1.8" fill="${n}"/><circle cx="144" cy="56" r="1.8" fill="${n}"/><path d="M135 63q5 5 10 0" fill="none" stroke="${n}" stroke-width="2.2" stroke-linecap="round"/>`:t===`lost`?`<path d="M134 54l4 4m0-4l-4 4M142 54l4 4m0-4l-4 4" stroke="#ffb0a3" stroke-width="2" stroke-linecap="round"/><path d="M136 65q4-4 8 0" fill="none" stroke="#ffb0a3" stroke-width="2" stroke-linecap="round"/>`:`<circle cx="136" cy="57" r="1.6" fill="${n}"/><circle cx="144" cy="57" r="1.6" fill="${n}"/>`;return`<svg class="hm-svg" viewBox="0 0 200 175" aria-hidden="true">
    <g fill="none" stroke="${n}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
      ${r(1)?`<path d="M22 158h86M52 158V22"/>`:`<path d="M22 158h86" opacity="0.25"/>`}
      ${r(2)?`<path d="M52 22h88M52 46l24-24"/>`:``}
      ${r(3)?`<path d="M140 22v22" stroke-width="3.5"/>`:``}
      ${r(4)?`<circle cx="140" cy="59" r="15" stroke-width="3.8"/>`:``}
      ${r(4)?i:``}
      ${r(5)?`<path d="M140 74v42" stroke-width="3.8"/>`:``}
      ${r(6)?`<path d="M140 86l-20 16M140 86l20 16" stroke-width="3.6"/>`:``}
      ${r(7)?`<path d="M140 116l-16 26" stroke-width="3.6"/>`:``}
      ${r(8)?`<path d="M140 116l16 26" stroke-width="3.6"/>`:``}
    </g>
  </svg>`}var r=class{cb;root;catEl;streakEl;hintBtn;menuEl;customEl;customInput;svgWrap;wordEl;resultEl;resultText;keysEl;onKeyDown;lastData=null;constructor(e,n){this.cb=n,this.root=document.createElement(`div`),this.root.className=`hm-overlay`,this.root.hidden=!0,this.root.innerHTML=`
      <div class="hm-card" role="dialog" aria-label="Galgje">
        <div class="chess-bar">
          <div class="chess-status" data-el="cat"></div>
          <div class="chess-caps" data-el="streak"></div>
          <div class="chess-bar-right">
            <button type="button" class="chess-icon-btn" data-act="hint" title="Tip (1 letter)" aria-label="Tip">💡</button>
            <button type="button" class="chess-icon-btn" data-act="menu" title="Menu" aria-label="Menu">☰</button>
            <button type="button" class="chess-icon-btn" data-act="close" title="Sluiten" aria-label="Sluiten">✖</button>
          </div>
          <div class="chess-menu" hidden>
            <button type="button" class="chess-menu-item" data-diff="all">${t.all}</button>
            <button type="button" class="chess-menu-item" data-diff="easy">${t.easy}</button>
            <button type="button" class="chess-menu-item" data-diff="medium">${t.medium}</button>
            <button type="button" class="chess-menu-item" data-diff="hard">${t.hard}</button>
            <button type="button" class="chess-menu-item" data-act="custom">✍️ Eigen woord</button>
            <button type="button" class="chess-menu-item chess-menu-item--primary" data-act="next">🔁 Nieuw woord</button>
          </div>
        </div>
        <form class="hm-custom" hidden>
          <input class="hm-input" type="password" autocomplete="off" maxlength="18" placeholder="Typ een geheim woord (min. 3 letters)…" />
          <button type="submit" class="chess-btn chess-btn--primary">▶ Start</button>
          <button type="button" class="chess-btn" data-act="cancel-custom">✖</button>
        </form>
        <div class="hm-board">
          <div data-el="svg"></div>
          <div class="hm-word"></div>
          <div class="hm-result" hidden>
            <span data-el="result-text"></span>
            <button type="button" class="hm-next" data-act="next">🔁 Volgend woord</button>
          </div>
        </div>
        <div class="hm-keys"></div>
      </div>
    `,e.appendChild(this.root),this.catEl=this.root.querySelector(`[data-el="cat"]`),this.streakEl=this.root.querySelector(`[data-el="streak"]`),this.hintBtn=this.root.querySelector(`[data-act="hint"]`),this.menuEl=this.root.querySelector(`.chess-menu`),this.customEl=this.root.querySelector(`.hm-custom`),this.customInput=this.root.querySelector(`.hm-input`),this.svgWrap=this.root.querySelector(`[data-el="svg"]`),this.wordEl=this.root.querySelector(`.hm-word`),this.resultEl=this.root.querySelector(`.hm-result`),this.resultText=this.root.querySelector(`[data-el="result-text"]`),this.keysEl=this.root.querySelector(`.hm-keys`),this.customEl.addEventListener(`submit`,e=>{e.preventDefault(),this.cb.onCustomWord(this.customInput.value)&&(this.customInput.value=``,this.customEl.hidden=!0)}),this.root.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-diff]`);if(n){this.menuEl.hidden=!0,this.customEl.hidden=!0,this.cb.onDifficulty(n.dataset.diff);return}let r=t.closest(`[data-act]`);if(!r){t.closest(`.chess-menu`)||(this.menuEl.hidden=!0);return}let i=r.dataset.act;i===`menu`?this.menuEl.hidden=!this.menuEl.hidden:(this.menuEl.hidden=!0,i===`hint`?this.cb.onHint():i===`next`?(this.customEl.hidden=!0,this.cb.onNext()):i===`custom`?(this.customEl.hidden=!1,this.customInput.value=``,this.customInput.focus()):i===`cancel-custom`?this.customEl.hidden=!0:i===`close`&&this.cb.onClose())}),this.onKeyDown=e=>{!this.root.hidden&&this.customEl.hidden&&(e.key===`Escape`?this.cb.onClose():e.key===`Enter`&&this.lastData&&this.lastData.state.status!==`playing`?this.cb.onNext():/^[a-zA-Z]$/.test(e.key)&&this.cb.onGuess(e.key.toLowerCase()))},window.addEventListener(`keydown`,this.onKeyDown)}get isOpen(){return!this.root.hidden}open(e){this.menuEl.hidden=!0,this.customEl.hidden=!0,this.root.hidden=!1,this.render(e)}close(){this.root.hidden=!0,this.menuEl.hidden=!0,this.customEl.hidden=!0}render(t){this.lastData=t;let{state:r}=t;this.catEl.textContent=`${r.categoryIcon} ${r.categoryName}`;let i=t.players&&t.players>1?`🤝 ${t.players} · `:``;this.streakEl.textContent=`${i}🔥 ${t.streak} · ❌ ${r.wrong}/${r.maxWrong}`,this.hintBtn.disabled=r.status!==`playing`||r.hintUsed;for(let e of this.menuEl.querySelectorAll(`[data-diff]`))e.classList.toggle(`hm-menu-active`,e.dataset.diff===t.difficulty);this.svgWrap.innerHTML=n(r.wrong,r.status),this.wordEl.innerHTML=``;for(let e of r.word){let t=document.createElement(`span`),n=r.guessed.includes(e),i=!n&&r.status===`lost`;t.className=`hm-slot${i?` hm-slot--missed`:``}`,t.textContent=n||i?e:``,this.wordEl.appendChild(t)}r.status===`won`?(this.resultEl.hidden=!1,this.resultText.textContent=`🎉 Goed geraden!`):r.status===`lost`?(this.resultEl.hidden=!1,this.resultText.textContent=`😅 Het woord was: ${r.word.toUpperCase()}`):this.resultEl.hidden=!0,this.keysEl.innerHTML=``;for(let t of e){let e=document.createElement(`button`);e.type=`button`;let n=r.guessed.includes(t),i=n&&r.word.includes(t);e.className=`hm-key${n?i?` hm-key--hit`:` hm-key--miss`:``}`,e.textContent=t,e.dataset.letter=t,e.disabled=n||r.status!==`playing`,e.addEventListener(`click`,()=>this.cb.onGuess(t)),this.keysEl.appendChild(e)}}destroy(){window.removeEventListener(`keydown`,this.onKeyDown),this.root.remove()}};export{r as HangmanModal};