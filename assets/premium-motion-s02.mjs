const anchor = document.querySelector('.v7-hero-grid');

if (anchor && !document.getElementById('pbx-experience')) {
  const style = document.createElement('style');
  style.id = 'pbx-style';
  style.textContent = `
    #pbx-experience {
      --pbx-ink:#172522;
      --pbx-surface:#253831;
      --pbx-line:#4c6056;
      --pbx-accent:#d1efad;
      box-sizing:border-box;
      width:100%;
      max-width:1100px;
      min-width:0;
      margin:clamp(20px,4vw,48px) auto;
      padding:clamp(18px,3.8vw,42px);
      border:1px solid var(--pbx-line);
      border-radius:24px;
      background:radial-gradient(
        ellipse at 100% 0%,#385747 0%,var(--pbx-ink) 57%
      );
      color:#f7f8f2;
      box-shadow:0 20px 50px #17252220;
      overflow:hidden;
      font-family:inherit;
    }
    #pbx-experience * {box-sizing:border-box}
    #pbx-experience h2,
    #pbx-experience h3,
    #pbx-experience p {margin:0;color:inherit}
    #pbx-experience .pbx-kicker {
      color:var(--pbx-accent);
      font-size:.72rem;
      font-weight:750;
      letter-spacing:.13em;
      text-transform:uppercase;
      margin-bottom:12px;
    }
    #pbx-experience h2 {
      font-size:clamp(1.7rem,3.4vw,2.7rem);
      line-height:1.13;
      letter-spacing:-.04em;
      margin-bottom:10px;
    }
    #pbx-experience .pbx-lede {
      color:#d5e0d8;
      max-width:650px;
      line-height:1.6;
    }
    #pbx-experience .pbx-grid {
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
      margin:24px 0 16px;
    }
    #pbx-experience .pbx-card {
      background:var(--pbx-surface);
      border:1px solid var(--pbx-line);
      border-radius:18px;
      padding:clamp(12px,2.5vw,24px);
      min-width:0;
      transition:border-color .22s ease;
    }
    #pbx-experience .pbx-card svg {
      width:100%;
      max-width:170px;
      height:88px;
      display:block;
      margin:8px auto 16px;
    }
    #pbx-experience .pbx-label {
      display:block;
      font-size:.78rem;
      font-weight:650;
      color:#d3e2d7;
    }
    #pbx-experience .pbx-price {
      display:block;
      font-size:clamp(1.7rem,4vw,3rem);
      letter-spacing:-.045em;
      font-weight:780;
      line-height:1.2;
      font-variant-numeric:tabular-nums;
    }
    #pbx-experience .pbx-pack {
      color:#d3e2d7;
      margin-top:8px;
      min-height:2.6em;
      font-size:.86rem;
      line-height:1.3;
    }
    #pbx-experience[data-step="1"] .pbx-peer,
    #pbx-experience[data-step="2"] .pbx-peer {
      border-color:#f1ce86;
    }
    #pbx-experience .pbx-track {
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin:16px 0;
      padding:0;
      list-style:none;
    }
    #pbx-experience .pbx-track li {
      padding:7px 10px;
      border-radius:100px;
      border:1px solid var(--pbx-line);
      font-size:.75rem;
      color:#d3e2d7;
    }
    #pbx-experience .pbx-track li[aria-current="step"] {
      background:var(--pbx-accent);
      border-color:var(--pbx-accent);
      color:#172522;
      font-weight:750;
    }
    #pbx-experience .pbx-result {
      border-top:1px solid var(--pbx-line);
      padding:18px 0 12px;
      min-height:124px;
    }
    #pbx-experience .pbx-status {
      color:#f1ce86;
      font-size:.75rem;
      letter-spacing:.09em;
      font-weight:750;
      margin-bottom:8px;
      display:block;
    }
    #pbx-experience .pbx-result h3 {
      font-size:clamp(1.2rem,2.7vw,1.8rem);
      margin-bottom:8px;
      line-height:1.3;
    }
    #pbx-experience .pbx-result p {
      color:#d5e0d8;
      line-height:1.55;
      font-size:.95rem;
    }
    #pbx-experience .pbx-actions {
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      gap:10px;
      margin-top:16px;
    }
    #pbx-experience .pbx-button,
    #pbx-experience .pbx-link {
      display:inline-flex;
      align-items:center;
      justify-content:center;
      min-height:46px;
      padding:11px 16px;
      border-radius:11px;
      font:inherit;
      font-size:.86rem;
      font-weight:750;
      cursor:pointer;
      text-decoration:none;
      text-align:center;
      line-height:1.3;
      transition:background .18s ease,transform .18s ease;
    }
    #pbx-experience .pbx-button {
      border:1px solid var(--pbx-accent);
      background:var(--pbx-accent);
      color:#172522;
    }
    #pbx-experience .pbx-link {
      border:1px solid var(--pbx-line);
      background:transparent;
      color:#f7f8f2;
    }
    #pbx-experience .pbx-link:visited {color:#f7f8f2}
    #pbx-experience .pbx-link:hover {background:#354a40}
    #pbx-experience .pbx-button:active {transform:scale(.98)}
    #pbx-experience :focus-visible {
      outline:3px solid #fff;
      outline-offset:3px;
    }
    #pbx-experience .pbx-note {
      margin-top:18px;
      color:#c0d0c4;
      font-size:.75rem;
      line-height:1.5;
    }
    @media(max-width:480px) {
      #pbx-experience {border-radius:18px;padding:16px}
      #pbx-experience .pbx-grid {gap:8px}
      #pbx-experience .pbx-card {padding:12px}
      #pbx-experience .pbx-card svg {height:64px}
      #pbx-experience .pbx-actions {align-items:stretch}
      #pbx-experience .pbx-actions > * {width:100%}
    }
    @media(prefers-reduced-motion:reduce) {
      #pbx-experience,
      #pbx-experience * {
        animation:none!important;
        transition:none!important;
      }
    }
  `;
  document.head.append(style);

  
  const drill = (pack) => {
    const unit = (x,y,scale) => `
      <g transform="translate(${x} ${y}) scale(${scale})">
        <path d="M14 20 Q14 13 23 13 H74 Q82 13 82 21
          V45 Q82 50 74 50 H23 Q14 50 14 42Z"
          fill="#42634e"/>
        <rect x="76" y="24" width="24" height="13"
          rx="3" fill="#83958b"/>
        <path d="M100 28H112" stroke="#65776d"
          stroke-width="4" stroke-linecap="round"/>
        <path d="M35 46H55L47 76H28Z" fill="#42634e"/>
        <rect x="19" y="72" width="37" height="13"
          rx="4" fill="#a5bb8c"/>
        <path d="M25 25H48M25 31H39"
          stroke="#c3d4c2" stroke-width="2.5"
          stroke-linecap="round"/>
        <rect x="52" y="48" width="10" height="5"
          rx="2" fill="#c6ad72"/>
      </g>
    `;

    return `
      <svg viewBox="0 0 170 100" aria-hidden="true">
        ${pack
          ? unit(66,5,.82)+unit(0,10,.82)
          : unit(28,5,1.05)}
      </svg>
    `;
  };

const panel = document.createElement('section');
  panel.id = 'pbx-experience';
  panel.dataset.step = '0';
  panel.setAttribute('aria-labelledby','pbx-title');

  panel.innerHTML = `
    <p class="pbx-kicker">The PriceBriefs experience</p>
    <h2 id="pbx-title">Inspect the comparison</h2>
    <p class="pbx-lede">
      A cheaper listing can hide an expensive mistake.
      Explore one comparison before changing a price.
    </p>

    <div class="pbx-grid">
      <article class="pbx-card">
        <span class="pbx-label">Your listing</span>
        ${drill(true)}
        <strong class="pbx-price">$199</strong>
        <p class="pbx-pack">2-unit pack</p>
      </article>
      <article class="pbx-card pbx-peer">
        <span class="pbx-label">Other listing</span>
        ${drill(false)}
        <strong class="pbx-price">$179</strong>
        <p class="pbx-pack" id="pbx-pack">
          Quantity not yet inspected
        </p>
      </article>
    </div>

    <ol class="pbx-track" aria-label="Demonstration steps">
      <li aria-current="step">01 Compare</li>
      <li>02 Inspect</li>
      <li>03 Decide</li>
    </ol>

    <div class="pbx-result" aria-live="polite" aria-atomic="true">
      <span class="pbx-status" id="pbx-status">
        APPARENT PRICE GAP
      </span>
      <h3 id="pbx-result-title">10.05% lower price</h3>
      <p id="pbx-reason">
        The prices look comparable. But price alone is not evidence
        of the same offer.
      </p>
    </div>

    <div class="pbx-actions">
      <button type="button" class="pbx-button" id="pbx-next">
        Inspect product evidence
      </button>
      <a class="pbx-link" href="/app/">Try your own comparison</a>
      <a class="pbx-link" href="/request/">Request an audit</a>
    </div>

    <p class="pbx-note">
      Illustrative sample, not a live market finding.
      No source fetched. No price recommendation or guaranteed saving.
    </p>
  `;

  
      const shell = document.getElementById('pb-pm-shell');
      const mount = shell?.querySelector('.pm-mount');
      if(!mount) throw Error('Premium mount unavailable');
      mount.append(panel);
      shell.querySelector('.pm-fallback').hidden = true;

      shell.addEventListener('toggle',()=>{
        if(!shell.open)return;
        if(matchMedia('(prefers-reduced-motion: reduce)').matches)
          return;
        if(typeof mount.animate!=='function')return;

        mount.getAnimations().forEach(a=>a.cancel());

        mount.animate([
          {opacity:.55,transform:'translateY(7px)'},
          {opacity:1,transform:'translateY(0)'}
        ],{
          duration:280,
          easing:'cubic-bezier(.2,.8,.2,1)'
        });
      });

    

  const states = [
    {
      status:'APPARENT PRICE GAP',
      title:'10.05% lower price',
      reason:'The prices look comparable. But price alone is not evidence of the same offer.',
      pack:'Quantity not yet inspected',
      button:'Inspect product evidence'
    },
    {
      status:'HOLD — PACK-SIZE MISMATCH',
      title:'Different quantities. Different offers.',
      reason:'Your listing contains two units. The other listing contains one. The direct price comparison is not valid.',
      pack:'1-unit pack · mismatch',
      button:'See the commercial consequence'
    },
    {
      status:'ILLUSTRATIVE MARGIN EXPOSURE',
      title:'$10,000 potential gross profit reduction',
      reason:'An unnecessary $20 price reduction across 500 units would reduce gross profit by $10,000 if volume and unit cost stayed unchanged. Not a forecast.',
      pack:'1-unit pack · mismatch',
      button:'Replay the demonstration'
    }
  ];

  let step = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const button = panel.querySelector('#pbx-next');

  button.addEventListener('click', () => {
    step = (step + 1) % states.length;
    const state = states[step];

    panel.dataset.step = String(step);
    panel.querySelector('#pbx-status').textContent = state.status;
    panel.querySelector('#pbx-result-title').textContent = state.title;
    panel.querySelector('#pbx-reason').textContent = state.reason;
    panel.querySelector('#pbx-pack').textContent = state.pack;
    button.textContent = state.button;

    panel.querySelectorAll('.pbx-track li').forEach((el,i) => {
      if(i === step) el.setAttribute('aria-current','step');
      else el.removeAttribute('aria-current');
    });

    if(!reduce.matches && typeof panel.animate === 'function') {
      const result = panel.querySelector('.pbx-result');
      result.getAnimations().forEach(a => a.cancel());
      result.animate([
        {opacity:.55,transform:'translateY(5px)'},
        {opacity:1,transform:'translateY(0)'}
      ],{
        duration:260,
        easing:'cubic-bezier(.2,.8,.2,1)'
      });
    }
  });
}