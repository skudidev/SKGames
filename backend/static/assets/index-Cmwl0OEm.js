(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Ha="bgc_auth_token",Va="bgc_auth_user";function rh(){return localStorage.getItem(Ha)||""}function cd(){try{const i=localStorage.getItem(Va);return i?JSON.parse(i):null}catch{return null}}function hd({token:i,user:t}){localStorage.setItem(Ha,i),localStorage.setItem(Va,JSON.stringify(t))}function Wa(){localStorage.removeItem(Ha),localStorage.removeItem(Va)}function dd(){const i=rh();return i?{Authorization:`Bearer ${i}`}:{}}async function ae(i,t={}){const e=await fetch(i,{headers:{"Content-Type":"application/json",...dd(),...t.headers||{}},...t});let n=null;const s=await e.text();if(s)try{n=JSON.parse(s)}catch{n={detail:s}}if(!e.ok){e.status===401&&i.includes("/api/v1/auth/me")&&Wa();const o=new Error((n==null?void 0:n.detail)||`Request failed (${e.status})`);throw o.status=e.status,o.code=(n==null?void 0:n.error)||"api_error",o.payload=n,o}return n}const ee={register(i){return ae("/api/v1/auth/register",{method:"POST",body:JSON.stringify(i)})},login(i){return ae("/api/v1/auth/login",{method:"POST",body:JSON.stringify(i)})},getMe(){return ae("/api/v1/auth/me")},logout(){return ae("/api/v1/auth/logout",{method:"POST"})},getMyScores(){return ae("/api/v1/scores/me")},getMyGameScores(i){return ae(`/api/v1/scores/me/${encodeURIComponent(i)}`)},patchMyGameScores(i,t){return ae(`/api/v1/scores/me/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify({scores:t})})},getHealth(){return ae("/api/v1/health")},getGames(){return ae("/api/v1/games")},listWorlds(){return ae("/api/v1/worlds")},createWorld(i){return ae("/api/v1/worlds",{method:"POST",body:JSON.stringify(i)})},getWorld(i){return ae(`/api/v1/worlds/${encodeURIComponent(i)}`)},renameWorld(i,t){return ae(`/api/v1/worlds/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify({name:t})})},deleteWorld(i){return ae(`/api/v1/worlds/${encodeURIComponent(i)}`,{method:"DELETE"})},getChunk(i,t,e){return ae(`/api/v1/worlds/${encodeURIComponent(i)}/chunks/${t}/${e}`)},saveWorld(i,t){return ae(`/api/v1/worlds/${encodeURIComponent(i)}/save`,{method:"POST",body:JSON.stringify(t)})},exportWorldUrl(i){return`/api/v1/worlds/${encodeURIComponent(i)}/export`},importWorld(i){return ae("/api/v1/worlds/import",{method:"POST",body:JSON.stringify(i)})},vrGetCars(){return ae("/api/v1/velocity-rush/cars")},vrGetTracks(){return ae("/api/v1/velocity-rush/tracks")},vrGetConfig(){return ae("/api/v1/velocity-rush/config")},vrGetProfile(){return ae("/api/v1/velocity-rush/profile")},vrPatchProfile(i){return ae("/api/v1/velocity-rush/profile",{method:"PATCH",body:JSON.stringify(i)})},vrRecordRace(i){return ae("/api/v1/velocity-rush/races",{method:"POST",body:JSON.stringify(i)})},vrGetHistory(){return ae("/api/v1/velocity-rush/history")},vrGetLeaderboard(){return ae("/api/v1/velocity-rush/leaderboard")},vrGetAchievements(){return ae("/api/v1/velocity-rush/achievements")},vrClaimReward(i){return ae("/api/v1/velocity-rush/rewards/claim",{method:"POST",body:JSON.stringify(i)})},vrListChampionships(){return ae("/api/v1/velocity-rush/championships")},vrCreateChampionship(i){return ae("/api/v1/velocity-rush/championships",{method:"POST",body:JSON.stringify(i)})},vrAdvanceChampionship(i,t){return ae(`/api/v1/velocity-rush/championships/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify(t)})}};function ah(){return`
    <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,8 54,19 32,30 10,19" fill="#9ef01a"/>
      <polygon points="10,19 32,30 32,54 10,43" fill="#b07d4f"/>
      <polygon points="54,19 32,30 32,54 54,43" fill="#8b5e34"/>
      <polygon points="10,19 32,30 32,36 10,25" fill="#70e000"/>
      <polygon points="54,19 32,30 32,36 54,25" fill="#38b000"/>
    </svg>
  `}function ud(){return`
    <svg viewBox="0 0 320 230" aria-hidden="true">
      <defs>
        <linearGradient id="bwSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="292" height="202" rx="26" fill="url(#bwSky)" opacity="0.22"/>
      <!-- Sun -->
      <circle cx="255" cy="54" r="22" fill="#fde047"/>
      <circle cx="255" cy="54" r="29" fill="#fde047" opacity="0.25"/>
      <!-- Cloud -->
      <g fill="#ffffff" opacity="0.9">
        <rect x="42" y="42" width="64" height="22" rx="11"/>
        <circle cx="60" cy="42" r="14"/>
        <circle cx="84" cy="40" r="16"/>
      </g>
      <!-- Floating Voxel Island -->
      <g transform="translate(55, 76)">
        <!-- Earth base -->
        <polygon points="105,65 190,105 105,145 20,105" fill="#8d5b34"/>
        <polygon points="20,105 105,145 105,122 20,82" fill="#7c4d2b"/>
        <polygon points="190,105 105,145 105,122 190,82" fill="#633c21"/>
        <!-- Grass cap -->
        <polygon points="105,40 190,80 105,120 20,80" fill="#52b788"/>
        <polygon points="20,80 105,120 105,130 20,90" fill="#40916c"/>
        <polygon points="190,80 105,120 105,130 190,90" fill="#2d6a4f"/>
        <!-- Cozy Wooden Cabin -->
        <polygon points="75,55 110,72 75,89 40,72" fill="#f59e0b"/>
        <polygon points="40,72 75,89 75,112 40,95" fill="#d97706"/>
        <polygon points="110,72 75,89 75,112 110,95" fill="#b45309"/>
        <!-- Window -->
        <polygon points="86,87 100,80 100,95 86,102" fill="#fef08a"/>
        <!-- Voxel Tree -->
        <rect x="135" y="42" width="12" height="36" fill="#7c4d2b"/>
        <polygon points="141,10 168,24 141,38 114,24" fill="#70e000"/>
        <polygon points="114,24 141,38 141,54 114,40" fill="#38b000"/>
        <polygon points="168,24 141,38 141,54 168,40" fill="#2b8a00"/>
        <!-- Flower -->
        <circle cx="52" cy="96" r="5" fill="#f43f5e"/>
        <circle cx="52" cy="96" r="2" fill="#fde047"/>
      </g>
    </svg>
  `}const Ml={blockwood:{bg:"linear-gradient(135deg, #dcfce7 0%, #bae6fd 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <polygon points="90,26 144,53 90,80 36,53" fill="#70e000"/>
        <polygon points="36,53 90,80 90,118 36,91" fill="#9c6b43"/>
        <polygon points="144,53 90,80 90,118 144,91" fill="#78502f"/>
        <polygon points="36,53 90,80 90,91 36,64" fill="#52b788"/>
        <polygon points="144,53 90,80 90,91 144,64" fill="#40916c"/>
        <polygon points="114,14 138,26 114,38 90,26" fill="#fbbf24"/>
        <polygon points="90,26 114,38 114,52 90,40" fill="#d97706"/>
        <polygon points="138,26 114,38 114,52 138,40" fill="#b45309"/>
      </svg>`},"velocity-rush":{bg:"linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #06b6d4 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <ellipse cx="90" cy="112" rx="68" ry="12" fill="#020617" opacity="0.45"/>
        <path d="M22 96 L158 96" stroke="#38bdf8" stroke-width="3" stroke-dasharray="8 6" opacity="0.8"/>
        <!-- Original Sleek Fictional Sports Silhouette -->
        <path d="M28 84 L44 68 L74 56 L116 56 L142 70 L154 78 L150 92 L28 92 Z" fill="#ef4444"/>
        <path d="M62 62 L112 62 L126 74 L56 74 Z" fill="#bae6fd"/>
        <path d="M26 70 L38 64 L36 78 Z" fill="#f59e0b"/>
        <rect x="34" y="80" width="108" height="4" rx="2" fill="#ffffff" opacity="0.85"/>
        <circle cx="54" cy="92" r="14" fill="#0f172a"/>
        <circle cx="54" cy="92" r="7" fill="#cbd5e1"/>
        <circle cx="128" cy="92" r="14" fill="#0f172a"/>
        <circle cx="128" cy="92" r="7" fill="#cbd5e1"/>
        <ellipse cx="148" cy="80" rx="5" ry="3" fill="#fef08a"/>
      </svg>`},"puzzle-workshop":{bg:"linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <circle cx="72" cy="72" r="32" fill="#f59e0b"/>
        <circle cx="72" cy="72" r="14" fill="#fef3c7"/>
        <rect x="66" y="30" width="12" height="14" rx="3" fill="#d97706"/>
        <rect x="66" y="100" width="12" height="14" rx="3" fill="#d97706"/>
        <rect x="30" y="66" width="14" height="12" rx="3" fill="#d97706"/>
        <rect x="100" y="66" width="14" height="12" rx="3" fill="#d97706"/>
        <circle cx="122" cy="56" r="22" fill="#0ea5e9"/>
        <circle cx="122" cy="56" r="9" fill="#e0f2fe"/>
        <rect x="106" y="88" width="42" height="26" rx="8" fill="#10b981"/>
      </svg>`},"sky-rally":{bg:"linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <ellipse cx="90" cy="108" rx="64" ry="14" fill="#ffffff" opacity="0.8"/>
        <path d="M40 82 L90 48 L145 78 L90 92 Z" fill="#0ea5e9"/>
        <path d="M62 74 L92 52 L114 70 Z" fill="#38bdf8"/>
        <polygon points="88,48 94,30 112,48" fill="#f43f5e"/>
        <circle cx="48" cy="40" r="14" fill="#fde047"/>
      </svg>`},"logic-lab":{bg:"linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <rect x="46" y="34" width="88" height="72" rx="18" fill="#ec4899"/>
        <rect x="58" y="46" width="64" height="32" rx="10" fill="#fdf2f8"/>
        <circle cx="76" cy="62" r="6" fill="#0ea5e9"/>
        <circle cx="104" cy="62" r="6" fill="#0ea5e9"/>
        <rect x="74" y="88" width="32" height="8" rx="4" fill="#fbcfe8"/>
        <line x1="90" y1="20" x2="90" y2="34" stroke="#db2777" stroke-width="6"/>
        <circle cx="90" cy="18" r="7" fill="#fbbf24"/>
      </svg>`},"island-adventure":{bg:"linear-gradient(135deg, #ccfbf1 0%, #99f6e4 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <rect x="20" y="92" width="140" height="28" rx="12" fill="#06b6d4"/>
        <ellipse cx="90" cy="94" rx="48" ry="16" fill="#fde68a"/>
        <path d="M88 86 Q86 52 102 42" stroke="#92400e" stroke-width="8" fill="none" stroke-linecap="round"/>
        <ellipse cx="114" cy="44" rx="18" ry="7" fill="#10b981"/>
        <ellipse cx="90" cy="40" rx="18" ry="7" fill="#059669"/>
        <circle cx="46" cy="44" r="14" fill="#fbbf24"/>
      </svg>`},"mini-sports-arena":{bg:"linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <ellipse cx="90" cy="96" rx="58" ry="22" fill="#22c55e"/>
        <circle cx="72" cy="70" r="22" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
        <polygon points="72,58 80,65 77,75 67,75 64,65" fill="#1e293b"/>
        <circle cx="122" cy="60" r="18" fill="#ef4444"/>
        <circle cx="122" cy="60" r="10" fill="#ffffff"/>
        <circle cx="122" cy="60" r="4" fill="#ef4444"/>
      </svg>`},"palace-runner":{bg:"linear-gradient(135deg, #431407 0%, #9a3412 45%, #1e3a5f 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <rect x="20" y="28" width="140" height="92" rx="8" fill="#78350f"/>
        <rect x="32" y="40" width="28" height="40" rx="4" fill="#0c4a6e"/>
        <rect x="76" y="40" width="28" height="40" rx="4" fill="#0c4a6e"/>
        <rect x="120" y="40" width="28" height="40" rx="4" fill="#0c4a6e"/>
        <rect x="58" y="78" width="64" height="42" fill="#92400e"/>
        <path d="M78 118 L78 88 L102 88 L102 118" fill="#1c1917"/>
        <circle cx="48" cy="24" r="8" fill="#fde68a" opacity="0.85"/>
        <path d="M118 100 L124 78 L130 100 L138 92 L132 110 L124 104 L116 110 L110 92 Z" fill="#f8fafc"/>
        <rect x="126" y="86" width="3" height="22" fill="#94a3b8"/>
      </svg>`}};function wl(i){return Ml[i]||Ml.blockwood}function _t(i){return String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function lh(i){if(!i)return"Recently";const t=new Date(i);if(Number.isNaN(t.getTime()))return"Recently";const e=Math.max(0,Math.floor((Date.now()-t.getTime())/1e3));return e<60?"Just now":e<3600?`${Math.floor(e/60)}m ago`:e<86400?`${Math.floor(e/3600)}h ago`:t.toLocaleDateString(void 0,{month:"short",day:"numeric"})}let or=null;function Ce(i,t=3200){let e=document.getElementById("global-toast");e||(e=document.createElement("div"),e.id="global-toast",e.className="toast-banner",document.body.appendChild(e)),e.textContent=i,e.style.display="block",or&&clearTimeout(or),or=setTimeout(()=>{e.style.display="none"},t)}function zo({title:i,bodyHtml:t,onMount:e}){zn();const n=document.createElement("div");n.id="global-modal",n.className="modal-backdrop",n.innerHTML=`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-header">
        <h3 class="modal-title">${_t(i)}</h3>
        <button class="close-btn" id="modal-close-btn" aria-label="Close">×</button>
      </div>
      <div class="modal-body">${t}</div>
    </div>
  `,document.body.appendChild(n),n.querySelector("#modal-close-btn").addEventListener("click",zn),n.addEventListener("click",s=>{s.target===n&&zn()}),typeof e=="function"&&e(n)}function zn(){const i=document.getElementById("global-modal");i&&i.remove()}function Sl({activeNav:i="home",health:t=null,user:e=null,onNavigate:n,onLogout:s}){var c;const o=(t==null?void 0:t.status)==="ok",r=(t==null?void 0:t.network_url)||`http://${window.location.host}`,a=(e==null?void 0:e.name)||(e==null?void 0:e.username)||"",l=document.createElement("header");return l.className="site-header",l.innerHTML=`
    <div class="container header-inner">
      <div class="brand-logo" id="brand-home-link" role="button" tabindex="0">
        <div class="brand-badge">${ah()}</div>
        <div>
          <div class="brand-title">Blockwood Game Center</div>
          <div class="brand-sub">Home Network Kids Arcade</div>
        </div>
      </div>

      <nav class="nav-links" aria-label="Main navigation">
        <button class="nav-link ${i==="home"?"active":""}" data-nav="home">Home</button>
        <button class="nav-link ${i==="games"?"active":""}" data-nav="games">Games</button>
        <button class="nav-link ${i==="about"?"active":""}" data-nav="about">About</button>
      </nav>

      <div class="header-actions">
        ${a?`<span class="user-pill" title="@${_t((e==null?void 0:e.username)||"")}">Hi, ${_t(a)}</span>
               <button class="btn btn-secondary btn-sm" id="logout-btn" type="button">Log out</button>`:""}
        <button class="server-pill" id="server-status-btn" title="Local server status">
          <span class="server-dot ${o?"":"offline"}"></span>
          <span>${o?"Local Server Online":"Connecting..."}</span>
        </button>
      </div>
    </div>
  `,(c=l.querySelector("#logout-btn"))==null||c.addEventListener("click",()=>s==null?void 0:s()),l.querySelector("#brand-home-link").addEventListener("click",()=>n("/")),l.querySelectorAll("[data-nav]").forEach(h=>{h.addEventListener("click",()=>{const u=h.dataset.nav;u==="home"?n("/"):u==="games"?(n("/"),setTimeout(()=>{var d;(d=document.getElementById("games-catalog"))==null||d.scrollIntoView({behavior:"smooth"})},40)):u==="about"&&(n("/"),setTimeout(()=>{var d;(d=document.getElementById("about-section"))==null||d.scrollIntoView({behavior:"smooth"})},40))})}),l.querySelector("#server-status-btn").addEventListener("click",()=>{zo({title:"Local Home Server Status",bodyHtml:`
        <p style="margin-top:0;color:var(--ink-secondary);line-height:1.55;">
          Blockwood Game Center is running privately on your home network. Sign in with a local account — no internet required.
        </p>
        <div style="background:#f1f5f9;padding:14px;border-radius:14px;margin:14px 0;">
          <div style="font-size:0.82rem;font-weight:800;color:var(--ink-muted);margin-bottom:4px;">SHARE ON HOME WI-FI</div>
          <code style="font-size:1.05rem;font-weight:800;color:#0f172a;">${_t(r)}</code>
        </div>
        <p style="font-size:0.88rem;color:var(--ink-secondary);margin-bottom:0;">
          <strong>Note:</strong> Anyone on your home Wi-Fi using this address can view and edit the saved worlds on this server.
        </p>
      `})}),l}function fd({gamesCatalog:i,worlds:t,health:e,onNavigate:n}){var h,u,d,p;const s=document.createElement("main"),o=(i==null?void 0:i.games)||[],r=o.find(m=>m.featured)||o[0],a=(t||[]).slice(0,4);s.innerHTML=`
    <section class="hero-section">
      <div class="container">
        <div class="hero-card">
          <div>
            <div class="hero-chip-row">
              <span class="hero-chip">100% Local Home Server</span>
              <span class="hero-chip">Ages 8–12 Friendly</span>
              <span class="hero-chip">No Accounts • No Ads</span>
            </div>
            <h1 class="hero-title">Welcome to Blockwood Game Center!</h1>
            <p class="hero-subtitle">
              Explore new worlds, build amazing creations, and have fun! Every world saves safely right here on your family computer.
            </p>
            <div class="hero-actions">
              <button class="btn btn-amber" id="hero-play-blockwood">Play Blockwood Now</button>
              <button class="btn btn-secondary" id="hero-browse-games">Browse All Games</button>
            </div>
          </div>
          <div class="hero-art">${ud()}</div>
        </div>
      </div>
    </section>

    ${a.length>0?`
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Recently Played Worlds</h2>
            <p class="section-sub">Jump right back into your latest creations</p>
          </div>
          <button class="btn btn-secondary btn-sm" id="manage-all-worlds-btn">Manage All Worlds</button>
        </div>
        <div class="worlds-grid" id="recent-worlds-grid"></div>
      </div>
    </section>`:""}

    ${r?`
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Featured Adventure</h2>
            <p class="section-sub">Our flagship 3D voxel building and exploration sandbox</p>
          </div>
        </div>
        <div class="featured-card">
          <div class="featured-art">${wl(r.illustration_key).svg}</div>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <span class="pill pill-green">Playable Today</span>
              <span class="pill pill-sky">${_t(r.category)}</span>
              <span class="pill pill-amber">Creative & Adventure</span>
            </div>
            <h3 style="margin:0 0 8px;font-size:1.75rem;font-weight:900;">${_t(r.name)}</h3>
            <p style="margin:0 0 18px;color:var(--ink-secondary);line-height:1.58;font-size:1.03rem;">
              ${_t(r.description)}
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <button class="btn btn-primary" id="featured-launch-btn">Open Worlds & Play</button>
            </div>
          </div>
        </div>
      </div>
    </section>`:""}

    <section class="section" id="games-catalog">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Games Catalog</h2>
            <p class="section-sub">All ${o.length} adventures planned for Blockwood Game Center</p>
          </div>
        </div>
        <div class="games-grid" id="games-grid"></div>
      </div>
    </section>

    <section class="section" id="about-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">About Blockwood Game Center</h2>
            <p class="section-sub">Built for safe, creative play on your home network</p>
          </div>
        </div>
        <div class="about-grid">
          <div class="info-box">
            <h3>Private Home Network</h3>
            <p>Everything loads directly from this computer (${_t((e==null?void 0:e.network_url)||window.location.origin)}). Once running, no internet connection is needed.</p>
          </div>
          <div class="info-box">
            <h3>Designed for Kids 8–12</h3>
            <p>Simple home-network login, no public chat, no ads, and no scary monsters—just peaceful exploration, building, crafting, and friendly wildlife.</p>
          </div>
          <div class="info-box">
            <h3>Safe Local Saves</h3>
            <p>Worlds save automatically to the Python server so you can switch computers on your home Wi-Fi without losing progress.</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div><strong>Blockwood Game Center</strong> • Local LAN Edition</div>
        <div>Running locally • Home accounts only • No external tracking</div>
      </div>
    </footer>
  `,(h=s.querySelector("#hero-play-blockwood"))==null||h.addEventListener("click",()=>{n("/games/blockwood")}),(u=s.querySelector("#hero-browse-games"))==null||u.addEventListener("click",()=>{var m;(m=s.querySelector("#games-catalog"))==null||m.scrollIntoView({behavior:"smooth"})}),(d=s.querySelector("#featured-launch-btn"))==null||d.addEventListener("click",()=>{n("/games/blockwood")}),(p=s.querySelector("#manage-all-worlds-btn"))==null||p.addEventListener("click",()=>{n("/games/blockwood")});const l=s.querySelector("#recent-worlds-grid");if(l)for(const m of a){const v=document.createElement("article");v.className="world-card",v.innerHTML=`
        <div class="world-card-top">
          <h3 class="world-card-name">${_t(m.name)}</h3>
          <span class="pill ${m.game_mode==="creative"?"pill-green":"pill-amber"}">
            ${m.game_mode==="creative"?"Creative":"Adventure"}
          </span>
        </div>
        <div class="world-meta">
          <span>Biome: ${_t(m.biome_preference)}</span>
          <span>•</span>
          <span>Saved ${_t(lh(m.updated_at))}</span>
        </div>
        <div class="world-actions">
          <button class="btn btn-primary btn-sm" data-play-world="${_t(m.world_id)}">Continue Playing</button>
        </div>
      `,v.querySelector("[data-play-world]").addEventListener("click",()=>{n(`/games/blockwood/play/${encodeURIComponent(m.world_id)}`)}),l.appendChild(v)}const c=s.querySelector("#games-grid");for(const m of o){const v=wl(m.illustration_key),g=m.status==="playable",f=document.createElement("article");f.className=`game-card ${g?"playable":""}`,f.innerHTML=`
      <div class="game-card-art" style="background:${v.bg};">
        <span class="pill ${g?"pill-green":"pill-slate"} game-card-badge">
          ${g?"Playable":"Coming Soon"}
        </span>
        ${v.svg}
      </div>
      <div class="game-card-body">
        <span class="pill pill-sky" style="align-self:flex-start;">${_t(m.category)}</span>
        <h3 class="game-card-title">${_t(m.name)}</h3>
        <p class="game-card-desc">${_t(m.tagline)}</p>
        <div class="game-card-footer">
          <span style="font-size:0.82rem;font-weight:800;color:var(--ink-muted);">Ages ${_t(m.age_range)}</span>
          <button class="btn ${g?"btn-primary":"btn-secondary"} btn-sm" data-game-action>
            ${g?"Play":"Preview"}
          </button>
        </div>
      </div>
    `,f.querySelector("[data-game-action]").addEventListener("click",()=>{g?n(m.route):zo({title:m.name,bodyHtml:`
            <div style="border-radius:16px;padding:14px;background:${v.bg};display:grid;place-items:center;margin-bottom:14px;">
              <div style="width:150px;">${v.svg}</div>
            </div>
            <span class="pill pill-amber" style="margin-bottom:10px;">Coming Soon to Blockwood Game Center</span>
            <p style="color:var(--ink-secondary);line-height:1.55;margin:10px 0 18px;">
              ${_t(m.description)}
            </p>
            <div style="display:flex;justify-content:flex-end;gap:10px;">
              <button class="btn btn-primary btn-sm" id="preview-play-bw">Play Blockwood Instead</button>
              <button class="btn btn-secondary btn-sm" id="preview-close">Close</button>
            </div>
          `,onMount:y=>{y.querySelector("#preview-close").addEventListener("click",zn),y.querySelector("#preview-play-bw").addEventListener("click",()=>{zn(),n("/games/blockwood")})}})}),c.appendChild(f)}return s}function pd({onAuthenticated:i}){const t=document.createElement("div");t.className="auth-page",t.innerHTML=`
    <div class="auth-shell">
      <div class="auth-brand">
        <div class="brand-badge">${ah()}</div>
        <h1>Blockwood Game Center</h1>
        <p>Sign in on your home network to play. Passwords are up to 8 characters.</p>
      </div>

      <div class="auth-card">
        <div class="auth-tabs" role="tablist" aria-label="Account">
          <button
            type="button"
            class="auth-tab active"
            role="tab"
            id="tab-login"
            data-tab="login"
            aria-selected="true"
            aria-controls="panel-login"
          >Login</button>
          <button
            type="button"
            class="auth-tab"
            role="tab"
            id="tab-register"
            data-tab="register"
            aria-selected="false"
            aria-controls="panel-register"
          >Register</button>
        </div>

        <p class="auth-error" data-error hidden></p>

        <div
          class="auth-panel active"
          role="tabpanel"
          id="panel-login"
          data-panel="login"
          aria-labelledby="tab-login"
        >
          <h2 class="auth-panel-title">Welcome back</h2>
          <p class="auth-panel-sub">Use your username and password to enter the Game Center.</p>
          <form class="auth-form" data-form="login">
            <label class="auth-label">Username
              <input class="auth-input" name="username" autocomplete="username" maxlength="24" required />
            </label>
            <label class="auth-label">Password
              <input class="auth-input" name="password" type="password" autocomplete="current-password" maxlength="8" required />
            </label>
            <button class="btn btn-primary auth-submit" type="submit">Login</button>
          </form>
        </div>

        <div
          class="auth-panel"
          role="tabpanel"
          id="panel-register"
          data-panel="register"
          aria-labelledby="tab-register"
          hidden
        >
          <h2 class="auth-panel-title">Create an account</h2>
          <p class="auth-panel-sub">Pick a unique username. Password can be up to 8 characters.</p>
          <form class="auth-form" data-form="register">
            <label class="auth-label">Name
              <input class="auth-input" name="name" autocomplete="name" maxlength="40" required />
            </label>
            <label class="auth-label">Username <span class="auth-hint">(must be unique)</span>
              <input class="auth-input" name="username" autocomplete="username" maxlength="24" required />
            </label>
            <label class="auth-label">Password <span class="auth-hint">(max 8 characters)</span>
              <input class="auth-input" name="password" type="password" autocomplete="new-password" maxlength="8" required />
            </label>
            <button class="btn btn-sky auth-submit" type="submit">Register</button>
          </form>
        </div>
      </div>
    </div>
  `;const e=t.querySelector("[data-error]"),n=t.querySelector('[data-form="login"]'),s=t.querySelector('[data-form="register"]'),o=t.querySelector('[data-panel="login"]'),r=t.querySelector('[data-panel="register"]');function a(h){e.hidden=!h,e.textContent=h||""}function l(h){const u=h==="login";t.querySelectorAll(".auth-tab").forEach(d=>{const p=d.dataset.tab===h;d.classList.toggle("active",p),d.setAttribute("aria-selected",p?"true":"false")}),o.hidden=!u,r.hidden=u,o.classList.toggle("active",u),r.classList.toggle("active",!u),a("")}t.querySelectorAll(".auth-tab").forEach(h=>{h.addEventListener("click",()=>l(h.dataset.tab))});async function c(h,u){a("");const d=new FormData(u),p=String(d.get("username")||"").trim(),m=String(d.get("password")||"").trim(),v=String(d.get("name")||"").trim();if(!p||!m){a("Enter a username and password.");return}if(m.length>8){a("Password can be at most 8 characters.");return}if(h==="register"&&!v){a("Please enter your name.");return}const g=u.querySelector(".auth-submit");g.disabled=!0;try{const f=h==="register"?await ee.register({name:v,username:p,password:m}):await ee.login({username:p,password:m});hd({token:f.token,user:f.user}),i(f.user)}catch(f){a(_t(f.message||"Could not sign in."))}finally{g.disabled=!1}}return n.addEventListener("submit",h=>{h.preventDefault(),c("login",n)}),s.addEventListener("submit",h=>{h.preventDefault(),c("register",s)}),t}function rr(){return Math.floor(Math.random()*99999999)+1e3}function md({initialWorlds:i=[],onNavigate:t}){const e=document.createElement("main");let n=[...i];e.innerHTML=`
    <div class="container" style="padding-top:26px;padding-bottom:44px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:22px;">
        <div>
          <button class="btn btn-secondary btn-sm" id="back-home-btn" style="margin-bottom:10px;">← Back to Game Center</button>
          <h1 class="section-title" style="font-size:2rem;">Blockwood — Build & Explore</h1>
          <p class="section-sub">Create a new 3D voxel world or continue a saved adventure stored on your local server.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <label class="btn btn-secondary" style="cursor:pointer;">
            Import World (.json)
            <input type="file" id="import-world-input" accept=".json,application/json" hidden />
          </label>
        </div>
      </div>

      <section class="panel-card" style="margin-bottom:26px;">
        <h2 style="margin:0 0 16px;font-size:1.3rem;font-weight:900;">Create a New World</h2>
        <form id="create-world-form">
          <div class="form-grid">
            <div class="field">
              <label for="cw-name">World Name</label>
              <input id="cw-name" type="text" maxlength="60" placeholder="e.g. Treehouse Valley" required value="My Blockwood World" />
            </div>
            <div class="field">
              <label for="cw-seed">World Seed</label>
              <div class="input-row">
                <input id="cw-seed" type="number" min="1" max="2147483647" value="${rr()}" required />
                <button type="button" class="btn btn-secondary btn-sm" id="cw-rand-seed" title="Generate Random Seed">🎲</button>
              </div>
            </div>
            <div class="field">
              <label for="cw-mode">Game Mode</label>
              <select id="cw-mode">
                <option value="creative">Creative Mode (Unlimited Blocks)</option>
                <option value="adventure">Adventure Mode (Gather & Craft)</option>
              </select>
            </div>
            <div class="field">
              <label for="cw-biome">Biome Preference</label>
              <select id="cw-biome">
                <option value="balanced">Balanced (All Biomes)</option>
                <option value="meadow">Sunny Meadow</option>
                <option value="forest">Deep Forest</option>
                <option value="desert">Golden Desert</option>
                <option value="snowy">Snowy Peaks</option>
                <option value="islands">Ocean Islands</option>
              </select>
            </div>
            <div class="field">
              <label for="cw-size">World Size</label>
              <select id="cw-size">
                <option value="cozy">Cozy (Fast & Intimate)</option>
                <option value="standard" selected>Standard</option>
                <option value="vast">Vast Explorer</option>
              </select>
            </div>
            <div class="field">
              <label for="cw-render">Render Distance (<span id="cw-render-val">4</span> chunks)</label>
              <input id="cw-render" type="range" min="2" max="6" value="4" />
            </div>
          </div>
          <div style="margin-top:18px;display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary" id="cw-submit-btn">Create & Launch World</button>
          </div>
        </form>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">Saved Worlds (<span id="worlds-count">${n.length}</span>)</h2>
            <p class="section-sub">Saved safely in your local server's data folder</p>
          </div>
          <button class="btn btn-secondary btn-sm" id="refresh-worlds-btn">↻ Refresh</button>
        </div>
        <div class="worlds-grid" id="lobby-worlds-grid"></div>
      </section>
    </div>
  `,e.querySelector("#back-home-btn").addEventListener("click",()=>t("/")),e.querySelector("#cw-rand-seed").addEventListener("click",()=>{e.querySelector("#cw-seed").value=String(rr())});const s=e.querySelector("#cw-render"),o=e.querySelector("#cw-render-val");s.addEventListener("input",()=>{o.textContent=s.value});async function r(){try{n=await ee.listWorlds(),a()}catch(l){Ce(l.message||"Could not refresh worlds")}}function a(){const l=e.querySelector("#lobby-worlds-grid");if(e.querySelector("#worlds-count").textContent=String(n.length),l.innerHTML="",n.length===0){l.innerHTML=`
        <div class="panel-card" style="grid-column:1 / -1;text-align:center;padding:38px 20px;">
          <h3 style="margin:0 0 8px;">No worlds yet!</h3>
          <p style="margin:0;color:var(--ink-secondary);">Use the "Create a New World" box above to start building your first Blockwood adventure.</p>
        </div>
      `;return}for(const c of n){const h=document.createElement("article");h.className="world-card",h.innerHTML=`
        <div class="world-card-top">
          <h3 class="world-card-name">${_t(c.name)}</h3>
          <span class="pill ${c.game_mode==="creative"?"pill-green":"pill-amber"}">
            ${c.game_mode==="creative"?"Creative":"Adventure"}
          </span>
        </div>
        <div class="world-meta">
          <span>Seed: <code>${_t(c.seed)}</code></span>
          <span>•</span>
          <span>Biome: ${_t(c.biome_preference)}</span>
          <span>•</span>
          <span>Rev #${_t(c.revision)}</span>
        </div>
        <div style="font-size:0.84rem;color:var(--ink-muted);font-weight:700;">
          Last saved: ${_t(lh(c.updated_at))}
        </div>
        <div class="world-actions">
          <button class="btn btn-primary btn-sm" data-play>▶ Play</button>
          <button class="btn btn-secondary btn-sm" data-rename>Rename</button>
          <a class="btn btn-secondary btn-sm" href="${ee.exportWorldUrl(c.world_id)}" download>Export</a>
          <button class="btn btn-danger btn-sm" data-delete>Delete</button>
        </div>
      `,h.querySelector("[data-play]").addEventListener("click",()=>{t(`/games/blockwood/play/${encodeURIComponent(c.world_id)}`)}),h.querySelector("[data-rename]").addEventListener("click",()=>{zo({title:"Rename World",bodyHtml:`
            <form id="rename-world-form">
              <div class="field" style="margin-bottom:16px;">
                <label for="rw-input">New World Name</label>
                <input id="rw-input" type="text" maxlength="60" value="${_t(c.name)}" required />
              </div>
              <div style="display:flex;justify-content:flex-end;gap:10px;">
                <button type="button" class="btn btn-secondary btn-sm" id="rw-cancel">Cancel</button>
                <button type="submit" class="btn btn-primary btn-sm">Save Name</button>
              </div>
            </form>
          `,onMount:u=>{u.querySelector("#rw-cancel").addEventListener("click",zn),u.querySelector("#rename-world-form").addEventListener("submit",async d=>{d.preventDefault();const p=u.querySelector("#rw-input").value.trim();if(p)try{await ee.renameWorld(c.world_id,p),zn(),Ce(`Renamed to "${p}"`),await r()}catch(m){Ce(m.message||"Failed to rename world")}})}})}),h.querySelector("[data-delete]").addEventListener("click",()=>{zo({title:"Delete World?",bodyHtml:`
            <p style="margin-top:0;color:var(--ink-secondary);line-height:1.5;">
              Are you sure you want to permanently delete <strong>${_t(c.name)}</strong>? This cannot be undone!
            </p>
            <div style="display:flex;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-secondary btn-sm" id="del-cancel">Keep World</button>
              <button type="button" class="btn btn-danger btn-sm" id="del-confirm">Yes, Delete</button>
            </div>
          `,onMount:u=>{u.querySelector("#del-cancel").addEventListener("click",zn),u.querySelector("#del-confirm").addEventListener("click",async()=>{try{await ee.deleteWorld(c.world_id),zn(),Ce(`Deleted "${c.name}"`),await r()}catch(d){Ce(d.message||"Delete failed")}})}})}),l.appendChild(h)}}return e.querySelector("#refresh-worlds-btn").addEventListener("click",r),e.querySelector("#create-world-form").addEventListener("submit",async l=>{l.preventDefault();const c=e.querySelector("#cw-submit-btn");c.disabled=!0,c.textContent="Creating...";try{const h=await ee.createWorld({name:e.querySelector("#cw-name").value.trim(),seed:Number(e.querySelector("#cw-seed").value)||rr(),game_mode:e.querySelector("#cw-mode").value,biome_preference:e.querySelector("#cw-biome").value,world_size:e.querySelector("#cw-size").value,render_distance:Number(e.querySelector("#cw-render").value)});Ce(`Created "${h.name}"!`),t(`/games/blockwood/play/${encodeURIComponent(h.world_id)}`)}catch(h){Ce(h.message||"Could not create world"),c.disabled=!1,c.textContent="Create & Launch World"}}),e.querySelector("#import-world-input").addEventListener("change",async l=>{var h;const c=(h=l.target.files)==null?void 0:h[0];if(c)try{const u=await c.text(),d=JSON.parse(u),p=await ee.importWorld(d);Ce(`Imported "${p.name}"!`),await r()}catch(u){Ce(u.message||"Invalid world export file")}finally{l.target.value=""}}),a(),e}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $a="170",gd=0,El=1,vd=2,ch=1,hh=2,On=3,di=0,Fe=1,Xe=2,ci=0,is=1,Tl=2,Al=3,Cl=4,yd=5,Ci=100,xd=101,_d=102,bd=103,Md=104,wd=200,Sd=201,Ed=202,Td=203,Yr=204,Kr=205,Ad=206,Cd=207,Rd=208,Ld=209,Pd=210,kd=211,Id=212,Dd=213,Nd=214,jr=0,Zr=1,Jr=2,hs=3,Qr=4,ta=5,ea=6,na=7,qa=0,Ud=1,Fd=2,hi=0,Od=1,zd=2,Bd=3,dh=4,Gd=5,Hd=6,Vd=7,uh=300,ds=301,us=302,ia=303,sa=304,Yo=306,ze=1e3,ri=1001,oa=1002,He=1003,Wd=1004,js=1005,An=1006,ar=1007,Li=1008,Wn=1009,fh=1010,ph=1011,Bs=1012,Xa=1013,Pi=1014,Cn=1015,Gs=1016,Ya=1017,Ka=1018,fs=1020,mh=35902,gh=1021,vh=1022,_n=1023,yh=1024,xh=1025,ss=1026,ps=1027,ja=1028,Za=1029,_h=1030,Ja=1031,Qa=1033,ko=33776,Io=33777,Do=33778,No=33779,ra=35840,aa=35841,la=35842,ca=35843,ha=36196,da=37492,ua=37496,fa=37808,pa=37809,ma=37810,ga=37811,va=37812,ya=37813,xa=37814,_a=37815,ba=37816,Ma=37817,wa=37818,Sa=37819,Ea=37820,Ta=37821,Uo=36492,Aa=36494,Ca=36495,bh=36283,Ra=36284,La=36285,Pa=36286,$d=3200,qd=3201,tl=0,Xd=1,si="",_e="srgb",gs="srgb-linear",Ko="linear",he="srgb",zi=7680,Rl=519,Yd=512,Kd=513,jd=514,Mh=515,Zd=516,Jd=517,Qd=518,tu=519,Ll=35044,Pl="300 es",Bn=2e3,Bo=2001;class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fo=Math.PI/180,ka=180/Math.PI;function Hs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function eu(i,t){return(i%t+t)%t}function lr(i,t,e){return(1-e)*i+e*t}function Ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,o,r,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],v=s[0],g=s[3],f=s[6],y=s[1],_=s[4],x=s[7],T=s[2],S=s[5],w=s[8];return o[0]=r*v+a*y+l*T,o[3]=r*g+a*_+l*S,o[6]=r*f+a*x+l*w,o[1]=c*v+h*y+u*T,o[4]=c*g+h*_+u*S,o[7]=c*f+h*x+u*w,o[2]=d*v+p*y+m*T,o[5]=d*g+p*_+m*S,o[8]=d*f+p*x+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,p=c*o-r*l,m=e*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cr.makeScale(t,e)),this}rotate(t){return this.premultiply(cr.makeRotation(-t)),this}translate(t,e){return this.premultiply(cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const cr=new jt;function wh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){const i=Go("canvas");return i.style.display="block",i}const kl={};function Us(i){i in kl||(kl[i]=!0,console.warn(i))}function iu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function su(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ou(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?Ko:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Il=[.64,.33,.3,.6,.15,.06],Dl=[.2126,.7152,.0722],Nl=[.3127,.329],Ul=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[gs]:{primaries:Il,whitePoint:Nl,transfer:Ko,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:Dl,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:Il,whitePoint:Nl,transfer:he,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:Dl,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}});let Bi;class ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=Go("canvas")),Bi.width=t.width,Bi.height=t.height;const n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Go("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Hn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let au=0;class Sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(hr(s[r].image)):o.push(hr(s[r]))}else o=hr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ru.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lu=0;class Oe extends vs{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=ri,s=ri,o=An,r=Li,a=_n,l=Wn,c=Oe.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Hs(),this.name="",this.source=new Sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ze:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ze:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=uh;Oe.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(p+1)/2,T=(f+1)/2,S=(h+d)/4,w=(u+v)/4,A=(m+g)/4;return _>x&&_>T?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=S/n,o=w/n):x>T?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=S/s,o=A/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=w/o,s=A/o),this.set(n,s,o,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cu extends vs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Oe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends cu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Eh extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hu extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],p=o[r+1],m=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==m){let g=1-a;const f=l*d+c*p+h*m+u*v,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const T=Math.sqrt(_),S=Math.atan2(T,f*y);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}const x=a*y;if(l=l*g+d*x,c=c*g+p*x,h=h*g+m*x,u=u*g+v*x,g===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],d=o[r+1],p=o[r+2],m=o[r+3];return t[e]=a*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-a*p,t[e+2]=c*m+h*p+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),d=l(n/2),p=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dr.copy(this).projectOnVector(t),this.sub(dr)}reflect(t){return this.sub(dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dr=new B,Ol=new Vs;class Ui{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,fn):fn.fromBufferAttribute(o,r),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),Js.subVectors(this.max,Es),Gi.subVectors(t.a,Es),Hi.subVectors(t.b,Es),Vi.subVectors(t.c,Es),Kn.subVectors(Hi,Gi),jn.subVectors(Vi,Hi),mi.subVectors(Gi,Vi);let e=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-mi.z,mi.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,mi.z,0,-mi.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-mi.y,mi.x,0];return!ur(e,Gi,Hi,Vi,Js)||(e=[1,0,0,0,1,0,0,0,1],!ur(e,Gi,Hi,Vi,Js))?!1:(Qs.crossVectors(Kn,jn),e=[Qs.x,Qs.y,Qs.z],ur(e,Gi,Hi,Vi,Js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new B,new B,new B,new B,new B,new B,new B,new B],fn=new B,Zs=new Ui,Gi=new B,Hi=new B,Vi=new B,Kn=new B,jn=new B,mi=new B,Es=new B,Js=new B,Qs=new B,gi=new B;function ur(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){gi.fromArray(i,o);const a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const du=new Ui,Ts=new B,fr=new B;class Fi{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):du.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(fr)),this.expandByPoint(Ts.copy(t.center).sub(fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new B,pr=new B,to=new B,Zn=new B,mr=new B,eo=new B,gr=new B;class el{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pr.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(pr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(to),a=Zn.dot(this.direction),l=-Zn.dot(to),c=Zn.lengthSq(),h=Math.abs(1-r*r);let u,d,p,m;if(h>0)if(u=r*l-a,d=r*a-l,m=o*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,p=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pr).addScaledVector(to,d),p}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,o){mr.subVectors(e,t),eo.subVectors(n,t),gr.crossVectors(mr,eo);let r=this.direction.dot(gr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Zn.subVectors(this.origin,t);const l=a*this.direction.dot(eo.crossVectors(Zn,eo));if(l<0)return null;const c=a*this.direction.dot(mr.cross(Zn));if(c<0||l+c>r)return null;const h=-a*Zn.dot(gr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,s,o,r,a,l,c,h,u,d,p,m,v,g){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,u,d,p,m,v,g)}set(t,e,n,s,o,r,a,l,c,h,u,d,p,m,v,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),o=1/Wi.setFromMatrixColumn(t,1).length(),r=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,p=r*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=m+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d+v*a,e[4]=m*a-p,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=p*a-m,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d-v*a,e[4]=-r*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,p=r*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+p,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,p=r*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uu,t,fu)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Jn.crossVectors(n,Je),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Jn.crossVectors(n,Je)),Jn.normalize(),no.crossVectors(Je,Jn),s[0]=Jn.x,s[4]=no.x,s[8]=Je.x,s[1]=Jn.y,s[5]=no.y,s[9]=Je.y,s[2]=Jn.z,s[6]=no.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],v=n[6],g=n[10],f=n[14],y=n[3],_=n[7],x=n[11],T=n[15],S=s[0],w=s[4],A=s[8],M=s[12],b=s[1],L=s[5],O=s[9],z=s[13],P=s[2],U=s[6],k=s[10],N=s[14],D=s[3],I=s[7],F=s[11],H=s[15];return o[0]=r*S+a*b+l*P+c*D,o[4]=r*w+a*L+l*U+c*I,o[8]=r*A+a*O+l*k+c*F,o[12]=r*M+a*z+l*N+c*H,o[1]=h*S+u*b+d*P+p*D,o[5]=h*w+u*L+d*U+p*I,o[9]=h*A+u*O+d*k+p*F,o[13]=h*M+u*z+d*N+p*H,o[2]=m*S+v*b+g*P+f*D,o[6]=m*w+v*L+g*U+f*I,o[10]=m*A+v*O+g*k+f*F,o[14]=m*M+v*z+g*N+f*H,o[3]=y*S+_*b+x*P+T*D,o[7]=y*w+_*L+x*U+T*I,o[11]=y*A+_*O+x*k+T*F,o[15]=y*M+_*z+x*N+T*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],v=t[7],g=t[11],f=t[15];return m*(+o*l*u-s*c*u-o*a*d+n*c*d+s*a*p-n*l*p)+v*(+e*l*p-e*c*d+o*r*d-s*r*p+s*c*h-o*l*h)+g*(+e*c*u-e*a*p-o*r*u+n*r*p+o*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],v=t[13],g=t[14],f=t[15],y=u*g*c-v*d*c+v*l*p-a*g*p-u*l*f+a*d*f,_=m*d*c-h*g*c-m*l*p+r*g*p+h*l*f-r*d*f,x=h*v*c-m*u*c+m*a*p-r*v*p-h*a*f+r*u*f,T=m*u*l-h*v*l-m*a*d+r*v*d+h*a*g-r*u*g,S=e*y+n*_+s*x+o*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/S;return t[0]=y*w,t[1]=(v*d*o-u*g*o-v*s*p+n*g*p+u*s*f-n*d*f)*w,t[2]=(a*g*o-v*l*o+v*s*c-n*g*c-a*s*f+n*l*f)*w,t[3]=(u*l*o-a*d*o-u*s*c+n*d*c+a*s*p-n*l*p)*w,t[4]=_*w,t[5]=(h*g*o-m*d*o+m*s*p-e*g*p-h*s*f+e*d*f)*w,t[6]=(m*l*o-r*g*o-m*s*c+e*g*c+r*s*f-e*l*f)*w,t[7]=(r*d*o-h*l*o+h*s*c-e*d*c-r*s*p+e*l*p)*w,t[8]=x*w,t[9]=(m*u*o-h*v*o-m*n*p+e*v*p+h*n*f-e*u*f)*w,t[10]=(r*v*o-m*a*o+m*n*c-e*v*c-r*n*f+e*a*f)*w,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*p-e*a*p)*w,t[12]=T*w,t[13]=(h*v*s-m*u*s+m*n*d-e*v*d-h*n*g+e*u*g)*w,t[14]=(m*a*s-r*v*s-m*n*l+e*v*l+r*n*g-e*a*g)*w,t[15]=(r*u*s-h*a*s+h*n*l-e*u*l-r*n*d+e*a*d)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,p=o*h,m=o*u,v=r*h,g=r*u,f=a*u,y=l*c,_=l*h,x=l*u,T=n.x,S=n.y,w=n.z;return s[0]=(1-(v+f))*T,s[1]=(p+x)*T,s[2]=(m-_)*T,s[3]=0,s[4]=(p-x)*S,s[5]=(1-(d+f))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(m+_)*w,s[9]=(g-y)*w,s[10]=(1-(d+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Wi.set(s[0],s[1],s[2]).length();const r=Wi.set(s[4],s[5],s[6]).length(),a=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const c=1/o,h=1/r,u=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Bn){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,m;if(a===Bn)p=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===Bo)p=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Bn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*c,p=(n+s)*h;let m,v;if(a===Bn)m=(r+o)*u,v=-2*u;else if(a===Bo)m=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wi=new B,pn=new de,uu=new B(0,0,0),fu=new B(1,1,1),Jn=new B,no=new B,Je=new B,zl=new de,Bl=new Vs;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Th{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pu=0;const Gl=new B,$i=new Vs,Dn=new de,io=new B,As=new B,mu=new B,gu=new Vs,Hl=new B(1,0,0),Vl=new B(0,1,0),Wl=new B(0,0,1),$l={type:"added"},vu={type:"removed"},qi={type:"childadded",child:null},vr={type:"childremoved",child:null};class ye extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new B,e=new bn,n=new Vs,s=new B(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new jt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Vl,t)}rotateZ(t){return this.rotateOnAxis(Wl,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Vl,t)}translateZ(t){return this.translateOnAxis(Wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(As,io,this.up):Dn.lookAt(io,As,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Dn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($l),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vu),vr.child=t,this.dispatchEvent(vr),vr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($l),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new B(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new B,Nn=new B,yr=new B,Un=new B,Xi=new B,Yi=new B,ql=new B,xr=new B,_r=new B,br=new B,Mr=new we,wr=new we,Sr=new we;class rn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){mn.subVectors(s,e),Nn.subVectors(n,e),yr.subVectors(t,e);const r=mn.dot(mn),a=mn.dot(Nn),l=mn.dot(yr),c=Nn.dot(Nn),h=Nn.dot(yr),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,m=(r*h-a*l)*d;return o.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Un.x),l.addScaledVector(r,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Mr.setScalar(0),wr.setScalar(0),Sr.setScalar(0),Mr.fromBufferAttribute(t,e),wr.fromBufferAttribute(t,n),Sr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Mr,o.x),r.addScaledVector(wr,o.y),r.addScaledVector(Sr,o.z),r}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Nn.subVectors(t,e),mn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),mn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Xi.subVectors(s,n),Yi.subVectors(o,n),xr.subVectors(t,n);const l=Xi.dot(xr),c=Yi.dot(xr);if(l<=0&&c<=0)return e.copy(n);_r.subVectors(t,s);const h=Xi.dot(_r),u=Yi.dot(_r);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Xi,r);br.subVectors(t,o);const p=Xi.dot(br),m=Yi.dot(br);if(m>=0&&p<=m)return e.copy(o);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Yi,a);const g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return ql.subVectors(o,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(ql,a);const f=1/(g+v+d);return r=v*f,a=d*f,e.copy(n).addScaledVector(Xi,r).addScaledVector(Yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},so={h:0,s:0,l:0};function Er(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=eu(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Er(r,o,t+1/3),this.g=Er(r,o,t),this.b=Er(r,o,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=_e){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){const n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return ne.fromWorkingColorSpace(Ne.copy(this),t),Math.round(ke(Ne.r*255,0,255))*65536+Math.round(ke(Ne.g*255,0,255))*256+Math.round(ke(Ne.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,o=Ne.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=_e){ne.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(so);const n=lr(Qn.h,so.h,e),s=lr(Qn.s,so.s,e),o=lr(Qn.l,so.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Dt;Dt.NAMES=Ah;let yu=0;class fi extends vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Hs(),this.name="",this.blending=is,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=Kr,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Se extends fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new B,oo=new Tt;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),o=$e(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class Ch extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rh extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let xu=0;const sn=new de,Tr=new ye,Ki=new B,Qe=new Ui,Cs=new Ui,Pe=new B;class ve extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Rh:Ch)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new jt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Tr.lookAt(t),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Qe.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Qe.min,Cs.min),Qe.expandByPoint(Pe),Pe.addVectors(Qe.max,Cs.max),Qe.expandByPoint(Pe)):(Qe.expandByPoint(Cs.min),Qe.expandByPoint(Cs.max))}Qe.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Pe.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pe.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(t,c),Pe.add(Ki)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new B,l[A]=new B;const c=new B,h=new B,u=new B,d=new Tt,p=new Tt,m=new Tt,v=new B,g=new B;function f(A,M,b){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(o,A),p.fromBufferAttribute(o,M),m.fromBufferAttribute(o,b),h.sub(c),u.sub(c),p.sub(d),m.sub(d);const L=1/(p.x*m.y-m.x*p.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(L),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(L),a[A].add(v),a[M].add(v),a[b].add(v),l[A].add(g),l[M].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,M=y.length;A<M;++A){const b=y[A],L=b.start,O=b.count;for(let z=L,P=L+O;z<P;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const _=new B,x=new B,T=new B,S=new B;function w(A){T.fromBufferAttribute(s,A),S.copy(T);const M=a[A];_.copy(M),_.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(S,M);const L=x.dot(l[A])<0?-1:1;r.setXYZW(A,_.x,_.y,_.z,L)}for(let A=0,M=y.length;A<M;++A){const b=y[A],L=b.start,O=b.count;for(let z=L,P=L+O;z<P;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new B,o=new B,r=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new Ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xl=new de,vi=new el,ro=new Fi,Yl=new B,ao=new B,lo=new B,co=new B,Ar=new B,ho=new B,Kl=new B,uo=new B;class at extends ye{constructor(t=new ve,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ho.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Ar.fromBufferAttribute(u,t),r?ho.addScaledVector(Ar,h):ho.addScaledVector(Ar.sub(e),h))}e.add(ho)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(o),vi.copy(t.ray).recast(t.near),!(ro.containsPoint(vi.origin)===!1&&(vi.intersectSphere(ro,Yl)===null||vi.origin.distanceToSquared(Yl)>(t.far-t.near)**2))&&(Xl.copy(o).invert(),vi.copy(t.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const g=d[m],f=r[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,T=_;x<T;x+=3){const S=a.getX(x),w=a.getX(x+1),A=a.getX(x+2);s=fo(this,f,t,n,c,h,u,S,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=fo(this,r,t,n,c,h,u,y,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const g=d[m],f=r[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,T=_;x<T;x+=3){const S=x,w=x+1,A=x+2;s=fo(this,f,t,n,c,h,u,S,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const y=g,_=g+1,x=g+2;s=fo(this,r,t,n,c,h,u,y,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function _u(i,t,e,n,s,o,r,a){let l;if(t.side===Fe?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===di,a),l===null)return null;uo.copy(a),uo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,ao),i.getVertexPosition(l,lo),i.getVertexPosition(c,co);const h=_u(i,t,e,n,ao,lo,co,Kl);if(h){const u=new B;rn.getBarycoord(Kl,ao,lo,co,u),s&&(h.uv=rn.getInterpolatedAttribute(s,a,l,c,u,new Tt)),o&&(h.uv1=rn.getInterpolatedAttribute(o,a,l,c,u,new Tt)),r&&(h.normal=rn.getInterpolatedAttribute(r,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new B,materialIndex:0};rn.getNormal(ao,lo,co,d.normal),h.face=d,h.barycoord=u}return h}class It extends ve{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,p=0;m("z","y","x",-1,-1,n,e,t,r,o,0),m("z","y","x",1,-1,n,e,-t,r,o,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,o,4),m("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function m(v,g,f,y,_,x,T,S,w,A,M){const b=x/w,L=T/A,O=x/2,z=T/2,P=S/2,U=w+1,k=A+1;let N=0,D=0;const I=new B;for(let F=0;F<k;F++){const H=F*L-z;for(let Z=0;Z<U;Z++){const it=Z*b-O;I[v]=it*y,I[g]=H*_,I[f]=P,c.push(I.x,I.y,I.z),I[v]=0,I[g]=0,I[f]=S>0?1:-1,h.push(I.x,I.y,I.z),u.push(Z/w),u.push(1-F/A),N+=1}}for(let F=0;F<A;F++)for(let H=0;H<w;H++){const Z=d+H+U*F,it=d+H+U*(F+1),G=d+(H+1)+U*(F+1),Y=d+(H+1)+U*F;l.push(Z,it,Y),l.push(it,G,Y),D+=6}a.addGroup(p,D,M),p+=D,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=ms(i[e]);for(const s in n)t[s]=n[s]}return t}function bu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Mu={clone:ms,merge:Be};var wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ph extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new B,jl=new Tt,Zl=new Tt;class qe extends Ph{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,jl,Zl),e.subVectors(Zl,jl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Zi=1;class Eu extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(ji,Zi,t,e);s.layers=this.layers,this.add(s);const o=new qe(ji,Zi,t,e);o.layers=this.layers,this.add(o);const r=new qe(ji,Zi,t,e);r.layers=this.layers,this.add(r);const a=new qe(ji,Zi,t,e);a.layers=this.layers,this.add(a);const l=new qe(ji,Zi,t,e);l.layers=this.layers,this.add(l);const c=new qe(ji,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class kh extends Oe{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tu extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new It(5,5,5),o=new ui({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:ci});o.uniforms.tEquirect.value=e;const r=new at(s,o),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=An),new Eu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Cr=new B,Au=new B,Cu=new jt;class Si{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Cr.subVectors(n,e).cross(Au.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Cr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cu.getNormalMatrix(t),s=this.coplanarPoint(Cr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Fi,po=new B;class nl{constructor(t=new Si,e=new Si,n=new Si,s=new Si,o=new Si,r=new Si){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],v=s[10],g=s[11],f=s[12],y=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-o,d-c,g-p,x-f).normalize(),n[1].setComponents(l+o,d+c,g+p,x+f).normalize(),n[2].setComponents(l+r,d+h,g+m,x+y).normalize(),n[3].setComponents(l-r,d-h,g-m,x-y).normalize(),n[4].setComponents(l-a,d-u,g-v,x-_).normalize(),e===Bn)n[5].setComponents(l+a,d+u,g+v,x+_).normalize();else if(e===Bo)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ih(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Ru(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){const m=u[d],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class Mn extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],m=[],v=[],g=[];for(let f=0;f<h;f++){const y=f*d-r;for(let _=0;_<c;_++){const x=_*u-o;m.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const _=y+c*f,x=y+c*(f+1),T=y+1+c*(f+1),S=y+1+c*f;p.push(_,x,S),p.push(x,T,S)}this.setIndex(p),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,tf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ef=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,af="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ep=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Op=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$p=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Kp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,em=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,im=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,am=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Lu,alphahash_pars_fragment:Pu,alphamap_fragment:ku,alphamap_pars_fragment:Iu,alphatest_fragment:Du,alphatest_pars_fragment:Nu,aomap_fragment:Uu,aomap_pars_fragment:Fu,batching_pars_vertex:Ou,batching_vertex:zu,begin_vertex:Bu,beginnormal_vertex:Gu,bsdfs:Hu,iridescence_fragment:Vu,bumpmap_pars_fragment:Wu,clipping_planes_fragment:$u,clipping_planes_pars_fragment:qu,clipping_planes_pars_vertex:Xu,clipping_planes_vertex:Yu,color_fragment:Ku,color_pars_fragment:ju,color_pars_vertex:Zu,color_vertex:Ju,common:Qu,cube_uv_reflection_fragment:tf,defaultnormal_vertex:ef,displacementmap_pars_vertex:nf,displacementmap_vertex:sf,emissivemap_fragment:of,emissivemap_pars_fragment:rf,colorspace_fragment:af,colorspace_pars_fragment:lf,envmap_fragment:cf,envmap_common_pars_fragment:hf,envmap_pars_fragment:df,envmap_pars_vertex:uf,envmap_physical_pars_fragment:wf,envmap_vertex:ff,fog_vertex:pf,fog_pars_vertex:mf,fog_fragment:gf,fog_pars_fragment:vf,gradientmap_pars_fragment:yf,lightmap_pars_fragment:xf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:bf,lights_pars_begin:Mf,lights_toon_fragment:Sf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Tf,lights_phong_pars_fragment:Af,lights_physical_fragment:Cf,lights_physical_pars_fragment:Rf,lights_fragment_begin:Lf,lights_fragment_maps:Pf,lights_fragment_end:kf,logdepthbuf_fragment:If,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Uf,map_fragment:Ff,map_pars_fragment:Of,map_particle_fragment:zf,map_particle_pars_fragment:Bf,metalnessmap_fragment:Gf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Vf,morphcolor_vertex:Wf,morphnormal_vertex:$f,morphtarget_pars_vertex:qf,morphtarget_vertex:Xf,normal_fragment_begin:Yf,normal_fragment_maps:Kf,normal_pars_fragment:jf,normal_pars_vertex:Zf,normal_vertex:Jf,normalmap_pars_fragment:Qf,clearcoat_normal_fragment_begin:tp,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:np,iridescence_pars_fragment:ip,opaque_fragment:sp,packing:op,premultiplied_alpha_fragment:rp,project_vertex:ap,dithering_fragment:lp,dithering_pars_fragment:cp,roughnessmap_fragment:hp,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:fp,shadowmap_vertex:pp,shadowmask_pars_fragment:mp,skinbase_vertex:gp,skinning_pars_vertex:vp,skinning_vertex:yp,skinnormal_vertex:xp,specularmap_fragment:_p,specularmap_pars_fragment:bp,tonemapping_fragment:Mp,tonemapping_pars_fragment:wp,transmission_fragment:Sp,transmission_pars_fragment:Ep,uv_pars_fragment:Tp,uv_pars_vertex:Ap,uv_vertex:Cp,worldpos_vertex:Rp,background_vert:Lp,background_frag:Pp,backgroundCube_vert:kp,backgroundCube_frag:Ip,cube_vert:Dp,cube_frag:Np,depth_vert:Up,depth_frag:Fp,distanceRGBA_vert:Op,distanceRGBA_frag:zp,equirect_vert:Bp,equirect_frag:Gp,linedashed_vert:Hp,linedashed_frag:Vp,meshbasic_vert:Wp,meshbasic_frag:$p,meshlambert_vert:qp,meshlambert_frag:Xp,meshmatcap_vert:Yp,meshmatcap_frag:Kp,meshnormal_vert:jp,meshnormal_frag:Zp,meshphong_vert:Jp,meshphong_frag:Qp,meshphysical_vert:tm,meshphysical_frag:em,meshtoon_vert:nm,meshtoon_frag:im,points_vert:sm,points_frag:om,shadow_vert:rm,shadow_frag:am,sprite_vert:lm,sprite_frag:cm},xt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Tn={basic:{uniforms:Be([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Be([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Be([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Be([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Be([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Be([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Be([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Be([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Be([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Be([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Be([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Be([xt.common,xt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Be([xt.lights,xt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Tn.physical={uniforms:Be([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const mo={r:0,b:0,g:0},xi=new bn,hm=new de;function dm(i,t,e,n,s,o,r){const a=new Dt(0);let l=o===!0?0:1,c,h,u=null,d=0,p=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const x=m(y);x===null?f(a,l):x&&x.isColor&&(f(x,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){const x=m(_);x&&(x.isCubeTexture||x.mapping===Yo)?(h===void 0&&(h=new at(new It(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ms(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xi.copy(_.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(xi)),h.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new at(new Mn(2,2),new ui({name:"BackgroundMaterial",uniforms:ms(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,_){y.getRGB(mo,Lh(i)),n.buffers.color.setClear(mo.r,mo.g,mo.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:v,addToRenderList:g}}function um(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(b,L,O,z,P){let U=!1;const k=u(z,O,L);o!==k&&(o=k,c(o.object)),U=p(b,z,O,P),U&&m(b,z,O,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,x(b,L,O,z),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,L,O){const z=O.wireframe===!0;let P=n[b.id];P===void 0&&(P={},n[b.id]=P);let U=P[L.id];U===void 0&&(U={},P[L.id]=U);let k=U[z];return k===void 0&&(k=d(l()),U[z]=k),k}function d(b){const L=[],O=[],z=[];for(let P=0;P<e;P++)L[P]=0,O[P]=0,z[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:b,attributes:{},index:null}}function p(b,L,O,z){const P=o.attributes,U=L.attributes;let k=0;const N=O.getAttributes();for(const D in N)if(N[D].location>=0){const F=P[D];let H=U[D];if(H===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),F===void 0||F.attribute!==H||H&&F.data!==H.data)return!0;k++}return o.attributesNum!==k||o.index!==z}function m(b,L,O,z){const P={},U=L.attributes;let k=0;const N=O.getAttributes();for(const D in N)if(N[D].location>=0){let F=U[D];F===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));const H={};H.attribute=F,F&&F.data&&(H.data=F.data),P[D]=H,k++}o.attributes=P,o.attributesNum=k,o.index=z}function v(){const b=o.newAttributes;for(let L=0,O=b.length;L<O;L++)b[L]=0}function g(b){f(b,0)}function f(b,L){const O=o.newAttributes,z=o.enabledAttributes,P=o.attributeDivisors;O[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),P[b]!==L&&(i.vertexAttribDivisor(b,L),P[b]=L)}function y(){const b=o.newAttributes,L=o.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==b[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function _(b,L,O,z,P,U,k){k===!0?i.vertexAttribIPointer(b,L,O,P,U):i.vertexAttribPointer(b,L,O,z,P,U)}function x(b,L,O,z){v();const P=z.attributes,U=O.getAttributes(),k=L.defaultAttributeValues;for(const N in U){const D=U[N];if(D.location>=0){let I=P[N];if(I===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(I=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(I=b.instanceColor)),I!==void 0){const F=I.normalized,H=I.itemSize,Z=t.get(I);if(Z===void 0)continue;const it=Z.buffer,G=Z.type,Y=Z.bytesPerElement,tt=G===i.INT||G===i.UNSIGNED_INT||I.gpuType===Xa;if(I.isInterleavedBufferAttribute){const nt=I.data,dt=nt.stride,j=I.offset;if(nt.isInstancedInterleavedBuffer){for(let ot=0;ot<D.locationSize;ot++)f(D.location+ot,nt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ot=0;ot<D.locationSize;ot++)g(D.location+ot);i.bindBuffer(i.ARRAY_BUFFER,it);for(let ot=0;ot<D.locationSize;ot++)_(D.location+ot,H/D.locationSize,G,F,dt*Y,(j+H/D.locationSize*ot)*Y,tt)}else{if(I.isInstancedBufferAttribute){for(let nt=0;nt<D.locationSize;nt++)f(D.location+nt,I.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let nt=0;nt<D.locationSize;nt++)g(D.location+nt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let nt=0;nt<D.locationSize;nt++)_(D.location+nt,H/D.locationSize,G,F,H*Y,H/D.locationSize*nt*Y,tt)}}else if(k!==void 0){const F=k[N];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(D.location,F);break;case 3:i.vertexAttrib3fv(D.location,F);break;case 4:i.vertexAttrib4fv(D.location,F);break;default:i.vertexAttrib1fv(D.location,F)}}}}y()}function T(){A();for(const b in n){const L=n[b];for(const O in L){const z=L[O];for(const P in z)h(z[P].object),delete z[P];delete L[O]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const O in L){const z=L[O];for(const P in z)h(z[P].object),delete z[P];delete L[O]}delete n[b.id]}function w(b){for(const L in n){const O=n[L];if(O[b.id]===void 0)continue;const z=O[b.id];for(const P in z)h(z[P].object),delete z[P];delete O[b.id]}}function A(){M(),r=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function fm(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)r(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pm(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==_n&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===Gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Cn&&!A)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:S}}function mm(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Si,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||o&&!g)o?h(null):c();else{const y=o?0:n,_=y*4;let x=f.clippingState||null;l.value=x,x=h(m,d,_,p);for(let T=0;T!==_;++T)x[T]=e[T];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const f=p+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,x=p;_!==v;++_,x+=4)r.copy(u[_]).applyMatrix4(y,a),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function gm(i){let t=new WeakMap;function e(r,a){return a===ia?r.mapping=ds:a===sa&&(r.mapping=us),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ia||a===sa)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Tu(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Dh extends Ph{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ns=4,Jl=[.125,.215,.35,.446,.526,.582],Ri=20,Rr=new Dh,Ql=new Dt;let Lr=null,Pr=0,kr=0,Ir=!1;const Ei=(1+Math.sqrt(5))/2,Ji=1/Ei,tc=[new B(-Ei,Ji,0),new B(Ei,Ji,0),new B(-Ji,0,Ei),new B(Ji,0,Ei),new B(0,Ei,-Ji),new B(0,Ei,Ji),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Ia{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Lr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),kr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lr,Pr,kr),this._renderer.xr.enabled=Ir,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),kr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Gs,format:_n,colorSpace:gs,depthBuffer:!1},s=ec(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ec(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vm(o)),this._blurMaterial=ym(o,t,e)}return s}_compileMaterial(t){const e=new at(this._lodPlanes[0],t);this._renderer.compile(e,Rr)}_sceneToCubeUV(t,e,n,s){const a=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ql),h.toneMapping=hi,h.autoClear=!1;const p=new Se({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new at(new It,p);let v=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(Ql),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):y===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const _=this._cubeSize;go(s,y*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ds||t.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nc());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new at(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Rr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=tc[(s-o-1)%tc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new at(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Ri-1),v=o/m,g=isFinite(o)?1+Math.floor(h*v):Ri;g>Ri&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ri}`);const f=[];let y=0;for(let w=0;w<Ri;++w){const A=w/v,M=Math.exp(-A*A/2);f.push(M),w===0?y+=M:w<g&&(y+=2*M)}for(let w=0;w<f.length;w++)f[w]=f[w]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;const x=this._sizeLods[s],T=3*x*(s>_-ns?s-_+ns:0),S=4*(this._cubeSize-x);go(e,T,S,3*x,2*x),l.setRenderTarget(e),l.render(u,Rr)}}function vm(i){const t=[],e=[],n=[];let s=i;const o=i-ns+1+Jl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-ns?l=Jl[r-i+ns-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,v=3,g=2,f=1,y=new Float32Array(v*m*p),_=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let S=0;S<p;S++){const w=S%3*2/3-1,A=S>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(M,v*m*S),_.set(d,g*m*S);const b=[S,S,S,S,S,S];x.set(b,f*m*S)}const T=new ve;T.setAttribute("position",new Ve(y,v)),T.setAttribute("uv",new Ve(_,g)),T.setAttribute("faceIndex",new Ve(x,f)),t.push(T),s>ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ec(i,t,e){const n=new ki(i,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ym(i,t,e){const n=new Float32Array(Ri),s=new B(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function nc(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ic(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function il(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ia||l===sa,h=l===ds||l===us;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ia(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ia(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function _m(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let g=0,f=v.length;g<f;g++)t.remove(v[g])}d.removeEventListener("dispose",r),delete s[d.id];const p=o.get(d);p&&(t.remove(p),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)t.update(d[m],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const m in p){const v=p[m];for(let g=0,f=v.length;g<f;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,m=u.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let _=0,x=y.length;_<x;_+=3){const T=y[_+0],S=y[_+1],w=y[_+2];d.push(T,S,S,w,w,T)}}else if(m!==void 0){const y=m.array;v=m.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const T=_+0,S=_+1,w=_+2;d.push(T,S,S,w,w,T)}}else return;const g=new(wh(d)?Rh:Ch)(d,1);g.version=v;const f=o.get(u);f&&t.remove(f),o.set(u,g)}function h(u){const d=o.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Mm(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,p){i.drawElements(n,p,o,d*r),e.update(p,n,1)}function c(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,o,d*r,m),e.update(p,n,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function u(d,p,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/r,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,o,d,0,v,0,m);let f=0;for(let y=0;y<m;y++)f+=p[y]*v[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,t,e){const n=new WeakMap,s=new we;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var p=b;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const w=new Float32Array(T*S*4*u),A=new Eh(w,T,S,u);A.type=Cn,A.needsUpdate=!0;const M=x*4;for(let L=0;L<u;L++){const O=f[L],z=y[L],P=_[L],U=T*S*4*L;for(let k=0;k<O.count;k++){const N=k*M;m===!0&&(s.fromBufferAttribute(O,k),w[U+N+0]=s.x,w[U+N+1]=s.y,w[U+N+2]=s.z,w[U+N+3]=0),v===!0&&(s.fromBufferAttribute(z,k),w[U+N+4]=s.x,w[U+N+5]=s.y,w[U+N+6]=s.z,w[U+N+7]=0),g===!0&&(s.fromBufferAttribute(P,k),w[U+N+8]=s.x,w[U+N+9]=s.y,w[U+N+10]=s.z,w[U+N+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Tt(T,S)},n.set(a,d),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function Em(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class Nh extends Oe{constructor(t,e,n,s,o,r,a,l,c,h=ss){if(h!==ss&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=Pi),n===void 0&&h===ps&&(n=fs),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Uh=new Oe,sc=new Nh(1,1),Fh=new Eh,Oh=new hu,zh=new kh,oc=[],rc=[],ac=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function ys(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=oc[s];if(o===void 0&&(o=new Float32Array(s),oc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jo(i,t){let e=rc[t];e===void 0&&(e=new Int32Array(t),rc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Lm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;cc.set(n),i.uniformMatrix2fv(this.addr,!1,cc),Le(e,n)}}function Pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;lc.set(n),i.uniformMatrix3fv(this.addr,!1,lc),Le(e,n)}}function km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;ac.set(n),i.uniformMatrix4fv(this.addr,!1,ac),Le(e,n)}}function Im(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(sc.compareFunction=Mh,o=sc):o=Uh,e.setTexture2D(t||o,s)}function Hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oh,s)}function Vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zh,s)}function Wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fh,s)}function $m(i){switch(i){case 5126:return Tm;case 35664:return Am;case 35665:return Cm;case 35666:return Rm;case 35674:return Lm;case 35675:return Pm;case 35676:return km;case 5124:case 35670:return Im;case 35667:case 35671:return Dm;case 35668:case 35672:return Nm;case 35669:case 35673:return Um;case 5125:return Fm;case 36294:return Om;case 36295:return zm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(i,t){i.uniform1fv(this.addr,t)}function Xm(i,t){const e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Ym(i,t){const e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){const e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function jm(i,t){const e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zm(i,t){const e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jm(i,t){const e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qm(i,t){i.uniform1iv(this.addr,t)}function t0(i,t){i.uniform2iv(this.addr,t)}function e0(i,t){i.uniform3iv(this.addr,t)}function n0(i,t){i.uniform4iv(this.addr,t)}function i0(i,t){i.uniform1uiv(this.addr,t)}function s0(i,t){i.uniform2uiv(this.addr,t)}function o0(i,t){i.uniform3uiv(this.addr,t)}function r0(i,t){i.uniform4uiv(this.addr,t)}function a0(i,t,e){const n=this.cache,s=t.length,o=jo(e,s);Re(n,o)||(i.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Uh,o[r])}function l0(i,t,e){const n=this.cache,s=t.length,o=jo(e,s);Re(n,o)||(i.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Oh,o[r])}function c0(i,t,e){const n=this.cache,s=t.length,o=jo(e,s);Re(n,o)||(i.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||zh,o[r])}function h0(i,t,e){const n=this.cache,s=t.length,o=jo(e,s);Re(n,o)||(i.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Fh,o[r])}function d0(i){switch(i){case 5126:return qm;case 35664:return Xm;case 35665:return Ym;case 35666:return Km;case 35674:return jm;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return o0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}class u0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$m(e.type)}}class f0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d0(e.type)}}class p0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Dr=/(\w+)(\])?(\[|\.)?/g;function hc(i,t){i.seq.push(t),i.map[t.id]=t}function m0(i,t,e){const n=i.name,s=n.length;for(Dr.lastIndex=0;;){const o=Dr.exec(n),r=Dr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){hc(e,c===void 0?new u0(a,i,t):new f0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new p0(a),hc(e,u)),e=u}}}class Oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);m0(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function dc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const g0=37297;let v0=0;function y0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const uc=new jt;function x0(i){ne._getMatrix(uc,ne.workingColorSpace,i);const t=`mat3( ${uc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+y0(i.getShaderSource(t),r)}else return s}function _0(i,t){const e=x0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b0(i,t){let e;switch(t){case Od:e="Linear";break;case zd:e="Reinhard";break;case Bd:e="Cineon";break;case dh:e="ACESFilmic";break;case Hd:e="AgX";break;case Vd:e="Neutral";break;case Gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vo=new B;function M0(){ne.getLuminanceCoefficients(vo);const i=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function S0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Fs(i){return i!==""}function pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const T0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(i){return i.replace(T0,C0)}const A0=new Map;function C0(i,t){let e=Jt[t];if(e===void 0){const n=A0.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Da(e)}const R0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(i){return i.replace(R0,L0)}function L0(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function vc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function P0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function k0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case us:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case us:t="ENVMAP_MODE_REFRACTION";break}return t}function D0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qa:t="ENVMAP_BLENDING_MULTIPLY";break;case Ud:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function N0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U0(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=P0(e),c=k0(e),h=I0(e),u=D0(e),d=N0(e),p=w0(e),m=S0(o),v=s.createProgram();let g,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),f.length>0&&(f+=`
`)):(g=[vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),f=[vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==hi?b0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),M0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),r=Da(r),r=pc(r,e),r=mc(r,e),a=Da(a),a=pc(a,e),a=mc(a,e),r=gc(r),a=gc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=y+g+r,x=y+f+a,T=dc(s,s.VERTEX_SHADER,_),S=dc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(L){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(T).trim(),P=s.getShaderInfoLog(S).trim();let U=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,S);else{const N=fc(s,T,"vertex"),D=fc(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+N+`
`+D)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||P==="")&&(k=!1);k&&(L.diagnostics={runnable:U,programLog:O,vertexShader:{log:z,prefix:g},fragmentShader:{log:P,prefix:f}})}s.deleteShader(T),s.deleteShader(S),A=new Oo(s,v),M=E0(s,v)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,g0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}let F0=0;class O0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new z0(t),e.set(t,n)),n}}class z0{constructor(t){this.id=F0++,this.code=t,this.usedTimes=0}}function B0(i,t,e,n,s,o,r){const a=new Th,l=new O0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,L,O,z){const P=O.fog,U=z.geometry,k=M.isMeshStandardMaterial?O.environment:null,N=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),D=N&&N.mapping===Yo?N.image.height:null,I=m[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const F=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=F!==void 0?F.length:0;let Z=0;U.morphAttributes.position!==void 0&&(Z=1),U.morphAttributes.normal!==void 0&&(Z=2),U.morphAttributes.color!==void 0&&(Z=3);let it,G,Y,tt;if(I){const le=Tn[I];it=le.vertexShader,G=le.fragmentShader}else it=M.vertexShader,G=M.fragmentShader,l.update(M),Y=l.getVertexShaderID(M),tt=l.getFragmentShaderID(M);const nt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),j=z.isInstancedMesh===!0,ot=z.isBatchedMesh===!0,yt=!!M.map,ut=!!M.matcap,At=!!N,V=!!M.aoMap,Gt=!!M.lightMap,Ht=!!M.bumpMap,Vt=!!M.normalMap,ft=!!M.displacementMap,Ft=!!M.emissiveMap,pt=!!M.metalnessMap,C=!!M.roughnessMap,E=M.anisotropy>0,K=M.clearcoat>0,et=M.dispersion>0,rt=M.iridescence>0,W=M.sheen>0,ct=M.transmission>0,mt=E&&!!M.anisotropyMap,gt=K&&!!M.clearcoatMap,Ut=K&&!!M.clearcoatNormalMap,ht=K&&!!M.clearcoatRoughnessMap,St=rt&&!!M.iridescenceMap,Bt=rt&&!!M.iridescenceThicknessMap,Wt=W&&!!M.sheenColorMap,Rt=W&&!!M.sheenRoughnessMap,te=!!M.specularMap,Zt=!!M.specularColorMap,fe=!!M.specularIntensityMap,$=ct&&!!M.transmissionMap,bt=ct&&!!M.thicknessMap,st=!!M.gradientMap,lt=!!M.alphaMap,Et=M.alphaTest>0,Mt=!!M.alphaHash,Yt=!!M.extensions;let be=hi;M.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(be=i.toneMapping);const Ie={shaderID:I,shaderType:M.type,shaderName:M.name,vertexShader:it,fragmentShader:G,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ot,batchingColor:ot&&z._colorsTexture!==null,instancing:j,instancingColor:j&&z.instanceColor!==null,instancingMorph:j&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:gs,alphaToCoverage:!!M.alphaToCoverage,map:yt,matcap:ut,envMap:At,envMapMode:At&&N.mapping,envMapCubeUVHeight:D,aoMap:V,lightMap:Gt,bumpMap:Ht,normalMap:Vt,displacementMap:d&&ft,emissiveMap:Ft,normalMapObjectSpace:Vt&&M.normalMapType===Xd,normalMapTangentSpace:Vt&&M.normalMapType===tl,metalnessMap:pt,roughnessMap:C,anisotropy:E,anisotropyMap:mt,clearcoat:K,clearcoatMap:gt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:ht,dispersion:et,iridescence:rt,iridescenceMap:St,iridescenceThicknessMap:Bt,sheen:W,sheenColorMap:Wt,sheenRoughnessMap:Rt,specularMap:te,specularColorMap:Zt,specularIntensityMap:fe,transmission:ct,transmissionMap:$,thicknessMap:bt,gradientMap:st,opaque:M.transparent===!1&&M.blending===is&&M.alphaToCoverage===!1,alphaMap:lt,alphaTest:Et,alphaHash:Mt,combine:M.combine,mapUv:yt&&v(M.map.channel),aoMapUv:V&&v(M.aoMap.channel),lightMapUv:Gt&&v(M.lightMap.channel),bumpMapUv:Ht&&v(M.bumpMap.channel),normalMapUv:Vt&&v(M.normalMap.channel),displacementMapUv:ft&&v(M.displacementMap.channel),emissiveMapUv:Ft&&v(M.emissiveMap.channel),metalnessMapUv:pt&&v(M.metalnessMap.channel),roughnessMapUv:C&&v(M.roughnessMap.channel),anisotropyMapUv:mt&&v(M.anisotropyMap.channel),clearcoatMapUv:gt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(M.sheenRoughnessMap.channel),specularMapUv:te&&v(M.specularMap.channel),specularColorMapUv:Zt&&v(M.specularColorMap.channel),specularIntensityMapUv:fe&&v(M.specularIntensityMap.channel),transmissionMapUv:$&&v(M.transmissionMap.channel),thicknessMapUv:bt&&v(M.thicknessMap.channel),alphaMapUv:lt&&v(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Vt||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(yt||lt),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===he,decodeVideoTextureEmissive:Ft&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===he,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xe,flipSided:M.side===Fe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Yt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&M.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function f(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const b=m[M.type];let L;if(b){const O=Tn[b];L=Mu.clone(O.uniforms)}else L=M.uniforms;return L}function T(M,b){let L;for(let O=0,z=h.length;O<z;O++){const P=h[O];if(P.cacheKey===b){L=P,++L.usedTimes;break}}return L===void 0&&(L=new U0(i,b,M,o),h.push(L)),L}function S(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:A}}function G0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function H0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,p,m,v,g){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=v,f.group=g),t++,f}function a(u,d,p,m,v,g){const f=r(u,d,p,m,v,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,m,v,g){const f=r(u,d,p,m,v,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||H0),n.length>1&&n.sort(d||yc),s.length>1&&s.sort(d||yc)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function V0(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new xc,i.set(n,[r])):s>=o.length?(r=new xc,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function W0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Dt};break;case"SpotLight":e={position:new B,direction:new B,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function $0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let q0=0;function X0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y0(i){const t=new W0,e=$0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,o=new de,r=new de;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,y=0,_=0,x=0,T=0,S=0,w=0;c.sort(X0);for(let M=0,b=c.length;M<b;M++){const L=c[M],O=L.color,z=L.intensity,P=L.distance,U=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*z,u+=O.g*z,d+=O.b*z;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],z);w++}else if(L.isDirectionalLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const N=L.shadow,D=e.get(L);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=L.shadow.matrix,y++}n.directional[p]=k,p++}else if(L.isSpotLight){const k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(O).multiplyScalar(z),k.distance=P,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[v]=k;const N=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,N.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[v]=N.matrix,L.castShadow){const D=e.get(L);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,n.spotShadow[v]=D,n.spotShadowMap[v]=U,x++}v++}else if(L.isRectAreaLight){const k=t.get(L);k.color.copy(O).multiplyScalar(z),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=k,g++}else if(L.isPointLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const N=L.shadow,D=e.get(L);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,D.shadowCameraNear=N.camera.near,D.shadowCameraFar=N.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=k,m++}else if(L.isHemisphereLight){const k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(z),k.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[f]=k,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==p||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==f||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==x||A.numSpotMaps!==T||A.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,A.directionalLength=p,A.pointLength=m,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=f,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=x,A.numSpotMaps=T,A.numLightProbes=w,n.version=q0++)}function l(c,h){let u=0,d=0,p=0,m=0,v=0;const g=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const _=c[f];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(_.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),r.identity(),o.copy(_.matrixWorld),o.premultiply(g),r.extractRotation(o),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function _c(i){const t=new Y0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function K0(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new _c(i),t.set(s,[a])):o>=r.length?(a=new _c(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class j0 extends fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Z0 extends fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const J0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tg(i,t,e){let n=new nl;const s=new Tt,o=new Tt,r=new we,a=new j0({depthPacking:qd}),l=new Z0,c={},h=e.maxTextureSize,u={[di]:Fe,[Fe]:di,[Xe]:Xe},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:J0,fragmentShader:Q0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new ve;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new at(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let f=this.type;this.render=function(S,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ci),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=f!==On&&this.type===On,P=f===On&&this.type!==On;for(let U=0,k=S.length;U<k;U++){const N=S[U],D=N.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const I=D.getFrameExtents();if(s.multiply(I),o.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/I.x),s.x=o.x*I.x,D.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/I.y),s.y=o.y*I.y,D.mapSize.y=o.y)),D.map===null||z===!0||P===!0){const H=this.type!==On?{minFilter:He,magFilter:He}:{};D.map!==null&&D.map.dispose(),D.map=new ki(s.x,s.y,H),D.map.texture.name=N.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const F=D.getViewportCount();for(let H=0;H<F;H++){const Z=D.getViewport(H);r.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),O.viewport(r),D.updateMatrices(N,H),n=D.getFrustum(),x(w,A,D.camera,N,this.type)}D.isPointLightShadow!==!0&&this.type===On&&y(D,A),D.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,L)};function y(S,w){const A=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ki(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,A,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,A,p,v,null)}function _(S,w,A,M){let b=null;const L=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)b=L;else if(b=A.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const O=b.uuid,z=w.uuid;let P=c[O];P===void 0&&(P={},c[O]=P);let U=P[z];U===void 0&&(U=b.clone(),P[z]=U,w.addEventListener("dispose",T)),b=U}if(b.visible=w.visible,b.wireframe=w.wireframe,M===On?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=i.properties.get(b);O.light=A}return b}function x(S,w,A,M,b){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===On)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const z=t.update(S),P=S.material;if(Array.isArray(P)){const U=z.groups;for(let k=0,N=U.length;k<N;k++){const D=U[k],I=P[D.materialIndex];if(I&&I.visible){const F=_(S,I,M,b);S.onBeforeShadow(i,S,w,A,z,F,D),i.renderBufferDirect(A,null,z,F,S,D),S.onAfterShadow(i,S,w,A,z,F,D)}}}else if(P.visible){const U=_(S,P,M,b);S.onBeforeShadow(i,S,w,A,z,U,null),i.renderBufferDirect(A,null,z,U,S,null),S.onAfterShadow(i,S,w,A,z,U,null)}}const O=S.children;for(let z=0,P=O.length;z<P;z++)x(O[z],w,A,M,b)}function T(S){S.target.removeEventListener("dispose",T);for(const A in c){const M=c[A],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const eg={[jr]:Zr,[Jr]:ea,[Qr]:na,[hs]:ta,[Zr]:jr,[ea]:Jr,[na]:Qr,[ta]:hs};function ng(i,t){function e(){let $=!1;const bt=new we;let st=null;const lt=new we(0,0,0,0);return{setMask:function(Et){st!==Et&&!$&&(i.colorMask(Et,Et,Et,Et),st=Et)},setLocked:function(Et){$=Et},setClear:function(Et,Mt,Yt,be,Ie){Ie===!0&&(Et*=be,Mt*=be,Yt*=be),bt.set(Et,Mt,Yt,be),lt.equals(bt)===!1&&(i.clearColor(Et,Mt,Yt,be),lt.copy(bt))},reset:function(){$=!1,st=null,lt.set(-1,0,0,0)}}}function n(){let $=!1,bt=!1,st=null,lt=null,Et=null;return{setReversed:function(Mt){if(bt!==Mt){const Yt=t.get("EXT_clip_control");bt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const be=Et;Et=null,this.setClear(be)}bt=Mt},getReversed:function(){return bt},setTest:function(Mt){Mt?nt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Mt){st!==Mt&&!$&&(i.depthMask(Mt),st=Mt)},setFunc:function(Mt){if(bt&&(Mt=eg[Mt]),lt!==Mt){switch(Mt){case jr:i.depthFunc(i.NEVER);break;case Zr:i.depthFunc(i.ALWAYS);break;case Jr:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case ta:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Mt}},setLocked:function(Mt){$=Mt},setClear:function(Mt){Et!==Mt&&(bt&&(Mt=1-Mt),i.clearDepth(Mt),Et=Mt)},reset:function(){$=!1,st=null,lt=null,Et=null,bt=!1}}}function s(){let $=!1,bt=null,st=null,lt=null,Et=null,Mt=null,Yt=null,be=null,Ie=null;return{setTest:function(le){$||(le?nt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(le){bt!==le&&!$&&(i.stencilMask(le),bt=le)},setFunc:function(le,dn,Ln){(st!==le||lt!==dn||Et!==Ln)&&(i.stencilFunc(le,dn,Ln),st=le,lt=dn,Et=Ln)},setOp:function(le,dn,Ln){(Mt!==le||Yt!==dn||be!==Ln)&&(i.stencilOp(le,dn,Ln),Mt=le,Yt=dn,be=Ln)},setLocked:function(le){$=le},setClear:function(le){Ie!==le&&(i.clearStencil(le),Ie=le)},reset:function(){$=!1,bt=null,st=null,lt=null,Et=null,Mt=null,Yt=null,be=null,Ie=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,y=null,_=null,x=null,T=null,S=null,w=new Dt(0,0,0),A=0,M=!1,b=null,L=null,O=null,z=null,P=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,N=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=N>=1):D.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=N>=2);let I=null,F={};const H=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),it=new we().fromArray(H),G=new we().fromArray(Z);function Y($,bt,st,lt){const Et=new Uint8Array(4),Mt=i.createTexture();i.bindTexture($,Mt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<st;Yt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(bt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Mt}const tt={};tt[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),r.setFunc(hs),Ht(!1),Vt(El),nt(i.CULL_FACE),V(ci);function nt($){h[$]!==!0&&(i.enable($),h[$]=!0)}function dt($){h[$]!==!1&&(i.disable($),h[$]=!1)}function j($,bt){return u[$]!==bt?(i.bindFramebuffer($,bt),u[$]=bt,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function ot($,bt){let st=p,lt=!1;if($){st=d.get(bt),st===void 0&&(st=[],d.set(bt,st));const Et=$.textures;if(st.length!==Et.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Yt=Et.length;Mt<Yt;Mt++)st[Mt]=i.COLOR_ATTACHMENT0+Mt;st.length=Et.length,lt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,lt=!0);lt&&i.drawBuffers(st)}function yt($){return m!==$?(i.useProgram($),m=$,!0):!1}const ut={[Ci]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[_d]:i.FUNC_REVERSE_SUBTRACT};ut[bd]=i.MIN,ut[Md]=i.MAX;const At={[wd]:i.ZERO,[Sd]:i.ONE,[Ed]:i.SRC_COLOR,[Yr]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[kd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function V($,bt,st,lt,Et,Mt,Yt,be,Ie,le){if($===ci){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),$!==yd){if($!==g||le!==M){if((f!==Ci||x!==Ci)&&(i.blendEquation(i.FUNC_ADD),f=Ci,x=Ci),le)switch($){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,_=null,T=null,S=null,w.set(0,0,0),A=0,g=$,M=le}return}Et=Et||bt,Mt=Mt||st,Yt=Yt||lt,(bt!==f||Et!==x)&&(i.blendEquationSeparate(ut[bt],ut[Et]),f=bt,x=Et),(st!==y||lt!==_||Mt!==T||Yt!==S)&&(i.blendFuncSeparate(At[st],At[lt],At[Mt],At[Yt]),y=st,_=lt,T=Mt,S=Yt),(be.equals(w)===!1||Ie!==A)&&(i.blendColor(be.r,be.g,be.b,Ie),w.copy(be),A=Ie),g=$,M=!1}function Gt($,bt){$.side===Xe?dt(i.CULL_FACE):nt(i.CULL_FACE);let st=$.side===Fe;bt&&(st=!st),Ht(st),$.blending===is&&$.transparent===!1?V(ci):V($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),o.setMask($.colorWrite);const lt=$.stencilWrite;a.setTest(lt),lt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Ft($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht($){b!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),b=$)}function Vt($){$!==gd?(nt(i.CULL_FACE),$!==L&&($===El?i.cullFace(i.BACK):$===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),L=$}function ft($){$!==O&&(k&&i.lineWidth($),O=$)}function Ft($,bt,st){$?(nt(i.POLYGON_OFFSET_FILL),(z!==bt||P!==st)&&(i.polygonOffset(bt,st),z=bt,P=st)):dt(i.POLYGON_OFFSET_FILL)}function pt($){$?nt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function C($){$===void 0&&($=i.TEXTURE0+U-1),I!==$&&(i.activeTexture($),I=$)}function E($,bt,st){st===void 0&&(I===null?st=i.TEXTURE0+U-1:st=I);let lt=F[st];lt===void 0&&(lt={type:void 0,texture:void 0},F[st]=lt),(lt.type!==$||lt.texture!==bt)&&(I!==st&&(i.activeTexture(st),I=st),i.bindTexture($,bt||tt[$]),lt.type=$,lt.texture=bt)}function K(){const $=F[I];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ct(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ut(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt($){it.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),it.copy($))}function Rt($){G.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),G.copy($))}function te($,bt){let st=c.get(bt);st===void 0&&(st=new WeakMap,c.set(bt,st));let lt=st.get($);lt===void 0&&(lt=i.getUniformBlockIndex(bt,$.name),st.set($,lt))}function Zt($,bt){const lt=c.get(bt).get($);l.get(bt)!==lt&&(i.uniformBlockBinding(bt,lt,$.__bindingPointIndex),l.set(bt,lt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},I=null,F={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,y=null,_=null,x=null,T=null,S=null,w=new Dt(0,0,0),A=0,M=!1,b=null,L=null,O=null,z=null,P=null,it.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:nt,disable:dt,bindFramebuffer:j,drawBuffers:ot,useProgram:yt,setBlending:V,setMaterial:Gt,setFlipSided:Ht,setCullFace:Vt,setLineWidth:ft,setPolygonOffset:Ft,setScissorTest:pt,activeTexture:C,bindTexture:E,unbindTexture:K,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:St,texImage3D:Bt,updateUBOMapping:te,uniformBlockBinding:Zt,texStorage2D:Ut,texStorage3D:ht,texSubImage2D:W,texSubImage3D:ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:gt,scissor:Wt,viewport:Rt,reset:fe}}function bc(i,t,e,n){const s=ig(n);switch(e){case gh:return i*t;case yh:return i*t;case xh:return i*t*2;case ja:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Qa:return i*t*4/s.components*s.byteLength;case ko:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case ca:return Math.max(i,16)*Math.max(t,8)/4;case ra:case la:return Math.max(i,8)*Math.max(t,8)/2;case ha:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bh:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(i){switch(i){case Wn:case fh:return{byteLength:1,components:1};case Bs:case ph:case Gs:return{byteLength:2,components:1};case Ya:case Ka:return{byteLength:2,components:4};case Pi:case Xa:case Cn:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function sg(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return p?new OffscreenCanvas(C,E):Go("canvas")}function v(C,E,K){let et=1;const rt=pt(C);if((rt.width>K||rt.height>K)&&(et=K/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const W=Math.floor(et*rt.width),ct=Math.floor(et*rt.height);u===void 0&&(u=m(W,ct));const mt=E?m(W,ct):u;return mt.width=W,mt.height=ct,mt.getContext("2d").drawImage(C,0,0,W,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+W+"x"+ct+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,E,K,et,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let W=E;if(E===i.RED&&(K===i.FLOAT&&(W=i.R32F),K===i.HALF_FLOAT&&(W=i.R16F),K===i.UNSIGNED_BYTE&&(W=i.R8)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(W=i.R8UI),K===i.UNSIGNED_SHORT&&(W=i.R16UI),K===i.UNSIGNED_INT&&(W=i.R32UI),K===i.BYTE&&(W=i.R8I),K===i.SHORT&&(W=i.R16I),K===i.INT&&(W=i.R32I)),E===i.RG&&(K===i.FLOAT&&(W=i.RG32F),K===i.HALF_FLOAT&&(W=i.RG16F),K===i.UNSIGNED_BYTE&&(W=i.RG8)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(W=i.RG8UI),K===i.UNSIGNED_SHORT&&(W=i.RG16UI),K===i.UNSIGNED_INT&&(W=i.RG32UI),K===i.BYTE&&(W=i.RG8I),K===i.SHORT&&(W=i.RG16I),K===i.INT&&(W=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(W=i.RGB8UI),K===i.UNSIGNED_SHORT&&(W=i.RGB16UI),K===i.UNSIGNED_INT&&(W=i.RGB32UI),K===i.BYTE&&(W=i.RGB8I),K===i.SHORT&&(W=i.RGB16I),K===i.INT&&(W=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),K===i.UNSIGNED_INT&&(W=i.RGBA32UI),K===i.BYTE&&(W=i.RGBA8I),K===i.SHORT&&(W=i.RGBA16I),K===i.INT&&(W=i.RGBA32I)),E===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),E===i.RGBA){const ct=rt?Ko:ne.getTransfer(et);K===i.FLOAT&&(W=i.RGBA32F),K===i.HALF_FLOAT&&(W=i.RGBA16F),K===i.UNSIGNED_BYTE&&(W=ct===he?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function x(C,E){let K;return C?E===null||E===Pi||E===fs?K=i.DEPTH24_STENCIL8:E===Cn?K=i.DEPTH32F_STENCIL8:E===Bs&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pi||E===fs?K=i.DEPTH_COMPONENT24:E===Cn?K=i.DEPTH_COMPONENT32F:E===Bs&&(K=i.DEPTH_COMPONENT16),K}function T(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function S(C){const E=C.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&h.delete(E)}function w(C){const E=C.target;E.removeEventListener("dispose",w),b(E)}function A(C){const E=n.get(C);if(E.__webglInit===void 0)return;const K=C.source,et=d.get(K);if(et){const rt=et[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(C),Object.keys(et).length===0&&d.delete(K)}n.remove(C)}function M(C){const E=n.get(C);i.deleteTexture(E.__webglTexture);const K=C.source,et=d.get(K);delete et[E.__cacheKey],r.memory.textures--}function b(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let rt=0;rt<E.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const K=C.textures;for(let et=0,rt=K.length;et<rt;et++){const W=n.get(K[et]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),r.memory.textures--),n.remove(K[et])}n.remove(C)}let L=0;function O(){L=0}function z(){const C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function P(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function U(C,E){const K=n.get(C);if(C.isVideoTexture&&ft(C),C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){const et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(K,C,E);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function k(C,E){const K=n.get(C);if(C.version>0&&K.__version!==C.version){G(K,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function N(C,E){const K=n.get(C);if(C.version>0&&K.__version!==C.version){G(K,C,E);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function D(C,E){const K=n.get(C);if(C.version>0&&K.__version!==C.version){Y(K,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}const I={[ze]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},F={[He]:i.NEAREST,[Wd]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[ar]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},H={[Yd]:i.NEVER,[tu]:i.ALWAYS,[Kd]:i.LESS,[Mh]:i.LEQUAL,[jd]:i.EQUAL,[Qd]:i.GEQUAL,[Zd]:i.GREATER,[Jd]:i.NOTEQUAL};function Z(C,E){if(E.type===Cn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===ar||E.magFilter===js||E.magFilter===Li||E.minFilter===An||E.minFilter===ar||E.minFilter===js||E.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,I[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,I[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,I[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,F[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,F[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,H[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===He||E.minFilter!==js&&E.minFilter!==Li||E.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function it(C,E){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",S));const et=E.source;let rt=d.get(et);rt===void 0&&(rt={},d.set(et,rt));const W=P(E);if(W!==C.__cacheKey){rt[W]===void 0&&(rt[W]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),rt[W].usedTimes++;const ct=rt[C.__cacheKey];ct!==void 0&&(rt[C.__cacheKey].usedTimes--,ct.usedTimes===0&&M(E)),C.__cacheKey=W,C.__webglTexture=rt[W].texture}return K}function G(C,E,K){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);const rt=it(C,E),W=E.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+K);const ct=n.get(W);if(W.version!==ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+K);const mt=ne.getPrimaries(ne.workingColorSpace),gt=E.colorSpace===si?null:ne.getPrimaries(E.colorSpace),Ut=E.colorSpace===si||mt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ht=v(E.image,!1,s.maxTextureSize);ht=Ft(E,ht);const St=o.convert(E.format,E.colorSpace),Bt=o.convert(E.type);let Wt=_(E.internalFormat,St,Bt,E.colorSpace,E.isVideoTexture);Z(et,E);let Rt;const te=E.mipmaps,Zt=E.isVideoTexture!==!0,fe=ct.__version===void 0||rt===!0,$=W.dataReady,bt=T(E,ht);if(E.isDepthTexture)Wt=x(E.format===ps,E.type),fe&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Wt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ht.width,ht.height,0,St,Bt,null));else if(E.isDataTexture)if(te.length>0){Zt&&fe&&e.texStorage2D(i.TEXTURE_2D,bt,Wt,te[0].width,te[0].height);for(let st=0,lt=te.length;st<lt;st++)Rt=te[st],Zt?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Rt.width,Rt.height,St,Bt,Rt.data):e.texImage2D(i.TEXTURE_2D,st,Wt,Rt.width,Rt.height,0,St,Bt,Rt.data);E.generateMipmaps=!1}else Zt?(fe&&e.texStorage2D(i.TEXTURE_2D,bt,Wt,ht.width,ht.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,St,Bt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ht.width,ht.height,0,St,Bt,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Zt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Wt,te[0].width,te[0].height,ht.depth);for(let st=0,lt=te.length;st<lt;st++)if(Rt=te[st],E.format!==_n)if(St!==null)if(Zt){if($)if(E.layerUpdates.size>0){const Et=bc(Rt.width,Rt.height,E.format,E.type);for(const Mt of E.layerUpdates){const Yt=Rt.data.subarray(Mt*Et/Rt.data.BYTES_PER_ELEMENT,(Mt+1)*Et/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Mt,Rt.width,Rt.height,1,St,Yt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Rt.width,Rt.height,ht.depth,St,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Wt,Rt.width,Rt.height,ht.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Rt.width,Rt.height,ht.depth,St,Bt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Wt,Rt.width,Rt.height,ht.depth,0,St,Bt,Rt.data)}else{Zt&&fe&&e.texStorage2D(i.TEXTURE_2D,bt,Wt,te[0].width,te[0].height);for(let st=0,lt=te.length;st<lt;st++)Rt=te[st],E.format!==_n?St!==null?Zt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Rt.width,Rt.height,St,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Wt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Rt.width,Rt.height,St,Bt,Rt.data):e.texImage2D(i.TEXTURE_2D,st,Wt,Rt.width,Rt.height,0,St,Bt,Rt.data)}else if(E.isDataArrayTexture)if(Zt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Wt,ht.width,ht.height,ht.depth),$)if(E.layerUpdates.size>0){const st=bc(ht.width,ht.height,E.format,E.type);for(const lt of E.layerUpdates){const Et=ht.data.subarray(lt*st/ht.data.BYTES_PER_ELEMENT,(lt+1)*st/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ht.width,ht.height,1,St,Bt,Et)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,Bt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ht.width,ht.height,ht.depth,0,St,Bt,ht.data);else if(E.isData3DTexture)Zt?(fe&&e.texStorage3D(i.TEXTURE_3D,bt,Wt,ht.width,ht.height,ht.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,Bt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ht.width,ht.height,ht.depth,0,St,Bt,ht.data);else if(E.isFramebufferTexture){if(fe)if(Zt)e.texStorage2D(i.TEXTURE_2D,bt,Wt,ht.width,ht.height);else{let st=ht.width,lt=ht.height;for(let Et=0;Et<bt;Et++)e.texImage2D(i.TEXTURE_2D,Et,Wt,st,lt,0,St,Bt,null),st>>=1,lt>>=1}}else if(te.length>0){if(Zt&&fe){const st=pt(te[0]);e.texStorage2D(i.TEXTURE_2D,bt,Wt,st.width,st.height)}for(let st=0,lt=te.length;st<lt;st++)Rt=te[st],Zt?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,St,Bt,Rt):e.texImage2D(i.TEXTURE_2D,st,Wt,St,Bt,Rt);E.generateMipmaps=!1}else if(Zt){if(fe){const st=pt(ht);e.texStorage2D(i.TEXTURE_2D,bt,Wt,st.width,st.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Bt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Wt,St,Bt,ht);g(E)&&f(et),ct.__version=W.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Y(C,E,K){if(E.image.length!==6)return;const et=it(C,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+K);const W=n.get(rt);if(rt.version!==W.__version||et===!0){e.activeTexture(i.TEXTURE0+K);const ct=ne.getPrimaries(ne.workingColorSpace),mt=E.colorSpace===si?null:ne.getPrimaries(E.colorSpace),gt=E.colorSpace===si||ct===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Ut=E.isCompressedTexture||E.image[0].isCompressedTexture,ht=E.image[0]&&E.image[0].isDataTexture,St=[];for(let lt=0;lt<6;lt++)!Ut&&!ht?St[lt]=v(E.image[lt],!0,s.maxCubemapSize):St[lt]=ht?E.image[lt].image:E.image[lt],St[lt]=Ft(E,St[lt]);const Bt=St[0],Wt=o.convert(E.format,E.colorSpace),Rt=o.convert(E.type),te=_(E.internalFormat,Wt,Rt,E.colorSpace),Zt=E.isVideoTexture!==!0,fe=W.__version===void 0||et===!0,$=rt.dataReady;let bt=T(E,Bt);Z(i.TEXTURE_CUBE_MAP,E);let st;if(Ut){Zt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,te,Bt.width,Bt.height);for(let lt=0;lt<6;lt++){st=St[lt].mipmaps;for(let Et=0;Et<st.length;Et++){const Mt=st[Et];E.format!==_n?Wt!==null?Zt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et,0,0,Mt.width,Mt.height,Wt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et,te,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et,0,0,Mt.width,Mt.height,Wt,Rt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et,te,Mt.width,Mt.height,0,Wt,Rt,Mt.data)}}}else{if(st=E.mipmaps,Zt&&fe){st.length>0&&bt++;const lt=pt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,te,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ht){Zt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,St[lt].width,St[lt].height,Wt,Rt,St[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,te,St[lt].width,St[lt].height,0,Wt,Rt,St[lt].data);for(let Et=0;Et<st.length;Et++){const Yt=st[Et].image[lt].image;Zt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et+1,0,0,Yt.width,Yt.height,Wt,Rt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et+1,te,Yt.width,Yt.height,0,Wt,Rt,Yt.data)}}else{Zt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Wt,Rt,St[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,te,Wt,Rt,St[lt]);for(let Et=0;Et<st.length;Et++){const Mt=st[Et];Zt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et+1,0,0,Wt,Rt,Mt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et+1,te,Wt,Rt,Mt.image[lt])}}}g(E)&&f(i.TEXTURE_CUBE_MAP),W.__version=rt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function tt(C,E,K,et,rt,W){const ct=o.convert(K.format,K.colorSpace),mt=o.convert(K.type),gt=_(K.internalFormat,ct,mt,K.colorSpace),Ut=n.get(E),ht=n.get(K);if(ht.__renderTarget=E,!Ut.__hasExternalTextures){const St=Math.max(1,E.width>>W),Bt=Math.max(1,E.height>>W);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,W,gt,St,Bt,E.depth,0,ct,mt,null):e.texImage2D(rt,W,gt,St,Bt,0,ct,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,ht.__webglTexture,0,Ht(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,ht.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(C,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){const et=E.depthTexture,rt=et&&et.isDepthTexture?et.type:null,W=x(E.stencilBuffer,rt),ct=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Ht(E);Vt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,W,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,C)}else{const et=E.textures;for(let rt=0;rt<et.length;rt++){const W=et[rt],ct=o.convert(W.format,W.colorSpace),mt=o.convert(W.type),gt=_(W.internalFormat,ct,mt,W.colorSpace),Ut=Ht(E);K&&Vt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,gt,E.width,E.height):Vt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,gt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);const rt=et.__webglTexture,W=Ht(E);if(E.depthTexture.format===ss)Vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===ps)Vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function j(C){const E=n.get(C),K=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const et=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=et}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");dt(E.__webglFramebuffer,C)}else if(K){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),nt(E.__webglDepthbuffer[et],C,!1);else{const rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),nt(E.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,E,K){const et=n.get(C);E!==void 0&&tt(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&j(C)}function yt(C){const E=C.texture,K=n.get(C),et=n.get(E);C.addEventListener("dispose",w);const rt=C.textures,W=C.isWebGLCubeRenderTarget===!0,ct=rt.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,r.memory.textures++),W){K.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[mt]=[];for(let gt=0;gt<E.mipmaps.length;gt++)K.__webglFramebuffer[mt][gt]=i.createFramebuffer()}else K.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)K.__webglFramebuffer[mt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ct)for(let mt=0,gt=rt.length;mt<gt;mt++){const Ut=n.get(rt[mt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Vt(C)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let mt=0;mt<rt.length;mt++){const gt=rt[mt];K.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[mt]);const Ut=o.convert(gt.format,gt.colorSpace),ht=o.convert(gt.type),St=_(gt.internalFormat,Ut,ht,gt.colorSpace,C.isXRRenderTarget===!0),Bt=Ht(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,K.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(K.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Z(i.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let gt=0;gt<E.mipmaps.length;gt++)tt(K.__webglFramebuffer[mt][gt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,gt);else tt(K.__webglFramebuffer[mt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(E)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){for(let mt=0,gt=rt.length;mt<gt;mt++){const Ut=rt[mt],ht=n.get(Ut);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),Z(i.TEXTURE_2D,Ut),tt(K.__webglFramebuffer,C,Ut,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),g(Ut)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,et.__webglTexture),Z(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let gt=0;gt<E.mipmaps.length;gt++)tt(K.__webglFramebuffer[gt],C,E,i.COLOR_ATTACHMENT0,mt,gt);else tt(K.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,mt,0);g(E)&&f(mt),e.unbindTexture()}C.depthBuffer&&j(C)}function ut(C){const E=C.textures;for(let K=0,et=E.length;K<et;K++){const rt=E[K];if(g(rt)){const W=y(C),ct=n.get(rt).__webglTexture;e.bindTexture(W,ct),f(W),e.unbindTexture()}}}const At=[],V=[];function Gt(C){if(C.samples>0){if(Vt(C)===!1){const E=C.textures,K=C.width,et=C.height;let rt=i.COLOR_BUFFER_BIT;const W=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(C),mt=E.length>1;if(mt)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[gt]);const Ut=n.get(E[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,K,et,0,0,K,et,rt,i.NEAREST),l===!0&&(At.length=0,V.length=0,At.push(i.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(At.push(W),V.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[gt]);const Ut=n.get(E[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ht(C){return Math.min(s.maxSamples,C.samples)}function Vt(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ft(C){const E=r.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ft(C,E){const K=C.colorSpace,et=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==gs&&K!==si&&(ne.getTransfer(K)===he?(et!==_n||rt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),E}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=N,this.setTextureCube=D,this.rebindTextures=ot,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Vt}function og(i,t){function e(n,s=si){let o;const r=ne.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===vh)return i.RGB;if(n===_n)return i.RGBA;if(n===yh)return i.LUMINANCE;if(n===xh)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===_h)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===ko||n===Io||n===Do||n===No)if(r===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ko)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ko)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===aa||n===la||n===ca)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ra)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===da||n===ua)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ha||n===da)return r===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ua)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===pa||n===ma||n===ga||n===va||n===ya||n===xa||n===_a||n===ba||n===Ma||n===wa||n===Sa||n===Ea||n===Ta)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===fa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ya)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Aa||n===Ca)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Uo)return r===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===Ra||n===La||n===Pa)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Uo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class rg extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ce extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ag={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Oe,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ui({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dg extends vs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null;const v=new hg,g=e.getContextAttributes();let f=null,y=null;const _=[],x=[],T=new Tt;let S=null;const w=new qe;w.viewport=new we;const A=new qe;A.viewport=new we;const M=[w,A],b=new rg;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=_[G];return Y===void 0&&(Y=new Nr,_[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=_[G];return Y===void 0&&(Y=new Nr,_[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=_[G];return Y===void 0&&(Y=new Nr,_[G]=Y),Y.getHandSpace()};function z(G){const Y=x.indexOf(G.inputSource);if(Y===-1)return;const tt=_[Y];tt!==void 0&&(tt.update(G.inputSource,G.frame,c||r),tt.dispatchEvent({type:G.type,data:G.inputSource}))}function P(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",U);for(let G=0;G<_.length;G++){const Y=x[G];Y!==null&&(x[G]=null,_[G].disconnect(Y))}L=null,O=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,y=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",P),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ki(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,tt=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=g.stencil?ps:ss,tt=g.stencil?fs:Pi);const dt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ki(d.textureWidth,d.textureHeight,{format:_n,type:Wn,depthTexture:new Nh(d.textureWidth,d.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(G){for(let Y=0;Y<G.removed.length;Y++){const tt=G.removed[Y],nt=x.indexOf(tt);nt>=0&&(x[nt]=null,_[nt].disconnect(tt))}for(let Y=0;Y<G.added.length;Y++){const tt=G.added[Y];let nt=x.indexOf(tt);if(nt===-1){for(let j=0;j<_.length;j++)if(j>=x.length){x.push(tt),nt=j;break}else if(x[j]===null){x[j]=tt,nt=j;break}if(nt===-1)break}const dt=_[nt];dt&&dt.connect(tt)}}const k=new B,N=new B;function D(G,Y,tt){k.setFromMatrixPosition(Y.matrixWorld),N.setFromMatrixPosition(tt.matrixWorld);const nt=k.distanceTo(N),dt=Y.projectionMatrix.elements,j=tt.projectionMatrix.elements,ot=dt[14]/(dt[10]-1),yt=dt[14]/(dt[10]+1),ut=(dt[9]+1)/dt[5],At=(dt[9]-1)/dt[5],V=(dt[8]-1)/dt[0],Gt=(j[8]+1)/j[0],Ht=ot*V,Vt=ot*Gt,ft=nt/(-V+Gt),Ft=ft*-V;if(Y.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ft),G.translateZ(ft),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),dt[10]===-1)G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const pt=ot+ft,C=yt+ft,E=Ht-Ft,K=Vt+(nt-Ft),et=ut*yt/C*pt,rt=At*yt/C*pt;G.projectionMatrix.makePerspective(E,K,et,rt,pt,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function I(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Y=G.near,tt=G.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(tt=v.depthFar)),b.near=A.near=w.near=Y,b.far=A.far=w.far=tt,(L!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,O=b.far),w.layers.mask=G.layers.mask|2,A.layers.mask=G.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;const nt=G.parent,dt=b.cameras;I(b,nt);for(let j=0;j<dt.length;j++)I(dt[j],nt);dt.length===2?D(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),F(G,b,nt)};function F(G,Y,tt){tt===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy(tt.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ka*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let H=null;function Z(G,Y){if(h=Y.getViewerPose(c||r),m=Y,h!==null){const tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let nt=!1;tt.length!==b.cameras.length&&(b.cameras.length=0,nt=!0);for(let j=0;j<tt.length;j++){const ot=tt[j];let yt=null;if(p!==null)yt=p.getViewport(ot);else{const At=u.getViewSubImage(d,ot);yt=At.viewport,j===0&&(t.setRenderTargetTextures(y,At.colorTexture,d.ignoreDepthValues?void 0:At.depthStencilTexture),t.setRenderTarget(y))}let ut=M[j];ut===void 0&&(ut=new qe,ut.layers.enable(j),ut.viewport=new we,M[j]=ut),ut.matrix.fromArray(ot.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ot.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(yt.x,yt.y,yt.width,yt.height),j===0&&(b.matrix.copy(ut.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),nt===!0&&b.cameras.push(ut)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){const j=u.getDepthInformation(tt[0]);j&&j.isValid&&j.texture&&v.init(t,j,s.renderState)}}for(let tt=0;tt<_.length;tt++){const nt=x[tt],dt=_[tt];nt!==null&&dt!==void 0&&dt.update(nt,Y,c||r)}H&&H(G,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}const it=new Ih;it.setAnimationLoop(Z),this.setAnimationLoop=function(G){H=G},this.dispose=function(){}}}const _i=new bn,ug=new de;function fg(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Lh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(g,f):f.isMeshToonMaterial?(o(g,f),u(g,f)):f.isMeshPhongMaterial?(o(g,f),h(g,f)):f.isMeshStandardMaterial?(o(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(o(g,f),m(g,f)):f.isMeshDepthMaterial?o(g,f):f.isMeshDistanceMaterial?(o(g,f),v(g,f)):f.isMeshNormalMaterial?o(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,y,_):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Fe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Fe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const y=t.get(f),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,_i.copy(x),_i.x*=-1,_i.y*=-1,_i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),g.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(_i)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=_*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(m(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));const T=_.program;n.updateUBOMapping(y,T);const S=t.render.frame;o[y.id]!==S&&(d(y),o[y.id]=S)}function h(y){const _=u();y.__bindingPointIndex=_;const x=i.createBuffer(),T=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=s[y.id],x=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,w=x.length;S<w;S++){const A=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,b=A.length;M<b;M++){const L=A[M];if(p(L,S,M,T)===!0){const O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let P=0;for(let U=0;U<z.length;U++){const k=z[U],N=v(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,O+P,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,P),P+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,x,T){const S=y.value,w=_+"_"+x;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{const A=T[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(y){const _=y.uniforms;let x=0;const T=16;for(let w=0,A=_.length;w<A;w++){const M=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,L=M.length;b<L;b++){const O=M[b],z=Array.isArray(O.value)?O.value:[O.value];for(let P=0,U=z.length;P<U;P++){const k=z[P],N=v(k),D=x%T,I=D%N.boundary,F=D+I;x+=I,F!==0&&T-F<N.storage&&(x+=T-F),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=N.storage}}}const S=x%T;return S>0&&(x+=T-S),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}class sl{constructor(t={}){const{canvas:e=nu(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,f=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=hi,this.toneMappingExposure=1;const x=this;let T=!1,S=0,w=0,A=null,M=-1,b=null;const L=new we,O=new we;let z=null;const P=new Dt(0);let U=0,k=e.width,N=e.height,D=1,I=null,F=null;const H=new we(0,0,k,N),Z=new we(0,0,k,N);let it=!1;const G=new nl;let Y=!1,tt=!1;const nt=new de,dt=new de,j=new B,ot=new we,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function At(){return A===null?D:1}let V=n;function Gt(R,q){return e.getContext(R,q)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$a}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),V===null){const q="webgl2";if(V=Gt(q,R),V===null)throw Gt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ht,Vt,ft,Ft,pt,C,E,K,et,rt,W,ct,mt,gt,Ut,ht,St,Bt,Wt,Rt,te,Zt,fe,$;function bt(){Ht=new _m(V),Ht.init(),Zt=new og(V,Ht),Vt=new pm(V,Ht,t,Zt),ft=new ng(V,Ht),Vt.reverseDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Ft=new wm(V),pt=new G0,C=new sg(V,Ht,ft,pt,Vt,Zt,Ft),E=new gm(x),K=new xm(x),et=new Ru(V),fe=new um(V,et),rt=new bm(V,et,Ft,fe),W=new Em(V,rt,et,Ft),Wt=new Sm(V,Vt,C),ht=new mm(pt),ct=new B0(x,E,K,Ht,Vt,fe,ht),mt=new fg(x,pt),gt=new V0,Ut=new K0(Ht),Bt=new dm(x,E,K,ft,W,p,l),St=new tg(x,W,Vt),$=new pg(V,Ft,Vt,ft),Rt=new fm(V,Ht,Ft),te=new Mm(V,Ht,Ft),Ft.programs=ct.programs,x.capabilities=Vt,x.extensions=Ht,x.properties=pt,x.renderLists=gt,x.shadowMap=St,x.state=ft,x.info=Ft}bt();const st=new dg(x,V);this.xr=st,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=Ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(R){R!==void 0&&(D=R,this.setSize(k,N,!1))},this.getSize=function(R){return R.set(k,N)},this.setSize=function(R,q,J=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,N=q,e.width=Math.floor(R*D),e.height=Math.floor(q*D),J===!0&&(e.style.width=R+"px",e.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(k*D,N*D).floor()},this.setDrawingBufferSize=function(R,q,J){k=R,N=q,D=J,e.width=Math.floor(R*J),e.height=Math.floor(q*J),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,q,J,Q){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,q,J,Q),ft.viewport(L.copy(H).multiplyScalar(D).round())},this.getScissor=function(R){return R.copy(Z)},this.setScissor=function(R,q,J,Q){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,q,J,Q),ft.scissor(O.copy(Z).multiplyScalar(D).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(R){ft.setScissorTest(it=R)},this.setOpaqueSort=function(R){I=R},this.setTransparentSort=function(R){F=R},this.getClearColor=function(R){return R.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(R=!0,q=!0,J=!0){let Q=0;if(R){let X=!1;if(A!==null){const vt=A.texture.format;X=vt===Qa||vt===Ja||vt===Za}if(X){const vt=A.texture.type,wt=vt===Wn||vt===Pi||vt===Bs||vt===fs||vt===Ya||vt===Ka,Lt=Bt.getClearColor(),Pt=Bt.getClearAlpha(),$t=Lt.r,Kt=Lt.g,kt=Lt.b;wt?(m[0]=$t,m[1]=Kt,m[2]=kt,m[3]=Pt,V.clearBufferuiv(V.COLOR,0,m)):(v[0]=$t,v[1]=Kt,v[2]=kt,v[3]=Pt,V.clearBufferiv(V.COLOR,0,v))}else Q|=V.COLOR_BUFFER_BIT}q&&(Q|=V.DEPTH_BUFFER_BIT),J&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),gt.dispose(),Ut.dispose(),pt.dispose(),E.dispose(),K.dispose(),W.dispose(),fe.dispose(),$.dispose(),ct.dispose(),st.dispose(),st.removeEventListener("sessionstart",pl),st.removeEventListener("sessionend",ml),pi.stop()};function lt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=Ft.autoReset,q=St.enabled,J=St.autoUpdate,Q=St.needsUpdate,X=St.type;bt(),Ft.autoReset=R,St.enabled=q,St.autoUpdate=J,St.needsUpdate=Q,St.type=X}function Mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Yt(R){const q=R.target;q.removeEventListener("dispose",Yt),be(q)}function be(R){Ie(R),pt.remove(R)}function Ie(R){const q=pt.get(R).programs;q!==void 0&&(q.forEach(function(J){ct.releaseProgram(J)}),R.isShaderMaterial&&ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,J,Q,X,vt){q===null&&(q=yt);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Lt=rd(R,q,J,Q,X);ft.setMaterial(Q,wt);let Pt=J.index,$t=1;if(Q.wireframe===!0){if(Pt=rt.getWireframeAttribute(J),Pt===void 0)return;$t=2}const Kt=J.drawRange,kt=J.attributes.position;let ie=Kt.start*$t,pe=(Kt.start+Kt.count)*$t;vt!==null&&(ie=Math.max(ie,vt.start*$t),pe=Math.min(pe,(vt.start+vt.count)*$t)),Pt!==null?(ie=Math.max(ie,0),pe=Math.min(pe,Pt.count)):kt!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,kt.count));const me=pe-ie;if(me<0||me===1/0)return;fe.setup(X,Q,Lt,J,Pt);let We,oe=Rt;if(Pt!==null&&(We=et.get(Pt),oe=te,oe.setIndex(We)),X.isMesh)Q.wireframe===!0?(ft.setLineWidth(Q.wireframeLinewidth*At()),oe.setMode(V.LINES)):oe.setMode(V.TRIANGLES);else if(X.isLine){let Nt=Q.linewidth;Nt===void 0&&(Nt=1),ft.setLineWidth(Nt*At()),X.isLineSegments?oe.setMode(V.LINES):X.isLineLoop?oe.setMode(V.LINE_LOOP):oe.setMode(V.LINE_STRIP)}else X.isPoints?oe.setMode(V.POINTS):X.isSprite&&oe.setMode(V.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)oe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Nt=X._multiDrawStarts,Pn=X._multiDrawCounts,re=X._multiDrawCount,un=Pt?et.get(Pt).bytesPerElement:1,Oi=pt.get(Q).currentProgram.getUniforms();for(let Ze=0;Ze<re;Ze++)Oi.setValue(V,"_gl_DrawID",Ze),oe.render(Nt[Ze]/un,Pn[Ze])}else if(X.isInstancedMesh)oe.renderInstances(ie,me,X.count);else if(J.isInstancedBufferGeometry){const Nt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pn=Math.min(J.instanceCount,Nt);oe.renderInstances(ie,me,Pn)}else oe.render(ie,me)};function le(R,q,J){R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=Fe,R.needsUpdate=!0,Ks(R,q,J),R.side=di,R.needsUpdate=!0,Ks(R,q,J),R.side=Xe):Ks(R,q,J)}this.compile=function(R,q,J=null){J===null&&(J=R),f=Ut.get(J),f.init(q),_.push(f),J.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),R!==J&&R.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();const Q=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const vt=X.material;if(vt)if(Array.isArray(vt))for(let wt=0;wt<vt.length;wt++){const Lt=vt[wt];le(Lt,J,X),Q.add(Lt)}else le(vt,J,X),Q.add(vt)}),_.pop(),f=null,Q},this.compileAsync=function(R,q,J=null){const Q=this.compile(R,q,J);return new Promise(X=>{function vt(){if(Q.forEach(function(wt){pt.get(wt).currentProgram.isReady()&&Q.delete(wt)}),Q.size===0){X(R);return}setTimeout(vt,10)}Ht.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let dn=null;function Ln(R){dn&&dn(R)}function pl(){pi.stop()}function ml(){pi.start()}const pi=new Ih;pi.setAnimationLoop(Ln),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(R){dn=R,st.setAnimationLoop(R),R===null?pi.stop():pi.start()},st.addEventListener("sessionstart",pl),st.addEventListener("sessionend",ml),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(q),q=st.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,q,A),f=Ut.get(R,_.length),f.init(q),_.push(f),dt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),G.setFromProjectionMatrix(dt),tt=this.localClippingEnabled,Y=ht.init(this.clippingPlanes,tt),g=gt.get(R,y.length),g.init(),y.push(g),st.enabled===!0&&st.isPresenting===!0){const vt=x.xr.getDepthSensingMesh();vt!==null&&sr(vt,q,-1/0,x.sortObjects)}sr(R,q,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(I,F),ut=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ut&&Bt.addToRenderList(g,R),this.info.render.frame++,Y===!0&&ht.beginShadows();const J=f.state.shadowsArray;St.render(J,R,q),Y===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,X=g.transmissive;if(f.setupLights(),q.isArrayCamera){const vt=q.cameras;if(X.length>0)for(let wt=0,Lt=vt.length;wt<Lt;wt++){const Pt=vt[wt];vl(Q,X,R,Pt)}ut&&Bt.render(R);for(let wt=0,Lt=vt.length;wt<Lt;wt++){const Pt=vt[wt];gl(g,R,Pt,Pt.viewport)}}else X.length>0&&vl(Q,X,R,q),ut&&Bt.render(R),gl(g,R,q);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(x,R,q),fe.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(f=_[_.length-1],Y===!0&&ht.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function sr(R,q,J,Q){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||G.intersectsSprite(R)){Q&&ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);const wt=W.update(R),Lt=R.material;Lt.visible&&g.push(R,wt,Lt,J,ot.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||G.intersectsObject(R))){const wt=W.update(R),Lt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ot.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ot.copy(wt.boundingSphere.center)),ot.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(Lt)){const Pt=wt.groups;for(let $t=0,Kt=Pt.length;$t<Kt;$t++){const kt=Pt[$t],ie=Lt[kt.materialIndex];ie&&ie.visible&&g.push(R,wt,ie,J,ot.z,kt)}}else Lt.visible&&g.push(R,wt,Lt,J,ot.z,null)}}const vt=R.children;for(let wt=0,Lt=vt.length;wt<Lt;wt++)sr(vt[wt],q,J,Q)}function gl(R,q,J,Q){const X=R.opaque,vt=R.transmissive,wt=R.transparent;f.setupLightsView(J),Y===!0&&ht.setGlobalState(x.clippingPlanes,J),Q&&ft.viewport(L.copy(Q)),X.length>0&&Ys(X,q,J),vt.length>0&&Ys(vt,q,J),wt.length>0&&Ys(wt,q,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function vl(R,q,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new ki(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Gs:Wn,minFilter:Li,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const vt=f.state.transmissionRenderTarget[Q.id],wt=Q.viewport||L;vt.setSize(wt.z,wt.w);const Lt=x.getRenderTarget();x.setRenderTarget(vt),x.getClearColor(P),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),ut&&Bt.render(J);const Pt=x.toneMapping;x.toneMapping=hi;const $t=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),Y===!0&&ht.setGlobalState(x.clippingPlanes,Q),Ys(R,J,Q),C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let kt=0,ie=q.length;kt<ie;kt++){const pe=q[kt],me=pe.object,We=pe.geometry,oe=pe.material,Nt=pe.group;if(oe.side===Xe&&me.layers.test(Q.layers)){const Pn=oe.side;oe.side=Fe,oe.needsUpdate=!0,yl(me,J,Q,We,oe,Nt),oe.side=Pn,oe.needsUpdate=!0,Kt=!0}}Kt===!0&&(C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt))}x.setRenderTarget(Lt),x.setClearColor(P,U),$t!==void 0&&(Q.viewport=$t),x.toneMapping=Pt}function Ys(R,q,J){const Q=q.isScene===!0?q.overrideMaterial:null;for(let X=0,vt=R.length;X<vt;X++){const wt=R[X],Lt=wt.object,Pt=wt.geometry,$t=Q===null?wt.material:Q,Kt=wt.group;Lt.layers.test(J.layers)&&yl(Lt,q,J,Pt,$t,Kt)}}function yl(R,q,J,Q,X,vt){R.onBeforeRender(x,q,J,Q,X,vt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(x,q,J,Q,R,vt),X.transparent===!0&&X.side===Xe&&X.forceSinglePass===!1?(X.side=Fe,X.needsUpdate=!0,x.renderBufferDirect(J,q,Q,X,R,vt),X.side=di,X.needsUpdate=!0,x.renderBufferDirect(J,q,Q,X,R,vt),X.side=Xe):x.renderBufferDirect(J,q,Q,X,R,vt),R.onAfterRender(x,q,J,Q,X,vt)}function Ks(R,q,J){q.isScene!==!0&&(q=yt);const Q=pt.get(R),X=f.state.lights,vt=f.state.shadowsArray,wt=X.state.version,Lt=ct.getParameters(R,X.state,vt,q,J),Pt=ct.getProgramCacheKey(Lt);let $t=Q.programs;Q.environment=R.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(R.isMeshStandardMaterial?K:E).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",Yt),$t=new Map,Q.programs=$t);let Kt=$t.get(Pt);if(Kt!==void 0){if(Q.currentProgram===Kt&&Q.lightsStateVersion===wt)return _l(R,Lt),Kt}else Lt.uniforms=ct.getUniforms(R),R.onBeforeCompile(Lt,x),Kt=ct.acquireProgram(Lt,Pt),$t.set(Pt,Kt),Q.uniforms=Lt.uniforms;const kt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=ht.uniform),_l(R,Lt),Q.needsLights=ld(R),Q.lightsStateVersion=wt,Q.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Kt,Q.uniformsList=null,Kt}function xl(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=Oo.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function _l(R,q){const J=pt.get(R);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.batchingColor=q.batchingColor,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.instancingMorph=q.instancingMorph,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function rd(R,q,J,Q,X){q.isScene!==!0&&(q=yt),C.resetTextureUnits();const vt=q.fog,wt=Q.isMeshStandardMaterial?q.environment:null,Lt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gs,Pt=(Q.isMeshStandardMaterial?K:E).get(Q.envMap||wt),$t=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Kt=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!J.morphAttributes.position,ie=!!J.morphAttributes.normal,pe=!!J.morphAttributes.color;let me=hi;Q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(me=x.toneMapping);const We=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,oe=We!==void 0?We.length:0,Nt=pt.get(Q),Pn=f.state.lights;if(Y===!0&&(tt===!0||R!==b)){const nn=R===b&&Q.id===M;ht.setState(Q,R,nn)}let re=!1;Q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Pn.state.version||Nt.outputColorSpace!==Lt||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==Pt||Q.fog===!0&&Nt.fog!==vt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ht.numPlanes||Nt.numIntersection!==ht.numIntersection)||Nt.vertexAlphas!==$t||Nt.vertexTangents!==Kt||Nt.morphTargets!==kt||Nt.morphNormals!==ie||Nt.morphColors!==pe||Nt.toneMapping!==me||Nt.morphTargetsCount!==oe)&&(re=!0):(re=!0,Nt.__version=Q.version);let un=Nt.currentProgram;re===!0&&(un=Ks(Q,q,X));let Oi=!1,Ze=!1,Ms=!1;const ge=un.getUniforms(),wn=Nt.uniforms;if(ft.useProgram(un.program)&&(Oi=!0,Ze=!0,Ms=!0),Q.id!==M&&(M=Q.id,Ze=!0),Oi||b!==R){ft.buffers.depth.getReversed()?(nt.copy(R.projectionMatrix),su(nt),ou(nt),ge.setValue(V,"projectionMatrix",nt)):ge.setValue(V,"projectionMatrix",R.projectionMatrix),ge.setValue(V,"viewMatrix",R.matrixWorldInverse);const Xn=ge.map.cameraPosition;Xn!==void 0&&Xn.setValue(V,j.setFromMatrixPosition(R.matrixWorld)),Vt.logarithmicDepthBuffer&&ge.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ge.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Ze=!0,Ms=!0)}if(X.isSkinnedMesh){ge.setOptional(V,X,"bindMatrix"),ge.setOptional(V,X,"bindMatrixInverse");const nn=X.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ge.setValue(V,"boneTexture",nn.boneTexture,C))}X.isBatchedMesh&&(ge.setOptional(V,X,"batchingTexture"),ge.setValue(V,"batchingTexture",X._matricesTexture,C),ge.setOptional(V,X,"batchingIdTexture"),ge.setValue(V,"batchingIdTexture",X._indirectTexture,C),ge.setOptional(V,X,"batchingColorTexture"),X._colorsTexture!==null&&ge.setValue(V,"batchingColorTexture",X._colorsTexture,C));const ws=J.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&Wt.update(X,J,un),(Ze||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,ge.setValue(V,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(wn.envMap.value=Pt,wn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(wn.envMapIntensity.value=q.environmentIntensity),Ze&&(ge.setValue(V,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&ad(wn,Ms),vt&&Q.fog===!0&&mt.refreshFogUniforms(wn,vt),mt.refreshMaterialUniforms(wn,Q,D,N,f.state.transmissionRenderTarget[R.id]),Oo.upload(V,xl(Nt),wn,C)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Oo.upload(V,xl(Nt),wn,C),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ge.setValue(V,"center",X.center),ge.setValue(V,"modelViewMatrix",X.modelViewMatrix),ge.setValue(V,"normalMatrix",X.normalMatrix),ge.setValue(V,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const nn=Q.uniformsGroups;for(let Xn=0,Yn=nn.length;Xn<Yn;Xn++){const bl=nn[Xn];$.update(bl,un),$.bind(bl,un)}}return un}function ad(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function ld(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,q,J){pt.get(R.texture).__webglTexture=q,pt.get(R.depthTexture).__webglTexture=J;const Q=pt.get(R);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,q){const J=pt.get(R);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,J=0){A=R,S=q,w=J;let Q=!0,X=null,vt=!1,wt=!1;if(R){const Pt=pt.get(R);if(Pt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(V.FRAMEBUFFER,null),Q=!1;else if(Pt.__webglFramebuffer===void 0)C.setupRenderTarget(R);else if(Pt.__hasExternalTextures)C.rebindTextures(R,pt.get(R.texture).__webglTexture,pt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(Pt.__boundDepthTexture!==kt){if(kt!==null&&pt.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(R)}}const $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(wt=!0);const Kt=pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[q])?X=Kt[q][J]:X=Kt[q],vt=!0):R.samples>0&&C.useMultisampledRTT(R)===!1?X=pt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?X=Kt[J]:X=Kt,L.copy(R.viewport),O.copy(R.scissor),z=R.scissorTest}else L.copy(H).multiplyScalar(D).floor(),O.copy(Z).multiplyScalar(D).floor(),z=it;if(ft.bindFramebuffer(V.FRAMEBUFFER,X)&&Q&&ft.drawBuffers(R,X),ft.viewport(L),ft.scissor(O),ft.setScissorTest(z),vt){const Pt=pt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pt.__webglTexture,J)}else if(wt){const Pt=pt.get(R.texture),$t=q||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.__webglTexture,J||0,$t)}M=-1},this.readRenderTargetPixels=function(R,q,J,Q,X,vt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){ft.bindFramebuffer(V.FRAMEBUFFER,Lt);try{const Pt=R.texture,$t=Pt.format,Kt=Pt.type;if(!Vt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Q&&J>=0&&J<=R.height-X&&V.readPixels(q,J,Q,X,Zt.convert($t),Zt.convert(Kt),vt)}finally{const Pt=A!==null?pt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(V.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(R,q,J,Q,X,vt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){const Pt=R.texture,$t=Pt.format,Kt=Pt.type;if(!Vt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=R.width-Q&&J>=0&&J<=R.height-X){ft.bindFramebuffer(V.FRAMEBUFFER,Lt);const kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.bufferData(V.PIXEL_PACK_BUFFER,vt.byteLength,V.STREAM_READ),V.readPixels(q,J,Q,X,Zt.convert($t),Zt.convert(Kt),0);const ie=A!==null?pt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(V.FRAMEBUFFER,ie);const pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await iu(V,pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,vt),V.deleteBuffer(kt),V.deleteSync(pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,q=null,J=0){R.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1]);const Q=Math.pow(2,-J),X=Math.floor(R.image.width*Q),vt=Math.floor(R.image.height*Q),wt=q!==null?q.x:0,Lt=q!==null?q.y:0;C.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,wt,Lt,X,vt),ft.unbindTexture()},this.copyTextureToTexture=function(R,q,J=null,Q=null,X=0){R.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],q=arguments[2],X=arguments[3]||0,J=null);let vt,wt,Lt,Pt,$t,Kt,kt,ie,pe;const me=R.isCompressedTexture?R.mipmaps[X]:R.image;J!==null?(vt=J.max.x-J.min.x,wt=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Pt=J.min.x,$t=J.min.y,Kt=J.isBox3?J.min.z:0):(vt=me.width,wt=me.height,Lt=me.depth||1,Pt=0,$t=0,Kt=0),Q!==null?(kt=Q.x,ie=Q.y,pe=Q.z):(kt=0,ie=0,pe=0);const We=Zt.convert(q.format),oe=Zt.convert(q.type);let Nt;q.isData3DTexture?(C.setTexture3D(q,0),Nt=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(C.setTexture2DArray(q,0),Nt=V.TEXTURE_2D_ARRAY):(C.setTexture2D(q,0),Nt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);const Pn=V.getParameter(V.UNPACK_ROW_LENGTH),re=V.getParameter(V.UNPACK_IMAGE_HEIGHT),un=V.getParameter(V.UNPACK_SKIP_PIXELS),Oi=V.getParameter(V.UNPACK_SKIP_ROWS),Ze=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,me.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,me.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Pt),V.pixelStorei(V.UNPACK_SKIP_ROWS,$t),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt);const Ms=R.isDataArrayTexture||R.isData3DTexture,ge=q.isDataArrayTexture||q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const wn=pt.get(R),ws=pt.get(q),nn=pt.get(wn.__renderTarget),Xn=pt.get(ws.__renderTarget);ft.bindFramebuffer(V.READ_FRAMEBUFFER,nn.__webglFramebuffer),ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Yn=0;Yn<Lt;Yn++)Ms&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.get(R).__webglTexture,X,Kt+Yn),R.isDepthTexture?(ge&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.get(q).__webglTexture,X,pe+Yn),V.blitFramebuffer(Pt,$t,vt,wt,kt,ie,vt,wt,V.DEPTH_BUFFER_BIT,V.NEAREST)):ge?V.copyTexSubImage3D(Nt,X,kt,ie,pe+Yn,Pt,$t,vt,wt):V.copyTexSubImage2D(Nt,X,kt,ie,pe+Yn,Pt,$t,vt,wt);ft.bindFramebuffer(V.READ_FRAMEBUFFER,null),ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ge?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Nt,X,kt,ie,pe,vt,wt,Lt,We,oe,me.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,X,kt,ie,pe,vt,wt,Lt,We,me.data):V.texSubImage3D(Nt,X,kt,ie,pe,vt,wt,Lt,We,oe,me):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,X,kt,ie,vt,wt,We,oe,me.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,X,kt,ie,me.width,me.height,We,me.data):V.texSubImage2D(V.TEXTURE_2D,X,kt,ie,vt,wt,We,oe,me);V.pixelStorei(V.UNPACK_ROW_LENGTH,Pn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,re),V.pixelStorei(V.UNPACK_SKIP_PIXELS,un),V.pixelStorei(V.UNPACK_SKIP_ROWS,Oi),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ze),X===0&&q.generateMipmaps&&V.generateMipmap(Nt),ft.unbindTexture()},this.copyTextureToTexture3D=function(R,q,J=null,Q=null,X=0){return R.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],q=arguments[3],X=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,J,Q,X)},this.initRenderTarget=function(R){pt.get(R).__webglFramebuffer===void 0&&C.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,ft.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Ws{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new Ws(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ol{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new ol(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Zo extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mg extends Oe{constructor(t=null,e=1,n=1,s,o,r,a,l,c=He,h=He,u,d){super(null,r,a,l,c,h,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mc extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qi=new de,wc=new de,yo=[],Sc=new Ui,gg=new de,Rs=new at,Ls=new Fi;class Ye extends at{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),Sc.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Sc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),Ls.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),t.ray.intersectsSphere(Ls)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Qi),wc.multiplyMatrices(n,Qi),Rs.matrixWorld=wc,Rs.raycast(t,yo);for(let r=0,a=yo.length;r<a;r++){const l=yo[r];l.instanceId=o,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mg(new Float32Array(s*this.count),s,this.count,ja,Cn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Bh extends fi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ho=new B,Vo=new B,Ec=new de,Ps=new el,xo=new Fi,Ur=new B,Tc=new B;class vg extends ye{constructor(t=new ve,e=new Bh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Ho.fromBufferAttribute(e,s-1),Vo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Vo);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=o,t.ray.intersectsSphere(xo)===!1)return;Ec.copy(s).invert(),Ps.copy(t.ray).applyMatrix4(Ec);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=p,g=m-1;v<g;v+=c){const f=h.getX(v),y=h.getX(v+1),_=_o(this,t,Ps,l,f,y);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(p),f=_o(this,t,Ps,l,v,g);f&&e.push(f)}}else{const p=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=p,g=m-1;v<g;v+=c){const f=_o(this,t,Ps,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=_o(this,t,Ps,l,m-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function _o(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(Ho.fromBufferAttribute(r,s),Vo.fromBufferAttribute(r,o),e.distanceSqToSegment(Ho,Vo,Ur,Tc)>n)return;Ur.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ur);if(!(l<t.near||l>t.far))return{distance:l,point:Tc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ac=new B,Cc=new B;class yg extends vg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)Ac.fromBufferAttribute(e,s),Cc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ac.distanceTo(Cc);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jo extends fi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rc=new de,Na=new el,bo=new Fi,Mo=new B;class rl extends ye{constructor(t=new ve,e=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=o,t.ray.intersectsSphere(bo)===!1)return;Rc.copy(s).invert(),Na.copy(t.ray).applyMatrix4(Rc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let m=d,v=p;m<v;m++){const g=c.getX(m);Mo.fromBufferAttribute(u,g),Lc(Mo,g,l,s,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let m=d,v=p;m<v;m++)Mo.fromBufferAttribute(u,m),Lc(Mo,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Lc(i,t,e,n,s,o,r){const a=Na.distanceSqToPoint(i);if(a<e){const l=new B;Na.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class hn extends Oe{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,p=(r-h)/d;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new Tt:new B);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new B,s=[],o=[],r=[],a=new B,l=new de;for(let p=0;p<=t;p++){const m=p/t;s[p]=this.getTangentAt(m,new B)}o[0]=new B,r[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ke(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,m))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(ke(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let m=1;m<=t;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gh extends qn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xg extends Gh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function al(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,p*=h,s(r,a,d,p)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const wo=new B,Fr=new al,Or=new al,zr=new al;class Hh extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(wo.subVectors(s[0],s[1]).add(s[0]),c=wo);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(wo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Fr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),Or.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),zr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Fr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Or.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),zr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Fr.calc(l),Or.calc(l),zr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function _g(i,t){const e=1-i;return e*e*t}function bg(i,t){return 2*(1-i)*i*t}function Mg(i,t){return i*i*t}function Os(i,t,e,n){return _g(i,t)+bg(i,e)+Mg(i,n)}function wg(i,t){const e=1-i;return e*e*e*t}function Sg(i,t){const e=1-i;return 3*e*e*i*t}function Eg(i,t){return 3*(1-i)*i*i*t}function Tg(i,t){return i*i*i*t}function zs(i,t,e,n,s){return wg(i,t)+Sg(i,e)+Eg(i,n)+Tg(i,s)}class Ag extends qn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(zs(t,s.x,o.x,r.x,a.x),zs(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cg extends qn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(zs(t,s.x,o.x,r.x,a.x),zs(t,s.y,o.y,r.y,a.y),zs(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rg extends qn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lg extends qn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pg extends qn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Os(t,s.x,o.x,r.x),Os(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vh extends qn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Os(t,s.x,o.x,r.x),Os(t,s.y,o.y,r.y),Os(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kg extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Pc(a,l.x,c.x,h.x,u.x),Pc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}}var Ig=Object.freeze({__proto__:null,ArcCurve:xg,CatmullRomCurve3:Hh,CubicBezierCurve:Ag,CubicBezierCurve3:Cg,EllipseCurve:Gh,LineCurve:Rg,LineCurve3:Lg,QuadraticBezierCurve:Pg,QuadraticBezierCurve3:Vh,SplineCurve:kg});class ll extends ve{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new B,d=new Tt,p=new B,m=new B,v=new B;let g=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-g,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=e;y++){const _=n+y*h*s,x=Math.sin(_),T=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*x,u.y=t[S].y,u.z=t[S].x*T,r.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);const w=l[3*S+0]*x,A=l[3*S+1],M=l[3*S+0]*T;c.push(w,A,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,T=x,S=x+t.length,w=x+t.length+1,A=x+1;o.push(T,S,A),o.push(w,A,S)}this.setIndex(o),this.setAttribute("position",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.points,t.segments,t.phiStart,t.phiLength)}}class xs extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new B,h=new Tt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ee extends ve{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],p=[];let m=0;const v=[],g=n/2;let f=0;y(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(p,2));function y(){const x=new B,T=new B;let S=0;const w=(e-t)/n;for(let A=0;A<=o;A++){const M=[],b=A/o,L=b*(e-t)+t;for(let O=0;O<=s;O++){const z=O/s,P=z*l+a,U=Math.sin(P),k=Math.cos(P);T.x=L*U,T.y=-b*n+g,T.z=L*k,u.push(T.x,T.y,T.z),x.set(U,w,k).normalize(),d.push(x.x,x.y,x.z),p.push(z,1-b),M.push(m++)}v.push(M)}for(let A=0;A<s;A++)for(let M=0;M<o;M++){const b=v[M][A],L=v[M+1][A],O=v[M+1][A+1],z=v[M][A+1];(t>0||M!==0)&&(h.push(b,L,z),S+=3),(e>0||M!==o-1)&&(h.push(L,O,z),S+=3)}c.addGroup(f,S,0),f+=S}function _(x){const T=m,S=new Tt,w=new B;let A=0;const M=x===!0?t:e,b=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),m++;const L=m;for(let O=0;O<=s;O++){const P=O/s*l+a,U=Math.cos(P),k=Math.sin(P);w.x=M*k,w.y=g*b,w.z=M*U,u.push(w.x,w.y,w.z),d.push(0,b,0),S.x=U*.5+.5,S.y=k*.5*b+.5,p.push(S.x,S.y),m++}for(let O=0;O<s;O++){const z=T+O,P=L+O;x===!0?h.push(P,P+1,z):h.push(P+1,P,z),A+=3}c.addGroup(f,A,x===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tn extends Ee{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new tn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qo extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(o.slice(),3)),this.setAttribute("uv",new Xt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new B,x=new B,T=new B;for(let S=0;S<e.length;S+=3)p(e[S+0],_),p(e[S+1],x),p(e[S+2],T),l(_,x,T,y)}function l(y,_,x,T){const S=T+1,w=[];for(let A=0;A<=S;A++){w[A]=[];const M=y.clone().lerp(x,A/S),b=_.clone().lerp(x,A/S),L=S-A;for(let O=0;O<=L;O++)O===0&&A===S?w[A][O]=M:w[A][O]=M.clone().lerp(b,O/L)}for(let A=0;A<S;A++)for(let M=0;M<2*(S-A)-1;M++){const b=Math.floor(M/2);M%2===0?(d(w[A][b+1]),d(w[A+1][b]),d(w[A][b])):(d(w[A][b+1]),d(w[A+1][b+1]),d(w[A+1][b]))}}function c(y){const _=new B;for(let x=0;x<o.length;x+=3)_.x=o[x+0],_.y=o[x+1],_.z=o[x+2],_.normalize().multiplyScalar(y),o[x+0]=_.x,o[x+1]=_.y,o[x+2]=_.z}function h(){const y=new B;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];const x=g(y)/2/Math.PI+.5,T=f(y)/Math.PI+.5;r.push(x,1-T)}m(),u()}function u(){for(let y=0;y<r.length;y+=6){const _=r[y+0],x=r[y+2],T=r[y+4],S=Math.max(_,x,T),w=Math.min(_,x,T);S>.9&&w<.1&&(_<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function p(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function m(){const y=new B,_=new B,x=new B,T=new B,S=new Tt,w=new Tt,A=new Tt;for(let M=0,b=0;M<o.length;M+=9,b+=6){y.set(o[M+0],o[M+1],o[M+2]),_.set(o[M+3],o[M+4],o[M+5]),x.set(o[M+6],o[M+7],o[M+8]),S.set(r[b+0],r[b+1]),w.set(r[b+2],r[b+3]),A.set(r[b+4],r[b+5]),T.copy(y).add(_).add(x).divideScalar(3);const L=g(T);v(S,b+0,y,L),v(w,b+2,_,L),v(A,b+4,x,L)}}function v(y,_,x,T){T<0&&y.x===1&&(r[_]=y.x-1),x.x===0&&x.z===0&&(r[_]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qo(t.vertices,t.indices,t.radius,t.details)}}class cl extends Qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}const So=new B,Eo=new B,Br=new B,To=new rn;class Dg extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),o=Math.cos(Fo*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:g,c:f}=To;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),To.getNormal(Br),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const _=(y+1)%3,x=u[y],T=u[_],S=To[h[y]],w=To[h[_]],A=`${x}_${T}`,M=`${T}_${x}`;M in d&&d[M]?(Br.dot(d[M].normal)<=o&&(p.push(S.x,S.y,S.z),p.push(w.x,w.y,w.z)),d[M]=null):A in d||(d[A]={index0:c[y],index1:c[_],normal:Br.clone()})}}for(const m in d)if(d[m]){const{index0:v,index1:g}=d[m];So.fromBufferAttribute(a,v),Eo.fromBufferAttribute(a,g),p.push(So.x,So.y,So.z),p.push(Eo.x,Eo.y,Eo.z)}this.setAttribute("position",new Xt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class hl extends Qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hl(t.radius,t.detail)}}class Ii extends ve{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new B,d=new B,p=[],m=[],v=[],g=[];for(let f=0;f<=n;f++){const y=[],_=f/n;let x=0;f===0&&r===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const S=T/e;u.x=-t*Math.cos(s+S*o)*Math.sin(r+_*a),u.y=t*Math.cos(r+_*a),u.z=t*Math.sin(s+S*o)*Math.sin(r+_*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(S+x,1-_),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){const _=h[f][y+1],x=h[f][y],T=h[f+1][y],S=h[f+1][y+1];(f!==0||r>0)&&p.push(_,x,S),(f!==n-1||l<Math.PI)&&p.push(x,T,S)}this.setIndex(p),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $n extends ve{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new B,u=new B,d=new B;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){const v=m/s*o,g=p/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){const v=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,y=(s+1)*p+m;r.push(v,g,y),r.push(g,f,y)}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wo extends ve{constructor(t=new Vh(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new B,l=new B,c=new Tt;let h=new B;const u=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(p,2));function v(){for(let _=0;_<e;_++)g(_);g(o===!1?e:0),y(),f()}function g(_){h=t.getPointAt(_/e,h);const x=r.normals[_],T=r.binormals[_];for(let S=0;S<=s;S++){const w=S/s*Math.PI*2,A=Math.sin(w),M=-Math.cos(w);l.x=M*x.x+A*T.x,l.y=M*x.y+A*T.y,l.z=M*x.z+A*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const T=(s+1)*(_-1)+(x-1),S=(s+1)*_+(x-1),w=(s+1)*_+x,A=(s+1)*(_-1)+x;m.push(T,S,A),m.push(S,w,A)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wo(new Ig[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class zt extends fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ai extends zt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ua extends fi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wh extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class tr extends Wh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new de,kc=new B,Ic=new B;class Ng{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(kc),Ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ic),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ug extends Ng{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rs extends Wh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Ug}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);const Ct={AIR:0,GRASS:1,DIRT:2,STONE:3,SAND:4,SNOW:5,WATER:6,OAK_WOOD:7,OAK_LEAVES:8,PINE_WOOD:9,PINE_LEAVES:10,WOODEN_PLANKS:11,GLASS:12,BRICKS:13,COBBLESTONE:14,CLAY:15,FLOWER_RED:16,FLOWER_YELLOW:17,MUSHROOM:18,GLOW_BLOCK:19,STONE_BRICKS:20,CRAFT_BENCH:21,GARDEN_PLANTER:22,TIMBER_PILLAR:23,ROOF_TILE:24,STAR_CRYSTAL:25},$o=[{id:0,key:"air",name:"Air",category:"none",solid:!1,transparent:!0,emissive:!1,shape:"none",placeable:!1,breakable:!1,dropId:0,colorSwatch:"#000000",tiles:{top:0,side:0,bottom:0}},{id:1,key:"grass",name:"Meadow Grass",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:1,colorSwatch:"#4cb944",tiles:{top:0,side:1,bottom:2}},{id:2,key:"dirt",name:"Rich Dirt",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:2,colorSwatch:"#8b5a33",tiles:{top:2,side:2,bottom:2}},{id:3,key:"stone",name:"Smooth Stone",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:14,colorSwatch:"#8d96a0",tiles:{top:3,side:3,bottom:3}},{id:4,key:"sand",name:"Warm Sand",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:4,colorSwatch:"#e8d28b",tiles:{top:4,side:4,bottom:4}},{id:5,key:"snow",name:"Fresh Snow",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:5,colorSwatch:"#f1f6fb",tiles:{top:5,side:5,bottom:5}},{id:6,key:"water",name:"Clear Water",category:"terrain",solid:!1,transparent:!0,emissive:!1,shape:"cube",placeable:!0,breakable:!1,dropId:6,colorSwatch:"#38bdf8",tiles:{top:6,side:6,bottom:6}},{id:7,key:"oak_wood",name:"Oak Wood",category:"nature",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:7,colorSwatch:"#7a5230",tiles:{top:8,side:7,bottom:8}},{id:8,key:"oak_leaves",name:"Oak Leaves",category:"nature",solid:!0,transparent:!0,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:8,colorSwatch:"#3da34d",tiles:{top:9,side:9,bottom:9}},{id:9,key:"pine_wood",name:"Pine Wood",category:"nature",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:9,colorSwatch:"#5c3d24",tiles:{top:11,side:10,bottom:11}},{id:10,key:"pine_leaves",name:"Pine Needles",category:"nature",solid:!0,transparent:!0,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:10,colorSwatch:"#266f45",tiles:{top:12,side:12,bottom:12}},{id:11,key:"wooden_planks",name:"Wooden Planks",category:"building",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:11,colorSwatch:"#c89654",tiles:{top:13,side:13,bottom:13}},{id:12,key:"glass",name:"Clear Glass",category:"building",solid:!0,transparent:!0,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:12,colorSwatch:"#bae6fd",tiles:{top:14,side:14,bottom:14}},{id:13,key:"bricks",name:"Red Bricks",category:"building",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:13,colorSwatch:"#c95b49",tiles:{top:15,side:15,bottom:15}},{id:14,key:"cobblestone",name:"Cobblestone",category:"building",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:14,colorSwatch:"#757e88",tiles:{top:16,side:16,bottom:16}},{id:15,key:"clay",name:"Soft Clay",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:15,colorSwatch:"#9fa9b5",tiles:{top:17,side:17,bottom:17}},{id:16,key:"flower_red",name:"Ruby Blossom",category:"decor",solid:!1,transparent:!0,emissive:!1,shape:"cross",placeable:!0,breakable:!0,dropId:16,colorSwatch:"#f43f5e",tiles:{top:18,side:18,bottom:18}},{id:17,key:"flower_yellow",name:"Sun Daisy",category:"decor",solid:!1,transparent:!0,emissive:!1,shape:"cross",placeable:!0,breakable:!0,dropId:17,colorSwatch:"#facc15",tiles:{top:19,side:19,bottom:19}},{id:18,key:"mushroom",name:"Spotted Mushroom",category:"decor",solid:!1,transparent:!0,emissive:!1,shape:"cross",placeable:!0,breakable:!0,dropId:18,colorSwatch:"#ef4444",tiles:{top:20,side:20,bottom:20}},{id:19,key:"glow_block",name:"Amber Lantern",category:"decor",solid:!0,transparent:!1,emissive:!0,shape:"cube",placeable:!0,breakable:!0,dropId:19,colorSwatch:"#fbbf24",tiles:{top:21,side:21,bottom:21}},{id:20,key:"stone_bricks",name:"Stone Bricks",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:20,colorSwatch:"#94a3b8",tiles:{top:22,side:22,bottom:22}},{id:21,key:"craft_bench",name:"Craft Table",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:21,colorSwatch:"#b47b44",tiles:{top:23,side:24,bottom:13}},{id:22,key:"garden_planter",name:"Garden Planter",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:22,colorSwatch:"#57a75b",tiles:{top:25,side:26,bottom:13}},{id:23,key:"timber_pillar",name:"Timber Pillar",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:23,colorSwatch:"#9e6b3f",tiles:{top:8,side:27,bottom:8}},{id:24,key:"roof_tile",name:"Cozy Roof Tile",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:24,colorSwatch:"#d96b43",tiles:{top:28,side:28,bottom:28}},{id:25,key:"star_crystal",name:"Starlight Block",category:"crafted",solid:!0,transparent:!1,emissive:!0,shape:"cube",placeable:!0,breakable:!0,dropId:25,colorSwatch:"#38bdf8",tiles:{top:29,side:29,bottom:29}}],Fa=new Map($o.map(i=>[i.id,i]));new Map($o.map(i=>[i.key,i]));function en(i){return Fa.get(i)||Fa.get(0)}function $h(i=!1){return i?[...$o]:$o.filter(t=>t.id!==0)}function qh(i){return Fa.has(i)}const yn=16,Gn=16,Ao=yn*Gn;function ii(i,t,e=17){let n=i*374761393+t*668265263+e*1442695041|0;return n=(n^n>>13)*1274126177,((n^n>>16)>>>0)/4294967296}function se(i,t,e,n,s){const o=t%yn*Gn,r=Math.floor(t/yn)*Gn;i.fillStyle=s,i.fillRect(o+e,r+n,1,1)}function Fn(i,t,e,n){for(let s=0;s<Gn;s++)for(let o=0;o<Gn;o++){const r=ii(o,s,n),a=Math.min(e.length-1,Math.floor(r*e.length));se(i,t,o,s,e[a])}}function Fg(){const i=document.createElement("canvas");i.width=Ao,i.height=Ao;const t=i.getContext("2d");t.clearRect(0,0,Ao,Ao),Fn(t,0,["#52c445","#47b53c","#62d452","#3ea135"],1),Fn(t,1,["#8f5c36","#7d4f2d","#9b673f","#704526"],2);for(let r=0;r<16;r++){const a=3+Math.floor(ii(r,0,99)*3);for(let l=0;l<a;l++)se(t,1,r,l,l===0?"#62d452":"#47b53c")}Fn(t,2,["#8f5c36","#7d4f2d","#9b673f","#6d4224"],3),Fn(t,3,["#939ca6","#848d97","#a2abb5","#767f89"],4),Fn(t,4,["#eed791","#e5cb80","#f4e1a6","#d8be73"],5),Fn(t,5,["#f8fbff","#edf4fc","#ffffff","#dfe9f5"],6);for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=(a+r)%5===0?"rgba(186,230,253,0.72)":"rgba(56,189,248,0.68)";se(t,6,a,r,l)}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a%4===0||(a+Math.floor(r/3))%5===0;se(t,7,a,r,l?"#634022":"#805530")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=Math.max(Math.abs(a-7.5),Math.abs(r-7.5)),c=l>6.5?"#6a4525":l>3.5?"#cfa46b":"#b88950";se(t,8,a,r,c)}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=ii(a,r,10);l<.14||se(t,9,a,r,l<.45?"#2f8f3d":l<.78?"#45b04f":"#62c967")}for(let r=0;r<16;r++)for(let a=0;a<16;a++)se(t,10,a,r,a%3===0?"#472f1b":"#5e3f25");Fn(t,11,["#b5864c","#c89b60","#5c3d24"],11);for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=ii(a,r,12);l<.12||se(t,12,a,r,l<.5?"#1f5f3c":"#2d7d4f")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=r%4===0||a===8&&Math.floor(r/4)%2===0||a===0&&Math.floor(r/4)%2===1;se(t,13,a,r,l?"#8c6131":ii(a,r,13)>.5?"#cf9d59":"#c18d49")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a===0||r===0||a===15||r===15,c=a+r===6||a+r===7||a===11&&r===4;l?se(t,14,a,r,"rgba(186,230,253,0.95)"):c?se(t,14,a,r,"rgba(255,255,255,0.85)"):se(t,14,a,r,"rgba(224,242,254,0.22)")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=Math.floor(r/4),c=r%4===0||(a+l%2*4)%8===0;se(t,15,a,r,c?"#e2dcd3":ii(a,r,15)>.4?"#c95b49":"#b34b3b")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=(a%5===0||r%5===0)&&ii(a,r,16)>.35;se(t,16,a,r,l?"#525a63":ii(a,r,160)>.5?"#8b949e":"#707982")}Fn(t,17,["#9ca7b3","#a8b3bf","#909aa6"],17),Dc(t,18,"#f43f5e","#fde047"),Dc(t,19,"#facc15","#f97316"),Og(t,20);for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a<=1||r<=1||a>=14||r>=14,c=a>=4&&a<=11&&r>=4&&r<=11;se(t,21,a,r,l?"#92400e":c?"#fef08a":"#f59e0b")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=Math.floor(r/8),c=r%8===0||(a+l%2*8)%16===0;se(t,22,a,r,c?"#64748b":"#aeb8c4")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a%4===0||r%4===0;se(t,23,a,r,a===0||r===0||a===15||r===15?"#6e4724":l?"#8c5c30":"#d8a866")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=r<4;se(t,24,a,r,l?"#8c5c30":a%5===0?"#9c6d3b":"#c79452")}Fn(t,25,["#4f9d45","#654321","#61b854"],25);for(let r=0;r<16;r++)for(let a=0;a<16;a++)se(t,26,a,r,r<3?"#52b788":a%4===0?"#855830":"#b8824c");for(let r=0;r<16;r++)for(let a=0;a<16;a++)se(t,27,a,r,r===1||r===14?"#6b4423":a%3===0?"#916236":"#b57d47");for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=r%4===0||(a+r)%8===0;se(t,28,a,r,l?"#b94f2d":"#de6d46")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a===0||r===0||a===15||r===15,c=Math.abs(a-7.5)+Math.abs(r-7.5)<4.5;se(t,29,a,r,l?"#0284c7":c?"#e0f2fe":"#38bdf8")}const e=new hn(i);e.magFilter=He,e.minFilter=He,e.colorSpace=_e,e.needsUpdate=!0;const n=new Map,s=document.createElement("canvas");s.width=32,s.height=32;const o=s.getContext("2d");o.imageSmoothingEnabled=!1;for(const r of $h(!1)){const a=r.tiles.side,l=a%yn*Gn,c=Math.floor(a/yn)*Gn;o.clearRect(0,0,32,32),o.drawImage(i,l,c,Gn,Gn,2,2,28,28),n.set(r.id,s.toDataURL("image/png"))}return{texture:e,icons:n}}function Dc(i,t,e,n){for(let s=7;s<16;s++)se(i,t,7,s,"#34a853"),se(i,t,8,s,"#2e9649");se(i,t,6,12,"#46c266"),se(i,t,9,11,"#46c266");for(let s=3;s<=7;s++)for(let o=5;o<=10;o++)(o===5||o===10)&&(s===3||s===7)||se(i,t,o,s,e);se(i,t,7,5,n),se(i,t,8,5,n)}function Og(i,t){for(let e=10;e<16;e++)se(i,t,7,e,"#f5ebe0"),se(i,t,8,e,"#e3d5ca");for(let e=5;e<=9;e++)for(let n=4;n<=11;n++){if(e===5&&(n<=5||n>=10))continue;se(i,t,n,e,n===6&&e===7||n===9&&e===6||n===10&&e===8?"#ffffff":"#ef4444")}}function Xh(i){const t=i%yn,e=Math.floor(i/yn),n=.0015,s=t/yn+n,o=(t+1)/yn-n,r=1-e/yn-n,a=1-(e+1)/yn+n;return{u0:s,u1:o,v0:a,v1:r}}function Yh(i,t){const e=en(i);return t==="top"?e.tiles.top:t==="bottom"?e.tiles.bottom:e.tiles.side}function li(i,t,e){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=n^n>>>13|0,n=Math.imul(n,1274126177),((n^n>>>16)>>>0)/4294967296}function Nc(i){return i*i*i*(i*(i*6-15)+10)}function Hr(i,t,e){return i+(t-i)*e}function zg(i,t,e){const n=Math.floor(i),s=Math.floor(t),o=i-n,r=t-s,a=Nc(o),l=Nc(r),c=li(n,s,e),h=li(n+1,s,e),u=li(n,s+1,e),d=li(n+1,s+1,e);return Hr(Hr(c,h,a),Hr(u,d,a),l)}function En(i,t,e,n=4,s=.5,o=2){let r=0,a=1,l=1,c=0;for(let h=0;h<n;h++)r+=zg(i*l,t*l,e+h*1013)*a,c+=a,a*=s,l*=o;return r/c}const ue=16,Ke=80,xe=16,Ti=24;function Ge(i,t,e){return i+e*ue+t*ue*xe}function Bg(i="standard"){return i==="cozy"?{minChunk:-4,maxChunk:3}:i==="vast"?{minChunk:-16,maxChunk:15}:{minChunk:-8,maxChunk:7}}function qo(i,t,e,n="balanced"){if(n==="desert")return En(i*.015,t*.015,e+17,3)>.72?"mountain":"desert";if(n==="snowy")return En(i*.018,t*.018,e+29,3)>.68?"mountain":"snowy";if(n==="forest")return En(i*.01,t*.01,e+41,2)>.55?"forest":"meadow";if(n==="meadow")return En(i*.012,t*.012,e+53,2)>.76?"forest":"meadow";const s=En(i*.0065,t*.0065,e+101,3),o=En(i*.0065,t*.0065,e+202,3);return En(i*.011,t*.011,e+303,3)>.71?"mountain":s>.63&&o<.48?"desert":s<.36?"snowy":o>.56?"forest":"meadow"}function Oa(i,t,e,n="balanced"){const s=En(i*.014,t*.014,e+501,4,.5,2),o=En(i*.045,t*.045,e+601,2),r=Math.abs(En(i*.0085,t*.0085,e+701,3)-.5),a=qo(i,t,e,n);let l=27+(s-.5)*16+(o-.5)*4;if(n==="islands"&&(l-=6.5),a==="meadow"?l=26+(s-.5)*7+(o-.5)*2:a==="desert"?l=26+(s-.45)*11:a==="mountain"?l+=12+Math.max(0,s-.5)*24:a==="snowy"&&(l+=5),r<.036&&a!=="mountain"){const c=(1-r/.036)*7;l-=c}return Math.max(6,Math.min(Ke-14,Math.round(l)))}function Gg(i,t,e,n){if(n!=="forest"&&n!=="meadow"&&n!=="snowy")return null;const s=n==="forest"?.962:n==="snowy"?.985:.992,o=li(i,t,e+888);if(o<s)return null;for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++)if(!(r===0&&a===0)&&li(i+r,t+a,e+888)>o)return null;return n==="snowy"||n==="forest"&&li(i,t,e+999)>.68?"pine":"oak"}function Hg(i,t,e,n){for(let o=1;o<=4;o++)e+o<Ke&&(i[Ge(t,e+o,n)]=Ct.OAK_WOOD);for(let o=3;o<=5;o++){const r=o===5?1:2;for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){if(Math.abs(a)===2&&Math.abs(l)===2&&o===4)continue;const c=t+a,h=n+l,u=e+o;c>=0&&c<ue&&h>=0&&h<xe&&u<Ke&&i[Ge(c,u,h)]===Ct.AIR&&(i[Ge(c,u,h)]=Ct.OAK_LEAVES)}}}function Vg(i,t,e,n){for(let r=1;r<=5;r++)e+r<Ke&&(i[Ge(t,e+r,n)]=Ct.PINE_WOOD);const o=[{dy:2,r:2},{dy:3,r:2},{dy:4,r:1},{dy:5,r:1},{dy:6,r:0}];for(const r of o)for(let a=-r.r;a<=r.r;a++)for(let l=-r.r;l<=r.r;l++){if(r.r===2&&Math.abs(a)===2&&Math.abs(l)===2)continue;const c=t+a,h=n+l,u=e+r.dy;c>=0&&c<ue&&h>=0&&h<xe&&u<Ke&&i[Ge(c,u,h)]===Ct.AIR&&(i[Ge(c,u,h)]=Ct.PINE_LEAVES)}}function Wg(i,t,e,n="balanced"){const s=new Uint8Array(ue*Ke*xe),o=new Int16Array(ue*xe),r=new Array(ue*xe);for(let a=0;a<xe;a++)for(let l=0;l<ue;l++){const c=i*ue+l,h=t*xe+a,u=qo(c,h,e,n),d=Oa(c,h,e,n);o[l+a*ue]=d,r[l+a*ue]=u;for(let p=0;p<=d;p++){let m=Ct.STONE;p===d?d<=Ti+1?m=u==="snowy"?Ct.SNOW:Ct.SAND:u==="desert"?m=Ct.SAND:u==="snowy"||u==="mountain"&&d>42?m=Ct.SNOW:u==="mountain"&&d>34?m=Ct.STONE:m=Ct.GRASS:p>=d-3&&(u==="desert"||d<=Ti+1?m=p===d-3&&d<=Ti?Ct.CLAY:Ct.SAND:u==="mountain"&&d>34?m=Ct.STONE:m=Ct.DIRT),s[Ge(l,p,a)]=m}if(d<Ti)for(let p=d+1;p<=Ti;p++)s[Ge(l,p,a)]=Ct.WATER}for(let a=-2;a<xe+2;a++)for(let l=-2;l<ue+2;l++){const c=i*ue+l,h=t*xe+a,u=qo(c,h,e,n),d=Oa(c,h,e,n);if(d<=Ti+1)continue;const p=Gg(c,h,e,u);if(p==="oak")Hg(s,l,d,a);else if(p==="pine")Vg(s,l,d,a);else if(l>=0&&l<ue&&a>=0&&a<xe){const m=li(c,h,e+1451);(u==="meadow"||u==="forest")&&m>.945&&d+1<Ke?m>.985&&u==="forest"?s[Ge(l,d+1,a)]=Ct.MUSHROOM:m>.965?s[Ge(l,d+1,a)]=Ct.FLOWER_YELLOW:s[Ge(l,d+1,a)]=Ct.FLOWER_RED:(u==="desert"||u==="mountain")&&m>.986&&d+1<Ke&&(s[Ge(l,d+1,a)]=Ct.COBBLESTONE)}}return s}function Kh(i,t="balanced"){for(let e=0;e<=48;e+=4)for(let n=-e;n<=e;n+=4)for(let s=-e;s<=e;s+=4){const o=8+n,r=8+s,a=Oa(o,r,i,t);if(a>Ti+1&&a<Ke-10)return{x:o+.5,y:a+2.2,z:r+.5}}return{x:8.5,y:40,z:8.5}}const $g=[{name:"top",dir:[0,1,0],shade:1,corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[1,0,0],[0,0,1]]},{name:"bottom",dir:[0,-1,0],shade:.62,corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[1,0,0],[0,0,1]]},{name:"north",dir:[0,0,-1],shade:.82,corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[1,0,0],[0,1,0]]},{name:"south",dir:[0,0,1],shade:.86,corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[1,0,0],[0,1,0]]},{name:"east",dir:[1,0,0],shade:.78,corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[0,0,1],[0,1,0]]},{name:"west",dir:[-1,0,0],shade:.75,corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[0,0,1],[0,1,0]]}];function Uc(){return{positions:[],normals:[],uvs:[],colors:[],indices:[]}}function Fc(i){if(i.positions.length===0)return null;const t=new ve;return t.setAttribute("position",new Xt(i.positions,3)),t.setAttribute("normal",new Xt(i.normals,3)),t.setAttribute("uv",new Xt(i.uvs,2)),t.setAttribute("color",new Xt(i.colors,3)),t.setIndex(i.indices),t.computeBoundingSphere(),t}function Co(i){if(i===0)return!1;const t=en(i);return t.solid&&!t.transparent}function qg(i,t,e,n,s,o){const[r,a,l]=n.dir,c=i+r,h=t+a,u=e+l,[d,p]=n.aoAxes,m=s[0]*d[0]+s[1]*d[1]+s[2]*d[2]>.5?1:-1,v=s[0]*p[0]+s[1]*p[1]+s[2]*p[2]>.5?1:-1;Co(c+d[0]*m,h+d[1]*m,u+d[2]*m);const g=Co(o(c+d[0]*m,h+d[1]*m,u+d[2]*m))?1:0,f=Co(o(c+p[0]*v,h+p[1]*v,u+p[2]*v))?1:0,y=g&&f||Co(o(c+d[0]*m+p[0]*v,h+d[1]*m+p[1]*v,u+d[2]*m+p[2]*v))?1:0;return 1-(g+f+y)*.14}function Xg(i,t,e,n,s){const o=Yh(s,"side"),{u0:r,u1:a,v0:l,v1:c}=Xh(o),h=[[[t+.15,e,n+.15],[t+.85,e,n+.85],[t+.85,e+.88,n+.85],[t+.15,e+.88,n+.15]],[[t+.85,e,n+.15],[t+.15,e,n+.85],[t+.15,e+.88,n+.85],[t+.85,e+.88,n+.15]]];for(const u of h)for(const d of[!1,!0]){const p=i.positions.length/3,m=d?[u[1],u[0],u[3],u[2]]:u;for(const v of m)i.positions.push(v[0],v[1],v[2]),i.normals.push(0,1,0),i.colors.push(.95,.95,.95);i.uvs.push(r,l,a,l,a,c,r,c),i.indices.push(p,p+1,p+2,p,p+2,p+3)}}function Yg(i,t,e,n,s="medium"){const o=Uc(),r=Uc(),a=s!=="low",l=i*ue,c=t*xe;for(let h=0;h<Ke;h++)for(let u=0;u<xe;u++)for(let d=0;d<ue;d++){const p=e[d+u*ue+h*ue*xe];if(p===0)continue;const m=en(p);if(m.shape==="cross"){Xg(r,d,h,u,p);continue}const v=l+d,g=c+u,f=m.transparent?r:o,y=p===6;for(const _ of $g){const[x,T,S]=_.dir,w=n(v+x,h+T,g+S),A=en(w);if(w!==0&&(!A.transparent&&A.shape==="cube"||m.transparent&&w===p))continue;const M=Yh(p,_.name==="top"||_.name==="bottom"?_.name:"side"),{u0:b,u1:L,v0:O,v1:z}=Xh(M),P=f.positions.length/3,U=[1,1,1,1];for(let k=0;k<4;k++){const N=_.corners[k],D=y&&N[1]===1&&n(v,h+1,g)===0?-.14:0;f.positions.push(d+N[0],h+N[1]+D,u+N[2]),f.normals.push(x,T,S);const I=_.uvCorners[k],F=I[0]===0?b:L,H=I[1]===0?O:z;f.uvs.push(F,H);const Z=a&&!m.transparent&&!m.emissive?qg(v,h,g,_,N,n):1;U[k]=Z;const it=(m.emissive?1.15:_.shade)*Z;f.colors.push(it,it,it)}U[0]+U[2]>U[1]+U[3]?f.indices.push(P,P+1,P+2,P,P+2,P+3):f.indices.push(P+1,P+2,P+3,P+1,P+3,P)}}return{opaqueGeometry:Fc(o),transparentGeometry:Fc(r)}}function Sn(i,t){return`${i},${t}`}function Vr(i,t){const e=Math.floor(i/ue),n=Math.floor(t/xe),s=(i%ue+ue)%ue,o=(t%xe+xe)%xe;return{cx:e,cz:n,lx:s,lz:o}}class Kg{constructor({worldData:t,scene:e,opaqueMaterial:n,transparentMaterial:s,onDirtyChange:o}){var r,a,l,c;this.worldId=t.world_id,this.seed=t.seed,this.biomePreference=((r=t.world_gen)==null?void 0:r.biome_preference)||"balanced",this.worldSize=((a=t.world_gen)==null?void 0:a.world_size)||"standard",this.bounds=Bg(this.worldSize),this.scene=e,this.opaqueMaterial=n,this.transparentMaterial=s,this.onDirtyChange=o||(()=>{}),this.graphicsQuality=((l=t.settings)==null?void 0:l.graphics_quality)||"medium",this.renderDistance=((c=t.settings)==null?void 0:c.render_distance)||4,this.chunks=new Map,this.persistedDeltas=new Map,this.dirtyChunks=new Map,this.loadingSet=new Set,this.rebuildQueue=new Set,this.disposed=!1}isChunkInBounds(t,e){return t>=this.bounds.minChunk&&t<=this.bounds.maxChunk&&e>=this.bounds.minChunk&&e<=this.bounds.maxChunk}getWorldBlockBounds(){return{minX:this.bounds.minChunk*ue+1,maxX:(this.bounds.maxChunk+1)*ue-2,minZ:this.bounds.minChunk*xe+1,maxZ:(this.bounds.maxChunk+1)*xe-2}}getBlock(t,e,n){const s=Math.floor(e);if(s<0||s>=Ke)return 0;const o=Math.floor(t),r=Math.floor(n),{cx:a,cz:l,lx:c,lz:h}=Vr(o,r),u=this.chunks.get(Sn(a,l));return u?u.voxels[Ge(c,s,h)]:0}setBlock(t,e,n,s){const o=Math.floor(e);if(o<1||o>=Ke-1)return!1;const r=Math.floor(t),a=Math.floor(n),{cx:l,cz:c,lx:h,lz:u}=Vr(r,a);if(!this.isChunkInBounds(l,c))return!1;const d=Sn(l,c),p=this.chunks.get(d);if(!p)return!1;const m=Ge(h,o,u);if(p.voxels[m]===s)return!1;p.voxels[m]=s;const g=`${h},${o},${u}`;return this.persistedDeltas.has(d)||this.persistedDeltas.set(d,new Map),this.persistedDeltas.get(d).set(g,s),this.dirtyChunks.has(d)||this.dirtyChunks.set(d,new Map),this.dirtyChunks.get(d).set(g,s),this.onDirtyChange(),this.rebuildQueue.add(d),h===0&&this.rebuildQueue.add(Sn(l-1,c)),h===ue-1&&this.rebuildQueue.add(Sn(l+1,c)),u===0&&this.rebuildQueue.add(Sn(l,c-1)),u===xe-1&&this.rebuildQueue.add(Sn(l,c+1)),!0}async ensureChunksAround(t,e,n){const{cx:s,cz:o}=Vr(Math.floor(t),Math.floor(e)),r=this.renderDistance,a=r+2;for(const[u,d]of this.chunks.entries())(Math.abs(d.cx-s)>a||Math.abs(d.cz-o)>a)&&(this._disposeChunkMeshes(d),this.chunks.delete(u));const l=[];for(let u=-r;u<=r;u++)for(let d=-r;d<=r;d++){const p=s+d,m=o+u;if(!this.isChunkInBounds(p,m))continue;const v=Sn(p,m);!this.chunks.has(v)&&!this.loadingSet.has(v)&&l.push({cx:p,cz:m,dist:d*d+u*u})}if(l.sort((u,d)=>u.dist-d.dist),l.length===0){this.flushRebuildQueue(4);return}let c=0;const h=4;for(let u=0;u<l.length;u+=h){if(this.disposed)return;const d=l.slice(u,u+h);await Promise.all(d.map(async({cx:p,cz:m})=>{await this._loadSingleChunk(p,m),c+=1,n&&n(c,l.length)})),this.flushRebuildQueue(8)}}async _loadSingleChunk(t,e){const n=Sn(t,e);if(!(this.chunks.has(n)||this.loadingSet.has(n))){this.loadingSet.add(n);try{const s=Wg(t,e,this.seed,this.biomePreference);let o=this.persistedDeltas.get(n);if(!o){o=new Map;try{const r=await ee.getChunk(this.worldId,t,e);if(r!=null&&r.changes)for(const[a,l]of Object.entries(r.changes))o.set(a,l)}catch{}this.persistedDeltas.set(n,o)}for(const[r,a]of o.entries()){const[l,c,h]=r.split(",").map(Number);l>=0&&l<ue&&c>=0&&c<Ke&&h>=0&&h<xe&&(s[Ge(l,c,h)]=a)}if(this.disposed)return;this.chunks.set(n,{cx:t,cz:e,voxels:s,opaqueMesh:null,transMesh:null}),this.rebuildQueue.add(n);for(const[r,a]of[[t-1,e],[t+1,e],[t,e-1],[t,e+1]]){const l=Sn(r,a);this.chunks.has(l)&&this.rebuildQueue.add(l)}}finally{this.loadingSet.delete(n)}}}flushRebuildQueue(t=4){if(this.disposed||this.rebuildQueue.size===0)return;let e=0;for(const n of this.rebuildQueue){if(e>=t)break;this.rebuildQueue.delete(n);const s=this.chunks.get(n);s&&(this._buildChunkMeshes(s),e+=1)}}rebuildAllLoadedChunks(){for(const t of this.chunks.keys())this.rebuildQueue.add(t);this.flushRebuildQueue(999)}_buildChunkMeshes(t){this._disposeChunkMeshes(t);const{opaqueGeometry:e,transparentGeometry:n}=Yg(t.cx,t.cz,t.voxels,(r,a,l)=>this.getBlock(r,a,l),this.graphicsQuality),s=t.cx*ue,o=t.cz*xe;if(e){const r=new at(e,this.opaqueMaterial);r.position.set(s,0,o),r.receiveShadow=!0,r.castShadow=this.graphicsQuality==="high",this.scene.add(r),t.opaqueMesh=r}if(n){const r=new at(n,this.transparentMaterial);r.position.set(s,0,o),this.scene.add(r),t.transMesh=r}}_disposeChunkMeshes(t){t.opaqueMesh&&(this.scene.remove(t.opaqueMesh),t.opaqueMesh.geometry.dispose(),t.opaqueMesh=null),t.transMesh&&(this.scene.remove(t.transMesh),t.transMesh.geometry.dispose(),t.transMesh=null)}collectDirtyChunksPayload(){const t=[];for(const[e,n]of this.dirtyChunks.entries()){if(n.size===0)continue;const[s,o]=e.split(",").map(Number),r={};for(const[a,l]of n.entries())r[a]=l;t.push({chunk_x:s,chunk_z:o,changes:r})}return t}acknowledgeSavedChunks(t){for(const e of t){const n=Sn(e.chunk_x,e.chunk_z),s=this.dirtyChunks.get(n);if(s){for(const[o,r]of Object.entries(e.changes))s.get(o)===r&&s.delete(o);s.size===0&&this.dirtyChunks.delete(n)}}}hasDirtyChunks(){return this.dirtyChunks.size>0}dispose(){this.disposed=!0;for(const t of this.chunks.values())this._disposeChunkMeshes(t);this.chunks.clear(),this.rebuildQueue.clear()}}const ei=.28,Oc=1.72,jg=1.54,zc=24,Zg=8.4,Jg=5.4,Qg=8.3;class tv{constructor({camera:t,domElement:e,worldManager:n,initialPlayer:s,sensitivity:o=1,onStep:r}){var a,l,c,h,u;this.camera=t,this.domElement=e,this.world=n,this.sensitivity=o,this.onStep=r||(()=>{}),this.position=new B(((a=s==null?void 0:s.position)==null?void 0:a.x)??8.5,((l=s==null?void 0:s.position)==null?void 0:l.y)??40,((c=s==null?void 0:s.position)==null?void 0:c.z)??8.5),this.velocity=new B(0,0,0),this.yaw=((h=s==null?void 0:s.rotation)==null?void 0:h.yaw)??0,this.pitch=((u=s==null?void 0:s.rotation)==null?void 0:u.pitch)??-.1,this.onGround=!1,this.inWater=!1,this.stepAccum=0,this.keys=new Set,this.touchMove={forward:0,right:0,jump:!1,sprint:!1},this.pointerLocked=!1,this.enabled=!1,this._forward=new B,this._right=new B,this._moveDir=new B,this._onKeyDown=d=>{this.keys.add(d.code)},this._onKeyUp=d=>{this.keys.delete(d.code)},this._onMouseMove=d=>{!this.pointerLocked||!this.enabled||this.applyLookDelta(d.movementX,d.movementY)},this._onPointerLockChange=()=>{this.pointerLocked=document.pointerLockElement===this.domElement},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),document.addEventListener("mousemove",this._onMouseMove),document.addEventListener("pointerlockchange",this._onPointerLockChange),this.syncCamera()}applyLookDelta(t,e){if(!this.enabled)return;const n=.0021*this.sensitivity;this.yaw-=t*n,this.pitch-=e*n;const s=Math.PI/2-.03;this.pitch=Math.max(-s,Math.min(s,this.pitch))}setTouchMove(t){this.touchMove={...this.touchMove,...t}}requestLock(){var t,e;if(document.pointerLockElement!==this.domElement)try{const n=(e=(t=this.domElement).requestPointerLock)==null?void 0:e.call(t);n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}}releaseLock(){var t;document.pointerLockElement===this.domElement&&((t=document.exitPointerLock)==null||t.call(document)),this.keys.clear(),this.touchMove={forward:0,right:0,jump:!1,sprint:!1}}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.touchMove={forward:0,right:0,jump:!1,sprint:!1})}isSolidAt(t,e,n){const s=this.world.getBlock(t,e,n);return s===0?!1:en(s).solid}collidesAt(t,e,n){const s=Math.floor(t-ei),o=Math.floor(t+ei),r=Math.floor(e),a=Math.floor(e+Oc-.02),l=Math.floor(n-ei),c=Math.floor(n+ei);for(let h=r;h<=a;h++)for(let u=l;u<=c;u++)for(let d=s;d<=o;d++)if(this.isSolidAt(d,h,u))return!0;return!1}blockIntersectsPlayer(t,e,n){return t+1>this.position.x-ei&&t<this.position.x+ei&&e+1>this.position.y&&e<this.position.y+Oc&&n+1>this.position.z-ei&&n<this.position.z+ei}ensureNotStuck(){let t=0;for(;this.collidesAt(this.position.x,this.position.y,this.position.z)&&t<40;)this.position.y+=1,t+=1;this.syncCamera()}update(t){if(!this.enabled)return;const e=Math.min(t,.05),n=this.world.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.4),Math.floor(this.position.z));this.inWater=n===6;let s=this.touchMove.forward||0,o=this.touchMove.right||0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(o+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(o-=1),s=Math.max(-1,Math.min(1,s)),o=Math.max(-1,Math.min(1,o)),this._forward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize(),this._right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize(),this._moveDir.set(0,0,0).addScaledVector(this._forward,s).addScaledVector(this._right,o),this._moveDir.lengthSq()>1&&this._moveDir.normalize();const a=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchMove.sprint?Qg:Jg)*(this.inWater?.65:1),l=this.onGround?14:7;this.velocity.x+=(this._moveDir.x*a-this.velocity.x)*Math.min(1,l*e),this.velocity.z+=(this._moveDir.z*a-this.velocity.z)*Math.min(1,l*e);const c=this.keys.has("Space")||this.touchMove.jump;this.inWater?(this.velocity.y-=zc*.28*e,c&&(this.velocity.y=4.6),this.velocity.y=Math.max(-5,Math.min(5,this.velocity.y))):(this.velocity.y-=zc*e,c&&this.onGround&&(this.velocity.y=Zg,this.onGround=!1));const h=this.position.x+this.velocity.x*e;this.collidesAt(h,this.position.y,this.position.z)?this.velocity.x=0:this.position.x=h;const u=this.position.z+this.velocity.z*e;this.collidesAt(this.position.x,this.position.y,u)?this.velocity.z=0:this.position.z=u;const d=this.position.y+this.velocity.y*e;this.collidesAt(this.position.x,d,this.position.z)?(this.velocity.y<0&&(this.onGround=!0),this.velocity.y=0):(this.position.y=d,this.onGround=!1);const p=this.world.getWorldBlockBounds();if(this.position.x=Math.max(p.minX,Math.min(p.maxX,this.position.x)),this.position.z=Math.max(p.minZ,Math.min(p.maxZ,this.position.z)),this.position.y<-3||this.position.y>Ke+40){const v=Kh(this.world.seed,this.world.biomePreference);this.position.set(v.x,v.y,v.z),this.velocity.set(0,0,0)}const m=Math.hypot(this.velocity.x,this.velocity.z)*e;if(this.onGround&&m>.002&&(this.stepAccum+=m,this.stepAccum>=1.85)){this.stepAccum=0;const v=this.world.getBlock(Math.floor(this.position.x),Math.floor(this.position.y-.2),Math.floor(this.position.z));this.onStep(v)}this.syncCamera()}syncCamera(){this.camera.position.set(this.position.x,this.position.y+jg,this.position.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch}getLookDirection(){const t=new B(0,0,-1);return t.applyEuler(this.camera.rotation),t.normalize()}serialize(){return{position:{x:Number(this.position.x.toFixed(3)),y:Number(this.position.y.toFixed(3)),z:Number(this.position.z.toFixed(3))},rotation:{yaw:Number(this.yaw.toFixed(4)),pitch:Number(this.pitch.toFixed(4))}}}dispose(){this.releaseLock(),window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),document.removeEventListener("mousemove",this._onMouseMove),document.removeEventListener("pointerlockchange",this._onPointerLockChange)}}function ev(i,t,e,n){let s=Math.floor(i.x),o=Math.floor(i.y),r=Math.floor(i.z);const a=t.x,l=t.y,c=t.z,h=a>0?1:a<0?-1:0,u=l>0?1:l<0?-1:0,d=c>0?1:c<0?-1:0,p=a!==0?Math.abs(1/a):1/0,m=l!==0?Math.abs(1/l):1/0,v=c!==0?Math.abs(1/c):1/0;let g=a>0?(s+1-i.x)*p:a<0?(i.x-s)*p:1/0,f=l>0?(o+1-i.y)*m:l<0?(i.y-o)*m:1/0,y=c>0?(r+1-i.z)*v:c<0?(i.z-r)*v:1/0,_=0,x=0,T=0,S=0;for(;S<=e;){const w=n(s,o,r);if(w!==0){const A=en(w);if(w!==6&&A.shape!=="none")return{hit:!0,blockId:w,blockPos:{x:s,y:o,z:r},normal:{x:_,y:x,z:T},placePos:{x:s+_,y:o+x,z:r+T},distance:S}}g<f?g<y?(S=g,s+=h,g+=p,_=-h,x=0,T=0):(S=y,r+=d,y+=v,_=0,x=0,T=-d):f<y?(S=f,o+=u,f+=m,_=0,x=-u,T=0):(S=y,r+=d,y+=v,_=0,x=0,T=-d)}return{hit:!1}}const Wr=9,nv=27,Ai=99;function za(){return{block_id:0,count:0}}function $r(i){return!i||!qh(i.block_id)||i.block_id===0||i.count<=0?za():{block_id:Number(i.block_id),count:Math.min(Ai,Math.max(0,Math.floor(i.count)))}}class iv{constructor({gameMode:t="creative",savedInventory:e=null}={}){this.gameMode=t,this.selectedSlot=Math.max(0,Math.min(Wr-1,(e==null?void 0:e.selected_slot)??0)),this.hotbar=Array.from({length:Wr},(n,s)=>{var o;return $r((o=e==null?void 0:e.hotbar)==null?void 0:o[s])}),this.backpack=Array.from({length:nv},(n,s)=>{var o;return $r((o=e==null?void 0:e.backpack)==null?void 0:o[s])})}getSelectedSlotData(){return this.hotbar[this.selectedSlot]}getSelectedBlockId(){const t=this.hotbar[this.selectedSlot];return!t||t.block_id===0||t.count<=0?0:t.block_id}selectSlot(t){return t>=0&&t<Wr?(this.selectedSlot=t,!0):!1}setSlot(t,e,n,s=1){const o=t==="hotbar"?this.hotbar:this.backpack;return e<0||e>=o.length?!1:(o[e]=$r({block_id:n,count:s}),!0)}swapSlots(t,e,n,s){const o=t==="hotbar"?this.hotbar:this.backpack,r=n==="hotbar"?this.hotbar:this.backpack;if(e<0||e>=o.length||s<0||s>=r.length)return!1;const a=o[e];return o[e]=r[s],r[s]=a,!0}addItem(t,e=1){if(!qh(t)||t===0||e<=0)return 0;if(this.gameMode==="creative"){const s=this.hotbar.find(r=>r.block_id===t);if(s)return s.count=Ai,e;const o=this.hotbar.findIndex(r=>r.block_id===0);return o!==-1?(this.hotbar[o]={block_id:t,count:Ai},e):(this.hotbar[this.selectedSlot]={block_id:t,count:Ai},e)}let n=e;for(const s of[this.hotbar,this.backpack])for(const o of s)if(o.block_id===t&&o.count<Ai){const r=Math.min(n,Ai-o.count);if(o.count+=r,n-=r,n===0)return e}for(const s of[this.hotbar,this.backpack])for(let o=0;o<s.length;o++)if(s[o].block_id===0){const r=Math.min(n,Ai);if(s[o]={block_id:t,count:r},n-=r,n===0)return e}return e-n}consumeSelected(t=1){const e=this.hotbar[this.selectedSlot];return!e||e.block_id===0||e.count<=0?!1:this.gameMode==="creative"?!0:e.count<t?!1:(e.count-=t,e.count<=0&&(this.hotbar[this.selectedSlot]=za()),!0)}countItem(t){if(this.gameMode==="creative")return 999;let e=0;for(const n of[...this.hotbar,...this.backpack])n.block_id===t&&(e+=n.count);return e}hasItems(t){return this.gameMode==="creative"?!0:t.every(e=>this.countItem(e.blockId)>=e.count)}consumeItems(t){if(this.gameMode==="creative")return!0;if(!this.hasItems(t))return!1;for(const e of t){let n=e.count;for(const s of[this.hotbar,this.backpack]){for(let o=0;o<s.length;o++)if(s[o].block_id===e.blockId){const r=Math.min(n,s[o].count);if(s[o].count-=r,n-=r,s[o].count<=0&&(s[o]=za()),n===0)break}if(n===0)break}}return!0}serialize(){return{selected_slot:this.selectedSlot,hotbar:this.hotbar.map(t=>({block_id:t.block_id,count:t.count})),backpack:this.backpack.map(t=>({block_id:t.block_id,count:t.count}))}}}const sv=240,Bc=new Dt(8900346),Gc=new Dt(16492921),Hc=new Dt(1451079),Vc=new Dt(12379903),Wc=new Dt(16303003),$c=new Dt(1780562);class ov{constructor({scene:t,initialTime:e=.28,cycleEnabled:n=!0,graphicsQuality:s="medium"}){if(this.scene=t,this.timeOfDay=e,this.cycleEnabled=n,this.hemiLight=new tr(14677247,6058566,.85),this.scene.add(this.hemiLight),this.sunLight=new rs(16775398,1.05),this.sunLight.castShadow=s==="high",this.sunLight.castShadow){this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=160;const a=48;this.sunLight.shadow.camera.left=-a,this.sunLight.shadow.camera.right=a,this.sunLight.shadow.camera.top=a,this.sunLight.shadow.camera.bottom=-a}this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.sunMesh=new at(new It(10,10,10),new Se({color:16769126,fog:!1})),this.scene.add(this.sunMesh),this.moonMesh=new at(new It(7,7,7),new Se({color:14870768,fog:!1})),this.scene.add(this.moonMesh);const o=[];for(let a=0;a<360;a++){const l=Math.random()*Math.PI*2,c=Math.acos(Math.random()*.88+.12),h=130;o.push(h*Math.sin(c)*Math.cos(l),h*Math.cos(c),h*Math.sin(c)*Math.sin(l))}const r=new ve;r.setAttribute("position",new Xt(o,3)),this.starMaterial=new Jo({color:16777215,size:1.5,transparent:!0,opacity:0,fog:!1}),this.stars=new rl(r,this.starMaterial),this.scene.add(this.stars),this._skyColor=new Dt,this._fogColor=new Dt,this.update(0,new B(8,30,8))}setCycleEnabled(t){this.cycleEnabled=t,t||(this.timeOfDay=.42)}getPhaseLabel(){if(!this.cycleEnabled)return"Permanent Day";const t=this.timeOfDay;return t>=.22&&t<.34?"Morning":t>=.34&&t<.68?"Daytime":t>=.68&&t<.8?"Sunset":"Starry Night"}update(t,e){this.cycleEnabled&&(this.timeOfDay=(this.timeOfDay+t/sv)%1);const n=(this.timeOfDay-.25)*Math.PI*2,s=110,o=Math.cos(n)*s,r=Math.sin(n)*s,a=-28;this.sunMesh.position.set(e.x+o,e.y+r,e.z+a),this.moonMesh.position.set(e.x-o,e.y-r,e.z-a),this.stars.position.set(e.x,e.y*.5,e.z);const l=Math.sin(n);if(l>=.18)this._skyColor.copy(Bc),this._fogColor.copy(Vc);else if(l>-.18){const h=(l+.18)/.36;if(h>.5){const u=(h-.5)*2;this._skyColor.copy(Gc).lerp(Bc,u),this._fogColor.copy(Wc).lerp(Vc,u)}else{const u=h*2;this._skyColor.copy(Hc).lerp(Gc,u),this._fogColor.copy($c).lerp(Wc,u)}}else this._skyColor.copy(Hc),this._fogColor.copy($c);this.scene.background=this._skyColor,this.scene.fog&&this.scene.fog.color.copy(this._fogColor);const c=Math.max(0,Math.min(1,(l+.2)/.6));this.hemiLight.intensity=.38+c*.55,this.sunLight.intensity=.18+c*.95,l>-.1?this.sunLight.position.set(e.x+o*.5,e.y+Math.max(15,r*.5),e.z+a*.5):this.sunLight.position.set(e.x-o*.5,e.y+40,e.z-a*.5),this.sunLight.target.position.copy(e),this.starMaterial.opacity=Math.max(0,Math.min(.95,(-l-.05)*2.2)),this.sunMesh.visible=l>-.2,this.moonMesh.visible=l<.2}dispose(){this.sunMesh.geometry.dispose(),this.sunMesh.material.dispose(),this.moonMesh.geometry.dispose(),this.moonMesh.material.dispose(),this.stars.geometry.dispose(),this.starMaterial.dispose()}}function Ue(i,t,e,n){const s=new It(i,t,e),o=new Ua({color:n});return new at(s,o)}function rv(){const i=new ce,t=Ue(.46,.34,.56,15984850);t.position.set(0,.22,0);const e=Ue(.32,.28,.32,16314594);e.position.set(0,.44,.22);const n=Ue(.08,.22,.08,15259063);n.position.set(-.09,.68,.2);const s=n.clone();s.position.x=.09;const o=Ue(.14,.14,.14,16777215);o.position.set(0,.22,-.3);const r=Ue(.05,.05,.04,1976635);r.position.set(-.1,.48,.38);const a=r.clone();return a.position.x=.1,i.add(t,e,n,s,o,r,a),{group:i}}function av(){const i=new ce,t=Ue(.56,.24,.62,3114330);t.position.set(0,.2,0);const e=Ue(.42,.08,.46,4766584);e.position.set(0,.34,0);const n=Ue(.2,.18,.22,6869905);n.position.set(0,.18,.38);const s=Ue(.04,.04,.04,1976635);s.position.set(-.07,.22,.49);const o=s.clone();return o.position.x=.07,i.add(t,e,n,s,o),{group:i}}function lv(){const i=new ce,t=Ue(.24,.22,.32,3718648);t.position.set(0,.2,0);const e=Ue(.18,.14,.22,16707722);e.position.set(0,.14,.04);const n=Ue(.08,.06,.1,16096779);n.position.set(0,.22,.2);const s=Ue(.18,.04,.22,165063);s.position.set(-.2,.24,0);const o=s.clone();return o.position.x=.2,i.add(t,e,n,s,o),{group:i,wingL:s,wingR:o}}function cv(i){const t=new ce,e=Ue(.05,.05,.24,3359061),n=Ue(.22,.02,.24,i);n.position.set(-.13,0,0);const s=Ue(.22,.02,.24,i);return s.position.set(.13,0,0),t.add(e,n,s),{group:t,wingL:n,wingR:s}}class hv{constructor({scene:t,worldManager:e}){this.scene=t,this.world=e,this.animals=[],this.maxAnimals=14,this.spawnTimer=0}_findGroundY(t,e){const n=Math.floor(t),s=Math.floor(e);for(let o=74;o>=10;o--){const r=this.world.getBlock(n,o,s);if(r!==0){const a=en(r);if(r===6)return{y:o,blockId:r,water:!0};if(a.solid)return{y:o+1,blockId:r,water:!1}}}return null}spawnNearPlayer(t){if(this.animals.length>=this.maxAnimals)return;const e=Math.random()*Math.PI*2,n=10+Math.random()*20,s=t.x+Math.cos(e)*n,o=t.z+Math.sin(e)*n,r=this._findGroundY(s,o);if(!r||r.water)return;let a="rabbit";r.blockId===4?a="turtle":Math.random()<.3?a="butterfly":Math.random()<.45&&(a="bird");let l;if(a==="rabbit")l=rv();else if(a==="turtle")l=av();else if(a==="bird")l=lv();else{const h=[16020150,16436245,10980346,3718648];l=cv(h[Math.floor(Math.random()*h.length)])}const c=a==="butterfly"?r.y+1.1:a==="bird"?r.y+.6:r.y;l.group.position.set(s,c,o),this.scene.add(l.group),this.animals.push({type:a,...l,x:s,y:c,z:o,yaw:Math.random()*Math.PI*2,phase:Math.random()*Math.PI*2,turnTimer:1+Math.random()*3})}update(t,e){const n=Math.min(t,.05);this.spawnTimer+=n,this.spawnTimer>1.2&&(this.spawnTimer=0,this.spawnNearPlayer(e));for(let s=this.animals.length-1;s>=0;s--){const o=this.animals[s];if((o.x-e.x)**2+(o.z-e.z)**2>2304){this._removeAnimal(s);continue}o.phase+=n*(o.type==="butterfly"?11:o.type==="bird"?7:4.5),o.turnTimer-=n,o.turnTimer<=0&&(o.yaw+=(Math.random()-.5)*1.8,o.turnTimer=1.5+Math.random()*3.5);const a=o.type==="turtle"?.65:o.type==="butterfly"?1.8:1.35,l=o.x+Math.sin(o.yaw)*a*n,c=o.z+Math.cos(o.yaw)*a*n,h=this._findGroundY(l,c);if(!h||h.water||Math.abs(h.y-o.y)>2.4)o.yaw+=Math.PI*.75;else if(o.x=l,o.z=c,o.type==="butterfly")o.y=h.y+1+Math.sin(o.phase*.5)*.35,o.wingL.rotation.z=Math.sin(o.phase)*.7,o.wingR.rotation.z=-Math.sin(o.phase)*.7;else if(o.type==="bird")o.y=h.y+.4+Math.abs(Math.sin(o.phase*.6))*.85,o.wingL.rotation.z=Math.sin(o.phase*1.5)*.6,o.wingR.rotation.z=-Math.sin(o.phase*1.5)*.6;else if(o.type==="rabbit"){const u=Math.max(0,Math.sin(o.phase))*.32;o.y=h.y+u}else o.y=h.y;o.group.position.set(o.x,o.y,o.z),o.group.rotation.y=o.yaw}}_removeAnimal(t){const e=this.animals[t];this.scene.remove(e.group),e.group.traverse(n=>{n.isMesh&&(n.geometry.dispose(),n.material.dispose())}),this.animals.splice(t,1)}dispose(){for(;this.animals.length>0;)this._removeAnimal(this.animals.length-1)}}class dv{constructor({volume:t=.7,ambientEnabled:e=!0,muted:n=!1}={}){this.ctx=null,this.masterGain=null,this.volume=t,this.ambientEnabled=e,this.muted=n,this._chirpTimer=null}_ensureContext(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;const t=window.AudioContext||window.webkitAudioContext;return t?(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:this.volume,this.masterGain.connect(this.ctx.destination),this._startAmbientLoop(),!0):!1}unlock(){this._ensureContext()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&(this.masterGain.gain.value=this.muted?0:this.volume)}setMuted(t){this.muted=!!t,this.masterGain&&(this.masterGain.gain.value=this.muted?0:this.volume)}setAmbientEnabled(t){this.ambientEnabled=!!t}playStep(t=1){if(this.muted||this.volume<=0||!this._ensureContext())return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain(),o=t===3||t===14?190:t===4?120:145;n.type="triangle",n.frequency.setValueAtTime(o+Math.random()*25,e),n.frequency.exponentialRampToValueAtTime(65,e+.06),s.gain.setValueAtTime(.08,e),s.gain.exponentialRampToValueAtTime(.001,e+.065),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.07)}playPlace(){if(this.muted||this.volume<=0||!this._ensureContext())return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(240,t),e.frequency.exponentialRampToValueAtTime(380,t+.07),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.095)}playBreak(){if(this.muted||this.volume<=0||!this._ensureContext())return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(180,t),e.frequency.exponentialRampToValueAtTime(75,t+.11),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.125)}playChime(){if(this.muted||this.volume<=0||!this._ensureContext())return;[523.25,659.25,783.99].forEach((e,n)=>{const s=this.ctx.currentTime+n*.08,o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e,s),r.gain.setValueAtTime(.12,s),r.gain.exponentialRampToValueAtTime(.001,s+.25),o.connect(r),r.connect(this.masterGain),o.start(s),o.stop(s+.26)})}_startAmbientLoop(){this._chirpTimer||(this._chirpTimer=setInterval(()=>{if(!this.ambientEnabled||this.muted||this.volume<=0||!this.ctx||this.ctx.state!=="running"||Math.random()>.55)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain(),s=1400+Math.random()*500;e.type="sine",e.frequency.setValueAtTime(s,t),e.frequency.exponentialRampToValueAtTime(s*1.25,t+.07),e.frequency.exponentialRampToValueAtTime(s*.95,t+.14),n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.035,t+.03),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.17)},4500))}dispose(){this._chirpTimer&&(clearInterval(this._chirpTimer),this._chirpTimer=null),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}const qr=[{id:"build_home",title:"Build a Cozy Home",description:"Place 12 building blocks (planks, bricks, glass, stone, or roof tiles).",target:12,statKey:"buildingBlocksPlaced",badgeTitle:"Junior Architect"},{id:"plant_garden",title:"Plant a Happy Garden",description:"Place 4 flowers, mushrooms, or garden planters.",target:4,statKey:"gardenBlocksPlaced",badgeTitle:"Garden Friend"},{id:"sky_tower",title:"Create a Lookout Tower",description:"Place a block high up at altitude Y >= 44.",target:1,statKey:"highBlocksPlaced",badgeTitle:"Cloud Toucher"},{id:"bridge_builder",title:"Build a Bridge",description:"Place 5 blocks above water or across a valley.",target:5,statKey:"bridgeBlocksPlaced",badgeTitle:"Bridge Engineer"},{id:"biome_explorer",title:"Explore Different Biomes",description:"Visit at least 2 biomes (e.g. Meadow, Forest, Desert, Snowy, Mountain).",target:2,statKey:"biomesDiscoveredCount",badgeTitle:"World Explorer"},{id:"craft_master",title:"Workshop Crafter",description:"Craft 2 items in the Crafting Station.",target:2,statKey:"itemsCrafted",badgeTitle:"Master Crafter"}],uv=new Set([Ct.WOODEN_PLANKS,Ct.BRICKS,Ct.GLASS,Ct.COBBLESTONE,Ct.STONE_BRICKS,Ct.TIMBER_PILLAR,Ct.ROOF_TILE,Ct.GLOW_BLOCK,Ct.CRAFT_BENCH]),fv=new Set([Ct.FLOWER_RED,Ct.FLOWER_YELLOW,Ct.MUSHROOM,Ct.GARDEN_PLANTER]);class pv{constructor({savedAchievements:t,savedMissions:e,onUnlock:n}){this.unlocked=new Set((t==null?void 0:t.unlocked)||[]),this.stats={...(t==null?void 0:t.stats)||{}},this.completed=new Set((e==null?void 0:e.completed)||[]),this.discoveredBiomes=new Set,this.onUnlock=n||(()=>{})}recordBlockPlaced(t,e,n){this._inc("totalBlocksPlaced",1),uv.has(t)&&this._inc("buildingBlocksPlaced",1),fv.has(t)&&this._inc("gardenBlocksPlaced",1),e>=44&&this._inc("highBlocksPlaced",1),(n===Ct.WATER||n===Ct.AIR)&&this._inc("bridgeBlocksPlaced",1),this._evaluate()}recordBlockBroken(){this._inc("blocksBroken",1),this._evaluate()}recordCraft(){this._inc("itemsCrafted",1),this._evaluate()}recordBiome(t){!t||this.discoveredBiomes.has(t)||(this.discoveredBiomes.add(t),this.stats.biomesDiscoveredCount=Math.max(this.stats.biomesDiscoveredCount||0,this.discoveredBiomes.size),this._evaluate())}_inc(t,e){this.stats[t]=(this.stats[t]||0)+e}_evaluate(){for(const t of qr)(this.stats[t.statKey]||0)>=t.target&&!this.completed.has(t.id)&&(this.completed.add(t.id),this.unlocked.add(t.id),this.onUnlock(t))}getMissionList(){return qr.map(t=>{const e=Math.min(t.target,this.stats[t.statKey]||0);return{...t,current:e,done:this.completed.has(t.id)}})}serialize(){const t={};for(const e of qr)t[e.id]=this.stats[e.statKey]||0;return{achievements:{unlocked:Array.from(this.unlocked),stats:{...this.stats}},missions:{completed:Array.from(this.completed),progress:t}}}}class mv{constructor({worldId:t,initialRevision:e,buildSavePayload:n,worldManager:s,onStatusChange:o,onConflict:r}){this.worldId=t,this.revision=e,this.buildSavePayload=n,this.worldManager=s,this.onStatusChange=o||(()=>{}),this.onConflict=r||(()=>{}),this.hasUnsavedMeta=!1,this.isSaving=!1,this.status="saved",this.lastError="",this._timer=null,this._disposed=!1}startAutosave(t=25e3){this.stopAutosave(),this._timer=setInterval(()=>{this.hasPendingChanges()&&this.saveNow({isAutosave:!0})},t)}stopAutosave(){this._timer&&(clearInterval(this._timer),this._timer=null)}markDirty(){this.hasUnsavedMeta=!0,this.isSaving||this._setStatus("unsaved")}hasPendingChanges(){return this.hasUnsavedMeta||this.worldManager.hasDirtyChunks()}_setStatus(t,e=""){this.status=t,this.lastError=e,this.onStatusChange(t,e)}async saveNow({force:t=!1,isAutosave:e=!1}={}){if(this._disposed||this.isSaving)return!1;if(!t&&!this.hasPendingChanges())return this._setStatus("saved"),!0;this.isSaving=!0,this._setStatus("saving");const n=this.worldManager.collectDirtyChunksPayload(),s=this.buildSavePayload();try{const o=await ee.saveWorld(this.worldId,{expected_revision:this.revision,...s,chunks:n});return this.revision=o.revision,this.worldManager.acknowledgeSavedChunks(n),this.hasUnsavedMeta=this.worldManager.hasDirtyChunks(),this._setStatus(this.hasUnsavedMeta?"unsaved":"saved"),!0}catch(o){if(o.status===409)return this._setStatus("error","Revision conflict"),this.onConflict(o.payload||{}),!1;const r=e?"Offline — will retry":o.message||"Save failed";return this._setStatus("error",r),!1}finally{this.isSaving=!1}}dispose(){this._disposed=!0,this.stopAutosave()}}const gv=[{id:"planks_from_oak",name:"Wooden Planks (from Oak)",category:"building",ingredients:[{blockId:Ct.OAK_WOOD,count:1}],result:{blockId:Ct.WOODEN_PLANKS,count:4}},{id:"planks_from_pine",name:"Wooden Planks (from Pine)",category:"building",ingredients:[{blockId:Ct.PINE_WOOD,count:1}],result:{blockId:Ct.WOODEN_PLANKS,count:4}},{id:"glass_from_sand",name:"Clear Glass",category:"building",ingredients:[{blockId:Ct.SAND,count:2}],result:{blockId:Ct.GLASS,count:2}},{id:"stone_bricks",name:"Carved Stone Bricks",category:"building",ingredients:[{blockId:Ct.COBBLESTONE,count:2}],result:{blockId:Ct.STONE_BRICKS,count:4}},{id:"red_bricks",name:"Red Bricks",category:"building",ingredients:[{blockId:Ct.CLAY,count:2}],result:{blockId:Ct.BRICKS,count:4}},{id:"craft_bench",name:"Craft Table",category:"furniture",ingredients:[{blockId:Ct.WOODEN_PLANKS,count:4}],result:{blockId:Ct.CRAFT_BENCH,count:1}},{id:"timber_pillar",name:"Timber Pillars",category:"building",ingredients:[{blockId:Ct.OAK_WOOD,count:2}],result:{blockId:Ct.TIMBER_PILLAR,count:4}},{id:"cozy_roof_tile",name:"Cozy Roof Tiles",category:"building",ingredients:[{blockId:Ct.CLAY,count:2},{blockId:Ct.BRICKS,count:2}],result:{blockId:Ct.ROOF_TILE,count:4}},{id:"garden_planter",name:"Garden Planter",category:"garden",ingredients:[{blockId:Ct.WOODEN_PLANKS,count:2},{blockId:Ct.DIRT,count:1},{blockId:Ct.FLOWER_RED,count:1}],result:{blockId:Ct.GARDEN_PLANTER,count:2}},{id:"amber_lantern",name:"Amber Glow Lantern",category:"decor",ingredients:[{blockId:Ct.WOODEN_PLANKS,count:2},{blockId:Ct.SAND,count:1}],result:{blockId:Ct.GLOW_BLOCK,count:2}},{id:"star_crystal",name:"Starlight Block",category:"decor",ingredients:[{blockId:Ct.GLASS,count:2},{blockId:Ct.GLOW_BLOCK,count:1}],result:{blockId:Ct.STAR_CRYSTAL,count:2}}];function jh(i,t){return t.hasItems(i.ingredients)}function vv(i,t){return!jh(i,t)||!t.consumeItems(i.ingredients)?!1:(t.addItem(i.result.blockId,i.result.count),!0)}class yv{constructor({container:t,worldData:e,icons:n,inventory:s,missionManager:o,settings:r,callbacks:a}){this.container=t,this.worldData=e,this.icons=n,this.inventory=s,this.missionManager=o,this.settings=r,this.callbacks=a,this.activeModal="start",this.swapSelection=null,this.root=document.createElement("div"),this.root.innerHTML=`
      <div class="bw-crosshair" id="bw-crosshair" style="display:none;"></div>

      <div class="bw-top-hud">
        <div class="bw-hud-group">
          <div class="bw-hud-pill">
            <span>🌍 ${_t(e.name)}</span>
            <span style="opacity:0.75;">(${e.game_mode==="creative"?"Creative":"Adventure"})</span>
          </div>
          <div class="bw-hud-pill" id="bw-biome-pill">Biome: Meadow</div>
          <div class="bw-hud-pill" id="bw-time-pill">☀️ Daytime</div>
          <div class="bw-hud-pill" id="bw-save-pill">
            <span class="bw-save-dot" id="bw-save-dot"></span>
            <span id="bw-save-text">Saved</span>
          </div>
        </div>

        <div class="bw-hud-group">
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-inv">🎒 Inventory (E)</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-craft">🛠️ Craft (C)</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-missions">⭐ Missions (M)</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-touch">📱 Touch</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-mute">🔊 Sound</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-menu">☰ Menu (Esc)</button>
        </div>
      </div>

      <div class="bw-hotbar-wrap">
        <div class="bw-selected-label" id="bw-selected-label">Meadow Grass</div>
        <div class="bw-hotbar" id="bw-hotbar"></div>
      </div>

      <div id="bw-overlay-host"></div>
      <div id="bw-toast-host"></div>
    `,this.container.appendChild(this.root),this.crosshairEl=this.root.querySelector("#bw-crosshair"),this.biomePill=this.root.querySelector("#bw-biome-pill"),this.timePill=this.root.querySelector("#bw-time-pill"),this.saveDot=this.root.querySelector("#bw-save-dot"),this.saveText=this.root.querySelector("#bw-save-text"),this.hotbarEl=this.root.querySelector("#bw-hotbar"),this.selectedLabelEl=this.root.querySelector("#bw-selected-label"),this.overlayHost=this.root.querySelector("#bw-overlay-host"),this.toastHost=this.root.querySelector("#bw-toast-host"),this.muteBtn=this.root.querySelector("#hud-btn-mute"),this.touchBtn=this.root.querySelector("#hud-btn-touch"),this.root.querySelector("#hud-btn-inv").addEventListener("click",()=>this.openModal("inventory")),this.root.querySelector("#hud-btn-craft").addEventListener("click",()=>this.openModal("crafting")),this.root.querySelector("#hud-btn-missions").addEventListener("click",()=>this.openModal("missions")),this.root.querySelector("#hud-btn-menu").addEventListener("click",()=>this.openModal("pause")),this.touchBtn.addEventListener("click",()=>{var l,c;(c=(l=this.callbacks).onToggleTouchControls)==null||c.call(l)}),this.muteBtn.addEventListener("click",()=>{this.callbacks.onToggleMute()}),this.renderHotbar(),this.renderOverlay()}setTouchLabel(t){this.touchBtn.textContent=t?"📱 Touch: ON":"📱 Touch"}setMuteLabel(t){this.muteBtn.textContent=t?"🔇 Muted":"🔊 Sound"}updateHudInfo({biome:t,phaseLabel:e}){if(t){const n=t.charAt(0).toUpperCase()+t.slice(1);this.biomePill.textContent=`🌿 ${n}`}if(e){const n=e.includes("Night")?"🌙":e==="Sunset"?"🌅":"☀️";this.timePill.textContent=`${n} ${e}`}}updateSaveStatus(t,e=""){this.saveDot.className="bw-save-dot",t==="saved"?this.saveText.textContent="Saved":t==="unsaved"?(this.saveDot.classList.add("unsaved"),this.saveText.textContent="Unsaved changes"):t==="saving"?(this.saveDot.classList.add("saving"),this.saveText.textContent="Saving..."):(this.saveDot.classList.add("error"),this.saveText.textContent=e||"Save failed")}showAchievementToast(t){const e=document.createElement("div");e.className="bw-achievement-toast",e.textContent=`🏆 Badge Unlocked: ${t.badgeTitle}! (${t.title})`,this.toastHost.appendChild(e),setTimeout(()=>e.remove(),4200)}renderHotbar(){this.hotbarEl.innerHTML="";const t=this.inventory.gameMode==="creative";this.inventory.hotbar.forEach((n,s)=>{const o=document.createElement("button");o.type="button",o.className=`bw-slot ${this.inventory.selectedSlot===s?"active":""}`;const r=n.block_id?this.icons.get(n.block_id):"";o.innerHTML=`
        <span class="bw-slot-key">${s+1}</span>
        ${r?`<img src="${r}" alt="" />`:""}
        ${n.block_id&&!t?`<span class="bw-slot-count">${n.count}</span>`:""}
      `,o.addEventListener("click",()=>{this.inventory.selectSlot(s),this.renderHotbar(),this.callbacks.onHotbarSelect(s)}),this.hotbarEl.appendChild(o)});const e=this.inventory.getSelectedBlockId();this.selectedLabelEl.textContent=e?en(e).name:"Empty Hand"}openModal(t,e=null){this.activeModal=t,this.conflictData=e,this.swapSelection=null,t!=="none"&&this.callbacks.onModalOpen(),this.renderOverlay()}closeModalsAndResume(){this.activeModal="none",this.swapSelection=null,this.renderOverlay(),this.callbacks.onResumePlay()}renderOverlay(){var e;if(this.crosshairEl.style.display=this.activeModal==="none"?"block":"none",this.overlayHost.innerHTML="",this.activeModal==="none")return;const t=document.createElement("div");t.className="bw-overlay",this.activeModal==="start"?(t.innerHTML=`
        <div class="bw-panel bw-panel-narrow" style="text-align:center;">
          <h2 style="margin:0 0 8px;font-size:1.6rem;font-weight:900;">Ready to Explore?</h2>
          <p style="margin:0 0 18px;color:#475569;line-height:1.5;">
            Click below to lock your mouse and start building in <strong>${_t(this.worldData.name)}</strong>.
            Press <strong>Esc</strong> anytime to pause or open the menu.
          </p>
          <div style="background:#f1f5f9;border-radius:16px;padding:12px 14px;text-align:left;font-size:0.86rem;line-height:1.6;margin-bottom:18px;">
            <strong>Desktop:</strong> WASD Move • Space Jump • Left/Right Click Break/Place<br/>
            <strong>Touch / iPad:</strong> Left Thumbstick Move • Drag Screen Look • Break/Place Buttons
          </div>
          <button class="btn btn-primary" id="bw-start-play-btn" style="width:100%;">▶ Tap or Click to Start Playing</button>
        </div>
      `,t.querySelector("#bw-start-play-btn").addEventListener("click",()=>{this.closeModalsAndResume()})):this.activeModal==="pause"?(t.innerHTML=`
        <div class="bw-panel bw-panel-narrow">
          <h2 style="margin:0 0 6px;font-size:1.5rem;font-weight:900;">Game Paused</h2>
          <p style="margin:0;color:#64748b;font-size:0.9rem;">World: ${_t(this.worldData.name)} • Seed: ${this.worldData.seed}</p>
          <div class="bw-menu-stack">
            <button class="btn btn-primary" id="pm-resume">▶ Resume Playing</button>
            <button class="btn btn-sky" id="pm-save">💾 Save World Now</button>
            <button class="btn btn-amber" id="pm-save-exit">💾 Save & Exit to Worlds</button>
            <button class="btn btn-secondary" id="pm-inv">🎒 Inventory</button>
            <button class="btn btn-secondary" id="pm-craft">🛠️ Crafting Station</button>
            <button class="btn btn-secondary" id="pm-settings">⚙️ Settings</button>
            <button class="btn btn-secondary" id="pm-controls">🎮 Controls & Replay Tutorial</button>
            <button class="btn btn-secondary" id="pm-home">🏠 Return to Game Center</button>
          </div>
        </div>
      `,t.querySelector("#pm-resume").addEventListener("click",()=>this.closeModalsAndResume()),t.querySelector("#pm-save").addEventListener("click",async n=>{n.target.textContent="Saving...",await this.callbacks.onSaveNow(),n.target.textContent="✓ Saved!"}),t.querySelector("#pm-save-exit").addEventListener("click",async()=>{await this.callbacks.onSaveAndExit()}),t.querySelector("#pm-inv").addEventListener("click",()=>this.openModal("inventory")),t.querySelector("#pm-craft").addEventListener("click",()=>this.openModal("crafting")),t.querySelector("#pm-settings").addEventListener("click",()=>this.openModal("settings")),t.querySelector("#pm-controls").addEventListener("click",()=>this.openModal("controls")),t.querySelector("#pm-home").addEventListener("click",()=>this.callbacks.onExitHome())):this.activeModal==="inventory"?this._renderInventoryPanel(t):this.activeModal==="crafting"?this._renderCraftingPanel(t):this.activeModal==="missions"?this._renderMissionsPanel(t):this.activeModal==="settings"?this._renderSettingsPanel(t):this.activeModal==="controls"?this._renderControlsPanel(t):this.activeModal==="conflict"&&(t.innerHTML=`
        <div class="bw-panel bw-panel-narrow">
          <h2 style="margin:0 0 8px;color:#b91c1c;">World Updated Elsewhere</h2>
          <p style="color:#475569;line-height:1.5;">
            Another browser or computer on your home network saved newer changes to this world
            (server revision #${_t(((e=this.conflictData)==null?void 0:e.current_revision)??"?")}).
            To prevent losing that work, reload the latest world before continuing.
          </p>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
            <button class="btn btn-secondary btn-sm" id="cf-lobby">Exit to Worlds</button>
            <button class="btn btn-primary btn-sm" id="cf-reload">↻ Reload Latest World</button>
          </div>
        </div>
      `,t.querySelector("#cf-lobby").addEventListener("click",()=>this.callbacks.onExitLobby()),t.querySelector("#cf-reload").addEventListener("click",()=>window.location.reload())),this.overlayHost.appendChild(t)}_renderInventoryPanel(t){const e=this.inventory.gameMode==="creative",n=$h(!1);t.innerHTML=`
      <div class="bw-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div>
            <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Inventory & Hotbar</h2>
            <p style="margin:2px 0 0;color:#64748b;font-size:0.86rem;">
              Drag-and-drop or click two slots to swap items. ${e?"Click any block below to add it to your hotbar!":""}
            </p>
          </div>
          <button class="btn btn-primary btn-sm" id="inv-done">Done</button>
        </div>

        <div style="font-size:0.82rem;font-weight:800;color:#475569;margin-bottom:6px;">HOTBAR (Keys 1–9)</div>
        <div class="bw-inv-grid" id="inv-hotbar-grid" style="margin-bottom:14px;"></div>

        <div style="font-size:0.82rem;font-weight:800;color:#475569;margin-bottom:6px;">BACKPACK</div>
        <div class="bw-inv-grid" id="inv-backpack-grid"></div>

        ${e?`
          <div style="font-size:0.82rem;font-weight:800;color:#166534;margin:16px 0 4px;">
            CREATIVE BLOCK CATALOG (Click to equip)
          </div>
          <div class="bw-catalog-grid" id="inv-creative-catalog"></div>
        `:""}
      </div>
    `,t.querySelector("#inv-done").addEventListener("click",()=>this.closeModalsAndResume());const s=(r,a,l)=>{l.forEach((c,h)=>{const u=document.createElement("div");u.className="bw-inv-slot",u.draggable=c.block_id!==0,this.swapSelection&&this.swapSelection.area===a&&this.swapSelection.idx===h&&u.classList.add("selected-swap");const d=c.block_id?this.icons.get(c.block_id):"",p=c.block_id?en(c.block_id):null;u.title=p?p.name:"Empty Slot",u.innerHTML=`
          ${d?`<img src="${d}" alt="" />`:""}
          ${c.block_id&&!e?`<span class="bw-slot-count">${c.count}</span>`:""}
        `,u.addEventListener("dragstart",m=>{m.dataTransfer.setData("text/plain",JSON.stringify({area:a,idx:h}))}),u.addEventListener("dragover",m=>m.preventDefault()),u.addEventListener("drop",m=>{m.preventDefault();try{const v=JSON.parse(m.dataTransfer.getData("text/plain"));this.inventory.swapSlots(v.area,v.idx,a,h),this.callbacks.onInventoryChange(),this.renderHotbar(),this.renderOverlay()}catch{}}),u.addEventListener("click",()=>{this.swapSelection?(this.inventory.swapSlots(this.swapSelection.area,this.swapSelection.idx,a,h),this.swapSelection=null,this.callbacks.onInventoryChange(),this.renderHotbar(),this.renderOverlay()):(this.swapSelection={area:a,idx:h},this.renderOverlay())}),r.appendChild(u)})};s(t.querySelector("#inv-hotbar-grid"),"hotbar",this.inventory.hotbar),s(t.querySelector("#inv-backpack-grid"),"backpack",this.inventory.backpack);const o=t.querySelector("#inv-creative-catalog");if(o)for(const r of n){const a=document.createElement("button");a.type="button",a.className="bw-catalog-item",a.innerHTML=`
          <img src="${this.icons.get(r.id)}" alt="" />
          <span>${_t(r.name)}</span>
        `,a.addEventListener("click",()=>{this.inventory.addItem(r.id,99),this.callbacks.onInventoryChange(),this.renderHotbar(),this.renderOverlay()}),o.appendChild(a)}}_renderCraftingPanel(t){const e=this.inventory.gameMode==="creative";t.innerHTML=`
      <div class="bw-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div>
            <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Crafting Workshop</h2>
            <p style="margin:2px 0 0;color:#64748b;font-size:0.86rem;">
              Turn gathered wood, stone, sand, and clay into building blocks and decorations!
            </p>
          </div>
          <button class="btn btn-primary btn-sm" id="craft-done">Done</button>
        </div>
        <div id="craft-list"></div>
      </div>
    `,t.querySelector("#craft-done").addEventListener("click",()=>this.closeModalsAndResume());const n=t.querySelector("#craft-list");for(const s of gv){const o=jh(s,this.inventory),r=en(s.result.blockId),a=document.createElement("div");a.className="bw-craft-row";const l=s.ingredients.map(c=>{const h=en(c.blockId),u=this.inventory.countItem(c.blockId);return`
            <span class="bw-ing-chip ${e||u>=c.count?"":"missing"}">
              <img src="${this.icons.get(c.blockId)}" alt="" />
              ${c.count}× ${_t(h.name)} ${e?"":`(${u})`}
            </span>
          `}).join(" + ");a.innerHTML=`
        <div>
          <div style="font-weight:900;margin-bottom:6px;">${_t(s.name)}</div>
          <div class="bw-craft-ingredients">${l}</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="bw-ing-chip" style="border-color:#86efac;background:#f0fdf4;">
            <img src="${this.icons.get(s.result.blockId)}" alt="" />
            → ${s.result.count}× ${_t(r.name)}
          </span>
          <button class="btn ${o?"btn-primary":"btn-secondary"} btn-sm" ${o?"":"disabled style='opacity:0.5;cursor:not-allowed;'"} data-craft-btn>Craft</button>
        </div>
      `,a.querySelector("[data-craft-btn]").addEventListener("click",()=>{vv(s,this.inventory)&&(this.callbacks.onCraftSuccess(),this.renderHotbar(),this.renderOverlay())}),n.appendChild(a)}}_renderMissionsPanel(t){const e=this.missionManager.getMissionList();t.innerHTML=`
      <div class="bw-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div>
            <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Missions & Badges</h2>
            <p style="margin:2px 0 0;color:#64748b;font-size:0.86rem;">Optional fun goals to inspire your building and exploring!</p>
          </div>
          <button class="btn btn-primary btn-sm" id="mis-done">Done</button>
        </div>
        <div id="missions-list"></div>
      </div>
    `,t.querySelector("#mis-done").addEventListener("click",()=>this.closeModalsAndResume());const n=t.querySelector("#missions-list");for(const s of e){const o=document.createElement("div");o.className="bw-craft-row",o.style.borderColor=s.done?"#86efac":"#e2e8f0",o.style.background=s.done?"#f0fdf4":"#f8fafc",o.innerHTML=`
        <div>
          <div style="font-weight:900;">${s.done?"🏆":"⭐"} ${_t(s.title)}</div>
          <div style="font-size:0.86rem;color:#475569;margin-top:2px;">${_t(s.description)}</div>
        </div>
        <div style="text-align:right;">
          <span class="pill ${s.done?"pill-green":"pill-sky"}">
            ${s.done?`Badge: ${_t(s.badgeTitle)}`:`${s.current} / ${s.target}`}
          </span>
        </div>
      `,n.appendChild(o)}}_renderSettingsPanel(t){const e=this.settings;t.innerHTML=`
      <div class="bw-panel bw-panel-narrow">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Game Settings</h2>
          <button class="btn btn-secondary btn-sm" id="set-back">← Back</button>
        </div>
        <div class="bw-menu-stack">
          <div class="field">
            <label for="st-gfx">Graphics Quality</label>
            <select id="st-gfx">
              <option value="low" ${e.graphics_quality==="low"?"selected":""}>Low (Best for older laptops)</option>
              <option value="medium" ${e.graphics_quality==="medium"?"selected":""}>Medium (Smooth + AO)</option>
              <option value="high" ${e.graphics_quality==="high"?"selected":""}>High (Shadows + High Detail)</option>
            </select>
          </div>
          <div class="field">
            <label for="st-rd">Render Distance (<span id="st-rd-val">${e.render_distance}</span> chunks)</label>
            <input id="st-rd" type="range" min="2" max="6" value="${e.render_distance}" />
          </div>
          <div class="field">
            <label for="st-sens">Mouse Sensitivity (<span id="st-sens-val">${e.mouse_sensitivity.toFixed(1)}</span>)</label>
            <input id="st-sens" type="range" min="0.3" max="2.5" step="0.1" value="${e.mouse_sensitivity}" />
          </div>
          <div class="field">
            <label for="st-vol">Sound Volume (<span id="st-vol-val">${Math.round(e.sound_volume*100)}%</span>)</label>
            <input id="st-vol" type="range" min="0" max="1" step="0.05" value="${e.sound_volume}" />
          </div>
          <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
            <input id="st-amb" type="checkbox" ${e.ambient_sound?"checked":""} />
            Play Peaceful Nature Sounds
          </label>
          <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
            <input id="st-dn" type="checkbox" ${e.day_night_enabled?"checked":""} />
            Day / Night Cycle (uncheck for permanent daytime)
          </label>
          <button class="btn btn-sky btn-sm" id="st-fullscreen">⛶ Toggle Fullscreen</button>
          <button class="btn btn-primary" id="st-apply">Apply & Resume</button>
        </div>
      </div>
    `;const n=t.querySelector("#st-rd"),s=t.querySelector("#st-sens"),o=t.querySelector("#st-vol");n.addEventListener("input",()=>{t.querySelector("#st-rd-val").textContent=n.value}),s.addEventListener("input",()=>{t.querySelector("#st-sens-val").textContent=Number(s.value).toFixed(1)}),o.addEventListener("input",()=>{t.querySelector("#st-vol-val").textContent=`${Math.round(Number(o.value)*100)}%`}),t.querySelector("#st-fullscreen").addEventListener("click",()=>{var r,a,l;document.fullscreenElement?(l=document.exitFullscreen)==null||l.call(document).catch(()=>{}):(a=(r=document.documentElement).requestFullscreen)==null||a.call(r).catch(()=>{})}),t.querySelector("#set-back").addEventListener("click",()=>this.openModal("pause")),t.querySelector("#st-apply").addEventListener("click",()=>{this.callbacks.onUpdateSettings({graphics_quality:t.querySelector("#st-gfx").value,render_distance:Number(n.value),mouse_sensitivity:Number(s.value),sound_volume:Number(o.value),ambient_sound:t.querySelector("#st-amb").checked,day_night_enabled:t.querySelector("#st-dn").checked}),this.closeModalsAndResume()})}_renderControlsPanel(t){t.innerHTML=`
      <div class="bw-panel bw-panel-narrow">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Controls Guide</h2>
          <button class="btn btn-secondary btn-sm" id="ctl-back">← Back</button>
        </div>
        <div style="background:#f8fafc;border-radius:16px;padding:14px;line-height:1.75;font-size:0.94rem;">
          <strong>W / A / S / D</strong> — Walk forward, left, back, right<br/>
          <strong>Space</strong> — Jump / Swim up in water<br/>
          <strong>Shift</strong> — Walk faster<br/>
          <strong>Mouse Move</strong> — Look around<br/>
          <strong>Left Click</strong> — Remove block<br/>
          <strong>Right Click</strong> — Place selected block<br/>
          <strong>1–9 or Scroll</strong> — Switch hotbar block<br/>
          <strong>E</strong> — Inventory • <strong>C</strong> — Crafting • <strong>M</strong> — Missions<br/>
          <strong>Ctrl + S</strong> — Quick Save • <strong>Esc</strong> — Pause Menu
        </div>
        <div style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;">
          <button class="btn btn-sky btn-sm" id="ctl-replay-tut">Replay Tutorial</button>
          <button class="btn btn-primary btn-sm" id="ctl-resume">Resume Playing</button>
        </div>
      </div>
    `,t.querySelector("#ctl-back").addEventListener("click",()=>this.openModal("pause")),t.querySelector("#ctl-resume").addEventListener("click",()=>this.closeModalsAndResume()),t.querySelector("#ctl-replay-tut").addEventListener("click",()=>{this.callbacks.onReplayTutorial(),this.closeModalsAndResume()})}dispose(){this.root.remove()}}const ks=[{id:"move",title:"1. Move Around",text:"Use W, A, S, D keys to walk around. Hold Shift to walk faster and press Space to jump!"},{id:"look",title:"2. Look Around",text:"Click the game screen and move your mouse to look around the 3D world."},{id:"select",title:"3. Select a Block",text:"Press keys 1–9 or scroll your mouse wheel to pick a block in your bottom hotbar."},{id:"place",title:"4. Place a Block",text:"Aim at the ground or a wall and Right-Click to place your selected block!"},{id:"break",title:"5. Remove a Block",text:"Aim at any block nearby and Left-Click to remove it (and collect it in Adventure Mode)."},{id:"inventory",title:"6. Open Inventory & Crafting",text:"Press E for Inventory or C for Crafting to organize blocks and craft new items!"},{id:"save",title:"7. Save Your World",text:"Blockwood autosaves every 25 seconds! You can also press Esc anytime to Save & Exit."}];class xv{constructor({completed:t=!1,onComplete:e,onSkip:n}){this.completed=t,this.stepIndex=0,this.onComplete=e||(()=>{}),this.onSkip=n||(()=>{}),this.el=document.createElement("div"),this.el.className="bw-tutorial-card",this.el.style.display=t?"none":"block",this.render()}mount(t){t.appendChild(this.el)}replay(){this.completed=!1,this.stepIndex=0,this.el.style.display="block",this.render()}recordAction(t){if(this.completed)return;const e=ks[this.stepIndex];e&&e.id===t&&this.nextStep()}nextStep(){this.stepIndex+1<ks.length?(this.stepIndex+=1,this.render()):(this.completed=!0,this.el.style.display="none",this.onComplete())}skip(){this.completed=!0,this.el.style.display="none",this.onSkip()}render(){const t=ks[this.stepIndex];this.el.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="font-size:0.74rem;font-weight:900;color:#0284c7;text-transform:uppercase;">
          Tutorial • Step ${this.stepIndex+1} / ${ks.length}
        </span>
        <button id="tut-skip" style="border:none;background:transparent;color:#64748b;font-weight:800;cursor:pointer;font-size:0.78rem;">
          Skip
        </button>
      </div>
      <h4 style="margin:0 0 6px;font-size:1.02rem;font-weight:900;">${t.title}</h4>
      <p style="margin:0 0 12px;font-size:0.86rem;line-height:1.45;color:#475569;">${t.text}</p>
      <div style="display:flex;justify-content:flex-end;">
        <button id="tut-next" class="btn btn-sky btn-sm">
          ${this.stepIndex+1===ks.length?"Finish!":"Next →"}
        </button>
      </div>
    `,this.el.querySelector("#tut-skip").addEventListener("click",()=>this.skip()),this.el.querySelector("#tut-next").addEventListener("click",()=>this.nextStep())}dispose(){this.el.remove()}}class _v{constructor({root:t,canvas:e,player:n,onBreakBlock:s,onPlaceBlock:o,onFirstMove:r}){this.root=t,this.canvas=e,this.player=n,this.onBreakBlock=s||(()=>{}),this.onPlaceBlock=o||(()=>{}),this.onFirstMove=r||(()=>{}),this.visible=!1,this.stickPointerId=null,this.lookPointerId=null,this.lookLast={x:0,y:0},this.el=document.createElement("div"),this.el.className="bw-touch-layer",this.el.style.display="none",this.el.innerHTML=`
      <div class="bw-joystick-base" id="bw-joy-base">
        <div class="bw-joystick-knob" id="bw-joy-knob"></div>
      </div>

      <div class="bw-touch-actions">
        <button type="button" class="bw-touch-btn bw-touch-jump" id="bw-t-jump">⬆ Jump</button>
        <div class="bw-touch-row">
          <button type="button" class="bw-touch-btn bw-touch-break" id="bw-t-break">⛏️ Break</button>
          <button type="button" class="bw-touch-btn bw-touch-place" id="bw-t-place">🧱 Place</button>
        </div>
      </div>
    `,this.root.appendChild(this.el),this.joyBase=this.el.querySelector("#bw-joy-base"),this.joyKnob=this.el.querySelector("#bw-joy-knob"),this.btnJump=this.el.querySelector("#bw-t-jump"),this.btnBreak=this.el.querySelector("#bw-t-break"),this.btnPlace=this.el.querySelector("#bw-t-place"),this._bindEvents()}setVisible(t){this.visible=!!t,this.el.style.display=this.visible?"block":"none",this.visible||this._resetStick()}_resetStick(){this.stickPointerId=null,this.joyKnob.style.transform="translate(0px, 0px)",this.player.setTouchMove({forward:0,right:0,sprint:!1})}_updateStickFromEvent(t){const e=this.joyBase.getBoundingClientRect(),n=e.left+e.width/2,s=e.top+e.height/2,o=e.width*.42;let r=t.clientX-n,a=t.clientY-s;const l=Math.hypot(r,a);l>o&&(r=r/l*o,a=a/l*o),this.joyKnob.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`;const c=r/o,h=-a/o;this.player.setTouchMove({forward:Math.abs(h)<.12?0:h,right:Math.abs(c)<.12?0:c,sprint:l>=o*.88}),l>o*.2&&this.onFirstMove()}_bindEvents(){this._onJoyDown=e=>{var n,s;e.preventDefault(),this.stickPointerId=e.pointerId,(s=(n=this.joyBase).setPointerCapture)==null||s.call(n,e.pointerId),this._updateStickFromEvent(e)},this._onJoyMove=e=>{e.pointerId===this.stickPointerId&&(e.preventDefault(),this._updateStickFromEvent(e))},this._onJoyUp=e=>{e.pointerId===this.stickPointerId&&this._resetStick()},this.joyBase.addEventListener("pointerdown",this._onJoyDown),this.joyBase.addEventListener("pointermove",this._onJoyMove),this.joyBase.addEventListener("pointerup",this._onJoyUp),this.joyBase.addEventListener("pointercancel",this._onJoyUp),this.btnJump.addEventListener("pointerdown",e=>{e.preventDefault(),this.player.setTouchMove({jump:!0})});const t=()=>this.player.setTouchMove({jump:!1});this.btnJump.addEventListener("pointerup",t),this.btnJump.addEventListener("pointercancel",t),this.btnBreak.addEventListener("pointerdown",e=>{e.preventDefault(),this.onBreakBlock()}),this.btnPlace.addEventListener("pointerdown",e=>{e.preventDefault(),this.onPlaceBlock()}),this._onCanvasPointerDown=e=>{e.pointerType!=="mouse"&&this.player.enabled&&(this.lookPointerId=e.pointerId,this.lookLast={x:e.clientX,y:e.clientY})},this._onCanvasPointerMove=e=>{if(e.pointerId!==this.lookPointerId||!this.player.enabled)return;const n=e.clientX-this.lookLast.x,s=e.clientY-this.lookLast.y;this.lookLast={x:e.clientX,y:e.clientY},this.player.applyLookDelta(n*1.65,s*1.65)},this._onCanvasPointerUp=e=>{e.pointerId===this.lookPointerId&&(this.lookPointerId=null)},this.canvas.addEventListener("pointerdown",this._onCanvasPointerDown),window.addEventListener("pointermove",this._onCanvasPointerMove),window.addEventListener("pointerup",this._onCanvasPointerUp),window.addEventListener("pointercancel",this._onCanvasPointerUp)}dispose(){this.canvas.removeEventListener("pointerdown",this._onCanvasPointerDown),window.removeEventListener("pointermove",this._onCanvasPointerMove),window.removeEventListener("pointerup",this._onCanvasPointerUp),window.removeEventListener("pointercancel",this._onCanvasPointerUp),this.el.remove()}}function bv(){var i,t;return typeof window>"u"?!1:"ontouchstart"in window||navigator&&navigator.maxTouchPoints>0||!!((t=(i=window.matchMedia)==null?void 0:i.call(window,"(pointer: coarse)"))!=null&&t.matches)}function Zh(){var e,n;if(typeof window>"u")return!1;const i=!!((n=(e=window.matchMedia)==null?void 0:e.call(window,"(pointer: coarse)"))!=null&&n.matches),t=window.innerWidth<=1024;return i||bv()&&t}async function Mv({container:i,worldId:t,onExitToLobby:e,onExitToHome:n}){var V,Gt,Ht,Vt,ft,Ft,pt,C,E,K,et,rt;const s=document.createElement("div");s.className="bw-root",i.appendChild(s);const o=document.createElement("div");o.className="bw-loading",o.innerHTML=`
    <div>
      <h2 style="margin:0 0 6px;font-size:1.8rem;font-weight:900;">Building Your World...</h2>
      <p id="bw-load-status" style="margin:0;opacity:0.9;">Connecting to local server...</p>
      <div class="bw-progress-bar"><div class="bw-progress-fill" id="bw-load-fill"></div></div>
    </div>
  `,s.appendChild(o);let r;try{r=await ee.getWorld(t)}catch(W){return o.innerHTML=`
      <div>
        <h2>Could not load world</h2>
        <p>${W.message||"World not found"}</p>
        <button class="btn btn-amber" id="bw-err-back">Back to Worlds</button>
      </div>
    `,o.querySelector("#bw-err-back").addEventListener("click",e),()=>s.remove()}const a=document.createElement("canvas");a.className="bw-canvas",s.appendChild(a);const l=new sl({canvas:a,antialias:((V=r.settings)==null?void 0:V.graphics_quality)!=="low",powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,((Gt=r.settings)==null?void 0:Gt.graphics_quality)==="high"?2:1.5)),l.setSize(window.innerWidth,window.innerHeight),l.shadowMap.enabled=((Ht=r.settings)==null?void 0:Ht.graphics_quality)==="high";const c=new Zo,h=((Vt=r.settings)==null?void 0:Vt.render_distance)||4;c.fog=new Ws(12379903,.011/Math.max(.7,h/4));const u=new qe(72,window.innerWidth/window.innerHeight,.1,220),{texture:d,icons:p}=Fg(),m=new Ua({map:d,vertexColors:!0}),v=new Ua({map:d,vertexColors:!0,transparent:!0,alphaTest:.12,depthWrite:!0,side:Xe}),g=new yg(new Dg(new It(1.006,1.006,1.006)),new Bh({color:1976635}));g.visible=!1,c.add(g);const f=[],y=new It(.14,.14,.14);function _(W,ct,mt,gt){const Ut=new Se({color:gt});for(let ht=0;ht<6;ht++){const St=new at(y,Ut);St.position.set(W+.5,ct+.5,mt+.5),c.add(St),f.push({mesh:St,mat:Ut,vx:(Math.random()-.5)*3.2,vy:1.5+Math.random()*2.5,vz:(Math.random()-.5)*3.2,life:.42})}}const x={graphics_quality:((ft=r.settings)==null?void 0:ft.graphics_quality)||"medium",render_distance:((Ft=r.settings)==null?void 0:Ft.render_distance)||4,mouse_sensitivity:((pt=r.settings)==null?void 0:pt.mouse_sensitivity)||1,sound_volume:((C=r.settings)==null?void 0:C.sound_volume)??.7,ambient_sound:((E=r.settings)==null?void 0:E.ambient_sound)??!0,day_night_enabled:((K=r.settings)==null?void 0:K.day_night_enabled)??!0};let T;const S=new Kg({worldData:r,scene:c,opaqueMaterial:m,transparentMaterial:v,onDirtyChange:()=>T==null?void 0:T.markDirty()});if(r.revision===1){const W=Kh(r.seed,(et=r.world_gen)==null?void 0:et.biome_preference);r.player.position=W}const w=new dv({volume:x.sound_volume,ambientEnabled:x.ambient_sound}),A=new tv({camera:u,domElement:a,worldManager:S,initialPlayer:r.player,sensitivity:x.mouse_sensitivity,onStep:W=>w.playStep(W)}),M=new iv({gameMode:r.game_mode,savedInventory:r.inventory});let b;const L=new pv({savedAchievements:r.achievements,savedMissions:r.missions,onUnlock:W=>{w.playChime(),b==null||b.showAchievementToast(W),T==null||T.markDirty()}}),O=new ov({scene:c,initialTime:((rt=r.day_night)==null?void 0:rt.time_of_day)??.28,cycleEnabled:x.day_night_enabled,graphicsQuality:x.graphics_quality}),z=new hv({scene:c,worldManager:S}),P=new xv({completed:!!r.tutorial_completed,onComplete:()=>{r.tutorial_completed=!0,T==null||T.markDirty()},onSkip:()=>{r.tutorial_completed=!0,T==null||T.markDirty()}});T=new mv({worldId:r.world_id,initialRevision:r.revision,worldManager:S,buildSavePayload:()=>{const W=L.serialize();return{player:A.serialize(),inventory:M.serialize(),settings:{...x},day_night:{time_of_day:Number(O.timeOfDay.toFixed(4)),cycle_enabled:O.cycleEnabled},achievements:W.achievements,missions:W.missions,tutorial_completed:!!P.completed}},onStatusChange:(W,ct)=>b==null?void 0:b.updateSaveStatus(W,ct),onConflict:W=>{A.releaseLock(),A.setEnabled(!1),b==null||b.openModal("conflict",W)}});const U=o.querySelector("#bw-load-status"),k=o.querySelector("#bw-load-fill");await S.ensureChunksAround(A.position.x,A.position.z,(W,ct)=>{const mt=Math.min(100,Math.round(W/Math.max(1,ct)*100));U.textContent=`Generating landscape (${W}/${ct} chunks)...`,k.style.width=`${mt}%`}),S.flushRebuildQueue(999),A.ensureNotStuck(),o.remove();let N=Zh(),D;b=new yv({container:s,worldData:r,icons:p,inventory:M,missionManager:L,settings:x,callbacks:{onModalOpen:()=>{A.setEnabled(!1),A.releaseLock(),D==null||D.setVisible(!1)},onResumePlay:()=>{w.unlock(),A.setEnabled(!0),N||A.requestLock(),D==null||D.setVisible(N),P.recordAction("look")},onToggleTouchControls:()=>{N=!N,b.setTouchLabel(N),b.activeModal==="none"&&(D==null||D.setVisible(N),N&&A.releaseLock())},onHotbarSelect:()=>{P.recordAction("select"),T.markDirty()},onInventoryChange:()=>{T.markDirty()},onCraftSuccess:()=>{w.playChime(),L.recordCraft(),T.markDirty()},onToggleMute:()=>{w.setMuted(!w.muted),b.setMuteLabel(w.muted)},onSaveNow:async()=>{await T.saveNow({force:!0})&&(P.recordAction("save"),Ce("World saved to server!"))},onSaveAndExit:async()=>{await T.saveNow({force:!0}),e()},onExitLobby:()=>e(),onExitHome:async()=>{await T.saveNow({force:!0}),n()},onReplayTutorial:()=>{P.replay()},onUpdateSettings:W=>{const ct=W.graphics_quality!==x.graphics_quality;Object.assign(x,W),S.graphicsQuality=x.graphics_quality,S.renderDistance=x.render_distance,A.sensitivity=x.mouse_sensitivity,w.setVolume(x.sound_volume),w.setAmbientEnabled(x.ambient_sound),O.setCycleEnabled(x.day_night_enabled),c.fog.density=.011/Math.max(.7,x.render_distance/4),ct&&S.rebuildAllLoadedChunks(),T.markDirty()}}}),b.setTouchLabel(N),P.mount(s),T.startAutosave(25e3);let I={hit:!1};function F(){if(!I.hit)return;const{x:W,y:ct,z:mt}=I.blockPos,gt=en(I.blockId);!gt.breakable||ct<=0||S.setBlock(W,ct,mt,0)&&(w.playBreak(),_(W,ct,mt,gt.colorSwatch),M.gameMode==="adventure"&&(M.addItem(gt.dropId||gt.id,1),b.renderHotbar()),L.recordBlockBroken(),P.recordAction("break"),T.markDirty())}function H(){if(!I.hit)return;const W=M.getSelectedBlockId();if(!W)return;const{x:ct,y:mt,z:gt}=I.placePos,Ut=en(W);if(!Ut.placeable||Ut.solid&&A.blockIntersectsPlayer(ct,mt,gt))return;const ht=S.getBlock(ct,mt,gt);if(!(ht!==0&&ht!==6)&&M.consumeSelected(1)&&S.setBlock(ct,mt,gt,W)){w.playPlace();const St=S.getBlock(ct,mt-1,gt);L.recordBlockPlaced(W,mt,St),b.renderHotbar(),P.recordAction("place"),T.markDirty()}}D=new _v({root:s,canvas:a,player:A,onBreakBlock:F,onPlaceBlock:H,onFirstMove:()=>P.recordAction("move")});const Z=W=>{if(b.activeModal==="none"&&!N){if(!A.pointerLocked){A.requestLock();return}W.button===0?F():W.button===2&&H()}},it=W=>{W.preventDefault()},G=W=>{if(b.activeModal!=="none")return;const ct=W.deltaY>0?1:-1,mt=(M.selectedSlot+ct+9)%9;M.selectSlot(mt),b.renderHotbar(),P.recordAction("select")},Y=W=>{if((W.ctrlKey||W.metaKey)&&W.code==="KeyS"){W.preventDefault(),T.saveNow({force:!0}).then(ct=>{ct&&(P.recordAction("save"),Ce("World saved!"))});return}if(W.code==="Escape"){b.activeModal==="none"?b.openModal("pause"):b.activeModal!=="start"&&b.activeModal!=="conflict"&&b.closeModalsAndResume();return}if(W.code==="KeyE"||W.code==="KeyI"){P.recordAction("inventory"),b.activeModal==="inventory"?b.closeModalsAndResume():b.activeModal==="none"&&b.openModal("inventory");return}if(W.code==="KeyC"){P.recordAction("inventory"),b.activeModal==="crafting"?b.closeModalsAndResume():b.activeModal==="none"&&b.openModal("crafting");return}if(W.code==="KeyM"){b.activeModal==="missions"?b.closeModalsAndResume():b.activeModal==="none"&&b.openModal("missions");return}if(b.activeModal==="none"){if(W.code.startsWith("Digit")){const ct=Number(W.code.slice(5));ct>=1&&ct<=9&&(M.selectSlot(ct-1),b.renderHotbar(),P.recordAction("select"))}(W.code==="KeyW"||W.code==="KeyA"||W.code==="KeyS"||W.code==="KeyD")&&P.recordAction("move")}},tt=()=>{document.pointerLockElement!==a&&b.activeModal==="none"&&b.openModal("pause")},nt=()=>{u.aspect=window.innerWidth/window.innerHeight,u.updateProjectionMatrix(),l.setSize(window.innerWidth,window.innerHeight)};a.addEventListener("mousedown",Z),a.addEventListener("contextmenu",it),window.addEventListener("wheel",G,{passive:!0}),window.addEventListener("keydown",Y),document.addEventListener("pointerlockchange",tt),window.addEventListener("resize",nt);let dt=0,j=performance.now(),ot=0,yt=0,ut=A.position.clone();function At(W){var mt;dt=requestAnimationFrame(At);const ct=(W-j)/1e3;j=W,A.update(ct),O.update(ct,A.position),z.update(ct,A.position),b.activeModal==="none"?(I=ev(u.position,A.getLookDirection(),6,(gt,Ut,ht)=>S.getBlock(gt,Ut,ht)),I.hit?(g.visible=!0,g.position.set(I.blockPos.x+.5,I.blockPos.y+.5,I.blockPos.z+.5)):g.visible=!1):g.visible=!1;for(let gt=f.length-1;gt>=0;gt--){const Ut=f[gt];Ut.life-=ct,Ut.life<=0?(c.remove(Ut.mesh),Ut.mat.dispose(),f.splice(gt,1)):(Ut.vy-=9.8*ct,Ut.mesh.position.x+=Ut.vx*ct,Ut.mesh.position.y+=Ut.vy*ct,Ut.mesh.position.z+=Ut.vz*ct,Ut.mesh.scale.setScalar(Math.max(.2,Ut.life*2)))}if(ot+=ct,ot>=.35&&(ot=0,S.ensureChunksAround(A.position.x,A.position.z)),S.flushRebuildQueue(3),yt+=ct,yt>=.75){yt=0;const gt=qo(Math.floor(A.position.x),Math.floor(A.position.z),r.seed,(mt=r.world_gen)==null?void 0:mt.biome_preference);L.recordBiome(gt),b.updateHudInfo({biome:gt,phaseLabel:O.getPhaseLabel()}),A.position.distanceToSquared(ut)>4&&(ut.copy(A.position),T.markDirty())}l.render(c,u)}return dt=requestAnimationFrame(At),()=>{cancelAnimationFrame(dt),a.removeEventListener("mousedown",Z),a.removeEventListener("contextmenu",it),window.removeEventListener("wheel",G),window.removeEventListener("keydown",Y),document.removeEventListener("pointerlockchange",tt),window.removeEventListener("resize",nt),T.dispose(),D==null||D.dispose(),P.dispose(),b.dispose(),A.dispose(),z.dispose(),O.dispose(),S.dispose(),w.dispose();for(const W of f)c.remove(W.mesh),W.mat.dispose();y.dispose(),g.geometry.dispose(),g.material.dispose(),d.dispose(),m.dispose(),v.dispose(),l.dispose(),s.remove()}}class wv{constructor({canvas:t,graphicsQuality:e="medium"}){this.canvas=t,this.graphicsQuality=e,this.renderer=new sl({canvas:t,antialias:e!=="low",powerPreference:"high-performance"}),this.setGraphicsQuality(e),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=dh,this.renderer.toneMappingExposure=1.08,this.scene=new Zo,this.camera=new qe(60,window.innerWidth/window.innerHeight,.2,700),this._envTarget=null,this._onResize=()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)},window.addEventListener("resize",this._onResize),this._rafId=0,this._tickCallback=null,this._lastTime=performance.now(),this.fps=60,this._fpsFrames=0,this._fpsTimer=0}setGraphicsQuality(t){this.graphicsQuality=t;const e=t==="high"?Math.min(window.devicePixelRatio||1,2):t==="medium"?Math.min(window.devicePixelRatio||1,1.4):1;this.renderer.setPixelRatio(e),this.renderer.shadowMap.enabled=t==="high",t==="high"&&(this.renderer.shadowMap.type=hh)}startLoop(t){this.stopLoop(),this._tickCallback=t,this._lastTime=performance.now();const e=n=>{this._rafId=requestAnimationFrame(e);const s=Math.min(.05,Math.max(.001,(n-this._lastTime)/1e3));this._lastTime=n,this._fpsFrames+=1,this._fpsTimer+=s,this._fpsTimer>=.5&&(this.fps=Math.round(this._fpsFrames/this._fpsTimer),this._fpsFrames=0,this._fpsTimer=0),this._tickCallback&&this._tickCallback(s,n/1e3),this.renderer.render(this.scene,this.camera)};this._rafId=requestAnimationFrame(e)}stopLoop(){this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=0),this._tickCallback=null}setEnvironmentMap(t){this._envTarget&&this._envTarget!==t&&this._envTarget.dispose(),this._envTarget=t,this.scene.environment=t?t.texture:null}clearScene(){for(;this.scene.children.length>0;)this.scene.remove(this.scene.children[0]);this.scene.fog=null,this.scene.background=null,this._envTarget&&(this._envTarget.dispose(),this._envTarget=null),this.scene.environment=null}dispose(){this.stopLoop(),this.clearScene(),window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}class Sv{constructor(t,e){this.ctx=t,this.gainNode=t.createGain(),this.gainNode.gain.value=0,this.gainNode.connect(e),this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=320,this.filter.connect(this.gainNode),this.osc1=t.createOscillator(),this.osc1.type="sawtooth",this.osc1.frequency.value=55,this.osc2=t.createOscillator(),this.osc2.type="triangle",this.osc2.frequency.value=110,this.osc1.connect(this.filter),this.osc2.connect(this.filter),this.osc1.start(),this.osc2.start();const n=t.sampleRate,s=t.createBuffer(1,n,t.sampleRate),o=s.getChannelData(0);for(let r=0;r<n;r++)o[r]=Math.random()*2-1;this.screechSrc=t.createBufferSource(),this.screechSrc.buffer=s,this.screechSrc.loop=!0,this.screechFilter=t.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1250,this.screechFilter.Q.value=3.2,this.screechGain=t.createGain(),this.screechGain.gain.value=0,this.screechSrc.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(e),this.screechSrc.start()}update({rpmNormalized:t=.2,speed:e=0,isDrifting:n=!1,isBraking:s=!1,isElectric:o=!1,active:r=!1}){const a=this.ctx.currentTime;if(!r){this.gainNode.gain.setTargetAtTime(0,a,.08),this.screechGain.gain.setTargetAtTime(0,a,.05);return}const l=o?95+t*240:48+t*115;this.osc1.type=o?"sine":"sawtooth",this.osc1.frequency.setTargetAtTime(l,a,.05),this.osc2.frequency.setTargetAtTime(l*(o?1.5:2.02),a,.05),this.filter.frequency.setTargetAtTime(220+t*680,a,.06);const c=o?.14:.17;this.gainNode.gain.setTargetAtTime(c,a,.06);const h=n?.09:s&&Math.abs(e)>15?.035:0;this.screechGain.gain.setTargetAtTime(h,a,.04)}dispose(){try{this.osc1.stop(),this.osc2.stop(),this.screechSrc.stop()}catch{}}}class Ev{constructor(t,e){this.ctx=t,this.gainNode=t.createGain(),this.gainNode.gain.value=0,this.gainNode.connect(e);const n=t.sampleRate*2,s=t.createBuffer(1,n,t.sampleRate),o=s.getChannelData(0);for(let r=0;r<n;r++)o[r]=Math.random()*2-1;this.src=t.createBufferSource(),this.src.buffer=s,this.src.loop=!0,this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=340,this.src.connect(this.filter),this.filter.connect(this.gainNode),this.src.start()}setEnvironment(t,e){const n=this.ctx.currentTime;if(!e){this.gainNode.gain.setTargetAtTime(0,n,.1);return}const s={"neon-city":210,"alpine-mountain":480,"crystal-lake":340,"golden-desert":520,"tropical-island":390,"snow-valley":440};this.filter.frequency.setTargetAtTime(s[t]||320,n,.25),this.gainNode.gain.setTargetAtTime(.06,n,.25)}dispose(){try{this.src.stop()}catch{}}}const Tv=[261.63,329.63,392,523.25,392,329.63,293.66,392],Av=[293.66,349.23,440,523.25,440,587.33,523.25,392],Cv=[130.81,130.81,146.83,146.83,174.61,174.61,196,196];class Rv{constructor(t,e){this.ctx=t,this.destination=e,this.mode="off",this.step=0,this._timer=null}setMode(t){if(this.mode===t||(this.mode=t,this._timer&&(clearInterval(this._timer),this._timer=null),t==="off"))return;const e=t==="race"?210:340;this._timer=setInterval(()=>this._tick(),e)}_tick(){if(this.ctx.state!=="running"||this.mode==="off")return;const t=this.ctx.currentTime,e=this.mode==="race"?Av:Tv,n=this.step%e.length,s=this.ctx.createOscillator(),o=this.ctx.createGain();if(s.type=this.mode==="race"?"triangle":"sine",s.frequency.setValueAtTime(e[n],t),o.gain.setValueAtTime(.06,t),o.gain.exponentialRampToValueAtTime(.001,t+.22),s.connect(o),o.connect(this.destination),s.start(t),s.stop(t+.24),this.step%2===0){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(Cv[n],t),a.gain.setValueAtTime(.08,t),a.gain.exponentialRampToValueAtTime(.001,t+.34),r.connect(a),a.connect(this.destination),r.start(t),r.stop(t+.35)}this.step+=1}dispose(){this.setMode("off")}}class Lv{constructor(t,e){this.ctx=t,this.destination=e}_tone(t,e,n,s="sine",o=.16,r=0){if(this.ctx.state!=="running")return;const a=this.ctx.currentTime+r,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(t,a),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+n),c.gain.setValueAtTime(o,a),c.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c),c.connect(this.destination),l.start(a),l.stop(a+n+.02)}playMenuClick(){this._tone(540,680,.06,"triangle",.1)}playCountdown(t){t==="GO!"?this._tone(784,1046.5,.32,"triangle",.22):this._tone(440,440,.16,"sine",.18)}playCheckpoint(){this._tone(659.25,880,.12,"triangle",.13)}playLapComplete(){this._tone(523.25,523.25,.12,"triangle",.16,0),this._tone(659.25,659.25,.12,"triangle",.16,.1),this._tone(783.99,1046.5,.22,"triangle",.18,.2)}playCollision(){this._tone(130,55,.12,"sawtooth",.14)}playVictory(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>this._tone(e,e,.26,"triangle",.18,n*.11))}}class Pv{constructor(t={}){this.settings={muted:!!t.muted,master_volume:t.master_volume??.75,engine_volume:t.engine_volume??.7,music_volume:t.music_volume??.55,ambient_volume:t.ambient_volume??.6,sfx_volume:t.sfx_volume??.8},this.ctx=null,this.masterGain=null,this.engineGain=null,this.musicGain=null,this.ambientGain=null,this.sfxGain=null,this.engine=null,this.environment=null,this.music=null,this.sfx=null}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.engineGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.ambientGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.engineGain.connect(this.masterGain),this.musicGain.connect(this.masterGain),this.ambientGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.engine=new Sv(this.ctx,this.engineGain),this.environment=new Ev(this.ctx,this.ambientGain),this.music=new Rv(this.ctx,this.musicGain),this.sfx=new Lv(this.ctx,this.sfxGain),this.applySettings(this.settings)}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0}applySettings(t){if(this.settings={...this.settings,...t},!this.ctx)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.settings.muted?0:this.settings.master_volume,e,.04),this.engineGain.gain.setTargetAtTime(this.settings.engine_volume,e,.04),this.musicGain.gain.setTargetAtTime(this.settings.music_volume,e,.04),this.ambientGain.gain.setTargetAtTime(this.settings.ambient_volume,e,.04),this.sfxGain.gain.setTargetAtTime(this.settings.sfx_volume,e,.04)}dispose(){var t,e,n;(t=this.engine)==null||t.dispose(),(e=this.environment)==null||e.dispose(),(n=this.music)==null||n.dispose(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}class kv{constructor({onPause:t,onCameraToggle:e,onReset:n}={}){this.keys=new Set,this.touchState={left:!1,right:!1,gas:!1,brake:!1,drift:!1},this.onPause=t||(()=>{}),this.onCameraToggle=e||(()=>{}),this.onReset=n||(()=>{}),this._onKeyDown=s=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),this.keys.has(s.code)||(s.code==="Escape"?this.onPause():s.code==="KeyC"?this.onCameraToggle():s.code==="KeyR"&&this.onReset()),this.keys.add(s.code)},this._onKeyUp=s=>{this.keys.delete(s.code)},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}setTouchControl(t,e){t in this.touchState&&(this.touchState[t]=!!e)}getDrivingInput(){const t=this.keys.has("KeyW")||this.keys.has("ArrowUp")||this.touchState.gas?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")||this.touchState.brake?1:0;let n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft")||this.touchState.left)&&(n+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight")||this.touchState.right)&&(n-=1);const s=this.keys.has("Space")||this.touchState.drift;return{throttle:t,brake:e,steer:Math.max(-1,Math.min(1,n)),handbrake:s}}clear(){this.keys.clear(),this.touchState={left:!1,right:!1,gas:!1,brake:!1,drift:!1}}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp)}}class Iv{constructor({camera:t,distanceScale:e=1}){this.camera=t,this.distanceScale=e,this.modes=["chase","far","cockpit"],this.modeIdx=0,this._currentPos=new B(0,4,8),this._currentLook=new B(0,1,0),this._desiredPos=new B,this._desiredLook=new B,this.initialized=!1}cycleMode(){return this.modeIdx=(this.modeIdx+1)%this.modes.length,this.getModeLabel()}getMode(){return this.modes[this.modeIdx]}getModeLabel(){const t=this.getMode();return t==="far"?"Wide Chase":t==="cockpit"?"Hood / Cockpit":"Chase Cam"}resetToPhysics(t){this.initialized=!1,this.update(.016,t)}update(t,e){const n=this.getMode(),s=-Math.sin(e.yaw),o=-Math.cos(e.yaw),r=Math.min(1,Math.abs(e.speed)/Math.max(1,e.topSpeed));if(n==="cockpit"){this._desiredPos.set(e.x+s*.25,e.y+e.spec.blueprint.roofHeight+.08,e.z+o*.25),this._desiredLook.set(e.x+s*22,e.y+1,e.z+o*22),this.camera.fov=72+r*8,this.camera.updateProjectionMatrix(),this.camera.position.copy(this._desiredPos),this.camera.lookAt(this._desiredLook);return}const a=(n==="far"?10.6:7.6)*this.distanceScale+r*1.1,l=(n==="far"?4.3:3)*this.distanceScale;if(this._desiredPos.set(e.x-s*a,e.y+l,e.z-o*a),this._desiredLook.set(e.x+s*8.5,e.y+1.25,e.z+o*8.5),!this.initialized)this._currentPos.copy(this._desiredPos),this._currentLook.copy(this._desiredLook),this.initialized=!0;else{const h=Math.min(1,9.5*t),u=Math.min(1,13*t);this._currentPos.lerp(this._desiredPos,h),this._currentLook.lerp(this._desiredLook,u)}const c=64+r*12;Math.abs(this.camera.fov-c)>.1&&(this.camera.fov+=(c-this.camera.fov)*Math.min(1,6*t),this.camera.updateProjectionMatrix()),this.camera.position.copy(this._currentPos),this.camera.lookAt(this._currentLook)}}const qc={sports:{id:"sports",label:"Sports",description:"Agile, responsive coupes built for balanced speed and crisp cornering."},supercar:{id:"supercar",label:"Supercar",description:"Low-slung aerodynamic speed machines engineered for thrilling top velocity."},offroad:{id:"offroad",label:"Off-Road",description:"High-clearance rally beasts with deep suspension and all-terrain grip."},electric:{id:"electric",label:"Electric",description:"Instant-torque futuristic racers with rapid launch and smooth handling."}},Xo=[{id:"falcon-gt",name:"Falcon GT",vehicleClass:"sports",tagline:"Balanced twin-turbo coupe built for crisp corners.",description:"Agile, dependable, and sharp through chicane turns with balanced grip and speed.",defaultColor:"#ef4444",recommendedEnvironments:["neon-city","alpine-mountain","crystal-lake"],stats:{maxSpeed:7,acceleration:7,steering:8,braking:8,grip:8,drift:7,weight:6},blueprint:{length:4.35,width:1.92,height:1.24,clearance:.2,wheelRadius:.36,wheelWidth:.25,noseSlope:.38,cabinStart:-.1,cabinEnd:1.05,roofHeight:1.22,hoodLength:1.35,rearDeck:.72,spoilerDefault:"sport",exhaustType:"dual",headlightStyle:"twin-blade",roofFeature:"none",archFlare:.06}},{id:"thunder-x",name:"Thunder X",vehicleClass:"sports",tagline:"Muscular street racer with roaring straight-line punch.",description:"Wide-shouldered sports coupe tuned for long city straights and dramatic drifts.",defaultColor:"#f97316",recommendedEnvironments:["neon-city"],stats:{maxSpeed:8,acceleration:7,steering:7,braking:7,grip:7,drift:8,weight:7},blueprint:{length:4.5,width:2.02,height:1.28,clearance:.21,wheelRadius:.38,wheelWidth:.28,noseSlope:.24,cabinStart:.05,cabinEnd:1.12,roofHeight:1.27,hoodLength:1.5,rearDeck:.85,spoilerDefault:"ducktail",exhaustType:"quad",headlightStyle:"quad-halo",roofFeature:"hood-scoop",archFlare:.1}},{id:"velocity-r",name:"Velocity R",vehicleClass:"sports",tagline:"Featherweight coastal roadster with playful handling.",description:"Nimble open-air sports machine that dances effortlessly through island sweepers.",defaultColor:"#06b6d4",recommendedEnvironments:["tropical-island","crystal-lake"],stats:{maxSpeed:7,acceleration:8,steering:9,braking:8,grip:8,drift:8,weight:4},blueprint:{length:4.12,width:1.88,height:1.12,clearance:.19,wheelRadius:.35,wheelWidth:.24,noseSlope:.42,cabinStart:-.05,cabinEnd:.88,roofHeight:1.08,hoodLength:1.28,rearDeck:.78,spoilerDefault:"stock",exhaustType:"center-twin",headlightStyle:"swept-oval",roofFeature:"roadster-bars",archFlare:.05}},{id:"aero-sprint",name:"Aero Sprint",vehicleClass:"sports",tagline:"Streamlined wind-tunnel flyer with high cornering poise.",description:"Sleek sculpted bodywork gives smooth stability across bridges and waterfront bends.",defaultColor:"#3b82f6",recommendedEnvironments:["crystal-lake","tropical-island"],stats:{maxSpeed:8,acceleration:7,steering:8,braking:8,grip:9,drift:6,weight:5},blueprint:{length:4.4,width:1.94,height:1.19,clearance:.18,wheelRadius:.36,wheelWidth:.25,noseSlope:.48,cabinStart:-.22,cabinEnd:.96,roofHeight:1.18,hoodLength:1.38,rearDeck:.8,spoilerDefault:"sport",exhaustType:"dual",headlightStyle:"prism",roofFeature:"fin",archFlare:.07}},{id:"phantom-v12",name:"Phantom V12",vehicleClass:"supercar",tagline:"Mid-engine flagship built to shatter speed records.",description:"Low-slung wedge silhouette with massive rear wing and thrilling top-end velocity.",defaultColor:"#8b5cf6",recommendedEnvironments:["golden-desert","neon-city"],stats:{maxSpeed:10,acceleration:9,steering:7,braking:8,grip:7,drift:7,weight:6},blueprint:{length:4.58,width:2.08,height:1.09,clearance:.15,wheelRadius:.37,wheelWidth:.3,noseSlope:.62,cabinStart:-.42,cabinEnd:.65,roofHeight:1.08,hoodLength:1.25,rearDeck:1.28,spoilerDefault:"gt-wing",exhaustType:"quad-high",headlightStyle:"razor",roofFeature:"intake-scoop",archFlare:.11}},{id:"storm-racer",name:"Storm Racer",vehicleClass:"supercar",tagline:"All-weather hyper-coupe with tenacious road bite.",description:"Active aero fins and balanced all-wheel traction keep you planted on mountain & snow tracks.",defaultColor:"#14b8a6",recommendedEnvironments:["alpine-mountain","crystal-lake","snow-valley"],stats:{maxSpeed:9,acceleration:8,steering:8,braking:9,grip:9,drift:7,weight:6},blueprint:{length:4.46,width:2.04,height:1.15,clearance:.18,wheelRadius:.37,wheelWidth:.28,noseSlope:.52,cabinStart:-.3,cabinEnd:.8,roofHeight:1.14,hoodLength:1.28,rearDeck:1.05,spoilerDefault:"gt-wing",exhaustType:"dual",headlightStyle:"twin-blade",roofFeature:"fin",archFlare:.09}},{id:"lightning-zx",name:"Lightning ZX",vehicleClass:"supercar",tagline:"Razor-sharp track weapon with blistering launch.",description:"Twin-fin splitter and ultra-responsive steering make fast overtakes effortless.",defaultColor:"#eab308",recommendedEnvironments:["neon-city","tropical-island"],stats:{maxSpeed:9,acceleration:10,steering:8,braking:8,grip:8,drift:8,weight:5},blueprint:{length:4.42,width:2.02,height:1.11,clearance:.15,wheelRadius:.36,wheelWidth:.29,noseSlope:.58,cabinStart:-.35,cabinEnd:.7,roofHeight:1.1,hoodLength:1.32,rearDeck:1.12,spoilerDefault:"gt-wing",exhaustType:"center-hex",headlightStyle:"chevron",roofFeature:"intake-scoop",archFlare:.1}},{id:"eclipse-gt",name:"Eclipse GT",vehicleClass:"supercar",tagline:"Sculpted endurance racer with smooth high-speed drift.",description:"Long-tail aero silhouette engineered for sweeping bends and steady high-speed control.",defaultColor:"#ec4899",recommendedEnvironments:["neon-city","golden-desert"],stats:{maxSpeed:9,acceleration:8,steering:8,braking:9,grip:8,drift:9,weight:6},blueprint:{length:4.66,width:2.04,height:1.13,clearance:.16,wheelRadius:.37,wheelWidth:.29,noseSlope:.54,cabinStart:-.32,cabinEnd:.72,roofHeight:1.12,hoodLength:1.36,rearDeck:1.24,spoilerDefault:"sport",exhaustType:"quad",headlightStyle:"swept-oval",roofFeature:"fin",archFlare:.08}},{id:"mountain-beast",name:"Mountain Beast",vehicleClass:"offroad",tagline:"Rugged all-terrain climber that laughs at snow and gravel.",description:"Tall suspension, reinforced arches, and knobby tires deliver unmatched off-road grip.",defaultColor:"#16a34a",recommendedEnvironments:["alpine-mountain","golden-desert","snow-valley"],stats:{maxSpeed:7,acceleration:7,steering:7,braking:8,grip:10,drift:6,weight:9},blueprint:{length:4.52,width:2.12,height:1.62,clearance:.38,wheelRadius:.46,wheelWidth:.34,noseSlope:.16,cabinStart:-.15,cabinEnd:1.32,roofHeight:1.6,hoodLength:1.15,rearDeck:.72,spoilerDefault:"stock",exhaustType:"dual",headlightStyle:"round-rally",roofFeature:"light-bar",archFlare:.15}},{id:"desert-runner",name:"Desert Runner",vehicleClass:"offroad",tagline:"Dune-storming rally buggy with playful slide control.",description:"Built with a wide stance and roof light bar to power smoothly across sand and snow.",defaultColor:"#f59e0b",recommendedEnvironments:["golden-desert","snow-valley"],stats:{maxSpeed:8,acceleration:8,steering:8,braking:7,grip:9,drift:9,weight:8},blueprint:{length:4.32,width:2.1,height:1.5,clearance:.35,wheelRadius:.44,wheelWidth:.33,noseSlope:.32,cabinStart:-.1,cabinEnd:1.05,roofHeight:1.48,hoodLength:1.2,rearDeck:.85,spoilerDefault:"sport",exhaustType:"dual-high",headlightStyle:"round-rally",roofFeature:"spare-rack",archFlare:.14}},{id:"electro-pulse",name:"Electro Pulse",vehicleClass:"electric",tagline:"Instant-torque future racer with whisper-smooth glide.",description:"Dual-motor instant launch and low battery center of gravity hug every corner.",defaultColor:"#0ea5e9",recommendedEnvironments:["neon-city","crystal-lake","tropical-island"],stats:{maxSpeed:8,acceleration:10,steering:9,braking:9,grip:9,drift:7,weight:6},blueprint:{length:4.36,width:1.96,height:1.18,clearance:.18,wheelRadius:.36,wheelWidth:.25,noseSlope:.5,cabinStart:-.3,cabinEnd:.95,roofHeight:1.18,hoodLength:1.15,rearDeck:.88,spoilerDefault:"ducktail",exhaustType:"ev-diffuser",headlightStyle:"light-strip",roofFeature:"glass-canopy",archFlare:.06}},{id:"neon-bolt",name:"Neon Bolt",vehicleClass:"electric",tagline:"Futuristic hyper-EV with glowing aero trim and rapid boost.",description:"Sleek canopy design combining instant electric surge with effortless drift recovery.",defaultColor:"#22c55e",recommendedEnvironments:["neon-city","crystal-lake"],stats:{maxSpeed:9,acceleration:10,steering:8,braking:9,grip:8,drift:8,weight:5},blueprint:{length:4.48,width:2,height:1.13,clearance:.16,wheelRadius:.37,wheelWidth:.27,noseSlope:.56,cabinStart:-.38,cabinEnd:.82,roofHeight:1.12,hoodLength:1.24,rearDeck:1.02,spoilerDefault:"sport",exhaustType:"ev-diffuser",headlightStyle:"chevron",roofFeature:"glass-canopy",archFlare:.08}}],Dv=new Map(Xo.map(i=>[i.id,i]));function je(i){return Dv.get(i)||Xo[0]}const Nv=[{id:"red",name:"Velocity Red",hex:"#ef4444",rewardId:null},{id:"sky",name:"Sky Surge",hex:"#0ea5e9",rewardId:null},{id:"amber",name:"Solar Amber",hex:"#f59e0b",rewardId:null},{id:"green",name:"Emerald Volt",hex:"#22c55e",rewardId:null},{id:"violet",name:"Royal Violet",hex:"#8b5cf6",rewardId:null},{id:"coral",name:"Sunset Coral",hex:"#f97316",rewardId:null},{id:"pearl",name:"Arctic Pearl",hex:"#f8fafc",rewardId:null},{id:"slate",name:"Midnight Slate",hex:"#1e293b",rewardId:null},{id:"magenta",name:"Magenta Flash",hex:"#ec4899",rewardId:null},{id:"gold",name:"Solar Gold",hex:"#eab308",rewardId:"paint-gold"},{id:"aurora",name:"Aurora Teal",hex:"#14b8a6",rewardId:"paint-aurora"}],Uv=[{id:"metallic",label:"Metallic"},{id:"gloss",label:"Gloss"},{id:"pearl",label:"Pearl"},{id:"matte",label:"Matte"}],Fv=[{id:"none",label:"None"},{id:"twin",label:"Twin Racing"},{id:"center",label:"Center Bold"},{id:"side-flash",label:"Side Flash"},{id:"chevron",label:"Aero Chevron"}],Ov=[{id:"5-spoke",label:"5-Spoke Alloy",rewardId:null},{id:"turbine",label:"Turbine Blades",rewardId:null},{id:"mesh",label:"Sport Mesh",rewardId:null},{id:"rally",label:"Rally Star",rewardId:null},{id:"aero-disc",label:"Aero Disc",rewardId:"rim-aero"}],zv=[{id:"silver",name:"Silver",hex:"#cbd5e1"},{id:"graphite",name:"Graphite",hex:"#334155"},{id:"gold",name:"Champagne Gold",hex:"#eab308"},{id:"white",name:"Rally White",hex:"#f8fafc"},{id:"cyan",name:"Electric Cyan",hex:"#38bdf8"}],Bv=[{id:"none",label:"Clean Hood",rewardId:null},{id:"bolt",label:"Lightning Bolt",rewardId:null},{id:"wave",label:"Turbo Wave",rewardId:null},{id:"peak",label:"Alpine Peak",rewardId:null},{id:"star",label:"Champion Star",rewardId:"decal-star"},{id:"crest",label:"Velocity Crest",rewardId:"decal-crest"}],Gv=[{id:"stock",label:"Factory Trim",rewardId:null},{id:"sport",label:"Sport Wing",rewardId:null},{id:"ducktail",label:"Ducktail Lip",rewardId:null},{id:"gt-wing",label:"Aero GT Wing",rewardId:"spoiler-gt"}];function Hv(i){const t=je(i);return{paint_color:t.defaultColor,finish:"metallic",stripe_style:"twin",stripe_color:"#ffffff",rim_style:t.vehicleClass==="offroad"?"rally":"5-spoke",rim_color:"#cbd5e1",decal:"none",spoiler:t.blueprint.spoilerDefault||"sport"}}function as(i,t){return{...Hv(i),...t||{}}}function Ro(i,t=[]){return i?t.includes(i):!0}function Vv(i){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=i.paint_color||"#ef4444",s=i.stripe_color||"#ffffff",o=i.stripe_style||"none",r=i.decal||"none";if(e.fillStyle=n,e.fillRect(0,0,512,512),i.finish==="pearl"||i.finish==="metallic"){const l=e.createLinearGradient(0,0,512,512);l.addColorStop(0,"rgba(255,255,255,0.12)"),l.addColorStop(.5,"rgba(255,255,255,0.0)"),l.addColorStop(1,"rgba(0,0,0,0.14)"),e.fillStyle=l,e.fillRect(0,0,512,512)}if(e.strokeStyle="rgba(0, 0, 0, 0.14)",e.lineWidth=2,e.strokeRect(72,110,368,250),e.fillStyle=s,o==="twin"?(e.fillRect(216,0,26,512),e.fillRect(270,0,26,512)):o==="center"?(e.fillRect(218,0,76,512),e.fillStyle="rgba(15,23,42,0.35)",e.fillRect(210,0,8,512),e.fillRect(294,0,8,512)):o==="chevron"?(e.beginPath(),e.moveTo(155,130),e.lineTo(256,42),e.lineTo(357,130),e.lineTo(357,172),e.lineTo(256,86),e.lineTo(155,172),e.closePath(),e.fill()):o==="side-flash"&&(e.fillRect(48,0,30,512),e.fillRect(434,0,30,512)),r!=="none"){if(e.save(),e.translate(256,155),e.fillStyle=s,e.strokeStyle="rgba(15,23,42,0.55)",e.lineWidth=4,r==="bolt")e.beginPath(),e.moveTo(8,-42),e.lineTo(-22,6),e.lineTo(2,6),e.lineTo(-10,44),e.lineTo(24,-4),e.lineTo(0,-4),e.closePath(),e.fill(),e.stroke();else if(r==="star"){e.beginPath();for(let l=0;l<10;l++){const c=l%2===0?38:16,h=l*Math.PI/5-Math.PI/2;l===0?e.moveTo(Math.cos(h)*c,Math.sin(h)*c):e.lineTo(Math.cos(h)*c,Math.sin(h)*c)}e.closePath(),e.fill(),e.stroke()}else r==="crest"?(e.beginPath(),e.moveTo(0,-40),e.lineTo(32,-20),e.lineTo(24,24),e.lineTo(0,42),e.lineTo(-24,24),e.lineTo(-32,-20),e.closePath(),e.fill(),e.stroke()):r==="wave"?(e.beginPath(),e.arc(-18,0,22,Math.PI,0),e.arc(18,0,22,0,Math.PI),e.strokeStyle=s,e.lineWidth=10,e.stroke()):r==="peak"&&(e.beginPath(),e.moveTo(-40,26),e.lineTo(-10,-28),e.lineTo(8,2),e.lineTo(22,-18),e.lineTo(44,26),e.closePath(),e.fill(),e.stroke());e.restore()}const a=new hn(t);return a.colorSpace=_e,a.anisotropy=4,a.needsUpdate=!0,a}function Wv(){const i=document.createElement("canvas");i.width=64,i.height=128;const t=i.getContext("2d");t.fillStyle="#16181d",t.fillRect(0,0,64,128),t.fillStyle="#0b0c0f";for(let n=0;n<128;n+=16)t.fillRect(8,n,16,7),t.fillRect(40,n+6,16,7),t.fillRect(28,n,6,12);const e=new hn(i);return e.wrapS=ze,e.wrapT=ze,e.repeat.set(1,6),e}function $v(i){const t=Vv(i),e=Wv(),n=i.finish||"metallic",s=n==="metallic"?.68:n==="pearl"?.45:n==="gloss"?.18:.08,o=n==="gloss"?.18:n==="pearl"?.24:n==="metallic"?.26:.72,r=n==="matte"?0:1,a=n==="gloss"?.05:.09,l=new ai({map:t,metalness:s,roughness:o,clearcoat:r,clearcoatRoughness:a,envMapIntensity:1.35}),c=new ai({color:new Dt(i.paint_color||"#ef4444"),metalness:s,roughness:o,clearcoat:r,clearcoatRoughness:a,envMapIntensity:1.35}),h=new ai({color:new Dt(i.stripe_color||"#ffffff"),metalness:.35,roughness:.24,clearcoat:.8}),u=new zt({color:1448998,metalness:.35,roughness:.52}),d=new zt({color:724759,metalness:.65,roughness:.45}),p=new ai({color:858922,metalness:.15,roughness:.06,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,envMapIntensity:1.8,transparent:!0,opacity:.88}),m=new zt({color:new Dt(i.rim_color||"#cbd5e1"),metalness:.9,roughness:.18,envMapIntensity:1.4}),v=new zt({map:e,color:2106412,metalness:.05,roughness:.88}),g=new zt({color:9741240,metalness:.85,roughness:.32}),f=new zt({color:15680580,metalness:.4,roughness:.35}),y=new zt({color:16777215,emissive:16710083,emissiveIntensity:1.8,roughness:.08}),_=new zt({color:14427686,emissive:16722474,emissiveIntensity:1.25,roughness:.15}),x=new zt({color:15857145,metalness:.95,roughness:.12,envMapIntensity:1.5});return{liveryTex:t,tireTex:e,paintMat:l,baseSolidMat:c,accentMat:h,trimMat:u,grilleMat:d,glassMat:p,rimMat:m,tireMat:v,brakeDiscMat:g,caliperMat:f,headlightMat:y,taillightMat:_,chromeMat:x,dispose(){t.dispose(),e.dispose(),l.dispose(),c.dispose(),h.dispose(),u.dispose(),d.dispose(),p.dispose(),m.dispose(),v.dispose(),g.dispose(),f.dispose(),y.dispose(),_.dispose(),x.dispose()}}}function bi(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Ba(i,t,e,n,s,{capEnds:o=!0}={}){const r=[],a=[],l=[],c=t(i[0]).length;for(let d=0;d<i.length;d++){const p=i[d],m=t(p);for(let v=0;v<c;v++){const g=m[v];r.push(g[0],g[1],g[2]);const f=Math.max(0,Math.min(1,(g[0]+n)/(n*2))),y=Math.max(0,Math.min(1,1-(g[2]+e)/(e*2)));a.push(f,y)}}for(let d=0;d<i.length-1;d++){const p=d*c,m=(d+1)*c;for(let v=0;v<c;v++){const g=(v+1)%c,f=p+v,y=p+g,_=m+g,x=m+v;l.push(f,y,x),l.push(y,_,x)}}if(o){const d=t(i[0]);let p=0,m=0,v=0;for(const w of d)p+=w[0],m+=w[1],v+=w[2];const g=r.length/3;r.push(p/c,m/c,v/c-.04),a.push(.5,1);for(let w=0;w<c;w++){const A=(w+1)%c;l.push(g,A,w)}const f=(i.length-1)*c,y=t(i[i.length-1]);let _=0,x=0,T=0;for(const w of y)_+=w[0],x+=w[1],T+=w[2];const S=r.length/3;r.push(_/c,x/c,T/c+.03),a.push(.5,0);for(let w=0;w<c;w++){const A=(w+1)%c;l.push(S,f+w,f+A)}}const h=new ve;h.setAttribute("position",new Xt(r,3)),h.setAttribute("uv",new Xt(a,2)),h.setIndex(l),h.computeVertexNormals();const u=new at(h,s);return u.castShadow=!0,u.receiveShadow=!0,u}function qv(i,t){const e=i.blueprint,n=e.length/2,s=e.width/2,o=e.clearance,r=o+(i.vehicleClass==="offroad"?.56:.44),a=o+(i.vehicleClass==="offroad"?.44:.22+(1-e.noseSlope)*.16),l=-n+.78,c=n-.78,h=20,u=[];for(let d=0;d<=h;d++){const p=d/h,m=-n+p*e.length,v=.74+.26*bi(0,.16,p),g=.86+.14*(1-bi(.84,1,p)),f=Math.exp(-((m-l)**2)/.28)*(.04+e.archFlare*.4),y=Math.exp(-((m-c)**2)/.34)*(.06+e.archFlare*.55),_=i.vehicleClass==="supercar"?-Math.exp(-((m-.05)**2)/.45)*.055:0,x=s*Math.min(1.09,v*g+f+y+_),T=(Math.exp(-((m-l)**2)/.15)+Math.exp(-((m-c)**2)/.15))*.16,S=bi(0,.32,p),w=bi(.55,.96,p)*.06,A=a+(r-a)*S+w,M=(1-bi(0,.08,p))*.04,b=bi(.84,1,p)*.08,L=o+M+b,O=i.vehicleClass==="offroad"?.05:.085*bi(.02,.25,p);u.push({z:m,w:x,wellTuck:T,botY:L,beltY:A,crown:O})}return Ba(u,d=>[[d.w*(.82-d.wellTuck),d.botY,d.z],[d.w*(.94-d.wellTuck*.9),d.botY+.1,d.z],[d.w*(.99-d.wellTuck*.5),d.botY+(d.beltY-d.botY)*.56,d.z],[d.w*.93,d.beltY-.03,d.z],[d.w*.72,d.beltY+d.crown*.65,d.z],[0,d.beltY+d.crown,d.z],[-d.w*.72,d.beltY+d.crown*.65,d.z],[-d.w*.93,d.beltY-.03,d.z],[-d.w*(.99-d.wellTuck*.5),d.botY+(d.beltY-d.botY)*.56,d.z],[-d.w*(.94-d.wellTuck*.9),d.botY+.1,d.z],[-d.w*(.82-d.wellTuck),d.botY,d.z]],n,s,t,{capEnds:!0})}function Xv(i,t){const e=new ce,n=i.blueprint,s=n.length/2,o=n.width/2,a=n.clearance+(i.vehicleClass==="offroad"?.56:.44),l=n.cabinStart-.34,c=n.cabinStart+.28,h=n.cabinEnd-.38,u=n.cabinEnd+.12,d=o*.84,p=o*(i.vehicleClass==="offroad"?.74:.66),m=n.roofHeight,v=a+.02,g=[{z:l,w:d*.94,y:v,roofOffset:0},{z:c,w:p,y:m-.015,roofOffset:.03},{z:(c+h)*.5,w:p*.99,y:m,roofOffset:.04},{z:h,w:p*.95,y:m-.02,roofOffset:.03},{z:u,w:d*.88,y:v+.02,roofOffset:0}],f=Ba(g,_=>[[_.w,v-.03,_.z],[_.w*.96,_.y-.04,_.z],[_.w*.55,_.y+_.roofOffset,_.z],[0,_.y+_.roofOffset*1.2,_.z],[-_.w*.55,_.y+_.roofOffset,_.z],[-_.w*.96,_.y-.04,_.z],[-_.w,v-.03,_.z]],s,o,t.glassMat,{capEnds:!0});if(e.add(f),n.roofFeature!=="roadster-bars"&&n.roofFeature!=="glass-canopy"){const _=[{z:c-.02,w:p*.98,y:m-.01},{z:(c+h)*.5,w:p*.97,y:m+.015},{z:h+.02,w:p*.94,y:m-.01}],x=Ba(_,T=>[[T.w,T.y-.03,T.z],[T.w*.6,T.y+.035,T.z],[0,T.y+.05,T.z],[-T.w*.6,T.y+.035,T.z],[-T.w,T.y-.03,T.z]],s,o,t.paintMat,{capEnds:!0});e.add(x)}const y=new B(0,0,1);for(const _ of[-1,1]){const x=new B(_*d*.94,v,l),T=new B(_*p*.96,m-.02,c),S=new B().subVectors(T,x),w=new at(new It(.045,.045,S.length()),t.trimMat);w.position.addVectors(x,T).multiplyScalar(.5),w.quaternion.setFromUnitVectors(y,S.normalize()),e.add(w);const A=new B(_*d*.88,v+.01,u),M=new B(_*p*.94,m-.02,h),b=new B().subVectors(M,A),L=new at(new It(.05,.05,b.length()),t.trimMat);L.position.addVectors(A,M).multiplyScalar(.5),L.quaternion.setFromUnitVectors(y,b.normalize()),e.add(L)}return e}function Yv(i,t,e,n){const s=new ce,o=i*.62,r=t*.5,a=[new Tt(o,-r*.88),new Tt(i*.84,-r),new Tt(i*.97,-r*.92),new Tt(i,-r*.68),new Tt(i,r*.68),new Tt(i*.97,r*.92),new Tt(i*.84,r),new Tt(o,r*.88)],l=new ll(a,28);l.rotateZ(Math.PI/2);const c=new at(l,n.tireMat);c.castShadow=!0,s.add(c);const h=new Ee(o,o,t*.88,22,1,!0);h.rotateZ(Math.PI/2),s.add(new at(h,n.trimMat));const u=new Ee(o*.78,o*.78,.04,20);u.rotateZ(Math.PI/2),s.add(new at(u,n.brakeDiscMat));const d=new It(.08,o*.52,o*.34),p=new at(d,n.caliperMat);p.position.set(0,o*.32,o*.38),s.add(p);for(const m of[-1,1]){const v=m*(r*.82),g=new $n(o*.96,.022,8,24);g.rotateY(Math.PI/2);const f=new at(g,n.rimMat);f.position.x=v,s.add(f);const y=new Ee(o*.28,o*.32,.045,14);y.rotateZ(Math.PI/2);const _=new at(y,n.rimMat);if(_.position.x=v,s.add(_),e==="aero-disc"){const x=new Ee(o*.93,o*.93,.02,22);x.rotateZ(Math.PI/2);const T=new at(x,n.rimMat);T.position.x=v,s.add(T)}else{const x=e==="mesh"?10:e==="turbine"?7:e==="rally"?6:5,T=new It(.025,o*.94,e==="rally"?.065:.036);for(let S=0;S<x;S++){const w=new at(T,n.rimMat),A=S/x*Math.PI*2;w.position.set(v,Math.cos(A)*o*.48,Math.sin(A)*o*.48),w.rotation.x=-A+(e==="turbine"?.28:0),s.add(w)}}}return s}function Kv(i,t,e){if(!i||i==="stock")return null;const n=new ce,s=t.length/2-.24,o=t.clearance+(t.roofHeight-t.clearance)*.56;if(i==="ducktail"){const r=new at(new It(t.width*.74,.13,.2),e.baseSolidMat);r.position.set(0,o+.06,s+.08),r.rotation.x=-.35,n.add(r)}else if(i==="sport"){const r=new It(.055,.2,.18);for(const l of[-.42,.42]){const c=new at(r,e.trimMat);c.position.set(l,o+.1,s),n.add(c)}const a=new at(new It(t.width*.84,.048,.26),e.baseSolidMat);a.position.set(0,o+.21,s+.04),a.rotation.x=.08,n.add(a)}else if(i==="gt-wing"){const r=new It(.05,.32,.22);for(const c of[-.48,.48]){const h=new at(r,e.trimMat);h.position.set(c,o+.16,s),h.rotation.x=.15,n.add(h)}const a=new at(new It(t.width*.96,.05,.32),e.trimMat);a.position.set(0,o+.33,s+.06),a.rotation.x=.12,n.add(a);const l=new It(.035,.2,.38);for(const c of[-t.width*.48,t.width*.48]){const h=new at(l,e.accentMat);h.position.set(c,o+.32,s+.06),n.add(h)}}return n}function jv(i,t=null){const e=je(i),n=as(e.id,t),s=$v(n),o=e.blueprint,r=o.length/2,a=o.width/2,l=o.clearance+(e.vehicleClass==="offroad"?.56:.44),c=new ce,h=new ce;c.add(h),h.add(qv(e,s.paintMat)),h.add(Xv(e,s));const u=new at(new It(o.width*.88,.055,.32),s.trimMat);u.position.set(0,o.clearance+.025,-r+.06),h.add(u);const d=new It(.08,.075,o.length*.48);for(const I of[-a*.92,a*.92]){const F=new at(d,s.trimMat);F.position.set(I,o.clearance+.04,0),h.add(F)}const p=new at(new It(o.width*.54,.14,.08),s.grilleMat);p.position.set(0,o.clearance+.15,-r-.02),h.add(p);const m=new at(new It(o.width*.72,.14,.18),s.trimMat);m.position.set(0,o.clearance+.12,r-.04),h.add(m);const v=new It(.03,.12,.16);for(const I of[-.28,-.1,.1,.28]){const F=new at(v,s.trimMat);F.position.set(I,o.clearance+.1,r+.01),h.add(F)}const g=new It(.16,.04,.06),f=new Ii(.075,10,8);f.scale(1.1,.75,1.35);for(const I of[-1,1]){const F=new at(g,s.trimMat);F.position.set(I*(a*.86),l+.04,o.cabinStart-.1),F.rotation.z=I*.25;const H=new at(f,s.baseSolidMat);H.position.set(I*(a*.97),l+.07,o.cabinStart-.08),h.add(F,H)}const y=o.clearance+(e.vehicleClass==="offroad"?.39:.24),_=-r+.04;if(o.headlightStyle==="light-strip"){const I=new at(new It(o.width*.76,.045,.08),s.headlightMat);I.position.set(0,y,_),h.add(I)}else{const I=new It(.32,.1,.12),F=new It(.28,.03,.13),H=new Ii(.042,10,8);for(const Z of[-a*.56,a*.56]){const it=new at(I,s.grilleMat);it.position.set(Z,y,_),it.rotation.y=Z<0?.22:-.22;const G=new at(F,s.headlightMat);G.position.set(Z,y-.025,_-.01),G.rotation.y=Z<0?.22:-.22;const Y=new at(H,s.headlightMat);Y.position.set(Z,y+.01,_-.02),h.add(it,G,Y)}}const x=o.clearance+(e.vehicleClass==="offroad"?.44:.34),T=r+.01,S=new at(new It(o.width*.76,.11,.06),s.grilleMat);S.position.set(0,x,T-.01),h.add(S);const w=new It(.36,.055,.06);for(const I of[-a*.52,a*.52]){const F=new at(w,s.taillightMat);F.position.set(I,x,T+.005),h.add(F)}const A=new at(new It(o.width*.58,.022,.055),s.taillightMat);A.position.set(0,x,T+.004),h.add(A);const M=(o.cabinStart+o.cabinEnd)/2;if(o.roofFeature==="light-bar"){const I=new at(new It(o.width*.66,.06,.12),s.trimMat);I.position.set(0,o.roofHeight+.05,o.cabinStart+.26),h.add(I);for(let F=-1.5;F<=1.5;F+=1){const H=new at(new It(.12,.075,.07),s.headlightMat);H.position.set(F*.26,o.roofHeight+.07,o.cabinStart+.2),h.add(H)}}else if(o.roofFeature==="intake-scoop"||o.roofFeature==="hood-scoop"){const I=new at(new It(.42,.09,.52),s.trimMat),F=o.roofFeature==="intake-scoop"?M+.1:-r*.44,H=o.roofFeature==="intake-scoop"?o.roofHeight+.05:l+.04;I.position.set(0,H,F),h.add(I)}else if(o.roofFeature==="fin"){const I=new at(new It(.05,.14,.55),s.accentMat);I.position.set(0,o.roofHeight+.06,o.cabinEnd-.18),h.add(I)}else if(o.roofFeature==="spare-rack"){const I=new at(new It(o.width*.64,.06,.68),s.trimMat);I.position.set(0,o.roofHeight+.05,M+.05),h.add(I)}else if(o.roofFeature==="roadster-bars"){const I=new $n(.15,.032,8,14,Math.PI);for(const F of[-.32,.32]){const H=new at(I,s.chromeMat);H.position.set(F,o.roofHeight-.05,o.cabinEnd-.14),h.add(H)}}const b=Kv(n.spoiler,o,s);if(b&&h.add(b),o.exhaustType==="ev-diffuser"){const I=new at(new It(o.width*.54,.045,.08),s.accentMat);I.position.set(0,o.clearance+.09,r+.02),h.add(I)}else{const I=new Ee(.052,.052,.16,12,1,!0);I.rotateX(Math.PI/2);const F=o.exhaustType==="quad"||o.exhaustType==="quad-high"?[-.48,-.34,.34,.48]:o.exhaustType==="center-twin"||o.exhaustType==="center-hex"?[-.09,.09]:[-.42,.42];for(const H of F){const Z=new at(I,s.chromeMat);Z.position.set(H,o.clearance+.09,r+.03),h.add(Z)}}const L=-r+.78,O=r-.78,z=a-o.wheelWidth*.14,P=o.wheelRadius,U=new $n(o.wheelRadius+.055,.04+o.archFlare*.16,8,18,Math.PI);U.rotateY(Math.PI/2);const k=[],N=[],D=[{x:-z,z:L,front:!0},{x:z,z:L,front:!0},{x:-z,z:O,front:!1},{x:z,z:O,front:!1}];for(const I of D){const F=new at(U,s.trimMat);F.position.set(I.x*1.03,P,I.z),h.add(F);const H=new ce;H.position.set(I.x,P,I.z);const Z=Yv(o.wheelRadius,o.wheelWidth,n.rim_style,s);H.add(Z),c.add(H),N.push(Z),I.front&&k.push(H)}return{root:c,bodyGroup:h,allWheels:N,frontWheelPivots:k,taillightMat:s.taillightMat,headlightMat:s.headlightMat,setSteeringAngle(I){for(const F of k)F.rotation.y=I},spinWheels(I){for(const F of N)F.rotation.x-=I},setSuspensionLean({pitch:I=0,roll:F=0}){h.rotation.x=I,h.rotation.z=F},setBraking(I){s.taillightMat.emissiveIntensity=I?3.2:1.15},dispose(){c.traverse(I=>{I.isMesh&&I.geometry&&I.geometry.dispose()}),s.dispose()}}}class dl{static create(t,e=null){return jv(t,e)}}const Xc={showroom:{zenith:1981066,horizon:9684477,ground:988970,sunColor:16777215,accentStrip:3718648},morning:{zenith:3718648,horizon:16708551,ground:4674921,sunColor:16775149,accentStrip:16639626},afternoon:{zenith:165063,horizon:14742270,ground:4937059,sunColor:16777215,accentStrip:12248829},sunset:{zenith:3223169,horizon:16486972,ground:2565930,sunColor:16628340,accentStrip:16347926},night:{zenith:593183,horizon:1981066,ground:593174,sunColor:9684477,accentStrip:3718648}};function Jh(i,t="afternoon"){const e=Xc[t]||Xc.afternoon,n=new Ia(i);n.compileEquirectangularShader();const s=new Zo,o=document.createElement("canvas");o.width=64,o.height=128;const r=o.getContext("2d"),a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,"#"+new Dt(e.zenith).getHexString()),a.addColorStop(.47,"#"+new Dt(e.horizon).getHexString()),a.addColorStop(.52,"#"+new Dt(e.ground).getHexString()),a.addColorStop(1,"#"+new Dt(e.ground).getHexString()),r.fillStyle=a,r.fillRect(0,0,64,128);const l=new hn(o);l.colorSpace=_e;const c=new Ii(30,24,16),h=new Se({map:l,side:Fe});s.add(new at(c,h));const u=new Mn(14,4),d=new Se({color:e.sunColor,side:Xe}),p=new Se({color:e.accentStrip,side:Xe}),m=new at(u,d);m.position.set(0,14,-4),m.rotation.x=Math.PI/2,s.add(m);const v=new at(u,p);v.position.set(-14,5,0),v.rotation.y=Math.PI/2,s.add(v);const g=new at(u,d);g.position.set(14,6,4),g.rotation.y=-Math.PI/2,s.add(g);const f=n.fromScene(s,.035);return c.dispose(),h.dispose(),l.dispose(),u.dispose(),d.dispose(),p.dispose(),n.dispose(),f}function Zv(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,256,256),t.strokeStyle="rgba(56, 189, 248, 0.14)",t.lineWidth=2,t.strokeRect(1,1,254,254);const e=new hn(i);return e.wrapS=ze,e.wrapT=ze,e.repeat.set(18,18),e.colorSpace=_e,e}class Jv{constructor({engine:t,canvas:e}){this.engine=t,this.canvas=e,this.scene=t.scene,this.camera=t.camera,this.disposables=[],this.carModel=null,this.orbitYaw=Math.PI+.55,this.orbitPitch=.22,this.orbitDistance=5.8,this.autoRotate=!0,this.isDragging=!1,this.lastMouse={x:0,y:0},this._onPointerDown=n=>{n.target===this.canvas&&(this.isDragging=!0,this.autoRotate=!1,this.lastMouse={x:n.clientX,y:n.clientY})},this._onPointerMove=n=>{if(!this.isDragging)return;const s=n.clientX-this.lastMouse.x,o=n.clientY-this.lastMouse.y;this.lastMouse={x:n.clientX,y:n.clientY},this.orbitYaw-=s*.008,this.orbitPitch=Math.max(.08,Math.min(.95,this.orbitPitch+o*.006))},this._onPointerUp=()=>{this.isDragging=!1},this._onWheel=n=>{n.target===this.canvas&&(this.orbitDistance=Math.max(4,Math.min(9.5,this.orbitDistance+n.deltaY*.004)))},this._pinchDist=null,this._onTouchStart=n=>{if(n.target===this.canvas&&n.touches.length===2){const s=n.touches[0].clientX-n.touches[1].clientX,o=n.touches[0].clientY-n.touches[1].clientY;this._pinchDist=Math.hypot(s,o)}},this._onTouchMove=n=>{if(n.touches.length===2&&this._pinchDist!==null){const s=n.touches[0].clientX-n.touches[1].clientX,o=n.touches[0].clientY-n.touches[1].clientY,r=Math.hypot(s,o),a=this._pinchDist-r;this._pinchDist=r,this.orbitDistance=Math.max(4,Math.min(9.5,this.orbitDistance+a*.02))}},this._onTouchEnd=()=>{this._pinchDist=null},window.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("wheel",this._onWheel,{passive:!0}),window.addEventListener("touchstart",this._onTouchStart,{passive:!0}),window.addEventListener("touchmove",this._onTouchMove,{passive:!0}),window.addEventListener("touchend",this._onTouchEnd,{passive:!0})}mount(t,e,{autoRotate:n=!0,offsetX:s=0}={}){this.engine.clearScene(),this.autoRotate=n,this.offsetX=s,this.scene.background=new Dt(726315),this.scene.fog=new Ws(726315,.018),this.engine.setEnvironmentMap(Jh(this.engine.renderer,"showroom"));const o=new tr(14742270,1976635,1),r=new rs(16777215,1.85);r.position.set(6,10,7),r.castShadow=this.engine.graphicsQuality==="high";const a=new rs(8246268,.95);a.position.set(-7,5,-5);const l=new rs(16708551,.85);l.position.set(0,6,-9),this.scene.add(o,r,a,l);const c=new Mn(7,3.2);c.rotateX(Math.PI/2);const h=new Se({color:14742270,side:Xe}),u=new at(c,h);u.position.set(0,4.8,0),this.scene.add(u);const d=new Ee(3.4,3.85,.34,56),p=new zt({color:1450555,metalness:.78,roughness:.16}),m=new at(d,p);m.position.y=-.17,m.receiveShadow=!0,this.scene.add(m);const v=new $n(3.46,.048,10,64);v.rotateX(Math.PI/2);const g=new Se({color:3718648}),f=new at(v,g);f.position.y=.01,this.scene.add(f);const y=Zv(),_=new xs(42,48);_.rotateX(-Math.PI/2);const x=new zt({map:y,metalness:.55,roughness:.3}),T=new at(_,x);T.position.y=-.34,T.receiveShadow=!0,this.scene.add(T),this.disposables.push(c,h,d,p,v,g,y,_,x),this.setCar(t,e),this.camera.fov=46,this.camera.updateProjectionMatrix(),this.engine.startLoop(S=>{this.autoRotate&&(this.orbitYaw+=S*.34);const w=Math.sin(this.orbitYaw)*Math.cos(this.orbitPitch)*this.orbitDistance,A=Math.sin(this.orbitPitch)*this.orbitDistance+.55,M=Math.cos(this.orbitYaw)*Math.cos(this.orbitPitch)*this.orbitDistance;this.camera.position.set(w+(this.offsetX||0),A,M),this.camera.lookAt(this.offsetX||0,.65,0)})}setCar(t,e){this.carModel&&(this.scene.remove(this.carModel.root),this.carModel.dispose(),this.carModel=null),this.carModel=dl.create(t,e),this.scene.add(this.carModel.root)}setOrbitView(t,e,n=5.8){this.autoRotate=!1,this.orbitYaw=t,this.orbitPitch=e,this.orbitDistance=n}dispose(){window.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("wheel",this._onWheel),window.removeEventListener("touchstart",this._onTouchStart),window.removeEventListener("touchmove",this._onTouchMove),window.removeEventListener("touchend",this._onTouchEnd),this.carModel&&(this.carModel.dispose(),this.carModel=null);for(const t of this.disposables)t.dispose();this.disposables=[]}}function Qv({profile:i,garage:t,onAction:e}){const n=je(i.selected_car_id),s=document.createElement("div");return s.className="vr-menu-screen",s.innerHTML=`
    <aside class="vr-glass vr-menu-sidebar">
      <div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="vr-pill">100% Local Arcade</span>
          <span class="vr-pill vr-pill-gold">🏆 ${i.points} pts</span>
        </div>
        <h1 class="vr-logo-title">VELOCITY RUSH 3D</h1>
        <p style="margin:6px 0 0;color:#cbd5e1;font-weight:700;font-size:0.95rem;">
          Choose Your Ride. Explore the World. Win the Race!
        </p>
      </div>

      <div style="background:rgba(255,255,255,0.06);border-radius:14px;padding:12px 14px;border:1px solid rgba(255,255,255,0.12);">
        <div style="font-size:0.74rem;font-weight:800;color:#94a3b8;text-transform:uppercase;">Active Ride</div>
        <div style="font-size:1.1rem;font-weight:900;margin-top:2px;">${_t(n.name)}</div>
        <div style="font-size:0.82rem;color:#7dd3fc;font-weight:700;">
          Wins: ${i.wins} • Races: ${i.races_completed}
        </div>
      </div>

      <nav class="vr-menu-nav">
        <button class="vr-btn vr-btn-primary vr-menu-btn" data-act="quick-race">🏁 Quick Race</button>
        <button class="vr-btn vr-btn-accent vr-menu-btn" data-act="championship">🏆 Velocity Cup Championship</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="garage">🚗 Car Garage (${_t(n.name)})</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="tracks">🗺️ Track Selection (6 Worlds)</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="achievements">⭐ Achievements & Rewards</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="settings">⚙️ Settings</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="exit-hub" style="margin-top:6px;">← Back to Game Center</button>
      </nav>

      <p style="margin:auto 0 0;font-size:0.76rem;color:#94a3b8;line-height:1.4;">
        Shared local profile saved on your family server. Drag the car to inspect in 3D!
      </p>
    </aside>
    <div></div>
  `,s.querySelectorAll("[data-act]").forEach(o=>{o.addEventListener("click",()=>e(o.dataset.act))}),s}const ul=[{id:"neon-city",name:"Neon City Circuit",environment:"City",description:"High-speed urban loop past glowing glass skyscrapers, elevated bridges, and boulevard lights.",surface:"asphalt",difficulty:"Easy",trackWidth:16,checkpointsCount:8,recommendedCars:["falcon-gt","thunder-x","electro-pulse"],allowedWeather:["clear","cloudy","rain"],defaultTime:"sunset",controlPoints:[[0,.2,0],[0,.2,-135],[42,.2,-210],[140,2.5,-220],[215,7.5,-165],[230,8,-55],[195,2,50],[225,.2,155],[165,.2,235],[55,.2,225],[0,.2,145],[0,.2,70]]},{id:"crystal-lake",name:"Crystal Lake Circuit",environment:"Lakeside",description:"Scenic waterfront loop crossing wooden & stone bridges beside sparkling blue water and villages.",surface:"asphalt",difficulty:"Easy",trackWidth:16,checkpointsCount:8,recommendedCars:["electro-pulse","storm-racer","aero-sprint"],allowedWeather:["clear","cloudy","rain"],defaultTime:"morning",controlPoints:[[0,1.2,0],[0,1.2,-125],[80,2.2,-210],[210,4.5,-180],[255,5.2,-65],[215,2.5,35],[135,1.4,70],[175,1.8,175],[95,2.2,245],[-20,1.8,190],[-5,1.2,105],[0,1.2,55]]},{id:"alpine-mountain",name:"Alpine Mountain Run",environment:"Mountains",description:"Winding mountain pass with elevation climbs, pine forests, tunnel arches, and thrilling hairpins.",surface:"asphalt",difficulty:"Medium",trackWidth:15.5,checkpointsCount:9,recommendedCars:["mountain-beast","storm-racer","falcon-gt"],allowedWeather:["clear","cloudy","rain"],defaultTime:"afternoon",controlPoints:[[0,1,0],[0,2.5,-135],[75,8,-215],[185,15,-205],[245,18.5,-110],[140,14,-45],[255,10.5,45],[240,6,165],[130,3,235],[25,2,195],[-10,1.4,115],[0,1,55]]},{id:"golden-desert",name:"Golden Desert Rally",environment:"Desert",description:"Wide sweeping desert canyon highway framed by towering sandstone mesas and golden dunes.",surface:"sand",difficulty:"Medium",trackWidth:18,checkpointsCount:8,recommendedCars:["desert-runner","mountain-beast","phantom-v12"],allowedWeather:["clear","cloudy"],defaultTime:"sunset",controlPoints:[[0,.5,0],[0,.5,-145],[70,2,-245],[205,4.5,-225],[275,6,-110],[245,3.5,20],[145,1.5,115],[215,2.5,210],[120,1.5,265],[10,.8,220],[-20,.5,125],[0,.5,65]]},{id:"tropical-island",name:"Tropical Island Speedway",environment:"Tropical Island",description:"Oceanfront speedway lined with swaying palm trees, sandy coves, and turquoise lagoon bridges.",surface:"asphalt",difficulty:"Medium",trackWidth:16.5,checkpointsCount:8,recommendedCars:["aero-sprint","velocity-r","electro-pulse"],allowedWeather:["clear","cloudy","rain"],defaultTime:"sunset",controlPoints:[[0,1.2,0],[0,1.2,-135],[95,1.8,-225],[215,4.8,-195],[260,4.2,-75],[175,1.4,-10],[165,1.2,95],[225,2.5,190],[125,1.8,250],[15,1.2,210],[-15,1.2,120],[0,1.2,55]]},{id:"snow-valley",name:"Snow Valley Challenge",environment:"Snow",description:"Crisp winter circuit winding past snow-blanketed peaks, a frozen lake, and cozy lodges.",surface:"snow",difficulty:"Challenging",trackWidth:16,checkpointsCount:9,recommendedCars:["mountain-beast","storm-racer","desert-runner"],allowedWeather:["clear","cloudy","snow"],defaultTime:"morning",controlPoints:[[0,1,0],[0,2,-135],[65,5.5,-225],[185,9.5,-210],[255,8,-110],[165,3,-25],[245,1.5,85],[195,2.5,190],[95,4.5,240],[-25,2,185],[-15,1.2,110],[0,1,55]]}],ty=new Map(ul.map(i=>[i.id,i]));function Di(i){return ty.get(i)||ul[0]}function ey({profile:i,garage:t,showroom:e,onSaveAndSelect:n,onContinueToRace:s,onBack:o}){const r=document.createElement("div");r.className="vr-garage-layout";let a="all",l=i.selected_car_id,c=as(l,t.customizations[l]),h=!1;function u(){var g;const d=je(l),p=i.unlocked_cosmetics||[],m=a==="all"?Xo:Xo.filter(f=>f.vehicleClass===a);r.innerHTML=`
      <!-- Left: Car Selector & Stats -->
      <aside class="vr-glass vr-garage-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" id="gar-back">← Menu</button>
          <span class="vr-pill vr-pill-gold">🏆 ${i.points} pts</span>
        </div>

        <h2 style="margin:2px 0 0;font-size:1.35rem;font-weight:900;">Car Garage</h2>

        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${["all","sports","supercar","offroad","electric"].map(f=>`
            <button class="vr-chip-btn ${a===f?"active":""}" data-cls="${f}" style="padding:5px 10px;font-size:0.78rem;">
              ${f==="all"?"All (12)":qc[f].label}
            </button>`).join("")}
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;max-height:230px;overflow-y:auto;padding-right:4px;">
          ${m.map(f=>`
            <button class="vr-chip-btn ${f.id===l?"active":""}" data-car="${f.id}"
              style="display:flex;justify-content:space-between;align-items:center;text-align:left;">
              <span>${_t(f.name)}</span>
              <span style="font-size:0.72rem;opacity:0.85;">${qc[f.vehicleClass].label}</span>
            </button>`).join("")}
        </div>

        <div style="border-top:1px solid rgba(255,255,255,0.14);padding-top:10px;">
          <div style="font-size:1.15rem;font-weight:900;">${_t(d.name)}</div>
          <p style="margin:4px 0 8px;font-size:0.82rem;color:#cbd5e1;line-height:1.4;">${_t(d.description)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">
            ${d.recommendedEnvironments.map(f=>`<span class="vr-pill" style="font-size:0.7rem;">★ ${_t(Di(f).environment)}</span>`).join("")}
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${[["Top Speed",d.stats.maxSpeed],["Acceleration",d.stats.acceleration],["Steering",d.stats.steering],["Braking",d.stats.braking],["Grip",d.stats.grip],["Drift",d.stats.drift],["Weight",d.stats.weight]].map(([f,y])=>`
              <div class="vr-stat-row">
                <span>${f}</span>
                <div class="vr-stat-bar"><div class="vr-stat-fill" style="width:${y*10}%;"></div></div>
                <span>${y}</span>
              </div>`).join("")}
          </div>
        </div>
      </aside>

      <!-- Center: Camera Controls & Actions -->
      <div class="vr-garage-center">
        <div class="vr-glass vr-interactive" style="padding:8px 14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="front">Front</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="side">Side</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="rear">Rear</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="spin">Spin</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="zoom-in" title="Zoom In">＋</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="zoom-out" title="Zoom Out">－</button>
        </div>
        <div class="vr-glass vr-interactive" style="padding:10px 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <button class="vr-btn btn-sm vr-btn-success" id="gar-save">${h?"💾 Save & Equip":"✓ Equipped"}</button>
          ${s?'<button class="vr-btn vr-btn-primary" id="gar-next">Next: Pick Track →</button>':""}
        </div>
      </div>

      <!-- Right: Customization Panel -->
      <aside class="vr-glass vr-garage-panel">
        <h3 style="margin:0;font-size:1.18rem;font-weight:900;">Customize Ride</h3>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">PAINT COLOR</div>
          <div class="vr-swatch-row">
            ${Nv.map(f=>{const y=Ro(f.rewardId,p);return`<button class="vr-swatch ${c.paint_color===f.hex?"active":""} ${y?"":"locked"}"
                style="background:${f.hex};" data-paint="${f.hex}" data-ok="${y}" title="${f.name}${y?"":" (Unlock in Rewards)"}"></button>`}).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">FINISH</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${Uv.map(f=>`<button class="vr-chip-btn ${c.finish===f.id?"active":""}" data-finish="${f.id}" style="font-size:0.78rem;padding:6px 10px;">${f.label}</button>`).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">RACING STRIPES</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${Fv.map(f=>`<button class="vr-chip-btn ${c.stripe_style===f.id?"active":""}" data-stripe="${f.id}" style="font-size:0.78rem;padding:6px 10px;">${f.label}</button>`).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">STRIPE & DECAL ACCENT</div>
          <div class="vr-swatch-row">
            ${["#ffffff","#0f172a","#facc15","#38bdf8","#ef4444","#22c55e"].map(f=>`<button class="vr-swatch ${c.stripe_color===f?"active":""}" style="background:${f};width:24px;height:24px;" data-scolor="${f}"></button>`).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">HOOD DECAL</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${Bv.map(f=>{const y=Ro(f.rewardId,p);return`<button class="vr-chip-btn ${c.decal===f.id?"active":""}" ${y?"":"disabled style='opacity:0.45;'"} data-decal="${f.id}" style="font-size:0.76rem;padding:5px 9px;">${f.label}${y?"":" 🔒"}</button>`}).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">RIMS & RIM COLOR</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            ${Ov.map(f=>{const y=Ro(f.rewardId,p);return`<button class="vr-chip-btn ${c.rim_style===f.id?"active":""}" ${y?"":"disabled style='opacity:0.45;'"} data-rim="${f.id}" style="font-size:0.76rem;padding:5px 9px;">${f.label}${y?"":" 🔒"}</button>`}).join("")}
          </div>
          <div class="vr-swatch-row">
            ${zv.map(f=>`<button class="vr-swatch ${c.rim_color===f.hex?"active":""}" style="background:${f.hex};width:24px;height:24px;" data-rcolor="${f.hex}" title="${f.name}"></button>`).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">REAR SPOILER</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${Gv.map(f=>{const y=Ro(f.rewardId,p);return`<button class="vr-chip-btn ${c.spoiler===f.id?"active":""}" ${y?"":"disabled style='opacity:0.45;'"} data-spoiler="${f.id}" style="font-size:0.76rem;padding:5px 9px;">${f.label}${y?"":" 🔒"}</button>`}).join("")}
          </div>
        </div>
      </aside>
    `,r.querySelector("#gar-back").addEventListener("click",o),r.querySelectorAll("[data-cls]").forEach(f=>f.addEventListener("click",()=>{a=f.dataset.cls,u()})),r.querySelectorAll("[data-car]").forEach(f=>f.addEventListener("click",()=>{l=f.dataset.car,c=as(l,t.customizations[l]),h=l!==i.selected_car_id,e.setCar(l,c),u()})),r.querySelectorAll("[data-cam]").forEach(f=>f.addEventListener("click",()=>{const y=f.dataset.cam;y==="front"?e.setOrbitView(Math.PI+.35,.22,5.6):y==="side"?e.setOrbitView(Math.PI/2,.16,6.2):y==="rear"?e.setOrbitView(.35,.22,5.6):y==="zoom-in"?e.orbitDistance=Math.max(4,e.orbitDistance-.8):y==="zoom-out"?e.orbitDistance=Math.min(9.5,e.orbitDistance+.8):e.autoRotate=!0}));const v=f=>{c={...c,...f},h=!0,e.setCar(l,c),u()};r.querySelectorAll("[data-paint]").forEach(f=>f.addEventListener("click",()=>{f.dataset.ok==="true"&&v({paint_color:f.dataset.paint})})),r.querySelectorAll("[data-finish]").forEach(f=>f.addEventListener("click",()=>v({finish:f.dataset.finish}))),r.querySelectorAll("[data-stripe]").forEach(f=>f.addEventListener("click",()=>v({stripe_style:f.dataset.stripe}))),r.querySelectorAll("[data-scolor]").forEach(f=>f.addEventListener("click",()=>v({stripe_color:f.dataset.scolor}))),r.querySelectorAll("[data-decal]").forEach(f=>f.addEventListener("click",()=>v({decal:f.dataset.decal}))),r.querySelectorAll("[data-rim]").forEach(f=>f.addEventListener("click",()=>v({rim_style:f.dataset.rim}))),r.querySelectorAll("[data-rcolor]").forEach(f=>f.addEventListener("click",()=>v({rim_color:f.dataset.rcolor}))),r.querySelectorAll("[data-spoiler]").forEach(f=>f.addEventListener("click",()=>v({spoiler:f.dataset.spoiler}))),r.querySelector("#gar-save").addEventListener("click",async()=>{await n(l,c),h=!1,u()}),(g=r.querySelector("#gar-next"))==null||g.addEventListener("click",async()=>{h&&await n(l,c),s(l)})}return u(),r}class er{constructor(t,e=480){if(!Array.isArray(t)||t.length<4)throw new Error("TrackSpline requires at least 4 control points");this.controlPoints=t.map(n=>({x:n[0],y:n[1],z:n[2]})),this.sampleCount=e,this.samples=[],this.totalLength=0,this._buildSamples()}_catmull(t,e,n,s,o){const r=o*o,a=r*o;return .5*(2*e+(-t+n)*o+(2*t-5*e+4*n-s)*r+(-t+3*e-3*n+s)*a)}getPointAt(t){const e=this.controlPoints.length,s=(t%1+1)%1*e,o=Math.floor(s),r=s-o,a=this.controlPoints[(o-1+e)%e],l=this.controlPoints[o%e],c=this.controlPoints[(o+1)%e],h=this.controlPoints[(o+2)%e];return{x:this._catmull(a.x,l.x,c.x,h.x,r),y:this._catmull(a.y,l.y,c.y,h.y,r),z:this._catmull(a.z,l.z,c.z,h.z,r)}}getTangentAt(t){const n=this.getPointAt(t-.0012),s=this.getPointAt(t+.0012),o=s.x-n.x,r=s.y-n.y,a=s.z-n.z,l=Math.hypot(o,r,a)||1;return{x:o/l,y:r/l,z:a/l}}_buildSamples(){const t=[];for(let r=0;r<this.sampleCount;r++)t.push(this.getPointAt(r/this.sampleCount));let e=0;const n=[0];for(let r=1;r<this.sampleCount;r++){const a=t[r-1],l=t[r];e+=Math.hypot(l.x-a.x,l.y-a.y,l.z-a.z),n.push(e)}const s=t[this.sampleCount-1],o=t[0];this.totalLength=e+Math.hypot(o.x-s.x,o.y-s.y,o.z-s.z),this.samples=t.map((r,a)=>{const l=a/this.sampleCount,c=this.getTangentAt(l),h=-c.z,u=c.x,d=Math.hypot(h,u)||1;return{index:a,t:n[a]/this.totalLength,u:l,distance:n[a],position:r,tangent:c,right:{x:h/d,y:0,z:u/d}}})}getFrameAtT(t){const e=(t%1+1)%1,n=e*this.sampleCount,s=Math.floor(n)%this.sampleCount,o=(s+1)%this.sampleCount,r=n-Math.floor(n),a=this.samples[s],l=this.samples[o],c={x:a.position.x+(l.position.x-a.position.x)*r,y:a.position.y+(l.position.y-a.position.y)*r,z:a.position.z+(l.position.z-a.position.z)*r},h=a.tangent.x+(l.tangent.x-a.tangent.x)*r,u=a.tangent.y+(l.tangent.y-a.tangent.y)*r,d=a.tangent.z+(l.tangent.z-a.tangent.z)*r,p=Math.hypot(h,u,d)||1,m={x:h/p,y:u/p,z:d/p},v=Math.hypot(-m.z,m.x)||1,g={x:-m.z/v,y:0,z:m.x/v};return{t:e,position:c,tangent:m,right:g}}}function ny(i){const e=new er(i.controlPoints,120).samples.map(p=>p.position);let n=1/0,s=-1/0,o=1/0,r=-1/0;for(const p of e)p.x<n&&(n=p.x),p.x>s&&(s=p.x),p.z<o&&(o=p.z),p.z>r&&(r=p.z);const a=18,l=Math.max(s-n,r-o,1),c=(140-a*2)/l,h=e.map((p,m)=>{const v=a+(p.x-n)*c,g=a+(p.z-o)*c;return`${m===0?"M":"L"}${v.toFixed(1)},${g.toFixed(1)}`}).join(" ")+" Z",u=a+(e[0].x-n)*c,d=a+(e[0].z-o)*c;return`
    <svg viewBox="0 0 140 140" width="110" height="110" style="background:rgba(255,255,255,0.05);border-radius:14px;">
      <path d="${h}" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="${u.toFixed(1)}" cy="${d.toFixed(1)}" r="5" fill="#fde047"/>
    </svg>
  `}function iy({selectedTrackId:i,bestLaps:t={},onSelectTrack:e,onBack:n}){const s=document.createElement("div");s.className="vr-screen-wrap",s.innerHTML=`
    <div class="vr-topbar">
      <div style="display:flex;align-items:center;gap:12px;">
        <button class="vr-btn vr-btn-ghost btn-sm" id="trk-back">← Back</button>
        <div>
          <h2 style="margin:0;font-size:1.65rem;font-weight:900;">Select Racing World</h2>
          <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">All 6 closed-loop environments are unlocked and ready to race!</p>
        </div>
      </div>
    </div>

    <div class="vr-grid-cards" id="trk-grid"></div>
  `,s.querySelector("#trk-back").addEventListener("click",n);const o=s.querySelector("#trk-grid");for(const r of ul){const a=new er(r.controlPoints,160),l=Math.round(a.totalLength),c=t[r.id],h=document.createElement("article");h.className=`vr-card ${r.id===i?"selected":""}`,h.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
        <div>
          <span class="vr-pill">${_t(r.environment)}</span>
          <h3 style="margin:8px 0 4px;font-size:1.2rem;font-weight:900;">${_t(r.name)}</h3>
          <div style="font-size:0.8rem;color:#94a3b8;font-weight:700;">
            ${l}m • ${r.checkpointsCount} Checkpoints • ${_t(r.difficulty)}
          </div>
        </div>
        ${ny(r)}
      </div>

      <p style="margin:0;color:#cbd5e1;font-size:0.88rem;line-height:1.45;">
        ${_t(r.description)}
      </p>

      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${r.recommendedCars.map(u=>`<span class="vr-pill vr-pill-green" style="font-size:0.72rem;">★ ${_t(je(u).name)}</span>`).join("")}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;">
        <span style="font-size:0.82rem;color:#fde047;font-weight:800;">
          ${c?`Best Lap: ${c.toFixed(2)}s`:"No lap record yet"}
        </span>
        <button class="vr-btn vr-btn-primary vr-btn-sm" data-pick>Select Track →</button>
      </div>
    `,h.querySelector("[data-pick]").addEventListener("click",()=>e(r.id)),o.appendChild(h)}return s}function sy({carId:i,trackId:t,settings:e,championshipContext:n=null,onChangeCar:s,onChangeTrack:o,onStartRace:r,onBack:a}){const l=je(i),c=Di(t),h=l.recommendedEnvironments.includes(c.id),u={laps:n?n.laps_per_race:3,competitors:n?n.competitors:6,difficulty:n?n.difficulty:"normal",startPosition:"back",timeOfDay:c.defaultTime||"afternoon",weather:"clear",musicEnabled:!0,steeringAssist:(e==null?void 0:e.steering_assist)??!0},d=document.createElement("div");d.className="vr-screen-wrap";function p(){var m,v;d.innerHTML=`
      <div class="vr-topbar">
        <div style="display:flex;align-items:center;gap:12px;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" id="rc-back">← Back</button>
          <div>
            <h2 style="margin:0;font-size:1.65rem;font-weight:900;">
              ${n?`Velocity Cup — Race ${n.current_race_index+1}`:"Race Setup"}
            </h2>
            <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">Configure your race rules and check the controls before green flag!</p>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;">
        <!-- Left Config -->
        <section class="vr-glass" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">LAPS (Default: 3 Laps)</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[1,2,3,5,7,10].map(g=>`<button class="vr-chip-btn ${u.laps===g?"active":""}" ${n?"disabled":""} data-laps="${g}">${g} ${g===1?"Lap":"Laps"}</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">TOTAL COMPETITORS (Player + AI)</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[2,4,6,8,10].map(g=>`<button class="vr-chip-btn ${u.competitors===g?"active":""}" ${n?"disabled":""} data-comp="${g}">${g} Cars</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">AI DIFFICULTY</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[["easy","Easy (Friendly)"],["normal","Normal"],["hard","Hard (Pro)"]].map(([g,f])=>`<button class="vr-chip-btn ${u.difficulty===g?"active":""}" ${n?"disabled":""} data-diff="${g}">${f}</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">STARTING GRID POSITION</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[["front","Front"],["middle","Middle"],["back","Back"],["random","Random"]].map(([g,f])=>`<button class="vr-chip-btn ${u.startPosition===g?"active":""}" data-pos="${g}">${f}</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">TIME OF DAY</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${["morning","afternoon","sunset","night"].map(g=>`<button class="vr-chip-btn ${u.timeOfDay===g?"active":""}" data-time="${g}">${g.charAt(0).toUpperCase()+g.slice(1)}</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">WEATHER</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${c.allowedWeather.map(g=>`<button class="vr-chip-btn ${u.weather===g?"active":""}" data-weather="${g}">${g.charAt(0).toUpperCase()+g.slice(1)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;gap:18px;flex-wrap:wrap;padding-top:4px;">
            <label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.9rem;">
              <input type="checkbox" id="rc-music" ${u.musicEnabled?"checked":""} /> Music On
            </label>
            <label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.9rem;">
              <input type="checkbox" id="rc-assist" ${u.steeringAssist?"checked":""} /> Steering Assist
            </label>
          </div>
        </section>

        <!-- Right Summary & Controls -->
        <section class="vr-glass" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <h3 style="margin:0;font-size:1.2rem;font-weight:900;">Race Summary</h3>
          <div style="background:rgba(255,255,255,0.06);border-radius:16px;padding:14px;line-height:1.8;font-size:0.95rem;">
            <div><strong>Location:</strong> ${_t(c.environment)} — ${_t(c.name)}</div>
            <div><strong>Vehicle:</strong> ${_t(l.name)} ${h?'<span class="vr-pill vr-pill-green">★ Recommended</span>':""}</div>
            <div><strong>Competitors:</strong> ${u.competitors} Total Cars</div>
            <div><strong>Laps:</strong> ${u.laps}</div>
            <div><strong>Difficulty:</strong> ${u.difficulty.toUpperCase()}</div>
            <div><strong>Weather & Time:</strong> ${u.weather} • ${u.timeOfDay}</div>
          </div>

          ${n?"":`<div style="display:flex;gap:10px;flex-wrap:wrap;">
                   <button class="vr-btn vr-btn-ghost vr-btn-sm" id="rc-change-car">Change Car</button>
                   <button class="vr-btn vr-btn-ghost vr-btn-sm" id="rc-change-track">Change Track</button>
                 </div>`}

          <div style="background:rgba(14,165,233,0.1);border:1px solid rgba(56,189,248,0.3);border-radius:16px;padding:14px;font-size:0.88rem;line-height:1.65;">
            <div style="font-weight:900;color:#7dd3fc;margin-bottom:4px;">DRIVING CONTROLS</div>
            <strong>W / Up Arrow</strong> — Accelerate<br/>
            <strong>S / Down Arrow</strong> — Brake / Reverse<br/>
            <strong>A / D or Left / Right</strong> — Steer<br/>
            <strong>Spacebar</strong> — Handbrake & Drift<br/>
            <strong>C</strong> — Camera View • <strong>R</strong> — Reset to Track • <strong>Esc</strong> — Pause
          </div>

          <button class="vr-btn vr-btn-accent" id="rc-start-btn" style="margin-top:auto;padding:16px;font-size:1.2rem;">
            🏁 START RACE
          </button>
        </section>
      </div>
    `,d.querySelector("#rc-back").addEventListener("click",a),(m=d.querySelector("#rc-change-car"))==null||m.addEventListener("click",s),(v=d.querySelector("#rc-change-track"))==null||v.addEventListener("click",o),d.querySelectorAll("[data-laps]").forEach(g=>g.addEventListener("click",()=>{u.laps=Number(g.dataset.laps),p()})),d.querySelectorAll("[data-comp]").forEach(g=>g.addEventListener("click",()=>{u.competitors=Number(g.dataset.comp),p()})),d.querySelectorAll("[data-diff]").forEach(g=>g.addEventListener("click",()=>{u.difficulty=g.dataset.diff,p()})),d.querySelectorAll("[data-pos]").forEach(g=>g.addEventListener("click",()=>{u.startPosition=g.dataset.pos,p()})),d.querySelectorAll("[data-time]").forEach(g=>g.addEventListener("click",()=>{u.timeOfDay=g.dataset.time,p()})),d.querySelectorAll("[data-weather]").forEach(g=>g.addEventListener("click",()=>{u.weather=g.dataset.weather,p()})),d.querySelector("#rc-music").addEventListener("change",g=>{u.musicEnabled=g.target.checked}),d.querySelector("#rc-assist").addEventListener("change",g=>{u.steeringAssist=g.target.checked}),d.querySelector("#rc-start-btn").addEventListener("click",()=>{r({...u,carId:i,trackId:t})})}return p(),d}function oy({profile:i,championships:t=[],onStartNewCup:e,onContinueCup:n,onBack:s}){const o=document.createElement("div");o.className="vr-screen-wrap";const r=t.find(d=>!d.completed)||null,a=t.filter(d=>d.completed);let l="normal",c=6,h=3;function u(){var p;const d=je(i.selected_car_id);o.innerHTML=`
      <div class="vr-topbar">
        <div style="display:flex;align-items:center;gap:12px;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" id="ch-back">← Menu</button>
          <div>
            <h2 style="margin:0;font-size:1.65rem;font-weight:900;">Velocity Cup Championship</h2>
            <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">Compete across 5 iconic racing worlds and climb the overall standings!</p>
          </div>
        </div>
      </div>

      ${r?`
        <section class="vr-glass" style="padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <span class="vr-pill vr-pill-gold">In Progress • Race ${r.current_race_index+1} / ${r.track_sequence.length}</span>
              <h3 style="margin:6px 0 2px;font-size:1.35rem;font-weight:900;">${_t(r.cup_name)}</h3>
              <div style="color:#cbd5e1;font-size:0.88rem;">
                Car: ${_t(je(r.car_id).name)} • Next Track: ${_t(Di(r.track_sequence[r.current_race_index]).name)}
              </div>
            </div>
            <button class="vr-btn vr-btn-accent" id="ch-resume">▶ Continue Race ${r.current_race_index+1}</button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:16px;">
            <div style="background:rgba(255,255,255,0.05);border-radius:14px;padding:12px;">
              <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:8px;">TOUR SCHEDULE</div>
              ${r.track_sequence.map((m,v)=>{const g=v<r.current_race_index,f=v===r.current_race_index;return`<div style="padding:4px 0;font-size:0.86rem;${f?"color:#fde047;font-weight:900;":g?"color:#86efac;":"color:#94a3b8;"}">
                    ${g?"✓":f?"▶":"•"} Race ${v+1}: ${_t(Di(m).name)}
                  </div>`}).join("")}
            </div>
            <div style="background:rgba(255,255,255,0.05);border-radius:14px;padding:12px;">
              <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:8px;">CHAMPIONSHIP STANDINGS</div>
              ${Object.entries(r.standings_points).sort((m,v)=>v[1]-m[1]).map(([m,v],g)=>`
                  <div style="display:flex;justify-content:space-between;padding:4px 0;font-size:0.86rem;${m==="Player"?"color:#38bdf8;font-weight:900;":""}">
                    <span>#${g+1} ${_t(m)}</span>
                    <span>${v} pts</span>
                  </div>`).join("")}
            </div>
          </div>
        </section>`:""}

      <section class="vr-glass" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
        <h3 style="margin:0;font-size:1.25rem;font-weight:900;">Start a New Velocity Cup</h3>
        <div style="color:#cbd5e1;font-size:0.9rem;">
          Selected Vehicle: <strong>${_t(d.name)}</strong> • 5 Races: Neon City → Crystal Lake → Alpine Mountain → Golden Desert → Tropical Island
        </div>
        <div style="display:flex;gap:18px;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">DIFFICULTY</div>
            <div style="display:flex;gap:8px;">
              ${["easy","normal","hard"].map(m=>`<button class="vr-chip-btn ${l===m?"active":""}" data-cdiff="${m}">${m.toUpperCase()}</button>`).join("")}
            </div>
          </div>
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">COMPETITORS</div>
            <div style="display:flex;gap:8px;">
              ${[4,6,8].map(m=>`<button class="vr-chip-btn ${c===m?"active":""}" data-ccomp="${m}">${m} Cars</button>`).join("")}
            </div>
          </div>
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">LAPS PER RACE</div>
            <div style="display:flex;gap:8px;">
              ${[2,3,5].map(m=>`<button class="vr-chip-btn ${h===m?"active":""}" data-claps="${m}">${m} Laps</button>`).join("")}
            </div>
          </div>
        </div>
        <div>
          <button class="vr-btn vr-btn-primary" id="ch-start">🏆 Start New Championship</button>
        </div>
      </section>

      ${a.length>0?`
        <section class="vr-glass" style="padding:18px;">
          <h3 style="margin:0 0 10px;font-size:1.1rem;font-weight:900;">Completed Championships</h3>
          ${a.slice(0,5).map(m=>{const g=Object.entries(m.standings_points).sort((f,y)=>y[1]-f[1])[0];return`<div style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:0.9rem;">
                🏆 <strong>${_t(m.cup_name)}</strong> — Winner: ${_t((g==null?void 0:g[0])||"Player")} (${(g==null?void 0:g[1])||0} pts)
              </div>`}).join("")}
        </section>`:""}
    `,o.querySelector("#ch-back").addEventListener("click",s),(p=o.querySelector("#ch-resume"))==null||p.addEventListener("click",()=>n(r)),o.querySelectorAll("[data-cdiff]").forEach(m=>m.addEventListener("click",()=>{l=m.dataset.cdiff,u()})),o.querySelectorAll("[data-ccomp]").forEach(m=>m.addEventListener("click",()=>{c=Number(m.dataset.ccomp),u()})),o.querySelectorAll("[data-claps]").forEach(m=>m.addEventListener("click",()=>{h=Number(m.dataset.claps),u()})),o.querySelector("#ch-start").addEventListener("click",()=>{e({cup_id:"velocity-cup",car_id:i.selected_car_id,difficulty:l,competitors:c,laps_per_race:h})})}return u(),o}function vn(i){if(i==null||Number.isNaN(i))return"--:--.--";const t=Math.max(0,Math.round(i)),e=Math.floor(t/6e4),n=Math.floor(t%6e4/1e3),s=Math.floor(t%1e3/10);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}.${String(s).padStart(2,"0")}`}class ry{constructor(){this.elapsedMs=0,this.running=!1}start(){this.running=!0}pause(){this.running=!1}reset(){this.elapsedMs=0,this.running=!1}tick(t){return this.running&&(this.elapsedMs+=t*1e3),this.elapsedMs}}function ay({profile:i,achievements:t=[],cosmeticRewards:e=[],history:n=[],onClaimReward:s,onBack:o}){const r=document.createElement("div");r.className="vr-screen-wrap";const a=new Set(i.unlocked_cosmetics||[]);return r.innerHTML=`
    <div class="vr-topbar">
      <div style="display:flex;align-items:center;gap:12px;">
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="ach-back">← Menu</button>
        <div>
          <h2 style="margin:0;font-size:1.65rem;font-weight:900;">Achievements & Rewards</h2>
          <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">Earn points by racing and unlock extra paints, decals, rims & spoilers!</p>
        </div>
      </div>
      <span class="vr-pill vr-pill-gold" style="font-size:1rem;padding:8px 16px;">🏆 ${i.points} Racing Points</span>
    </div>

    <section>
      <h3 style="margin:0 0 10px;font-weight:900;">Cosmetic Rewards (Earned with Racing Points)</h3>
      <div class="vr-grid-cards">
        ${e.map(l=>{const c=a.has(l.id),h=i.points>=l.cost;return`
              <div class="vr-card ${c?"selected":""}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>${_t(l.name)}</strong>
                  <span class="vr-pill ${c?"vr-pill-green":"vr-pill-gold"}">${c?"Unlocked":`${l.cost} pts`}</span>
                </div>
                <p style="margin:0;font-size:0.84rem;color:#cbd5e1;">${_t(l.description)}</p>
                ${c?'<span style="font-size:0.82rem;color:#86efac;font-weight:800;">✓ Available in Car Garage</span>':`<button class="vr-btn ${h?"vr-btn-primary":"vr-btn-ghost"} vr-btn-sm" ${h?"":"disabled style='opacity:0.45;'"} data-claim="${_t(l.id)}">Unlock Cosmetic</button>`}
              </div>
            `}).join("")}
      </div>
    </section>

    <section>
      <h3 style="margin:0 0 10px;font-weight:900;">Achievements (${t.filter(l=>l.unlocked).length} / ${t.length})</h3>
      <div class="vr-grid-cards">
        ${t.map(l=>`
          <div class="vr-card ${l.unlocked?"selected":""}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>${l.unlocked?"🏆":"🔒"} ${_t(l.title)}</strong>
              <span class="vr-pill ${l.unlocked?"vr-pill-green":""}">+${l.points_bonus} pts</span>
            </div>
            <p style="margin:0;font-size:0.84rem;color:#cbd5e1;">${_t(l.description)}</p>
          </div>`).join("")}
      </div>
    </section>

    <section class="vr-glass" style="padding:18px;">
      <h3 style="margin:0 0 10px;font-weight:900;">Recent Race History</h3>
      ${n.length===0?'<p style="margin:0;color:#94a3b8;">Complete your first race to see records here!</p>':n.slice(0,10).map(l=>`
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:0.88rem;">
                <span><strong>#${l.player_position}</strong> • ${_t(Di(l.track_id).name)} • ${_t(je(l.car_id).name)}</span>
                <span style="color:#86efac;">Best Lap: ${vn(l.best_lap_ms)} • Total: ${vn(l.total_time_ms)}</span>
              </div>`).join("")}
    </section>
  `,r.querySelector("#ach-back").addEventListener("click",o),r.querySelectorAll("[data-claim]").forEach(l=>{l.addEventListener("click",()=>s(l.dataset.claim))}),r}function ly({settings:i,onSaveSettings:t,onBack:e}){const n=structuredClone(i),s=document.createElement("div");s.className="vr-screen-wrap",s.innerHTML=`
    <div class="vr-topbar">
      <div style="display:flex;align-items:center;gap:12px;">
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="set-back">← Back</button>
        <div>
          <h2 style="margin:0;font-size:1.65rem;font-weight:900;">Velocity Rush Settings</h2>
          <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">Adjust graphics quality, audio channels, and camera distance.</p>
        </div>
      </div>
    </div>

    <div class="vr-glass" style="padding:24px;max-width:620px;display:flex;flex-direction:column;gap:14px;">
      <div>
        <label style="font-size:0.82rem;font-weight:800;color:#94a3b8;">GRAPHICS QUALITY</label>
        <div style="display:flex;gap:8px;margin-top:6px;">
          ${[["low","Low (Fastest)"],["medium","Medium (Balanced)"],["high","High (Shadows & Max Detail)"]].map(([r,a])=>`<button class="vr-chip-btn ${n.graphics_quality===r?"active":""}" data-gfx="${r}">${a}</button>`).join("")}
        </div>
      </div>

      <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
        <input type="checkbox" id="vs-fps" ${n.show_fps?"checked":""} /> Show FPS Counter During Races
      </label>

      <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
        <input type="checkbox" id="vs-assist" ${n.steering_assist?"checked":""} /> Steering Assist (Helpful for younger drivers)
      </label>

      <div>
        <label style="font-size:0.82rem;font-weight:800;color:#94a3b8;">CHASE CAMERA DISTANCE (<span id="vs-cam-val">${n.camera_distance.toFixed(1)}x</span>)</label>
        <input id="vs-cam" type="range" min="0.7" max="1.5" step="0.1" value="${n.camera_distance}" style="width:100%;" />
      </div>

      <hr style="border-color:rgba(255,255,255,0.12);width:100%;" />

      <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
        <input type="checkbox" id="vs-mute" ${n.audio.muted?"checked":""} /> Mute All Audio
      </label>

      ${[["master_volume","Master Volume"],["engine_volume","Engine Volume"],["music_volume","Music Volume"],["ambient_volume","Environment Ambience"],["sfx_volume","Sound Effects"]].map(([r,a])=>`
        <div>
          <label style="font-size:0.82rem;font-weight:800;color:#94a3b8;">${a} (<span id="lbl-${r}">${Math.round(n.audio[r]*100)}%</span>)</label>
          <input type="range" min="0" max="1" step="0.05" value="${n.audio[r]}" data-vol="${r}" style="width:100%;" />
        </div>`).join("")}

      <div style="background:rgba(56,189,248,0.1);border-radius:12px;padding:10px 12px;font-size:0.82rem;color:#cbd5e1;">
        Note: Because there are no user accounts, progression and settings are stored locally on the host computer and shared across devices on your home Wi-Fi.
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button class="vr-btn vr-btn-primary" id="vs-save">Save Settings</button>
      </div>
    </div>
  `,s.querySelector("#set-back").addEventListener("click",e),s.querySelectorAll("[data-gfx]").forEach(r=>{r.addEventListener("click",()=>{n.graphics_quality=r.dataset.gfx,s.querySelectorAll("[data-gfx]").forEach(a=>a.classList.toggle("active",a===r))})});const o=s.querySelector("#vs-cam");return o.addEventListener("input",()=>{n.camera_distance=Number(o.value),s.querySelector("#vs-cam-val").textContent=`${n.camera_distance.toFixed(1)}x`}),s.querySelectorAll("[data-vol]").forEach(r=>{r.addEventListener("input",()=>{const a=r.dataset.vol;n.audio[a]=Number(r.value),s.querySelector(`#lbl-${a}`).textContent=`${Math.round(n.audio[a]*100)}%`})}),s.querySelector("#vs-save").addEventListener("click",async()=>{n.show_fps=s.querySelector("#vs-fps").checked,n.steering_assist=s.querySelector("#vs-assist").checked,n.audio.muted=s.querySelector("#vs-mute").checked,await t(n),e()}),s}function cy(i){return i===1?"1st":i===2?"2nd":i===3?"3rd":`${i}th`}class hy{constructor({container:t,spline:e,totalLaps:n,totalCompetitors:s,checkpointsCount:o,showFps:r=!1,touchEnabled:a=!1,onPauseClick:l,onCameraClick:c,onResetClick:h,onToggleTouch:u,onTouchControl:d}){this.container=t,this.spline=e,this.totalLaps=n,this.totalCompetitors=s,this.checkpointsCount=o,this.showFps=r,this.touchEnabled=a,this.onTouchControl=d||(()=>{}),this.root=document.createElement("div"),this.root.innerHTML=`
      <div class="vr-hud-top">
        <!-- Upper Left -->
        <div class="vr-hud-box vr-hud-lapbox" style="justify-self:start;">
          <div style="font-size:0.72rem;font-weight:800;color:#94a3b8;">LAP & CHECKPOINTS</div>
          <div style="font-size:1.3rem;font-weight:900;" id="hud-lap">Lap 1 / ${n}</div>
          <div style="font-size:0.78rem;color:#7dd3fc;font-weight:800;" id="hud-cp">Checkpoint 0 / ${o}</div>
        </div>

        <!-- Upper Center -->
        <div class="vr-hud-box vr-hud-pos">
          <div style="font-size:0.72rem;font-weight:800;color:#94a3b8;">POSITION</div>
          <div style="font-size:1.65rem;font-weight:900;color:#fde047;" id="hud-pos">1st / ${s}</div>
        </div>

        <!-- Upper Right -->
        <div class="vr-hud-box vr-hud-timebox" style="justify-self:end;text-align:right;display:flex;align-items:center;gap:8px;">
          <div>
            <div style="font-size:0.72rem;font-weight:800;color:#94a3b8;">RACE TIME</div>
            <div style="font-size:1.2rem;font-weight:900;font-variant-numeric:tabular-nums;" id="hud-time">00:00.00</div>
            <div style="font-size:0.74rem;color:#86efac;font-weight:800;" id="hud-best">Best: --:--.--</div>
            ${r?'<div style="font-size:0.7rem;color:#38bdf8;font-weight:800;" id="hud-fps">60 FPS</div>':""}
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            <button class="vr-btn vr-btn-ghost vr-btn-sm vr-interactive" id="hud-pause-btn" title="Pause (Esc)">⏸</button>
            <button class="vr-btn vr-btn-ghost vr-btn-sm vr-interactive" id="hud-touch-btn" title="Toggle On-Screen Controls">${a?"📱":"⌨️"}</button>
          </div>
        </div>
      </div>

      <!-- Bottom Left Minimap -->
      <div class="vr-minimap-wrap vr-hud-box" style="padding:7px;">
        <canvas id="hud-minimap" width="150" height="150" style="display:block;"></canvas>
      </div>

      <!-- Bottom Center Speedometer -->
      <div class="vr-hud-speedo vr-hud-box">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">
          <div>
            <span style="font-size:2rem;font-weight:900;font-variant-numeric:tabular-nums;" id="hud-speed">0</span>
            <span style="font-size:0.8rem;font-weight:800;color:#94a3b8;">KM/H</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="hud-drift" class="vr-pill vr-pill-gold" style="display:none;">DRIFT!</span>
            <span style="font-size:1.3rem;font-weight:900;color:#38bdf8;" id="hud-gear">N</span>
          </div>
        </div>
        <div class="vr-rpm-bar"><div class="vr-rpm-fill" id="hud-rpm" style="width:20%;"></div></div>
      </div>

      <!-- On-Screen Touch Driving Controls (Phones, Tablets, iPads) -->
      <div class="vr-touch-controls" id="vr-touch-controls" style="display:${a?"flex":"none"};">
        <div class="vr-touch-steer-group">
          <button type="button" class="vr-pedal vr-pedal-steer" data-tctl="left" aria-label="Steer Left">◀</button>
          <button type="button" class="vr-pedal vr-pedal-steer" data-tctl="right" aria-label="Steer Right">▶</button>
        </div>

        <div class="vr-touch-right-group">
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button type="button" class="vr-btn vr-btn-ghost vr-btn-sm vr-interactive" id="hud-cam-btn">📷 Cam</button>
            <button type="button" class="vr-btn vr-btn-ghost vr-btn-sm vr-interactive" id="hud-reset-btn">↺ Reset</button>
          </div>
          <div class="vr-touch-pedals">
            <button type="button" class="vr-pedal vr-pedal-drift" data-tctl="drift">⚡ Drift</button>
            <button type="button" class="vr-pedal vr-pedal-brake" data-tctl="brake">▼ Brake</button>
            <button type="button" class="vr-pedal vr-pedal-gas" data-tctl="gas">▲ Gas</button>
          </div>
        </div>
      </div>

      <div id="hud-countdown" class="vr-countdown-banner" style="display:none;"></div>
      <div id="hud-toast-wrap"></div>
    `,this.container.appendChild(this.root),this.lapEl=this.root.querySelector("#hud-lap"),this.cpEl=this.root.querySelector("#hud-cp"),this.posEl=this.root.querySelector("#hud-pos"),this.timeEl=this.root.querySelector("#hud-time"),this.bestEl=this.root.querySelector("#hud-best"),this.fpsEl=this.root.querySelector("#hud-fps"),this.speedEl=this.root.querySelector("#hud-speed"),this.gearEl=this.root.querySelector("#hud-gear"),this.rpmEl=this.root.querySelector("#hud-rpm"),this.driftEl=this.root.querySelector("#hud-drift"),this.countdownEl=this.root.querySelector("#hud-countdown"),this.toastWrap=this.root.querySelector("#hud-toast-wrap"),this.touchControlsEl=this.root.querySelector("#vr-touch-controls"),this.touchToggleBtn=this.root.querySelector("#hud-touch-btn"),this.root.querySelector("#hud-pause-btn").addEventListener("click",l),this.root.querySelector("#hud-cam-btn").addEventListener("click",()=>c==null?void 0:c()),this.root.querySelector("#hud-reset-btn").addEventListener("click",()=>h==null?void 0:h()),this.touchToggleBtn.addEventListener("click",()=>{const p=u==null?void 0:u();typeof p=="boolean"&&this.setTouchEnabled(p)}),this.root.querySelectorAll("[data-tctl]").forEach(p=>{const m=p.dataset.tctl,v=f=>{f.preventDefault(),p.classList.add("active"),this.onTouchControl(m,!0)},g=f=>{f.preventDefault(),p.classList.remove("active"),this.onTouchControl(m,!1)};p.addEventListener("pointerdown",v),p.addEventListener("pointerup",g),p.addEventListener("pointercancel",g),p.addEventListener("pointerleave",g)}),this.mapCanvas=this.root.querySelector("#hud-minimap"),this.mapCtx=this.mapCanvas.getContext("2d"),this._prepareMinimapTransform()}setTouchEnabled(t){this.touchEnabled=!!t,this.touchControlsEl.style.display=this.touchEnabled?"flex":"none",this.touchToggleBtn.textContent=this.touchEnabled?"📱":"⌨️"}_prepareMinimapTransform(){const t=this.spline.samples.map(l=>l.position);let e=1/0,n=-1/0,s=1/0,o=-1/0;for(const l of t)l.x<e&&(e=l.x),l.x>n&&(n=l.x),l.z<s&&(s=l.z),l.z>o&&(o=l.z);const r=14,a=Math.max(n-e,o-s,1);this._mapMinX=e,this._mapMinZ=s,this._mapPad=r,this._mapScale=(150-r*2)/a}_toMap(t,e){return{mx:this._mapPad+(t-this._mapMinX)*this._mapScale,my:this._mapPad+(e-this._mapMinZ)*this._mapScale}}showCountdown(t){this.countdownEl.textContent=t,this.countdownEl.style.display="block",t==="GO!"&&setTimeout(()=>{this.countdownEl&&(this.countdownEl.style.display="none")},850)}showEventToast(t,e=1500){this.toastWrap.innerHTML=`<div class="vr-event-toast">${t}</div>`,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this.toastWrap&&(this.toastWrap.innerHTML="")},e)}update({playerPhysics:t,lapState:e,position:n,elapsedMs:s,allRacers:o,fps:r}){e&&(this.lapEl.textContent=`Lap ${Math.min(this.totalLaps,e.currentLap)} / ${this.totalLaps}`,this.cpEl.textContent=e.wrongWay?"⚠️ WRONG WAY!":`Checkpoint ${e.checkpointsPassedInLap} / ${this.checkpointsCount}`,this.cpEl.style.color=e.wrongWay?"#f87171":"#7dd3fc",e.bestLapMs&&(this.bestEl.textContent=`Best: ${vn(e.bestLapMs)}`)),this.posEl.textContent=`${cy(n)} / ${this.totalCompetitors}`,this.timeEl.textContent=vn(s),this.speedEl.textContent=String(t.getDisplayKmh()),this.gearEl.textContent=t.getGear(),this.rpmEl.style.width=`${Math.round(t.rpmNormalized*100)}%`,this.driftEl.style.display=t.isDrifting?"inline-flex":"none",this.fpsEl&&(this.fpsEl.textContent=`${r} FPS`),this._drawMinimap(o)}_drawMinimap(t){const e=this.mapCtx;e.clearRect(0,0,150,150),e.beginPath();const n=this.spline.samples;for(let r=0;r<n.length;r+=4){const{mx:a,my:l}=this._toMap(n[r].position.x,n[r].position.z);r===0?e.moveTo(a,l):e.lineTo(a,l)}e.closePath(),e.strokeStyle="rgba(148, 163, 184, 0.7)",e.lineWidth=4.5,e.stroke();const s=this._toMap(n[0].position.x,n[0].position.z);e.fillStyle="#ffffff",e.fillRect(s.mx-3,s.my-3,6,6);for(const r of t){if(r.isPlayer)continue;const{mx:a,my:l}=this._toMap(r.physics.x,r.physics.z);e.beginPath(),e.arc(a,l,3.5,0,Math.PI*2),e.fillStyle="#fb923c",e.fill()}const o=t.find(r=>r.isPlayer);if(o){const{mx:r,my:a}=this._toMap(o.physics.x,o.physics.z);e.beginPath(),e.arc(r,a,5,0,Math.PI*2),e.fillStyle="#38bdf8",e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.5,e.stroke()}}dispose(){clearTimeout(this._toastTimer),this.root.remove()}}function dy({cameraLabel:i,onResume:t,onRestart:e,onToggleCamera:n,onOpenSettings:s,onQuitToMenu:o}){const r=document.createElement("div");r.className="vr-modal-backdrop";let a="menu";function l(){if(a==="controls"){r.innerHTML=`
        <div class="vr-glass vr-modal-card" style="max-width:460px;">
          <h2 style="margin:0 0 12px;font-weight:900;">Controls Guide</h2>
          <div style="background:rgba(255,255,255,0.06);border-radius:14px;padding:14px;line-height:1.8;font-size:0.95rem;">
            <strong>W / Up Arrow</strong> — Accelerate<br/>
            <strong>S / Down Arrow</strong> — Brake / Reverse<br/>
            <strong>A / D or Left / Right</strong> — Steer<br/>
            <strong>Spacebar</strong> — Handbrake & Drift<br/>
            <strong>C</strong> — Change Camera<br/>
            <strong>R</strong> — Reset Car to Track<br/>
            <strong>Esc</strong> — Pause / Resume
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button class="vr-btn vr-btn-primary vr-btn-sm" id="pm-ctl-back">← Back</button>
          </div>
        </div>
      `,r.querySelector("#pm-ctl-back").addEventListener("click",()=>{a="menu",l()});return}if(a==="confirm-quit"){r.innerHTML=`
        <div class="vr-glass vr-modal-card" style="max-width:420px;text-align:center;">
          <h2 style="margin:0 0 8px;font-weight:900;">Leave Active Race?</h2>
          <p style="margin:0 0 18px;color:#cbd5e1;">Your current lap progress will not be saved if you quit now.</p>
          <div style="display:flex;justify-content:center;gap:12px;">
            <button class="vr-btn vr-btn-primary" id="pm-stay">Keep Racing</button>
            <button class="vr-btn vr-btn-accent" id="pm-confirm-leave">Yes, Exit to Menu</button>
          </div>
        </div>
      `,r.querySelector("#pm-stay").addEventListener("click",()=>{a="menu",l()}),r.querySelector("#pm-confirm-leave").addEventListener("click",o);return}r.innerHTML=`
      <div class="vr-glass vr-modal-card" style="max-width:420px;">
        <h2 style="margin:0 0 14px;font-size:1.55rem;font-weight:900;">Race Paused</h2>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="vr-btn vr-btn-primary" id="pm-resume">▶ Resume Race</button>
          <button class="vr-btn vr-btn-ghost" id="pm-restart">↻ Restart Race</button>
          <button class="vr-btn vr-btn-ghost" id="pm-cam">📷 Camera: ${i}</button>
          <button class="vr-btn vr-btn-ghost" id="pm-controls">🎮 Controls</button>
          <button class="vr-btn vr-btn-ghost" id="pm-settings">⚙️ Settings</button>
          <button class="vr-btn vr-btn-accent" id="pm-quit">🏠 Return to Main Menu</button>
        </div>
      </div>
    `,r.querySelector("#pm-resume").addEventListener("click",t),r.querySelector("#pm-restart").addEventListener("click",e),r.querySelector("#pm-cam").addEventListener("click",()=>{i=n(),l()}),r.querySelector("#pm-controls").addEventListener("click",()=>{a="controls",l()}),r.querySelector("#pm-settings").addEventListener("click",s),r.querySelector("#pm-quit").addEventListener("click",()=>{a="confirm-quit",l()})}return l(),r}function uy({results:i,savedRecord:t,raceConfig:e,championshipState:n=null,onRaceAgain:s,onNextChampionshipRace:o,onChangeCar:r,onChangeTrack:a,onMainMenu:l,onExitHub:c}){var _,x;const h=je(e.carId),u=Di(e.trackId),d=i.standings||[],p=d[0],m=d[1],v=d[2],g=(t==null?void 0:t.points_earned)??0,f=(t==null?void 0:t.newly_unlocked_achievements)||[],y=document.createElement("div");return y.className="vr-modal-backdrop",y.innerHTML=`
    <div class="vr-glass vr-modal-card">
      <div style="text-align:center;">
        <span class="vr-pill ${i.playerPosition===1?"vr-pill-gold":"vr-pill-green"}">
          ${i.playerPosition===1?"🏆 VICTORY!":`Finished #${i.playerPosition}`}
        </span>
        <h2 style="margin:8px 0 4px;font-size:1.8rem;font-weight:900;">
          ${i.playerPosition===1?"1st Place Champion!":`You Placed #${i.playerPosition} of ${d.length}!`}
        </h2>
        <p style="margin:0;color:#94a3b8;font-size:0.9rem;">
          ${_t(u.name)} • ${_t(h.name)} • ${e.difficulty.toUpperCase()}
        </p>
      </div>

      <!-- Podium -->
      <div class="vr-podium">
        <div class="vr-podium-step second">
          <div style="font-size:1.2rem;font-weight:900;">🥈 2nd</div>
          <div style="font-weight:800;margin-top:4px;">${m?_t(m.name):"—"}</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">${m?vn(m.total_time_ms):""}</div>
        </div>
        <div class="vr-podium-step first">
          <div style="font-size:1.5rem;font-weight:900;">🥇 1st</div>
          <div style="font-weight:900;font-size:1.05rem;margin-top:4px;">${p?_t(p.name):"—"}</div>
          <div style="font-size:0.78rem;color:#fef08a;">${p?vn(p.total_time_ms):""}</div>
        </div>
        <div class="vr-podium-step third">
          <div style="font-size:1.1rem;font-weight:900;">🥉 3rd</div>
          <div style="font-weight:800;margin-top:4px;">${v?_t(v.name):"—"}</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">${v?vn(v.total_time_ms):""}</div>
        </div>
      </div>

      <!-- Player Timing & Rewards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:14px;">
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">TOTAL TIME</div>
          <div style="font-weight:900;font-size:1.05rem;">${vn(i.totalTimeMs)}</div>
        </div>
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">BEST LAP</div>
          <div style="font-weight:900;font-size:1.05rem;color:#86efac;">${vn(i.bestLapMs)}</div>
        </div>
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">AVG LAP</div>
          <div style="font-weight:900;font-size:1.05rem;">${vn(i.averageLapMs)}</div>
        </div>
        <div style="background:rgba(250,204,21,0.12);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#fde047;font-weight:800;">POINTS EARNED</div>
          <div style="font-weight:900;font-size:1.05rem;color:#fde047;">+${g} pts</div>
        </div>
      </div>

      ${f.length>0?`<div style="background:rgba(34,197,94,0.16);border:1px solid rgba(34,197,94,0.4);border-radius:12px;padding:10px 14px;margin-bottom:14px;font-weight:800;">
               ⭐ Achievement Unlocked: ${f.map(T=>_t(T.replaceAll("_"," "))).join(", ")}!
             </div>`:""}

      <!-- Full Race Standings -->
      <div style="max-height:170px;overflow-y:auto;margin-bottom:16px;border-radius:12px;background:rgba(255,255,255,0.04);padding:8px 12px;">
        ${d.map(T=>`
          <div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:0.88rem;${T.is_player?"color:#38bdf8;font-weight:900;":""}">
            <span>#${T.position} ${_t(T.name)} (${_t(je(T.car_id).name)})</span>
            <span>${vn(T.total_time_ms)}</span>
          </div>`).join("")}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
        ${n&&!n.completed?'<button class="vr-btn vr-btn-accent" id="res-next-cup">Next Championship Race →</button>':'<button class="vr-btn vr-btn-primary" id="res-again">↻ Race Again</button>'}
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="res-car">Change Car</button>
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="res-track">Change Track</button>
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="res-menu">Main Menu</button>
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="res-hub">Game Center</button>
      </div>
    </div>
  `,(_=y.querySelector("#res-again"))==null||_.addEventListener("click",s),(x=y.querySelector("#res-next-cup"))==null||x.addEventListener("click",o),y.querySelector("#res-car").addEventListener("click",r),y.querySelector("#res-track").addEventListener("click",a),y.querySelector("#res-menu").addEventListener("click",l),y.querySelector("#res-hub").addEventListener("click",c),y}const Yc={asphalt:{grip:1,maxSpeedMult:1,accelMult:1,brakeMult:1},wet:{grip:.78,maxSpeedMult:.94,accelMult:.92,brakeMult:.82},sand:{grip:.74,maxSpeedMult:.86,accelMult:.85,brakeMult:.86},snow:{grip:.68,maxSpeedMult:.84,accelMult:.82,brakeMult:.78},offroad:{grip:.62,maxSpeedMult:.68,accelMult:.66,brakeMult:.75}};class fl{constructor({vehicleSpec:t,x:e=0,y:n=0,z:s=0,yaw:o=0}){this.spec=t,this.x=e,this.y=n,this.z=s,this.yaw=o,this.vx=0,this.vz=0,this.speed=0,this.steerAngle=0,this.isDrifting=!1,this.isBraking=!1,this.driftIntensity=0,this.pitchLean=0,this.rollLean=0,this.rpmNormalized=.18,this.surfaceType="asphalt",this.sampleIndex=null,this.trackT=0,this.hitBarrier=!1;const r=t.stats;this.topSpeed=34+r.maxSpeed*2.4,this.accelRate=14+r.acceleration*1.9,this.brakeRate=24+r.braking*2.2,this.reverseMax=15,this.turnRate=1.65+r.steering*.13,this.baseGrip=.78+r.grip*.032,this.driftBonus=.65+r.drift*.05,this.mass=.85+r.weight*.06}step(t,e,n,s="clear",o=!0){const r=Math.max(0,Math.min(1,e.throttle||0)),a=Math.max(0,Math.min(1,e.brake||0)),l=Math.max(-1,Math.min(1,e.steer||0)),c=!!e.handbrake,h=n?n.queryPoint(this.x,this.z,this.sampleIndex):{sampleIndex:0,t:0,centerPos:{x:this.x,z:this.z},tangent:{x:0,z:-1},onRoad:!0,surfaceType:"asphalt"};this.sampleIndex=h.sampleIndex,this.trackT=h.t;let u=h.surfaceType;h.onRoad&&u==="asphalt"&&s==="rain"&&(u="wet"),this.surfaceType=u;const d=Yc[u]||Yc.asphalt,p=-Math.sin(this.yaw),m=-Math.cos(this.yaw),v=Math.cos(this.yaw),g=-Math.sin(this.yaw),f=this.vx*p+this.vz*m,y=this.vx*v+this.vz*g,_=this.topSpeed*d.maxSpeedMult,x=this.accelRate*d.accelMult,T=this.brakeRate*d.brakeMult;let S=f;if(this.isBraking=!1,r>.01){const it=1.15-Math.max(0,Math.min(1,Math.abs(f)/_))*.65;S+=r*x*it*t}else if(a>.01)f>1.2?(this.isBraking=!0,S=Math.max(0,f-a*T*t)):(this.isBraking=!0,S=Math.max(-this.reverseMax,f-a*(x*.65)*t));else{const Z=6.5*t;Math.abs(S)<=Z?S=0:S-=Math.sign(S)*Z}S>_&&(S-=(S-_)*Math.min(1,5*t));const w=Math.min(1,Math.abs(S)/8),A=1-Math.min(.28,Math.abs(S)/this.topSpeed*.25),M=S>=-.1?1:-1;this.isDrifting=c&&Math.abs(S)>12&&Math.abs(l)>.15;const b=this.isDrifting?1.28*(this.driftBonus*.85):1;let L=l*this.turnRate*w*A*b*M*t;if(o&&!this.isDrifting&&Math.abs(l)<.05&&h.onRoad&&S>8){let it=(Math.atan2(-h.tangent.x,-h.tangent.z)-this.yaw+Math.PI)%(Math.PI*2)-Math.PI;it<-Math.PI&&(it+=Math.PI*2),Math.abs(it)<.35&&(L+=it*.65*t)}this.yaw+=L,this.steerAngle+=(l*.42-this.steerAngle)*Math.min(1,14*t);const O=-Math.sin(this.yaw),z=-Math.cos(this.yaw),P=Math.cos(this.yaw),U=-Math.sin(this.yaw),k=this.isDrifting?2.8*d.grip:10.5*this.baseGrip*d.grip,N=y*Math.max(0,1-Math.min(1,k*t));if(this.isDrifting?(S*=1-.18*t,this.driftIntensity=Math.min(1,this.driftIntensity+5*t)):this.driftIntensity=Math.max(0,this.driftIntensity-6*t),this.vx=O*S+P*N,this.vz=z*S+U*N,this.speed=S,this.x+=this.vx*t,this.z+=this.vz*t,this.hitBarrier=!1,n){const Z=n.queryPoint(this.x,this.z,this.sampleIndex);if(this.sampleIndex=Z.sampleIndex,this.trackT=Z.t,this.y+=(Z.surfaceY-this.y)*Math.min(1,18*t),Z.hitBarrier){this.hitBarrier=!0;const it=Math.sign(Z.lateralOffset)*(n.barrierLimit-.3);this.x=Z.centerPos.x+Z.right.x*it,this.z=Z.centerPos.z+Z.right.z*it;const G=this.vx*Z.right.x+this.vz*Z.right.z;Math.sign(G)===Math.sign(Z.lateralOffset)&&(this.vx-=Z.right.x*G*1.25,this.vz-=Z.right.z*G*1.25),this.vx*=.78,this.vz*=.78,this.speed*=.78}}const D=r>0?.032:this.isBraking?-.045:0,I=-l*Math.min(1,Math.abs(S)/25)*.06;this.pitchLean+=(D-this.pitchLean)*Math.min(1,10*t),this.rollLean+=(I-this.rollLean)*Math.min(1,10*t);const F=Math.min(1,Math.abs(this.speed)/_),H=F*3.6%1;this.rpmNormalized=.2+H*.65+F*.15}getDisplayKmh(){return Math.round(Math.abs(this.speed)*3.6)}getGear(){if(this.speed<-.5)return"R";const t=this.getDisplayKmh();return t<5?"N":t<45?"1":t<85?"2":t<130?"3":t<170?"4":"5"}resetToTrack(t){const e=t.queryPoint(this.x,this.z,this.sampleIndex);this.x=e.centerPos.x,this.y=e.centerPos.y+.15,this.z=e.centerPos.z,this.yaw=Math.atan2(-e.tangent.x,-e.tangent.z),this.vx=0,this.vz=0,this.speed=0}static resolveCarCollision(t,e){const n=e.x-t.x,s=e.z-t.z,o=Math.hypot(n,s),r=2.45;if(o<=.001||o>=r)return!1;const a=n/o,l=s/o,c=r-o,h=t.mass+e.mass;t.x-=a*c*(e.mass/h),t.z-=l*c*(e.mass/h),e.x+=a*c*(t.mass/h),e.z+=l*c*(t.mass/h);const u=e.vx-t.vx,d=e.vz-t.vz,p=u*a+d*l;if(p<0){const m=-1.35*p/(1/t.mass+1/e.mass);t.vx-=m/t.mass*a,t.vz-=m/t.mass*l,e.vx+=m/e.mass*a,e.vz+=m/e.mass*l}return!0}}class Qh{constructor({physics:t,model:e}){this.physics=t,this.model=e,this.syncVisual(0)}syncVisual(t){const e=this.physics;this.model.root.position.set(e.x,e.y,e.z),this.model.root.rotation.y=e.yaw,this.model.setSteeringAngle(e.steerAngle),this.model.spinWheels(e.speed*t/Math.max(.25,e.spec.blueprint.wheelRadius)),this.model.setSuspensionLean({pitch:e.pitchLean,roll:e.rollLean}),this.model.setBraking(e.isBraking)}dispose(){this.model.dispose()}}function td(i,t){const e=i.checkpointsCount||8,n=[];for(let r=0;r<e;r++){const a=(r+1)/(e+1),l=t.getFrameAtT(a);n.push({index:r,t:a,position:l.position,tangent:l.tangent,right:l.right,radius:i.trackWidth*.95})}const s=t.getFrameAtT(0),o={t:0,position:s.position,tangent:s.tangent,right:s.right,width:i.trackWidth};return{checkpoints:n,finishLine:o}}function fy(i){const t=[];if(!i||!i.id)return{valid:!1,errors:["Missing track specification"]};if(!Array.isArray(i.controlPoints)||i.controlPoints.length<6)return t.push("Track needs at least 6 spline control points"),{valid:!1,errors:t};const e=new er(i.controlPoints,360),n=e.getPointAt(0),s=e.getPointAt(1),o=Math.hypot(n.x-s.x,n.y-s.y,n.z-s.z);o>.1&&t.push(`Track loop is not closed (gap=${o.toFixed(2)}m)`),e.totalLength<400&&t.push(`Track length too short (${e.totalLength.toFixed(1)}m)`),i.trackWidth<10&&t.push("Track width too narrow for racing");const{checkpoints:r,finishLine:a}=td(i,e);r.length<4&&t.push("Track must have at least 4 checkpoints");for(let l=1;l<r.length;l++)r[l].t<=r[l-1].t&&t.push("Checkpoints are not strictly ordered");return(!a||!a.tangent)&&t.push("Missing finish line frame"),{valid:t.length===0,errors:t,totalLength:e.totalLength,checkpointsCount:r.length}}class py{constructor(t,e){this.trackSpec=t,this.spline=e,this.halfRoad=t.trackWidth/2,this.shoulderWidth=3.2,this.barrierLimit=this.halfRoad+this.shoulderWidth}queryPoint(t,e,n=null){const s=this.spline.samples,o=s.length;let r=0,a=1/0;if(n!==null&&n>=0&&n<o){for(let f=-28;f<=28;f++){const y=(n+f+o)%o,_=s[y].position,x=t-_.x,T=e-_.z,S=x*x+T*T;S<a&&(a=S,r=y)}a>1600&&(n=null)}if(n===null)for(let g=0;g<o;g++){const f=s[g].position,y=t-f.x,_=e-f.z,x=y*y+_*_;x<a&&(a=x,r=g)}const l=s[r],c=t-l.position.x,h=e-l.position.z,u=c*l.right.x+h*l.right.z,d=Math.abs(u),p=d<=this.halfRoad,m=!p&&d<=this.barrierLimit,v=d>this.barrierLimit;return{sampleIndex:r,t:l.t,surfaceY:l.position.y,centerPos:l.position,tangent:l.tangent,right:l.right,lateralOffset:u,absLateral:d,onRoad:p,onShoulder:m,hitBarrier:v,surfaceType:p?this.trackSpec.surface:"offroad"}}}function my(i){const t=document.createElement("canvas");t.width=512,t.height=1024;const e=t.getContext("2d"),n=i==="sand"?"#c49654":i==="snow"?"#d8e6f4":"#2a303a";if(e.fillStyle=n,e.fillRect(0,0,512,1024),i==="asphalt"){const o=e.createLinearGradient(90,0,210,0);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.5,"rgba(0,0,0,0.2)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(90,0,120,1024);const r=e.createLinearGradient(302,0,422,0);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.5,"rgba(0,0,0,0.2)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(302,0,120,1024)}for(let o=0;o<6500;o++){const r=o*197%512,a=o*577%1024;e.fillStyle=i==="snow"?o%2===0?"rgba(255,255,255,0.4)":"rgba(148,163,184,0.16)":i==="sand"?o%2===0?"rgba(130,82,30,0.2)":"rgba(255,244,214,0.12)":o%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.16)",e.fillRect(r,a,2,2)}e.fillStyle=i==="snow"?"#38bdf8":"#f8fafc",e.fillRect(16,0,12,1024),e.fillRect(484,0,12,1024),e.fillStyle=i==="snow"?"#0ea5e9":"#facc15";for(let o=24;o<1024;o+=128)e.fillRect(250,o,12,68);const s=new hn(t);return s.wrapS=ri,s.wrapT=ze,s.colorSpace=_e,s.anisotropy=8,s}function gy(){const i=document.createElement("canvas");i.width=256,i.height=64;const t=i.getContext("2d"),e=16;for(let s=0;s<64;s+=e)for(let o=0;o<256;o+=e){const r=(o/e+s/e)%2===0;t.fillStyle=r?"#0f172a":"#ffffff",t.fillRect(o,s,e,e)}const n=new hn(i);return n.wrapS=ze,n.wrapT=ze,n.colorSpace=_e,n}function vy(){const i=document.createElement("canvas");i.width=512,i.height=128;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,512,0);e.addColorStop(0,"#0f172a"),e.addColorStop(.5,"#1e3a8a"),e.addColorStop(1,"#0f172a"),t.fillStyle=e,t.fillRect(0,0,512,128),t.fillStyle="#38bdf8",t.fillRect(0,6,512,6),t.fillStyle="#facc15",t.fillRect(0,116,512,6),t.fillStyle="#ffffff",t.font="900 42px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("VELOCITY RUSH",256,66);const n=new hn(i);return n.colorSpace=_e,n}function yy(i,t,e,n){const s=new ce,o=[],r=t.samples,a=r.length,l=i.trackWidth/2,c=l+3.2,h=c+.15,u=[],d=[],p=[],m=[],v=[],g=[],f=[],y=[];for(let ft=0;ft<=a;ft++){const Ft=r[ft%a],pt=Ft.position,C=Ft.right,E=ft/a*(t.totalLength/16);u.push(pt.x-C.x*l,pt.y+.04,pt.z-C.z*l),u.push(pt.x+C.x*l,pt.y+.04,pt.z+C.z*l),d.push(0,E,1,E),m.push(pt.x-C.x*c,pt.y-.02,pt.z-C.z*c),m.push(pt.x+C.x*c,pt.y-.02,pt.z+C.z*c);const et=Math.floor(ft/4)%2===0?[.86,.22,.22]:[.94,.95,.97];if(v.push(et[0],et[1],et[2],et[0],et[1],et[2]),f.push(pt.x-C.x*h,pt.y+.42,pt.z-C.z*h),f.push(pt.x-C.x*h,pt.y+.88,pt.z-C.z*h),f.push(pt.x+C.x*h,pt.y+.42,pt.z+C.z*h),f.push(pt.x+C.x*h,pt.y+.88,pt.z+C.z*h),ft<a){const rt=ft*2;p.push(rt,rt+1,rt+2,rt+1,rt+3,rt+2),g.push(rt,rt+1,rt+2,rt+1,rt+3,rt+2);const W=ft*4;y.push(W,W+1,W+4,W+1,W+5,W+4),y.push(W+2,W+6,W+3,W+3,W+6,W+7)}}const _=new ve;_.setAttribute("position",new Xt(u,3)),_.setAttribute("uv",new Xt(d,2)),_.setIndex(p),_.computeVertexNormals();const x=my(i.surface),T=new zt({map:x,roughness:i.surface==="snow"?.46:.72,metalness:.08}),S=new at(_,T);S.receiveShadow=!0,s.add(S),o.push(_,x,T);const w=new ve;w.setAttribute("position",new Xt(m,3)),w.setAttribute("color",new Xt(v,3)),w.setIndex(g),w.computeVertexNormals();const A=new zt({vertexColors:!0,roughness:.78}),M=new at(w,A);M.receiveShadow=!0,s.add(M),o.push(w,A);const b=new ve;b.setAttribute("position",new Xt(f,3)),b.setIndex(y),b.computeVertexNormals();const L=new zt({color:13358561,metalness:.75,roughness:.28,side:Xe});s.add(new at(b,L)),o.push(b,L);const O=6,z=Math.floor(a/O)*2,P=new It(.2,.95,.2),U=new zt({color:6583435,metalness:.6,roughness:.35}),k=new Ye(P,U,z),N=new ye;let D=0;for(let ft=0;ft<a;ft+=O){const Ft=r[ft];for(const pt of[-1,1]){if(D>=z)break;N.position.set(Ft.position.x+Ft.right.x*pt*(h+.12),Ft.position.y+.45,Ft.position.z+Ft.right.z*pt*(h+.12)),N.rotation.y=Math.atan2(Ft.tangent.x,Ft.tangent.z),N.updateMatrix(),k.setMatrixAt(D++,N.matrix)}}k.instanceMatrix.needsUpdate=!0,s.add(k),o.push(P,U);const I=new Mn(2.5,.22);I.rotateX(-Math.PI/2);const F=new Se({color:16317180,transparent:!0,opacity:.75});for(let ft=0;ft<10;ft++){const Ft=Math.floor(ft/2),pt=ft%2===0?-1:1,E=(-(6+Ft*7.5)/t.totalLength%1+1)%1,K=t.getFrameAtT(E),et=new at(I,F);et.position.set(K.position.x+K.right.x*pt*3,K.position.y+.06,K.position.z+K.right.z*pt*3),et.rotation.y=Math.atan2(-K.tangent.x,-K.tangent.z),s.add(et)}o.push(I,F);const H=new ce;H.position.set(n.position.x,n.position.y+.065,n.position.z),H.rotation.y=Math.atan2(-n.tangent.x,-n.tangent.z);const Z=gy();Z.repeat.set(3,1);const it=new Mn(i.trackWidth,3);it.rotateX(-Math.PI/2);const G=new Se({map:Z});H.add(new at(it,G));const Y=new zt({color:3359061,metalness:.78,roughness:.28}),tt=new It(.7,7.6,.7);for(const ft of[-l-.9,l+.9]){const Ft=new at(tt,Y);Ft.position.set(ft,3.8,0),Ft.castShadow=!0,H.add(Ft)}const nt=vy(),dt=new It(i.trackWidth+2.4,1.65,.85),j=new zt({color:1976635,metalness:.7,roughness:.3}),ot=new Se({map:nt}),yt=new at(dt,[j,j,j,j,ot,ot]);yt.position.set(0,6.9,0),H.add(yt);const ut=new It(2.8,.52,.2),At=new at(ut,Y);At.position.set(0,5.75,.45),H.add(At);const V=new xs(.14,12),Gt=new Se({color:2278750});for(const ft of[-.9,-.3,.3,.9]){const Ft=new at(V,Gt);Ft.position.set(ft,5.75,.56),H.add(Ft)}s.add(H),o.push(Z,it,G,Y,tt,nt,dt,j,ot,ut,V,Gt);const Ht=new Ee(.2,.26,3,12),Vt=new zt({color:3718648,emissive:959977,emissiveIntensity:.7,metalness:.5});for(const ft of e)for(const Ft of[-1,1]){const pt=new at(Ht,Vt);pt.position.set(ft.position.x+ft.right.x*Ft*(l+.65),ft.position.y+1.5,ft.position.z+ft.right.z*Ft*(l+.65)),s.add(pt)}return o.push(Ht,Vt),{group:s,dispose(){for(const ft of o)ft.dispose()}}}function Qt(i,t,e=1337){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=n^n>>>13|0,n=Math.imul(n,1274126177),((n^n>>>16)>>>0)/4294967296}function Kc(i){return i*i*i*(i*(i*6-15)+10)}function xy(i,t,e=101){const n=Math.floor(i),s=Math.floor(t),o=i-n,r=t-s,a=Kc(o),l=Kc(r),c=Qt(n,s,e),h=Qt(n+1,s,e),u=Qt(n,s+1,e),d=Qt(n+1,s+1,e);return c+(h-c)*a+(u-c)*l+(c-h-u+d)*a*l}function Rn(i,t,e=101,n=4){let s=0,o=.5,r=1,a=0;for(let l=0;l<n;l++)s+=xy(i*r,t*r,e+l*977)*o,a+=o,o*=.5,r*=2.05;return s/a}function _y(i="grass"){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(e.fillStyle="#e6e6e6",e.fillRect(0,0,256,256),i==="sand")for(let s=0;s<256;s+=6)e.fillStyle=s%12===0?"rgba(255,255,255,0.22)":"rgba(120,75,20,0.14)",e.fillRect(0,s,256,3);else if(i==="snow")for(let s=0;s<2200;s++){const o=s*173%256,r=s*389%256;e.fillStyle=s%2===0?"rgba(255,255,255,0.35)":"rgba(148,185,225,0.18)",e.fillRect(o,r,3,2)}else for(let s=0;s<4200;s++){const o=s*199%256,r=s*467%256;e.fillStyle=s%2===0?"rgba(255,255,255,0.16)":"rgba(0,0,0,0.14)",e.fillRect(o,r,2,2)}const n=new hn(t);return n.wrapS=ze,n.wrapT=ze,n.repeat.set(36,36),n.colorSpace=_e,n}function ed(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="rgb(128,128,255)",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)for(let s=0;s<256;s+=8){const o=Math.sin(s*.08+n*.05)*28;t.fillStyle=`rgb(${Math.round(128+o)},${Math.round(128-o*.6)},245)`,t.fillRect(s,n,8,4)}const e=new hn(i);return e.wrapS=ze,e.wrapT=ze,e.repeat.set(22,22),e}function _s({spline:i,trackWidth:t,size:e=940,segments:n=96,detailKind:s="grass",heightFn:o,colorFn:r,roughness:a=.88,metalness:l=.02}){const c=new Mn(e,e,n,n);c.rotateX(-Math.PI/2),c.translate(95,0,15);const h=c.attributes.position,u=new Float32Array(h.count*3),d=i.samples,p=3,m=t*.5+4.4;for(let y=0;y<h.count;y++){const _=h.getX(y),x=h.getZ(y);let T=1/0,S=0;for(let z=0;z<d.length;z+=p){const P=d[z].position,U=_-P.x,k=x-P.z,N=U*U+k*k;N<T&&(T=N,S=P.y)}const w=Math.sqrt(T),A=o(_,x,w);let M=A;if(w<m+24){const z=S-.45,P=Math.max(0,Math.min(1,(w-m)/24)),U=P*P*(3-2*P);M=z+(A-z)*U,w<m&&(M=Math.min(M,z))}h.setY(y,M);const[b,L,O]=r(_,M,x,w);u[y*3]=b,u[y*3+1]=L,u[y*3+2]=O}c.setAttribute("color",new Ve(u,3)),c.computeVertexNormals();const v=_y(s),g=new zt({map:v,vertexColors:!0,roughness:a,metalness:l}),f=new at(c,g);return f.receiveShadow=!0,{mesh:f,dispose(){c.dispose(),v.dispose(),g.dispose()}}}function cn(i,t,e,n){const s=n*n,o=e.samples;for(let r=0;r<o.length;r+=3){const a=o[r].position,l=i-a.x,c=t-a.z;if(l*l+c*c<s)return!1}return!0}function by(){const i=document.createElement("canvas");i.width=256,i.height=512;const t=i.getContext("2d");t.fillStyle="#1e293b",t.fillRect(0,0,256,512);for(let n=10;n<500;n+=22){t.fillStyle="#334155",t.fillRect(0,n-4,256,4);for(let s=10;s<244;s+=22){const o=Qt(s,n,77);o>.72?t.fillStyle="#fef08a":o>.45?t.fillStyle="#7dd3fc":o>.2?t.fillStyle="#3b82f6":t.fillStyle="#0f172a",t.fillRect(s,n,16,14)}}const e=new hn(i);return e.wrapS=ze,e.wrapT=ze,e.colorSpace=_e,e.anisotropy=4,e}function nd({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ce,s=[],o=[],r=_s({spline:i,trackWidth:t.trackWidth,segments:e==="low"?56:84,detailKind:"concrete",heightFn:()=>-.35,colorFn:(S,w,A,M)=>M<28?[.28,.31,.36]:[.2,.26,.24],roughness:.9});n.add(r.mesh),s.push(r);const a=by(),l=new zt({map:a,emissive:1981023,emissiveMap:a,emissiveIntensity:.48,roughness:.25,metalness:.55}),c=new ai({color:165063,emissive:223649,emissiveIntensity:.22,roughness:.1,metalness:.8,clearcoat:.9}),h=new zt({color:4674921,roughness:.72,metalness:.2});s.push(a,l,c,h);const u=new It(1,1,1),d=new Ee(.12,.3,1,8);s.push(u,d);const p=e==="low"?60:e==="medium"?105:145;let m=0;for(let S=-125;S<=315&&m<p;S+=40)for(let w=-280;w<=290&&m<p;w+=40){const A=S+(Qt(S,w,11)-.5)*14,M=w+(Qt(S,w,22)-.5)*14;if(!cn(A,M,i,22))continue;const b=13+Qt(S,w,33)*12,L=13+Qt(S,w,44)*12,O=26+Qt(S,w,55)*70,z=Qt(S,w,66)>.65,P=6,U=new at(u,h);U.scale.set(b*1.12,P,L*1.12),U.position.set(A,P/2-.4,M),n.add(U);const k=new at(u,z?c:l);if(k.scale.set(b,O,L),k.position.set(A,O/2-.4,M),k.castShadow=e==="high",n.add(k),O>44){const H=new at(u,z?c:l);H.scale.set(b*.68,11,L*.68),H.position.set(A,O+11/2-.4,M),n.add(H);const Z=new at(d,h);Z.scale.set(1,10,1),Z.position.set(A,O+11+4.5,M),n.add(Z)}const N=new It(b*.72,.55,L*.72),D=new Se({color:z?3718648:Qt(S,w,77)>.5?16020150:16436245}),I=new at(N,D);I.position.set(A,(O>44?O+11:O)-.3,M),n.add(I),s.push(N,D),O>65&&o.push({mesh:I,phase:m*.6}),m+=1}const v=new It(2.4,1,2.4);for(let S=0;S<i.samples.length;S+=14){const w=i.samples[S];if(w.position.y>2){const A=w.position.y+.6,M=new at(v,h);M.scale.y=A,M.position.set(w.position.x,A/2-.5,w.position.z),n.add(M)}}s.push(v);const g=new Ee(.11,.16,6.4,8),f=new It(1.6,.1,.12),y=new It(.7,.14,.32),_=new zt({color:4674921,metalness:.75,roughness:.3}),x=new Se({color:16707722});s.push(g,f,y,_,x);const T=e==="low"?28:16;for(let S=0;S<i.samples.length;S+=T){const w=i.samples[S],A=S/T%2===0?1:-1,M=w.position.x+w.right.x*A*(t.trackWidth*.5+4.1),b=w.position.z+w.right.z*A*(t.trackWidth*.5+4.1),L=new ce;L.position.set(M,w.position.y,b),L.rotation.y=Math.atan2(w.right.x*-A,w.right.z*-A);const O=new at(g,_);O.position.y=3.2;const z=new at(f,_);z.position.set(0,6.3,.75),z.rotation.y=Math.PI/2;const P=new at(y,x);P.position.set(0,6.2,1.35),L.add(O,z,P),n.add(L)}return{group:n,update(S){for(const w of o)w.mesh.scale.y=.7+Math.sin(S*2.5+w.phase)*.3},dispose(){for(const S of s)S.dispose()}}}function My({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ce,s=[],o=_s({spline:i,trackWidth:t.trackWidth,segments:e==="low"?68:104,detailKind:"grass",heightFn:(b,L,O)=>{const z=Rn(b*.009,L*.009,211,4),P=1-Math.abs(Rn(b*.006,L*.006,313,3)*2-1),U=Math.max(0,(O-36)*.38);return(z-.35)*26+P*24+Math.min(68,U)},colorFn:(b,L)=>L>28?[.94,.96,.99]:L>19?[.48,.52,.56]:L>10?[.24,.48,.25]:[.19,.45,.21]});n.add(o.mesh),s.push(o);const r=e==="low"?95:e==="medium"?175:240,a=new Ee(.24,.38,3,7),l=new zt({color:6044193,roughness:.95}),c=new tn(2.3,3.6,8),h=new tn(1.8,3.2,8),u=new tn(1.2,2.8,8),d=new zt({color:1728050,roughness:.88}),p=new Ye(a,l,r),m=new Ye(c,d,r),v=new Ye(h,d,r),g=new Ye(u,d,r);s.push(a,l,c,h,u,d);const f=new ye;let y=0;for(let b=0;b<r*3&&y<r;b++){const L=-180+Qt(b,1,101)*560,O=-280+Qt(b,2,102)*580;if(!cn(L,O,i,18))continue;const P=(Rn(L*.009,O*.009,211,4)-.35)*26+6;if(P>22)continue;const U=.85+Qt(b,3,103)*.85;f.scale.setScalar(U),f.position.set(L,P+1.5*U,O),f.updateMatrix(),p.setMatrixAt(y,f.matrix),f.position.set(L,P+4*U,O),f.updateMatrix(),m.setMatrixAt(y,f.matrix),f.position.set(L,P+6*U,O),f.updateMatrix(),v.setMatrixAt(y,f.matrix),f.position.set(L,P+7.9*U,O),f.updateMatrix(),g.setMatrixAt(y,f.matrix),y+=1}p.count=m.count=v.count=g.count=y,p.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,n.add(p,m,v,g);const _=new cl(2.2,1),x=new zt({color:6583435,roughness:.92}),T=new Ye(_,x,48);let S=0;for(let b=0;b<160&&S<48;b++){const L=-160+Qt(b,4,151)*520,O=-260+Qt(b,5,152)*540;cn(L,O,i,15)&&(cn(L,O,i,34)||(f.position.set(L,4+Qt(b,6,153)*6,O),f.rotation.set(Qt(b,7,154)*3,Qt(b,8,155)*3,0),f.scale.set(.7+Qt(b,9,156),.55+Qt(b,10,157)*.6,.8),f.updateMatrix(),T.setMatrixAt(S++,f.matrix)))}T.count=S,T.instanceMatrix.needsUpdate=!0,n.add(T),s.push(_,x);const w=new $n(t.trackWidth*.68,2.5,10,20,Math.PI),A=new It(.8,.35,1.8),M=new Se({color:16707722});s.push(w,A,M);for(const b of[.33,.365,.4]){const L=i.getFrameAtT(b),O=new at(w,x);O.position.set(L.position.x,L.position.y-.5,L.position.z),O.rotation.y=Math.atan2(L.tangent.x,L.tangent.z),n.add(O);const z=new at(A,M);z.position.set(L.position.x,L.position.y+t.trackWidth*.52,L.position.z),z.rotation.y=Math.atan2(L.tangent.x,L.tangent.z),n.add(z)}return{group:n,update(){},dispose(){for(const b of s)b.dispose()}}}function wy({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ce,s=[],o=_s({spline:i,trackWidth:t.trackWidth,segments:e==="low"?64:96,detailKind:"grass",heightFn:(I,F,H)=>Math.hypot(I-105,F-10)<98&&H>16?-3.8:(Rn(I*.011,F*.011,401,4)-.4)*16+Math.max(0,(H-50)*.16),colorFn:(I,F)=>F<.35?[.78,.71,.52]:F>9?[.22,.52,.25]:[.25,.62,.28]});n.add(o.mesh),s.push(o);const r=ed(),a=new Mn(940,940);a.rotateX(-Math.PI/2),a.translate(95,.12,15);const l=new ai({color:223649,normalMap:r,normalScale:new Tt(.45,.45),roughness:.08,metalness:.22,clearcoat:1,clearcoatRoughness:.06,reflectivity:.95,transparent:!0,opacity:.9}),c=new at(a,l);n.add(c),s.push(r,a,l);const h=e==="low"?75:145,u=new Ee(.24,.36,3.2,7),d=new zt({color:7029795,roughness:.92}),p=new hl(2.3,1),m=new zt({color:2525507,roughness:.86}),v=new Ye(u,d,h),g=new Ye(p,m,h);s.push(u,d,p,m);const f=new ye;let y=0;for(let I=0;I<h*3&&y<h;I++){const F=-170+Qt(I,4,201)*540,H=-260+Qt(I,5,202)*560;if(Math.hypot(F-105,H-10)<102||!cn(F,H,i,17))continue;const Z=.8+Qt(I,6,203)*.75,it=(Rn(F*.011,H*.011,401,4)-.4)*14;f.scale.setScalar(Z),f.position.set(F,Math.max(.5,it)+1.5*Z,H),f.updateMatrix(),v.setMatrixAt(y,f.matrix),f.position.set(F,Math.max(.5,it)+4.1*Z,H),f.updateMatrix(),g.setMatrixAt(y,f.matrix),y+=1}v.count=g.count=y,v.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,n.add(v,g);const _=new It(6.4,3.6,5.2),x=new zt({color:16116952,roughness:.85}),T=new tn(5.1,2.9,4);T.rotateY(Math.PI/4);const S=new zt({color:11817737,roughness:.8}),w=new It(1.3,1.1,5.3),A=new Se({color:16707722}),M=new It(.9,2.2,.9);s.push(_,x,T,S,w,A,M);for(const[I,F]of[[-40,-60],[-46,-38],[258,35],[130,265]]){if(!cn(I,F,i,16))continue;const H=new ce,Z=new at(_,x);Z.position.y=1.8;const it=new at(w,A);it.position.y=2;const G=new at(T,S);G.position.y=4.9;const Y=new at(M,S);Y.position.set(1.6,5.2,0),H.add(Z,it,G,Y),H.position.set(I,.6,F),n.add(H)}const b=new It(4.2,.4,14),L=new at(b,d);L.position.set(22,.65,10),n.add(L),s.push(b);const O=[],z=new It(2.8,.85,6.2),P=new zt({color:16317180,roughness:.35}),U=new Ee(.08,.1,6.2,8),k=new tn(2.3,5.4,3),N=new zt({color:16096779,roughness:.6}),D=new zt({color:15680580,roughness:.6});return s.push(z,P,U,k,N,D),[0,Math.PI].forEach((I,F)=>{const H=new ce,Z=new at(z,P),it=new at(U,d);it.position.y=3.1;const G=new at(k,F===0?N:D);G.position.y=3.3,H.add(Z,it,G),n.add(H),O.push({mesh:H,phase:I,radiusX:34+F*14,radiusZ:24+F*10})}),{group:n,update(I){r.offset.x=I*.02,r.offset.y=I*.015;for(const F of O){const H=I*.18+F.phase;F.mesh.position.set(105+Math.cos(H)*F.radiusX,.4,10+Math.sin(H)*F.radiusZ),F.mesh.rotation.y=-H}},dispose(){for(const I of s)I.dispose()}}}function Sy({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ce,s=[],o=_s({spline:i,trackWidth:t.trackWidth,segments:e==="low"?64:96,detailKind:"sand",heightFn:(w,A,M)=>{const b=(Rn(w*.011,A*.011,601,4)-.42)*16,L=Math.sin(w*.045+A*.025)*1.4;return b+L+Math.max(0,(M-55)*.16)},colorFn:(w,A)=>A>10?[.76,.42,.25]:[.91,.76,.46],roughness:.94});n.add(o.mesh),s.push(o);const r=new Ee(10,14,14,8),a=new Ee(6.5,9,8,8),l=new zt({color:12144172,roughness:.92}),c=new zt({color:14250818,roughness:.9});s.push(r,a,l,c);const h=e==="low"?18:30;let u=0;for(let w=0;w<110&&u<h;w++){const A=-210+Qt(w,7,301)*610,M=-300+Qt(w,8,302)*620;if(!cn(A,M,i,30))continue;const b=.8+Qt(w,9,303)*1.4,L=new ce,O=new at(r,l);O.position.y=6;const z=new at(a,c);z.position.y=16,L.add(O,z),L.scale.set(b,.8+Qt(w,10,304)*.8,b),L.position.set(A,0,M),L.rotation.y=Qt(w,11,305)*Math.PI,n.add(L),u+=1}const d=i.getFrameAtT(.45),p=new $n(t.trackWidth*.85,2.8,8,18,Math.PI),m=new at(p,l);m.position.set(d.position.x,d.position.y-1.2,d.position.z),m.rotation.y=Math.atan2(d.tangent.x,d.tangent.z),n.add(m),s.push(p);const v=e==="low"?55:115,g=new Ee(.3,.36,3.8,8),f=new Ee(.2,.24,1.5,7),y=new zt({color:2980423,roughness:.85}),_=new Ye(g,y,v),x=new Ye(f,y,v);s.push(g,f,y);const T=new ye;let S=0;for(let w=0;w<v*3&&S<v;w++){const A=-180+Qt(w,12,310)*560,M=-270+Qt(w,13,311)*580;if(!cn(A,M,i,17))continue;const b=.75+Qt(w,14,312)*.75,L=(Rn(A*.011,M*.011,601,4)-.42)*16;T.scale.setScalar(b),T.rotation.set(0,Qt(w,15,313)*Math.PI,0),T.position.set(A,L+1.8*b,M),T.updateMatrix(),_.setMatrixAt(S,T.matrix),T.position.set(A+.65*b,L+2.3*b,M),T.rotation.z=-.35,T.updateMatrix(),x.setMatrixAt(S,T.matrix),S+=1}return _.count=x.count=S,_.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,n.add(_,x),{group:n,update(){},dispose(){for(const w of s)w.dispose()}}}function Ey({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ce,s=[],o=[],r=_s({spline:i,trackWidth:t.trackWidth,segments:e==="low"?64:96,detailKind:"sand",heightFn:(g,f,y)=>{if(y>46)return-4.2;const _=(Rn(g*.015,f*.015,701,3)-.35)*6;return Math.max(-.2,_+.5)},colorFn:(g,f)=>f<.75?[.95,.87,.63]:[.2,.66,.32]});n.add(r.mesh),s.push(r);const a=ed(),l=new Mn(1150,1150);l.rotateX(-Math.PI/2),l.translate(95,-.22,15);const c=new ai({color:440020,normalMap:a,normalScale:new Tt(.5,.5),roughness:.1,metalness:.18,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.9});n.add(new at(l,c)),s.push(a,l,c);const h=new Ee(.2,.3,2.2,7),u=new zt({color:9132596,roughness:.92}),d=new It(.55,.08,3.2),p=new zt({color:1483594,roughness:.75});s.push(h,u,d,p);const m=e==="low"?36:68;let v=0;for(let g=0;g<280&&v<m;g++){const f=-120+Qt(g,15,401)*440,y=-260+Qt(g,16,402)*540;if(!cn(f,y,i,16)||cn(f,y,i,40))continue;const _=new ce,x=(Qt(g,17,403)-.5)*.25,T=new at(h,u);T.position.y=1.1,T.rotation.z=x*.6;const S=new at(h,u);S.position.set(-x*.9,3.1,0),S.rotation.z=x*1.2;const w=new at(h,u);w.position.set(-x*2.2,5,0),w.rotation.z=x*1.8;const A=new ce;A.position.set(-x*2.8,6,0);for(let M=0;M<6;M++){const b=new at(d,p),L=M/6*Math.PI*2;b.rotation.y=L,b.rotation.x=.28,b.position.set(Math.sin(L)*1.4,-.2,Math.cos(L)*1.4),A.add(b)}_.add(T,S,w,A),_.position.set(f,.2,y),n.add(_),o.push({mesh:A,phase:g*.5}),v+=1}return{group:n,update(g){a.offset.x=g*.025,a.offset.y=-g*.015;for(const f of o)f.mesh.rotation.z=Math.sin(g*1.5+f.phase)*.07},dispose(){for(const g of s)g.dispose()}}}function Ty({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ce,s=[],o=_s({spline:i,trackWidth:t.trackWidth,segments:e==="low"?64:96,detailKind:"snow",heightFn:(O,z,P)=>Math.hypot(O-105,z-10)<88&&P>16?-1.8:(Rn(O*.01,z*.01,801,4)-.38)*20+Math.max(0,(P-38)*.28),colorFn:(O,z)=>z<.2?[.72,.87,.98]:z>22?[.78,.84,.9]:[.94,.97,1],roughness:.6});n.add(o.mesh),s.push(o);const r=new xs(92,40);r.rotateX(-Math.PI/2);const a=new ai({color:12248829,roughness:.08,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),l=new at(r,a);l.position.set(105,.1,10),n.add(l),s.push(r,a);const c=e==="low"?85:160,h=new Ee(.24,.38,3,7),u=new zt({color:6044964,roughness:.92}),d=new tn(2.3,3.5,8),p=new tn(1.75,3.1,8),m=new tn(1.15,2.7,8),v=new zt({color:14412542,roughness:.72}),g=new Ye(h,u,c),f=new Ye(d,v,c),y=new Ye(p,v,c),_=new Ye(m,v,c);s.push(h,u,d,p,m,v);const x=new ye;let T=0;for(let O=0;O<c*3&&T<c;O++){const z=-180+Qt(O,18,501)*560,P=-280+Qt(O,19,502)*580;if(Math.hypot(z-105,P-10)<94||!cn(z,P,i,18))continue;const U=.8+Qt(O,20,503)*.85,k=Math.max(.5,(Rn(z*.01,P*.01,801,4)-.38)*18);x.scale.setScalar(U),x.position.set(z,k+1.4*U,P),x.updateMatrix(),g.setMatrixAt(T,x.matrix),x.position.set(z,k+3.8*U,P),x.updateMatrix(),f.setMatrixAt(T,x.matrix),x.position.set(z,k+5.7*U,P),x.updateMatrix(),y.setMatrixAt(T,x.matrix),x.position.set(z,k+7.5*U,P),x.updateMatrix(),_.setMatrixAt(T,x.matrix),T+=1}g.count=f.count=y.count=_.count=T,g.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,n.add(g,f,y,_);const S=new It(6.8,3.8,5.4),w=new zt({color:8146219,roughness:.88}),A=new It(1.6,1.2,5.5),M=new Se({color:16707722}),b=new tn(5.4,2.9,4);b.rotateY(Math.PI/4);const L=new zt({color:16317180,roughness:.6});s.push(S,w,A,M,b,L);for(const[O,z]of[[-42,-55],[255,25],[135,265]]){if(!cn(O,z,i,16))continue;const P=new at(S,w);P.position.set(O,2,z);const U=new at(A,M);U.position.set(O,2.2,z);const k=new at(b,L);k.position.set(O,5.2,z),n.add(P,U,k)}return{group:n,update(){},dispose(){for(const O of s)O.dispose()}}}const Ay={"neon-city":nd,"alpine-mountain":My,"crystal-lake":wy,"golden-desert":Sy,"tropical-island":Ey,"snow-valley":Ty};function Cy({trackId:i,scene:t,graphicsQuality:e="medium"}){const n=Di(i),s=fy(n);if(!s.valid)throw new Error(`Track validation failed: ${s.errors.join(", ")}`);const o=new er(n.controlPoints,480),{checkpoints:r,finishLine:a}=td(n,o),l=new py(n,o),c=yy(n,o,r,a);t.add(c.group);const u=(Ay[n.id]||nd)({spline:o,trackSpec:n,graphicsQuality:e});return t.add(u.group),{trackSpec:n,spline:o,checkpoints:r,finishLine:a,collision:l,update(d){u.update(d)},dispose(){t.remove(c.group),t.remove(u.group),c.dispose(),u.dispose()}}}const jc={balanced:{id:"balanced",label:"Balanced Racer",speedFactor:1,cornerBrakeBias:1,overtakeAggression:.7,lineNoise:.4},speed_specialist:{id:"speed_specialist",label:"Speed Specialist",speedFactor:1.04,cornerBrakeBias:.9,overtakeAggression:.8,lineNoise:.5},careful:{id:"careful",label:"Careful Driver",speedFactor:.94,cornerBrakeBias:1.18,overtakeAggression:.45,lineNoise:.25},overtaker:{id:"overtaker",label:"Aggressive Overtaker",speedFactor:1.01,cornerBrakeBias:.96,overtakeAggression:1,lineNoise:.55},corner_expert:{id:"corner_expert",label:"Smooth Cornering Expert",speedFactor:.99,cornerBrakeBias:1.06,overtakeAggression:.72,lineNoise:.15}},Zc=[{name:"Turbo Tiger",carId:"thunder-x",color:"#f97316",personality:"speed_specialist"},{name:"Speedy Fox",carId:"velocity-r",color:"#06b6d4",personality:"corner_expert"},{name:"Rocket Racer",carId:"phantom-v12",color:"#8b5cf6",personality:"overtaker"},{name:"Blue Falcon",carId:"falcon-gt",color:"#3b82f6",personality:"balanced"},{name:"Lightning Leo",carId:"lightning-zx",color:"#eab308",personality:"speed_specialist"},{name:"Nitro Nova",carId:"neon-bolt",color:"#22c55e",personality:"overtaker"},{name:"Captain Drift",carId:"eclipse-gt",color:"#ec4899",personality:"corner_expert"},{name:"Flash Rider",carId:"aero-sprint",color:"#14b8a6",personality:"balanced"},{name:"Storm Dash",carId:"storm-racer",color:"#ef4444",personality:"careful"}],Jc={easy:{id:"easy",throttleCap:.78,corneringScale:.82,overtakeRate:.4,lookAheadBonus:0},normal:{id:"normal",throttleCap:.9,corneringScale:.95,overtakeRate:.75,lookAheadBonus:2},hard:{id:"hard",throttleCap:.99,corneringScale:1.06,overtakeRate:1,lookAheadBonus:4}};function Ry(i="normal"){return Jc[i]||Jc.normal}function Ly({physics:i,spline:t,laneOffset:e=0,lookAheadSamples:n=12}){const s=t.samples.length,o=i.sampleIndex??0,r=Math.round(Math.max(7,Math.min(24,n+Math.abs(i.speed)*.2))),a=(o+r)%s,l=(o+r+12)%s,c=t.samples[o],h=t.samples[a],u=t.samples[l],d=h.position.x+h.right.x*e,p=h.position.z+h.right.z*e,m=d-i.x,v=p-i.z;let f=(Math.atan2(-m,-v)-i.yaw+Math.PI)%(Math.PI*2)-Math.PI;f<-Math.PI&&(f+=Math.PI*2);const y=c.tangent.x*u.tangent.x+c.tangent.z*u.tangent.z,_=Math.max(0,1-Math.max(-1,Math.min(1,y)));return{targetPos:{x:d,z:p},angleError:f,curvature:_}}function Py({selfRacer:i,allRacers:t,trackWidth:e,preferredLane:n=0,aggression:s=.7}){const o=e*.34;let r=n;const a=-Math.sin(i.physics.yaw),l=-Math.cos(i.physics.yaw),c=Math.cos(i.physics.yaw),h=-Math.sin(i.physics.yaw);let u=null,d=18;for(const p of t){if(p===i)continue;const m=p.physics.x-i.physics.x,v=p.physics.z-i.physics.z,g=m*a+v*l,f=m*c+v*h;g>1.5&&g<d&&Math.abs(f)<2.8&&(d=g,u={lateralDist:f,forwardDist:g})}if(u&&s>.25){const p=u.lateralDist>=0?-1:1;r=Math.max(-o,Math.min(o,n+p*3.8*s))}return r}class ky{constructor({id:t,name:e,physics:n,personalityId:s="balanced",difficulty:o="normal",preferredLane:r=0}){this.id=t,this.name=e,this.physics=n,this.personality=jc[s]||jc.balanced,this.difficulty=Ry(o),this.preferredLane=r,this.currentLane=r,this.stuckTimer=0,this.recoverTimer=0}computeInput(t,e,n,s){if(this.physics.speed<2.5?this.stuckTimer+=t:this.stuckTimer=0,this.stuckTimer>2.8)return this.stuckTimer=0,this.physics.resetToTrack(n),{throttle:.7,brake:0,steer:0,handbrake:!1};const o=Py({selfRacer:this,allRacers:s,trackWidth:n.trackSpec.trackWidth,preferredLane:this.preferredLane,aggression:this.personality.overtakeAggression*this.difficulty.overtakeRate});this.currentLane+=(o-this.currentLane)*Math.min(1,3.5*t);const r=Ly({physics:this.physics,spline:e,laneOffset:this.currentLane,lookAheadSamples:10+this.difficulty.lookAheadBonus}),a=Math.max(-1,Math.min(1,r.angleError*1.9)),l=Math.max(17,this.physics.topSpeed*this.difficulty.throttleCap*this.personality.speedFactor*(1-r.curvature*.55*this.personality.cornerBrakeBias/this.difficulty.corneringScale));let c=this.difficulty.throttleCap*this.personality.speedFactor,h=0;return this.physics.speed>l+3?(c=0,h=Math.min(.85,(this.physics.speed-l)*.08)):Math.abs(r.angleError)>.7&&this.physics.speed>20&&(c=.25,h=.35),{throttle:Math.max(0,Math.min(1,c)),brake:h,steer:a,handbrake:Math.abs(r.angleError)>.85&&this.physics.speed>24}}}class Iy{constructor({scene:t,count:e,difficulty:n,trackSpec:s,startingSlots:o,spline:r}){this.scene=t,this.drivers=[],this.controllers=[];for(let a=0;a<e;a++){const l=Zc[a%Zc.length],c=o[a],h=je(l.carId),u=new fl({vehicleSpec:h,x:c.x,y:c.y,z:c.z,yaw:c.yaw});u.sampleIndex=c.sampleIndex,u.trackT=c.t;const d=dl.create(l.carId,{paint_color:l.color,finish:"metallic",stripe_style:a%2===0?"twin":"side-flash",stripe_color:"#ffffff"});this.scene.add(d.root);const p=new Qh({physics:u,model:d}),m=new ky({id:`ai_${a}`,name:l.name,physics:u,personalityId:l.personality,difficulty:n,preferredLane:(a%3-1)*2.4});this.drivers.push(m),this.controllers.push(p)}}updatePhysics(t,e,n,s,o){for(const r of this.drivers){const a=r.computeInput(t,e,n,o);r.physics.step(t,a,n,s,!1)}}syncVisuals(t){for(const e of this.controllers)e.syncVisual(t)}dispose(){for(const t of this.controllers)this.scene.remove(t.model.root),t.dispose();this.controllers=[],this.drivers=[]}}function Dy({spline:i,totalCompetitors:t,playerStartMode:e="back"}){const n=[],s=i.totalLength;for(let l=0;l<t;l++){const c=Math.floor(l/2),h=l%2===0?-1:1,d=(-(8+c*7.5)/s%1+1)%1,p=i.getFrameAtT(d),m=h*3,v=Math.floor(d*i.sampleCount)%i.sampleCount;n.push({gridIndex:l,t:d,sampleIndex:v,x:p.position.x+p.right.x*m,y:p.position.y+.08,z:p.position.z+p.right.z*m,yaw:Math.atan2(-p.tangent.x,-p.tangent.z)})}let o=t-1;e==="front"?o=0:e==="middle"?o=Math.floor((t-1)/2):e==="random"&&(o=Math.floor(Math.random()*t));const r=n[o],a=n.filter((l,c)=>c!==o);return{playerSlot:r,aiSlots:a,allSlots:n}}class Ny{constructor({checkpoints:t,finishLine:e,totalLaps:n=3}){this.checkpoints=t,this.finishLine=e,this.totalLaps=n,this.states=new Map}registerRacer(t,e=.98){this.states.set(t,{racerId:t,currentLap:1,completedLaps:0,nextCheckpointIdx:0,checkpointsPassedInLap:0,finished:!1,lapStartMs:0,finishTimeMs:null,lapTimesMs:[],bestLapMs:null,lastT:e,wrongWay:!1})}getState(t){return this.states.get(t)}updateRacer(t,e,n){const s=this.states.get(t);if(!s||s.finished)return{event:null,state:s};const o=this.checkpoints.length;let r=null;if(e.sampleIndex!==null&&e.speed>4&&(-Math.sin(e.yaw),-Math.cos(e.yaw)),s.nextCheckpointIdx<o){const u=this.checkpoints[s.nextCheckpointIdx],d=e.x-u.position.x,p=e.z-u.position.z;if(Math.hypot(d,p)<=u.radius){const v=-Math.sin(e.yaw),g=-Math.cos(e.yaw);v*u.tangent.x+g*u.tangent.z>.15&&(s.nextCheckpointIdx+=1,s.checkpointsPassedInLap+=1,r={type:"checkpoint",checkpointIndex:s.nextCheckpointIdx,total:o})}}const a=s.lastT,l=e.trackT;s.lastT=l;const c=a>.82&&l<.18;if(a<.18&&l>.82?s.wrongWay=!0:l>a&&l-a<.3&&(s.wrongWay=!1),c){const u=-Math.sin(e.yaw),d=-Math.cos(e.yaw);if(u*this.finishLine.tangent.x+d*this.finishLine.tangent.z>.2&&s.checkpointsPassedInLap>=o){const m=Math.max(1e3,Math.round(n-s.lapStartMs));s.lapTimesMs.push(m),(s.bestLapMs===null||m<s.bestLapMs)&&(s.bestLapMs=m),s.completedLaps+=1,s.lapStartMs=n,s.nextCheckpointIdx=0,s.checkpointsPassedInLap=0,s.completedLaps>=this.totalLaps?(s.finished=!0,s.finishTimeMs=Math.round(n),r={type:"race_finish",lapDuration:m,bestLapMs:s.bestLapMs}):(s.currentLap=s.completedLaps+1,r={type:"lap_complete",completedLap:s.completedLaps,nextLap:s.currentLap,isFinalLap:s.currentLap===this.totalLaps,lapDuration:m})}}return{event:r,state:s}}getNormalizedProgress(t,e){const n=this.states.get(t);if(!n)return 0;if(n.finished)return this.totalLaps+10-(n.finishTimeMs||0)*1e-7;let s=e.trackT;return n.checkpointsPassedInLap===0&&s>.78&&(s-=1),n.completedLaps+s}}class Uy{constructor(t){this.lapManager=t,this.positions=new Map,this.orderedRacers=[]}update(t){const e=t.map(n=>({racer:n,progress:this.lapManager.getNormalizedProgress(n.id,n.physics)}));return e.sort((n,s)=>s.progress-n.progress),this.orderedRacers=e.map(n=>n.racer),e.forEach((n,s)=>{this.positions.set(n.racer.id,s+1)}),this.orderedRacers}getPosition(t){return this.positions.get(t)||1}}const Ae={COUNTDOWN:"countdown",RACING:"racing",PAUSED:"paused",FINISHED:"finished"};function Fy({orderedRacers:i,lapManager:t,raceElapsedMs:e}){return i.map((n,s)=>{const o=t.getState(n.id);let r=o==null?void 0:o.finishTimeMs;if(!r){const l=Math.max(.1,t.getNormalizedProgress(n.id,n.physics)),c=Math.round(e/l*t.totalLaps);r=Math.max(Math.round(e)+(s+1)*450,c)}const a=(o==null?void 0:o.bestLapMs)||Math.max(1e3,Math.round(r/Math.max(1,t.totalLaps)));return{name:n.name,car_id:n.carId,is_player:!!n.isPlayer,position:s+1,total_time_ms:r,best_lap_ms:a}})}class Qc{constructor({config:t,trackData:e,playerPhysics:n,playerName:s="Player",playerCarId:o,aiDrivers:r,onCountdownTick:a,onRaceEvent:l,onFinish:c}){this.config=t,this.trackData=e,this.playerPhysics=n,this.aiDrivers=r,this.onCountdownTick=a||(()=>{}),this.onRaceEvent=l||(()=>{}),this.onFinish=c||(()=>{}),this.phase=Ae.COUNTDOWN,this.countdownSeconds=3.5,this.lastCountdownNum=4,this.lapManager=new Ny({checkpoints:e.checkpoints,finishLine:e.finishLine,totalLaps:t.laps}),this.positionManager=new Uy(this.lapManager),this.timer=new ry,this.playerRacer={id:"player",name:s,carId:o,isPlayer:!0,physics:n},this.allRacers=[this.playerRacer,...r.map(h=>({id:h.id,name:h.name,carId:h.physics.spec.id,isPlayer:!1,physics:h.physics}))];for(const h of this.allRacers)this.lapManager.registerRacer(h.id,h.physics.trackT);this.lastPlayerPos=this.allRacers.length,this.lastBestLapMs=null}static createGrid(t,e,n){return Dy({spline:t.spline,totalCompetitors:e,playerStartMode:n})}setPaused(t){this.phase!==Ae.FINISHED&&(t?(this._prePausePhase=this.phase,this.phase=Ae.PAUSED,this.timer.pause()):this.phase===Ae.PAUSED&&(this.phase=this._prePausePhase||Ae.RACING,this.phase===Ae.RACING&&this.timer.start()))}step(t,e,n){if(this.phase===Ae.PAUSED||this.phase===Ae.FINISHED)return;if(this.phase===Ae.COUNTDOWN){this.countdownSeconds-=t;const c=Math.ceil(this.countdownSeconds);c!==this.lastCountdownNum&&c>=1&&c<=3&&(this.lastCountdownNum=c,this.onCountdownTick(String(c))),this.countdownSeconds<=.4&&(this.phase=Ae.RACING,this.timer.start(),this.onCountdownTick("GO!"));return}const s=this.timer.tick(t);this.playerPhysics.step(t,e,this.trackData.collision,this.config.weather,this.config.steeringAssist),n.updatePhysics(t,this.trackData.spline,this.trackData.collision,this.config.weather,this.allRacers);let o=!1;for(let c=0;c<this.allRacers.length;c++)for(let h=c+1;h<this.allRacers.length;h++)fl.resolveCarCollision(this.allRacers[c].physics,this.allRacers[h].physics)&&(this.allRacers[c].isPlayer||this.allRacers[h].isPlayer)&&(o=!0);o&&this.onRaceEvent({type:"collision"});for(const c of this.allRacers){const{event:h}=this.lapManager.updateRacer(c.id,c.physics,s);c.isPlayer&&h&&(h.type==="lap_complete"&&(this.lastBestLapMs===null||h.lapDuration<this.lastBestLapMs)&&(this.lastBestLapMs=h.lapDuration,h.newBestLap=!0),this.onRaceEvent(h))}const r=this.positionManager.update(this.allRacers),a=this.positionManager.getPosition("player");a!==this.lastPlayerPos&&(a<this.lastPlayerPos&&s>2500&&this.onRaceEvent({type:"position_up",position:a}),this.lastPlayerPos=a);const l=this.lapManager.getState("player");if(l!=null&&l.finished){this.phase=Ae.FINISHED,this.timer.pause();const c=Fy({orderedRacers:r,lapManager:this.lapManager,raceElapsedMs:s}),h=Math.round(l.lapTimesMs.reduce((u,d)=>u+d,0)/Math.max(1,l.lapTimesMs.length));this.onFinish({playerPosition:a,totalTimeMs:l.finishTimeMs,bestLapMs:l.bestLapMs,averageLapMs:h,standings:c})}}}const th={morning:{skyTop:"#1d7ed6",skyMid:"#7ec8f8",skyHorizon:"#fef3c7",fog:14412542,sunPos:[140,72,-110],sunColor:16774614,sunIntensity:1.55,hemiSky:14742270,hemiGround:4937059,hemiIntensity:.95,stars:!1},afternoon:{skyTop:"#0369a1",skyMid:"#38bdf8",skyHorizon:"#e0f2fe",fog:13625599,sunPos:[85,140,65],sunColor:16777215,sunIntensity:1.7,hemiSky:14742270,hemiGround:4674915,hemiIntensity:1,stars:!1},sunset:{skyTop:"#1e1b4b",skyMid:"#be4b63",skyHorizon:"#fdba74",fog:16557426,sunPos:[-150,36,-120],sunColor:16757611,sunIntensity:1.45,hemiSky:16639626,hemiGround:3223169,hemiIntensity:.86,stars:!1},night:{skyTop:"#050914",skyMid:"#0f172a",skyHorizon:"#1e3a5f",fog:1121334,sunPos:[95,110,-80],sunColor:9684477,sunIntensity:.9,hemiSky:3718648,hemiGround:593178,hemiIntensity:.7,stars:!0}};function Oy(i,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);if(s.addColorStop(0,i.skyTop),s.addColorStop(.45,i.skyMid),s.addColorStop(.68,i.skyHorizon),s.addColorStop(1,i.skyHorizon),n.fillStyle=s,n.fillRect(0,0,512,256),i.stars)for(let l=0;l<240;l++){const c=l*7919%512,h=l*3571%135,u=.3+l*17%70/100;n.fillStyle=`rgba(255,255,255,${u})`,n.fillRect(c,h,l%5===0?2:1,l%5===0?2:1)}const o=t==="cloudy"||t==="rain"?42:18,r=t==="cloudy"||t==="rain"?.36:.22;for(let l=0;l<o;l++){const c=l*137%512,h=62+l*53%88,u=28+l*29%44,d=7+l*11%10,p=n.createRadialGradient(c,h,2,c,h,u);p.addColorStop(0,`rgba(255,255,255,${r})`),p.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=p,n.beginPath(),n.ellipse(c,h,u,d,0,0,Math.PI*2),n.fill()}const a=new hn(e);return a.colorSpace=_e,a}class zy{constructor({scene:t,renderer:e,timeOfDay:n="afternoon",weather:s="clear",graphicsQuality:o="medium"}){this.scene=t;const r=th[n]||th.afternoon,a=s==="cloudy"||s==="rain"?.8:1;e?(this.envTarget=Jh(e,n),this.scene.environment=this.envTarget.texture):this.envTarget=null,this.skyTex=Oy(r,s),this.skyGeo=new Ii(560,32,20),this.skyMat=new Se({map:this.skyTex,side:Fe,fog:!1}),this.skyDome=new at(this.skyGeo,this.skyMat),this.skyDome.position.set(95,0,15),this.scene.add(this.skyDome),this.celestialGeo=new xs(r.stars?16:24,24),this.celestialMat=new Se({color:r.stars?14870768:r.sunColor,fog:!1}),this.celestial=new at(this.celestialGeo,this.celestialMat),this.celestial.position.set(95+r.sunPos[0]*2.4,r.sunPos[1]*2.2,15+r.sunPos[2]*2.4),this.celestial.lookAt(95,0,15),this.scene.add(this.celestial);const l=s==="rain"||s==="snow"?.0026:s==="cloudy"?.0019:.0011;if(this.scene.fog=new Ws(r.fog,l),this.hemiLight=new tr(r.hemiSky,r.hemiGround,r.hemiIntensity*a),this.scene.add(this.hemiLight),this.sunLight=new rs(r.sunColor,r.sunIntensity*a),this.sunLight.position.set(...r.sunPos),this.sunLight.castShadow=o==="high",this.sunLight.castShadow){this.sunLight.shadow.mapSize.set(1024,1024);const c=65;this.sunLight.shadow.camera.left=-c,this.sunLight.shadow.camera.right=c,this.sunLight.shadow.camera.top=c,this.sunLight.shadow.camera.bottom=-c,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=280}this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}update(t){this.sunLight.castShadow&&t&&this.sunLight.target.position.set(t.x,t.y,t.z)}dispose(){this.scene.remove(this.skyDome,this.celestial,this.hemiLight,this.sunLight,this.sunLight.target),this.skyGeo.dispose(),this.skyMat.dispose(),this.skyTex.dispose(),this.celestialGeo.dispose(),this.celestialMat.dispose(),this.envTarget&&(this.envTarget.dispose(),this.scene.environment=null)}}class By{constructor({scene:t,weather:e="clear",graphicsQuality:n="medium"}){if(this.scene=t,this.weather=e,this.points=null,e!=="rain"&&e!=="snow")return;const s=n==="low"?260:n==="medium"?520:850,o=new Float32Array(s*3);for(let r=0;r<s;r++)o[r*3]=(Math.random()-.5)*90,o[r*3+1]=Math.random()*36,o[r*3+2]=(Math.random()-.5)*90;this.geo=new ve,this.geo.setAttribute("position",new Ve(o,3)),this.mat=new Jo({color:e==="snow"?16777215:12248829,size:e==="snow"?.42:.24,transparent:!0,opacity:e==="snow"?.88:.62}),this.points=new rl(this.geo,this.mat),this.scene.add(this.points)}update(t,e){if(!this.points||!e)return;this.points.position.set(e.x,e.y,e.z);const n=this.geo.attributes.position,s=this.weather==="snow"?7.5:32,o=this.weather==="snow"?2.2:.8;for(let r=0;r<n.count;r++){let a=n.getY(r)-s*t,l=n.getX(r)+Math.sin(a*.3+r)*o*t;a<-2&&(a=34),n.setXY(r,l,a)}n.needsUpdate=!0}dispose(){this.points&&(this.scene.remove(this.points),this.geo.dispose(),this.mat.dispose(),this.points=null)}}class Gy{constructor({scene:t,maxParticles:e=140}){this.scene=t,this.maxParticles=e,this.particles=[],this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3);for(let n=0;n<e;n++)this.particles.push({active:!1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.6}),this.positions[n*3+1]=-999;this.geo=new ve,this.geo.setAttribute("position",new Ve(this.positions,3)),this.geo.setAttribute("color",new Ve(this.colors,3)),this.mat=new Jo({size:.72,vertexColors:!0,transparent:!0,opacity:.65,depthWrite:!1}),this.points=new rl(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.cursor=0}emitTireEffect(t){if(Math.abs(t.speed)<6)return;const e=t.surfaceType==="sand"||t.surfaceType==="offroad",n=t.surfaceType==="snow",s=t.surfaceType==="wet";if(!(t.isDrifting||e||n||s&&Math.abs(t.speed)>16))return;const r=-Math.sin(t.yaw),a=-Math.cos(t.yaw),l=Math.cos(t.yaw),c=-Math.sin(t.yaw),h=e?[.85,.72,.45]:n?[.92,.96,1]:s?[.75,.9,1]:[.88,.88,.9];for(const u of[-.72,.72]){const d=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,d.active=!0,d.x=t.x-r*1.45+l*u+(Math.random()-.5)*.25,d.y=t.y+.18,d.z=t.z-a*1.45+c*u+(Math.random()-.5)*.25,d.vx=(Math.random()-.5)*1.6-r*1.2,d.vy=.8+Math.random()*1.1,d.vz=(Math.random()-.5)*1.6-a*1.2,d.life=.48,d.maxLife=.48;const p=(this.cursor===0?this.maxParticles-1:this.cursor-1)*3;this.colors[p]=h[0],this.colors[p+1]=h[1],this.colors[p+2]=h[2]}}update(t){for(let e=0;e<this.maxParticles;e++){const n=this.particles[e];n.active&&(n.life-=t,n.life<=0?(n.active=!1,this.positions[e*3+1]=-999):(n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,this.positions[e*3]=n.x,this.positions[e*3+1]=n.y,this.positions[e*3+2]=n.z))}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}dispose(){this.scene.remove(this.points),this.geo.dispose(),this.mat.dispose()}}async function Hy({container:i,onExitToHome:t}){var O,z;const e=document.createElement("div");e.className="vr-root",i.appendChild(e);const n=document.createElement("canvas");n.className="vr-canvas",e.appendChild(n);const s=document.createElement("div");s.className="vr-layer",e.appendChild(s);let o,r;try{[o,r]=await Promise.all([ee.vrGetProfile(),ee.vrGetConfig()])}catch(P){return s.innerHTML=`
      <div class="vr-modal-backdrop">
        <div class="vr-glass vr-modal-card" style="text-align:center;">
          <h2>Could Not Connect to Velocity Rush Server</h2>
          <p>${P.message||"Server unavailable"}</p>
          <button class="vr-btn vr-btn-primary" id="vr-err-home">Return to Game Center</button>
        </div>
      </div>
    `,s.querySelector("#vr-err-home").addEventListener("click",t),()=>e.remove()}let a=o.profile,l=o.garage,c="neon-city",h=!1,u=null,d=null;const p=new wv({canvas:n,graphicsQuality:((O=a.settings)==null?void 0:O.graphics_quality)||"medium"}),m=new Pv((z=a.settings)==null?void 0:z.audio),v=new Jv({engine:p,canvas:n}),g=()=>{var P;m.unlock(),d||(P=m.music)==null||P.setMode("menu")};e.addEventListener("pointerdown",g,{once:!0});async function f(P){try{const U=await ee.vrPatchProfile({expected_revision:a.revision,...P});return a=U.profile,l=U.garage,!0}catch(U){if(U.status===409){Ce("Profile updated on another device — reloading latest!");const k=await ee.vrGetProfile();return a=k.profile,l=k.garage,!1}return Ce(U.message||"Save failed"),!1}}function y(){typeof d=="function"&&(d(),d=null)}function _(P){s.innerHTML="",P&&s.appendChild(P)}function x(){var U,k,N;y(),h=!1,u=null;const P=as(a.selected_car_id,l.customizations[a.selected_car_id]);v.mount(a.selected_car_id,P,{autoRotate:!0,offsetX:-1.1}),(U=m.engine)==null||U.update({active:!1}),(k=m.environment)==null||k.setEnvironment("neon-city",!1),m.ctx&&((N=m.music)==null||N.setMode("menu")),_(Qv({profile:a,garage:l,onAction:D=>{var I;m.unlock(),(I=m.sfx)==null||I.playMenuClick(),D==="quick-race"?(h=!0,T({forQuickRace:!0})):D==="championship"?A():D==="garage"?(h=!1,T({forQuickRace:!1})):D==="tracks"?(h=!1,S()):D==="achievements"?M():D==="settings"?b(()=>x()):D==="exit-hub"&&t()}}))}function T({forQuickRace:P=!1}={}){y();const U=as(a.selected_car_id,l.customizations[a.selected_car_id]);v.mount(a.selected_car_id,U,{autoRotate:!0,offsetX:0}),_(ey({profile:a,garage:l,showroom:v,onSaveAndSelect:async(k,N)=>{var I;(I=m.sfx)==null||I.playMenuClick(),await f({selected_car_id:k,customizations:{[k]:N}})&&Ce(`Saved & equipped ${je(k).name}!`)},onContinueToRace:P?k=>{a.selected_car_id=k,S()}:null,onBack:()=>{var k;(k=m.sfx)==null||k.playMenuClick(),x()}}))}function S(){y(),_(iy({selectedTrackId:c,bestLaps:a.best_laps||{},onSelectTrack:P=>{var U;(U=m.sfx)==null||U.playMenuClick(),c=P,w()},onBack:()=>{var P;(P=m.sfx)==null||P.playMenuClick(),h?T({forQuickRace:!0}):x()}}))}function w(){y(),_(sy({carId:a.selected_car_id,trackId:c,settings:a.settings,championshipContext:u,onChangeCar:()=>T({forQuickRace:!0}),onChangeTrack:()=>S(),onStartRace:P=>{var U;(U=m.sfx)==null||U.playMenuClick(),L(P)},onBack:()=>{var P;(P=m.sfx)==null||P.playMenuClick(),u?A():S()}}))}async function A(){y();const P=await ee.vrListChampionships().catch(()=>[]);_(oy({profile:a,championships:P,onStartNewCup:async U=>{try{const k=await ee.vrCreateChampionship(U);u=k,c=k.track_sequence[0],a.selected_car_id=k.car_id,w()}catch(k){Ce(k.message||"Could not start championship")}},onContinueCup:U=>{u=U,c=U.track_sequence[U.current_race_index],a.selected_car_id=U.car_id,w()},onBack:()=>x()}))}async function M(){y();const[P,U,k]=await Promise.all([ee.vrGetAchievements().catch(()=>[]),ee.vrGetHistory().catch(()=>[]),ee.vrGetProfile().catch(()=>({profile:a,garage:l}))]);a=k.profile,l=k.garage,_(ay({profile:a,achievements:P,cosmeticRewards:r.cosmetic_rewards||[],history:U,onClaimReward:async N=>{var D;try{const I=await ee.vrClaimReward({reward_id:N,expected_revision:a.revision});a=I.profile,l=I.garage,(D=m.sfx)==null||D.playLapComplete(),Ce("Cosmetic unlocked! Try it in the Car Garage!"),M()}catch(I){Ce(I.message||"Could not unlock reward")}},onBack:()=>x()}))}function b(P){_(ly({settings:a.settings,onSaveSettings:async U=>{p.setGraphicsQuality(U.graphics_quality),m.applySettings(U.audio),await f({settings:U}),Ce("Settings saved!")},onBack:P}))}function L(P){var Ht,Vt,ft,Ft,pt;y(),p.stopLoop(),p.clearScene(),s.innerHTML="";const U=((Ht=a.settings)==null?void 0:Ht.graphics_quality)||"medium",k=Cy({trackId:P.trackId,scene:p.scene,graphicsQuality:U}),N=new zy({scene:p.scene,renderer:p.renderer,timeOfDay:P.timeOfDay,weather:P.weather,graphicsQuality:U}),D=new By({scene:p.scene,weather:P.weather,graphicsQuality:U}),I=new Gy({scene:p.scene,maxParticles:U==="low"?60:140}),F=Qc.createGrid(k,P.competitors,P.startPosition),H=je(P.carId),Z=as(P.carId,l.customizations[P.carId]),it=new fl({vehicleSpec:H,x:F.playerSlot.x,y:F.playerSlot.y,z:F.playerSlot.z,yaw:F.playerSlot.yaw});it.sampleIndex=F.playerSlot.sampleIndex,it.trackT=F.playerSlot.t;const G=dl.create(P.carId,Z);p.scene.add(G.root);const Y=new Qh({physics:it,model:G}),tt=new Iy({scene:p.scene,count:P.competitors-1,difficulty:P.difficulty,trackSpec:k.trackSpec,startingSlots:F.aiSlots,spline:k.spline}),nt=new Iv({camera:p.camera,distanceScale:((Vt=a.settings)==null?void 0:Vt.camera_distance)||1});nt.resetToPhysics(it);let dt=Zh(),j=null,ot;const yt=new hy({container:s,spline:k.spline,totalLaps:P.laps,totalCompetitors:P.competitors,checkpointsCount:k.checkpoints.length,showFps:!!((ft=a.settings)!=null&&ft.show_fps),touchEnabled:dt,onPauseClick:()=>At(),onCameraClick:()=>{if(ut.phase!==Ae.PAUSED){const C=nt.cycleMode();yt.showEventToast(`📷 ${C}`,1e3)}},onResetClick:()=>{ut.phase===Ae.RACING&&(it.resetToTrack(k.collision),yt.showEventToast("↺ Car Reset to Track",1e3))},onToggleTouch:()=>(dt=!dt,dt||ot==null||ot.clear(),dt),onTouchControl:(C,E)=>{ot==null||ot.setTouchControl(C,E)}});m.unlock(),(Ft=m.environment)==null||Ft.setEnvironment(P.trackId,!0),(pt=m.music)==null||pt.setMode(P.musicEnabled?"race":"off");const ut=new Qc({config:P,trackData:k,playerPhysics:it,playerCarId:P.carId,aiDrivers:tt.drivers,onCountdownTick:C=>{var E;yt.showCountdown(C),(E=m.sfx)==null||E.playCountdown(C)},onRaceEvent:C=>{var E,K,et;C.type==="checkpoint"?(E=m.sfx)==null||E.playCheckpoint():C.type==="lap_complete"?((K=m.sfx)==null||K.playLapComplete(),C.isFinalLap?yt.showEventToast("🔥 FINAL LAP!",2e3):C.newBestLap?yt.showEventToast("⚡ NEW PERSONAL BEST LAP!",1800):yt.showEventToast(`✓ Lap ${C.completedLap} Complete!`,1400)):C.type==="collision"?(et=m.sfx)==null||et.playCollision():C.type==="position_up"&&yt.showEventToast(`🚀 Moved into #${C.position}!`,1200)},onFinish:async C=>{var et,rt,W;(et=m.engine)==null||et.update({active:!1}),C.playerPosition===1?(rt=m.sfx)==null||rt.playVictory():(W=m.sfx)==null||W.playLapComplete();let E=null;try{E=await ee.vrRecordRace({track_id:P.trackId,car_id:P.carId,laps:P.laps,competitors:P.competitors,difficulty:P.difficulty,time_of_day:P.timeOfDay,weather:P.weather,player_position:C.playerPosition,total_time_ms:C.totalTimeMs,best_lap_ms:C.bestLapMs,average_lap_ms:C.averageLapMs,standings:C.standings,championship_id:(u==null?void 0:u.championship_id)||null});const ct=await ee.vrGetProfile();a=ct.profile,l=ct.garage}catch{Ce("Race finished (offline — server record unavailable)")}if(u)try{u=await ee.vrAdvanceChampionship(u.championship_id,{expected_revision:u.revision,race_entry:{race_index:u.current_race_index,track_id:P.trackId,player_position:C.playerPosition,points_awarded:0,total_time_ms:C.totalTimeMs,standings:C.standings}})}catch{}const K=uy({results:C,savedRecord:E,raceConfig:P,championshipState:u,onRaceAgain:()=>L(P),onNextChampionshipRace:()=>{c=u.track_sequence[u.current_race_index],w()},onChangeCar:()=>T({forQuickRace:!0}),onChangeTrack:()=>S(),onMainMenu:()=>x(),onExitHub:()=>t()});s.appendChild(K)}});ot=new kv({onPause:()=>At(),onCameraToggle:()=>{if(ut.phase!==Ae.PAUSED){const C=nt.cycleMode();yt.showEventToast(`📷 ${C}`,1e3)}},onReset:()=>{ut.phase===Ae.RACING&&(it.resetToTrack(k.collision),yt.showEventToast("↺ Car Reset to Track",1e3))}});function At(){var C;if(ut.phase!==Ae.FINISHED){if(j){j.remove(),j=null,ut.setPaused(!1);return}ut.setPaused(!0),ot.clear(),(C=m.engine)==null||C.update({active:!1}),j=dy({cameraLabel:nt.getModeLabel(),onResume:()=>At(),onRestart:()=>L(P),onToggleCamera:()=>nt.cycleMode(),onOpenSettings:()=>{j==null||j.remove(),j=null,b(()=>{s.innerHTML="",s.appendChild(yt.root),At()})},onQuitToMenu:()=>x()}),s.appendChild(j)}}const V=1/60;let Gt=0;p.startLoop((C,E)=>{var et;if(ut.phase!==Ae.PAUSED){Gt+=C;const rt=ot.getDrivingInput();for(;Gt>=V;)ut.step(V,rt,tt),Gt-=V;Y.syncVisual(C),tt.syncVisuals(C),k.update(E),D.update(C,it),N.update(it),ut.phase===Ae.RACING&&I.emitTireEffect(it),I.update(C)}nt.update(C,it);const K=ut.phase===Ae.RACING||ut.phase===Ae.COUNTDOWN;(et=m.engine)==null||et.update({rpmNormalized:it.rpmNormalized,speed:it.speed,isDrifting:it.isDrifting,isBraking:it.isBraking,isElectric:H.vehicleClass==="electric",active:K}),yt.update({playerPhysics:it,lapState:ut.lapManager.getState("player"),position:ut.positionManager.getPosition("player"),elapsedMs:ut.timer.elapsedMs,allRacers:ut.allRacers,fps:p.fps})}),d=()=>{var C,E;p.stopLoop(),ot.dispose(),yt.dispose(),j==null||j.remove(),Y.dispose(),p.scene.remove(G.root),tt.dispose(),I.dispose(),D.dispose(),N.dispose(),k.dispose(),(C=m.engine)==null||C.update({active:!1}),(E=m.environment)==null||E.setEnvironment(P.trackId,!1)}}return x(),()=>{y(),v.dispose(),m.dispose(),p.dispose(),e.remove()}}function $s(i,t=""){const e=document.createElement("div");return e.className=`skg-root ${t}`.trim(),i.appendChild(e),e}function qs(i){const t=document.createElement("div");return t.className="skg-hud",i.appendChild(t),t}function Xs(i,{title:t,scoreText:e,onMenu:n,onHome:s}){let o=i.querySelector(".skg-topbar");return o||(o=document.createElement("div"),o.className="skg-topbar",i.appendChild(o)),o.innerHTML=`
    <div class="skg-row" style="gap:8px;">
      <button class="skg-btn skg-btn-ghost" data-act="home">← Home</button>
      <button class="skg-btn skg-btn-ghost" data-act="menu">☰ Menu</button>
    </div>
    <div class="skg-pill" data-title>${t||""}</div>
    <div class="skg-pill" data-score>${e||""}</div>
  `,o.querySelector('[data-act="home"]').onclick=s,o.querySelector('[data-act="menu"]').onclick=n,o}function nr(i,t){const e=i.querySelector("[data-score]");e&&(e.textContent=t)}function an(i,{title:t,bodyHtml:e,buttons:n}){Ni(i);const s=document.createElement("div");s.className="skg-overlay",s.innerHTML=`
    <div class="skg-panel">
      <h2>${t}</h2>
      <div class="skg-body">${e||""}</div>
      <div class="skg-stack" style="margin-top:16px;" data-actions></div>
    </div>
  `;const o=s.querySelector("[data-actions]");for(const r of n||[]){const a=document.createElement("button");a.className=`skg-btn ${r.className||"skg-btn-primary"}`,a.textContent=r.label,a.onclick=()=>{var l;r.close!==!1&&s.remove(),(l=r.onClick)==null||l.call(r)},o.appendChild(a)}return i.appendChild(s),s}function Ni(i){i.querySelectorAll(".skg-overlay").forEach(t=>t.remove())}function ln(i,t,e=1800){let n=i.querySelector(".skg-toast");n||(n=document.createElement("div"),n.className="skg-toast",i.appendChild(n)),n.textContent=t,n.style.display="block",clearTimeout(n._timer),n._timer=setTimeout(()=>{n.style.display="none"},e)}async function bs(i){try{const t=await ee.getMyGameScores(i);return(t==null?void 0:t.scores)||{}}catch{return{}}}async function Vn(i,t){try{const e=await ee.patchMyGameScores(i,t);return(e==null?void 0:e.scores)||t}catch{return t}}const Is=[{id:1,name:"Workshop Starter",type:"slide",size:3,goal:[1,2,3,4,5,6,7,8,0],start:[1,2,3,4,0,6,7,5,8]},{id:2,name:"Gear Shuffle",type:"slide",size:3,goal:[1,2,3,4,5,6,7,8,0],start:[2,8,3,1,0,4,7,6,5]},{id:3,name:"Bridge Bits",type:"bridge",cols:6,rows:4,map:["S.....",".##.#.","....#.","..P..G"],plankBudget:6},{id:4,name:"Big Bench",type:"slide",size:4,goal:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0],start:[1,2,3,4,5,6,7,8,9,10,0,11,13,14,15,12]},{id:5,name:"Canyon Crossing",type:"bridge",cols:7,rows:5,map:["S......",".###.#.","...#...",".#...#.","..P...G"],plankBudget:8},{id:6,name:"Master Inventor",type:"slide",size:4,goal:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0],start:[5,1,2,4,9,6,3,8,13,10,7,11,14,15,12,0]}],eh=["#f59e0b","#fbbf24","#f97316","#ea580c","#d97706","#b45309","#fcd34d","#fb923c","#fdba74","#fde68a","#c2410c","#92400e","#78350f","#a16207","#ca8a04"];async function Vy({container:i,onExitToHome:t}){const e=$s(i,"pw-root");e.style.background="linear-gradient(160deg, #fff7ed 0%, #fed7aa 40%, #fdba74 100%)";const n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=n.getContext("2d"),o=qs(e);let r=0,a=[],l=new Set,c=0,h=0,u=0,d=!0,p=!1;const m=()=>Is[r];function v(){Xs(o,{title:`🧩 ${m().name}`,scoreText:`Moves ${h} · Stars ${u}`,onHome:()=>{P(),t()},onMenu:f}),nr(o,`Moves ${h} · Stars ${u}`)}function g(k){r=Math.max(0,Math.min(Is.length-1,k));const N=m();if(h=0,p=!1,l=new Set,N.type==="slide")a=[...N.start];else{c=N.plankBudget;for(let D=0;D<N.rows;D++)for(let I=0;I<N.cols;I++)N.map[D][I]==="P"&&l.add(`${I},${D}`)}Ni(e),v()}function f(){const k=Is.map((N,D)=>`<button class="skg-level-card ${D===r?"active":""}" data-lv="${D}">
          ${N.id}. ${N.name}
        </button>`).join("");an(e,{title:"Puzzle Workshop",bodyHtml:`
        <p>Slide wooden tiles into place, or lay bright planks to bridge the workshop floor. Ages 8–12 friendly!</p>
        <div class="skg-level-grid">${k}</div>
      `,buttons:[{label:"Continue",className:"skg-btn-amber",onClick:()=>{}},{label:"Reset Level",className:"skg-btn-ghost",onClick:()=>g(r)},{label:"Back to Game Center",className:"skg-btn-ghost",onClick:()=>{P(),t()}}]}),e.querySelectorAll("[data-lv]").forEach(N=>{N.addEventListener("click",()=>g(Number(N.dataset.lv)))})}function y(){return a.indexOf(0)}function _(k){const N=m();if(N.type!=="slide"||p)return;const D=y(),I=N.size,F=Math.floor(k/I),H=k%I,Z=Math.floor(D/I),it=D%I;Math.abs(F-Z)+Math.abs(H-it)===1&&(a[D]=a[k],a[k]=0,h++,v(),a.every((G,Y)=>G===N.goal[Y])&&w())}function x(k,N){const D=m(),I=24,F=n.clientWidth,H=n.clientHeight;if(D.type==="slide"){const nt=D.size,dt=Math.min(F,H)*.72,j=(F-dt)/2,ot=(H-dt)/2+20,yt=dt/nt,ut=Math.floor((k-j)/yt),At=Math.floor((N-ot)/yt);return ut<0||At<0||ut>=nt||At>=nt?null:At*nt+ut}const Z=Math.min((F-I*2)/D.cols,(H-120)/D.rows),it=(F-Z*D.cols)/2,G=(H-Z*D.rows)/2+10,Y=Math.floor((k-it)/Z),tt=Math.floor((N-G)/Z);return Y<0||tt<0||Y>=D.cols||tt>=D.rows?null:{c:Y,r:tt}}function T(k,N){const D=m();if(D.type!=="bridge"||p)return;const I=D.map[N][k];if(I==="#"||I==="S"||I==="G"||I==="P")return;const F=`${k},${N}`;if(l.has(F))l.delete(F),c++,h++;else if(c>0)l.add(F),c--,h++;else{ln(e,"No planks left — remove one first!");return}v(),S()&&w()}function S(){const k=m();let N=null;const D=(H,Z)=>{if(H<0||Z<0||H>=k.cols||Z>=k.rows)return!1;const it=k.map[Z][H];return it==="#"?!1:it==="S"||it==="G"||it==="P"?!0:l.has(`${H},${Z}`)};for(let H=0;H<k.rows;H++)for(let Z=0;Z<k.cols;Z++)k.map[H][Z]==="S"&&(N=[Z,H]);const I=[N],F=new Set([`${N[0]},${N[1]}`]);for(;I.length;){const[H,Z]=I.shift();if(k.map[Z][H]==="G")return!0;for(const[it,G]of[[1,0],[-1,0],[0,1],[0,-1]]){const Y=H+it,tt=Z+G,nt=`${Y},${tt}`;!F.has(nt)&&D(Y,tt)&&(F.add(nt),I.push([Y,tt]))}}return!1}function w(){p=!0;const k=Math.max(1,3-Math.floor(h/12));u+=k,Vn("puzzle-workshop",{stars:u}),v(),an(e,{title:"Puzzle Solved!",bodyHtml:`<p>You fixed the contraption in <strong>${h}</strong> moves and earned <strong>${k}</strong> star${k>1?"s":""}.</p>`,buttons:[{label:r<Is.length-1?"Next Puzzle":"Play Again",className:"skg-btn-amber",onClick:()=>g(r<Is.length-1?r+1:0)},{label:"Level Select",className:"skg-btn-ghost",onClick:f}]})}function A(k,N,D,I,F){s.fillStyle=F,s.strokeStyle="rgba(120,53,15,0.35)",s.lineWidth=3,M(k,N,D,I,10),s.fill(),s.stroke(),s.strokeStyle="rgba(255,255,255,0.25)",s.beginPath(),s.moveTo(k+8,N+I*.3),s.lineTo(k+D-8,N+I*.3),s.stroke()}function M(k,N,D,I,F){s.beginPath(),s.moveTo(k+F,N),s.arcTo(k+D,N,k+D,N+I,F),s.arcTo(k+D,N+I,k,N+I,F),s.arcTo(k,N+I,k,N,F),s.arcTo(k,N,k+D,N,F),s.closePath()}function b(){const k=Math.min(window.devicePixelRatio||1,2),N=window.innerWidth,D=window.innerHeight;(n.width!==N*k||n.height!==D*k)&&(n.width=N*k,n.height=D*k,n.style.width=`${N}px`,n.style.height=`${D}px`),s.setTransform(k,0,0,k,0,0),s.clearRect(0,0,N,D),s.fillStyle="rgba(180,83,9,0.08)";for(let F=0;F<20;F++)s.fillRect(F*97%N,F*63%D,40,8);const I=m();if(I.type==="slide"){const F=I.size,H=Math.min(N,D)*.72,Z=(N-H)/2,it=(D-H)/2+20,G=H/F;s.fillStyle="rgba(120,53,15,0.25)",M(Z-8,it-8,H+16,H+16,16),s.fill();for(let Y=0;Y<a.length;Y++){const tt=a[Y];if(!tt)continue;const nt=Math.floor(Y/F),dt=Y%F,j=Z+dt*G+4,ot=it+nt*G+4;A(j,ot,G-8,G-8,eh[(tt-1)%eh.length]),s.fillStyle="#fff",s.font=`900 ${Math.floor(G*.35)}px Nunito,Segoe UI,sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(String(tt),j+(G-8)/2,ot+(G-8)/2)}s.fillStyle="#78350f",s.font="800 16px Nunito,sans-serif",s.textAlign="center",s.fillText("Tap a tile next to the empty slot",N/2,it+H+36)}else{const F=Math.min((N-48)/I.cols,(D-140)/I.rows),H=(N-F*I.cols)/2,Z=(D-F*I.rows)/2+10;s.fillStyle="#78350f",s.font="800 16px Nunito,sans-serif",s.textAlign="center",s.fillText(`Planks left: ${c}`,N/2,Z-18);for(let it=0;it<I.rows;it++)for(let G=0;G<I.cols;G++){const Y=H+G*F,tt=Z+it*F,nt=I.map[it][G],dt=`${G},${it}`;nt==="#"?(s.fillStyle="#44403c",M(Y+2,tt+2,F-4,F-4,8),s.fill()):(s.fillStyle="rgba(255,255,255,0.35)",M(Y+2,tt+2,F-4,F-4,8),s.fill()),(l.has(dt)||nt==="P")&&A(Y+6,tt+6,F-12,F-12,"#d97706"),nt==="S"&&(s.fillStyle="#16a34a",s.beginPath(),s.arc(Y+F/2,tt+F/2,F*.22,0,Math.PI*2),s.fill()),nt==="G"&&(s.fillStyle="#2563eb",s.beginPath(),s.arc(Y+F/2,tt+F/2,F*.22,0,Math.PI*2),s.fill())}}d&&requestAnimationFrame(b)}function L(k){return k.touches&&k.touches[0]?{x:k.touches[0].clientX,y:k.touches[0].clientY}:{x:k.clientX,y:k.clientY}}function O(k){if(e.querySelector(".skg-overlay"))return;k.preventDefault();const{x:N,y:D}=L(k),I=x(N,D);I!=null&&(m().type==="slide"?_(I):T(I.c,I.r))}n.addEventListener("pointerdown",O),window.addEventListener("keydown",z);function z(k){if(m().type!=="slide"||p)return;const N=m().size,D=y(),I=Math.floor(D/N),F=D%N;let H=null;k.key==="ArrowUp"&&I<N-1&&(H=D+N),k.key==="ArrowDown"&&I>0&&(H=D-N),k.key==="ArrowLeft"&&F<N-1&&(H=D+1),k.key==="ArrowRight"&&F>0&&(H=D-1),H!=null&&_(H)}function P(){d=!1,n.removeEventListener("pointerdown",O),window.removeEventListener("keydown",z),e.remove()}const U=await bs("puzzle-workshop");return u=Number(U.stars||0),g(0),f(),requestAnimationFrame(b),P}function Wy(i=3){const t=[];for(let e=0;e<80;e++){const n=e/80*Math.PI*2,s=18+Math.sin(n*2)*3.5;t.push(new B(Math.cos(n)*s,2+Math.sin(n*3)*1.2,Math.sin(n)*s))}return{curve:new Hh(t,!0,"catmullrom",.35),laps:i}}function Lo(i){const t=new ce,e=new at(new tn(.35,1.4,6),new zt({color:i,roughness:.35,metalness:.25}));e.rotation.x=Math.PI/2;const n=new at(new It(2.2,.08,.55),new zt({color:16317180,roughness:.2}));n.position.z=.1;const s=new at(new It(.7,.06,.3),new zt({color:i}));return s.position.z=.7,t.add(e,n,s),t}async function $y({container:i,onExitToHome:t}){const e=$s(i,"sr-root"),n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=qs(e),o=new sl({canvas:n,antialias:!0});o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setSize(window.innerWidth,window.innerHeight),o.outputColorSpace=_e;const r=new Zo;r.background=new Dt("#7dd3fc"),r.fog=new ol("#bae6fd",40,110);const a=new qe(60,window.innerWidth/window.innerHeight,.1,200);r.add(new tr(16777215,8956620,1));const l=new rs(16774358,1.15);l.position.set(20,30,10),r.add(l);for(let Y=0;Y<14;Y++){const tt=new at(new Ii(2+Math.random()*2.5,10,8),new zt({color:16777215,flatShading:!0}));if(tt.scale.y=.35,tt.position.set((Math.random()-.5)*70,-2+Math.random()*4,(Math.random()-.5)*70),r.add(tt),Math.random()>.4){const nt=new at(new tn(.5,1.4,6),new zt({color:2278750}));nt.position.copy(tt.position),nt.position.y+=1.2,r.add(nt)}}const c=Wy(3),h=new Wo(c.curve,200,1.1,8,!0),u=new at(h,new zt({color:16020150,roughness:.3,metalness:.1}));r.add(u);const d=new at(new Wo(c.curve,200,1.25,8,!0),new zt({color:16498468,wireframe:!0,transparent:!0,opacity:.35}));r.add(d);const p=[];for(let Y=0;Y<8;Y++){const tt=Y/8,nt=c.curve.getPointAt(tt),dt=c.curve.getTangentAt(tt),j=new at(new $n(1.6,.08,8,24),new zt({color:3718648,emissive:165063,emissiveIntensity:.4}));j.position.copy(nt),j.lookAt(nt.clone().add(dt)),r.add(j),p.push({t:tt,hit:!1})}const m=Lo(959977);r.add(m);const v=[{mesh:Lo(15680580),t:.08,speed:.045},{mesh:Lo(2278750),t:.15,speed:.042},{mesh:Lo(11032055),t:.22,speed:.04}];for(const Y of v)r.add(Y.mesh);let g=0,f=0,y=1,_=!0,x=!1,T=!1,S=4,w=Object.create(null),A=0,M=0,b=0,L=0;const O=document.createElement("div");O.style.cssText="position:fixed;bottom:20px;left:0;right:0;display:flex;justify-content:space-between;padding:0 18px;z-index:30;pointer-events:none;",O.innerHTML=`
    <div style="display:flex;gap:10px;pointer-events:auto;">
      <button class="skg-btn skg-btn-ghost" data-k="left">◀</button>
      <button class="skg-btn skg-btn-ghost" data-k="right">▶</button>
    </div>
    <button class="skg-btn skg-btn-primary" data-k="accel" style="pointer-events:auto;min-width:110px;">🚀 Boost</button>
  `,e.appendChild(O);const z={left:!1,right:!1,accel:!1};O.querySelectorAll("[data-k]").forEach(Y=>{const tt=Y.dataset.k,nt=j=>{j.preventDefault(),z[tt]=!0},dt=j=>{j.preventDefault(),z[tt]=!1};Y.addEventListener("pointerdown",nt),Y.addEventListener("pointerup",dt),Y.addEventListener("pointerleave",dt)});function P(){Xs(s,{title:`☁️ Sky Rally · Lap ${y}/${c.laps}`,scoreText:x?`P${S} · ${b.toFixed(1)}s · Best ${M?M.toFixed(1)+"s":"—"}`:`Best ${M?M.toFixed(1)+"s":"—"}`,onHome:()=>{it(),t()},onMenu:U})}function U(){x=!1,an(e,{title:"Sky Rally",bodyHtml:"<p>Soar the pink cloud track in your glider! Boost with Shift / Boost button, steer with arrows or on-screen pads. Beat the friendly AI around 3 laps.</p>",buttons:[{label:"Start Race",className:"skg-btn-sky",onClick:()=>k()},{label:"Game Center",className:"skg-btn-ghost",onClick:()=>{it(),t()}}]})}function k(){g=0,f=0,y=1,b=0,T=!1,L=0;for(const Y of p)Y.hit=!1;v[0].t=.08,v[1].t=.15,v[2].t=.22,x=!0,Ni(e),ln(e,"Go!"),P()}function N(Y,tt,nt=0){const dt=(tt%1+1)%1,j=c.curve.getPointAt(dt),ot=c.curve.getTangentAt(dt).normalize();Y.position.copy(j),Y.position.y+=.6;const yt=j.clone().add(ot);Y.lookAt(yt),Y.rotateY(nt)}function D(){a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),o.setSize(window.innerWidth,window.innerHeight)}function I(Y){w[Y.key]=!0}function F(Y){w[Y.key]=!1}window.addEventListener("resize",D),window.addEventListener("keydown",I),window.addEventListener("keyup",F);let H=performance.now();function Z(Y){if(!_)return;const tt=Math.min(.05,(Y-H)/1e3);if(H=Y,x&&!T){b+=tt;let ot=0;(w.ArrowUp||w.w||w.W||w.Shift||z.accel)&&(ot=1),(w.ArrowDown||w.s||w.S)&&(ot=-.4),f+=(ot*.09-f*.35)*tt*60*.016,f=Math.max(.01,Math.min(.085,f));let yt=0;(w.ArrowLeft||w.a||w.A||z.left)&&(yt-=1),(w.ArrowRight||w.d||w.D||z.right)&&(yt+=1),A+=(yt-A)*.15,g+=f*tt*(1-Math.abs(A)*.15);const ut=p[L].t,At=g%1;(g-f*tt)%1<=ut&&At>=ut&&(L=(L+1)%p.length,L===0&&(y++,ln(e,`Lap ${Math.min(y,c.laps)}!`),y>c.laps&&(T=!0,x=!1,S=1+v.filter(Gt=>Gt.t>g).length,(!M||b<M)&&(M=b,Vn("sky-rally",{best:M})),an(e,{title:S===1?"You Win the Sky!":`Finished P${S}`,bodyHtml:`<p>Time ${b.toFixed(2)}s · Best ${M.toFixed(2)}s</p>`,buttons:[{label:"Race Again",className:"skg-btn-sky",onClick:k},{label:"Menu",className:"skg-btn-ghost",onClick:U}]}))),P());for(const Gt of v)Gt.t+=Gt.speed*tt*(.9+Math.sin(Y*.001+Gt.t)*.08),N(Gt.mesh,Gt.t,0);S=1+v.filter(Gt=>Gt.t%c.laps>g).length,S=1+v.filter(Gt=>Gt.t>g).length,P()}N(m,g,-A*.45);const nt=(g%1+1)%1,dt=c.curve.getPointAt(nt),j=c.curve.getTangentAt(nt);a.position.lerp(dt.clone().add(new B(0,3.2,0)).add(j.clone().multiplyScalar(-6)),.12),a.lookAt(m.position),o.render(r,a),requestAnimationFrame(Z)}function it(){_=!1,window.removeEventListener("resize",D),window.removeEventListener("keydown",I),window.removeEventListener("keyup",F),o.dispose(),e.remove()}const G=await bs("sky-rally");return M=Number(G.best||0),P(),U(),requestAnimationFrame(Z),it}const nh=["↑","→","↓","←"],ih=[[0,-1],[1,0],[0,1],[-1,0]],Ds=[{id:1,name:"Straight Shot",cols:5,rows:5,map:["S....",".....",".....",".....","....G"],maxCmds:8},{id:2,name:"Corner Turn",cols:5,rows:5,map:["S....",".###.",".....",".###.","....G"],maxCmds:10},{id:3,name:"Star Collect",cols:6,rows:5,map:["S.*...",".#.#.#","..*...",".#.#.#","....*G"],maxCmds:16,needStars:3},{id:4,name:"Zigzag Bot",cols:6,rows:6,map:["S.....",".####.","....#.",".#....",".####.","....*G"],maxCmds:18,needStars:1},{id:5,name:"Circuit Maze",cols:7,rows:6,map:["S..#..*","##.#.#.","...#.#.",".###.#.",".*.....","#####.G"],maxCmds:22,needStars:2}];async function qy({container:i,onExitToHome:t}){const e=$s(i,"ll-root");e.style.background="linear-gradient(165deg,#fdf2f8,#fce7f3 50%,#fbcfe8)";const n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=n.getContext("2d"),o=document.createElement("div");o.style.cssText="position:fixed;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:25;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:96vw;pointer-events:auto;",e.appendChild(o);const r=qs(e);let a=0,l=[],c=!0,h=!1,u={c:0,r:0,dir:1},d=0,p=0,m=new Set;const v=()=>Ds[a];function g(P){const U=v();for(let k=0;k<U.rows;k++)for(let N=0;N<U.cols;N++)if(U.map[k][N]===P)return{c:N,r:k};return{c:0,r:0}}function f(){const P=g("S");u={c:P.c,r:P.r,dir:1},d=0,m=new Set;const U=v();for(let k=0;k<U.rows;k++)for(let N=0;N<U.cols;N++)U.map[k][N]==="*"&&m.add(`${N},${k}`);m.size}function y(){Xs(r,{title:`🧪 ${v().name}`,scoreText:`Stars ${d}/${v().needStars||0} · Score ${p}`,onHome:()=>{O(),t()},onMenu:T}),nr(r,`Cmds ${l.length}/${v().maxCmds} · Score ${p}`)}function _(){o.innerHTML="";for(let N=0;N<4;N++){const D=document.createElement("button");D.className="skg-btn skg-btn-primary",D.textContent=nh[N],D.style.minWidth="52px",D.onclick=()=>{if(!h){if(l.length>=v().maxCmds){ln(e,"Command tray full!");return}l.push(N),y()}},o.appendChild(D)}const P=document.createElement("button");P.className="skg-btn skg-btn-ghost",P.textContent="Undo",P.onclick=()=>{h||(l.pop(),f(),y())};const U=document.createElement("button");U.className="skg-btn skg-btn-ghost",U.textContent="Clear",U.onclick=()=>{h||(l=[],f(),y())};const k=document.createElement("button");k.className="skg-btn skg-btn-amber",k.textContent="▶ Run",k.onclick=()=>w(),o.append(P,U,k)}function x(P){a=Math.max(0,Math.min(Ds.length-1,P)),l=[],h=!1,f(),Ni(e),_(),y()}function T(){const P=Ds.map((U,k)=>`<button class="skg-level-card ${k===a?"active":""}" data-lv="${k}">${U.id}. ${U.name}</button>`).join("");an(e,{title:"Logic Lab",bodyHtml:`<p>Build a command path for your lab robot. Collect stars and reach the blue goal!</p><div class="skg-level-grid">${P}</div>`,buttons:[{label:"Continue",className:"skg-btn-primary",onClick:()=>{}},{label:"Game Center",className:"skg-btn-ghost",onClick:()=>{O(),t()}}]}),e.querySelectorAll("[data-lv]").forEach(U=>{U.addEventListener("click",()=>x(Number(U.dataset.lv)))})}function S(P,U){const k=v();return P<0||U<0||P>=k.cols||U>=k.rows?!0:k.map[U][P]==="#"}async function w(){if(h||!l.length)return;h=!0,f();for(const N of l){u.dir=N;const[D,I]=ih[N],F=u.c+D,H=u.r+I;if(!S(F,H)){u.c=F,u.r=H;const Z=`${F},${H}`;m.has(Z)&&(m.delete(Z),d++)}if(y(),await A(280),!c)return}h=!1;const U=v().needStars||0,k=g("G");if(u.c===k.c&&u.r===k.r&&d>=U){const N=Math.max(5,20-l.length);p+=N,Vn("logic-lab",{score:p}),an(e,{title:"Circuit Complete!",bodyHtml:`<p>Robot arrived with ${d} star(s). +${N} points!</p>`,buttons:[{label:a<Ds.length-1?"Next Lab":"Replay",className:"skg-btn-primary",onClick:()=>x(a<Ds.length-1?a+1:0)},{label:"Levels",className:"skg-btn-ghost",onClick:T}]})}else ln(e,"Not quite — tweak the program and try again!"),f(),y()}function A(P){return new Promise(U=>setTimeout(U,P))}function M(){const P=Math.min(window.devicePixelRatio||1,2),U=window.innerWidth,k=window.innerHeight;(n.width!==U*P||n.height!==k*P)&&(n.width=U*P,n.height=k*P,n.style.width=`${U}px`,n.style.height=`${k}px`),s.setTransform(P,0,0,P,0,0),s.clearRect(0,0,U,k);const N=v(),D=Math.min((U-40)/N.cols,(k-180)/N.rows),I=(U-D*N.cols)/2,F=(k-D*N.rows)/2-30;for(let Y=0;Y<N.rows;Y++)for(let tt=0;tt<N.cols;tt++){const nt=I+tt*D,dt=F+Y*D,j=N.map[Y][tt];s.fillStyle=j==="#"?"#831843":"rgba(255,255,255,0.7)",b(nt+3,dt+3,D-6,D-6,10),s.fill(),j==="S"&&(s.fillStyle="#16a34a",s.fillRect(nt+D*.3,dt+D*.3,D*.4,D*.4)),j==="G"&&(s.fillStyle="#2563eb",s.beginPath(),s.arc(nt+D/2,dt+D/2,D*.22,0,Math.PI*2),s.fill()),m.has(`${tt},${Y}`)&&(s.fillStyle="#fbbf24",L(nt+D/2,dt+D/2,D*.18))}const H=I+u.c*D+D/2,Z=F+u.r*D+D/2;s.fillStyle="#ec4899",s.beginPath(),s.arc(H,Z,D*.28,0,Math.PI*2),s.fill(),s.fillStyle="#fff";const[it,G]=ih[u.dir];s.beginPath(),s.arc(H+it*D*.12,Z+G*D*.12,D*.08,0,Math.PI*2),s.fill(),s.fillStyle="#9d174d",s.font="800 15px Nunito,sans-serif",s.textAlign="center",s.fillText(l.length?l.map(Y=>nh[Y]).join("  "):"Add commands below",U/2,F+N.rows*D+28),c&&requestAnimationFrame(M)}function b(P,U,k,N,D){s.beginPath(),s.moveTo(P+D,U),s.arcTo(P+k,U,P+k,U+N,D),s.arcTo(P+k,U+N,P,U+N,D),s.arcTo(P,U+N,P,U,D),s.arcTo(P,U,P+k,U,D),s.closePath()}function L(P,U,k){s.beginPath();for(let N=0;N<5;N++){const D=-Math.PI/2+N*2*Math.PI/5,I=D+Math.PI/5;s.lineTo(P+Math.cos(D)*k,U+Math.sin(D)*k),s.lineTo(P+Math.cos(I)*k*.45,U+Math.sin(I)*k*.45)}s.closePath(),s.fill()}function O(){c=!1,e.remove()}const z=await bs("logic-lab");return p=Number(z.score||0),x(0),T(),requestAnimationFrame(M),O}const Me={WATER:0,SAND:1,GRASS:2,TREE:3,ROCK:4,DOCK:5};function sh(i=1){const n=[],s=id(i);for(let o=0;o<20;o++){const r=[];for(let a=0;a<28;a++){const l=a-14,c=o-20/2,h=Math.sqrt(l*l*.7+c*c)+(s()-.5)*1.8;h>9.5?r.push(Me.WATER):h>8?r.push(Me.SAND):s()>.88?r.push(Me.TREE):s()>.95?r.push(Me.ROCK):r.push(Me.GRASS)}n.push(r)}return n[16][Math.floor(28/2)]=Me.DOCK,n[17][Math.floor(28/2)]=Me.DOCK,n[18][Math.floor(28/2)]=Me.SAND,{w:28,h:20,map:n}}function id(i){return function(){let t=i+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}async function Xy({container:i,onExitToHome:t}){const e=$s(i,"ia-root");e.style.background="#0e7490";const n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=n.getContext("2d"),o=qs(e);let r=sh(7),a={x:r.w/2,y:r.h-3.5,facing:0},l=[],c=[],h={shells:0,maps:0},u=0,d=Object.create(null),p=!0,m=!1,v={x:0,y:0},g="Explore the island! Collect 8 shells & 3 map pieces.";function f(){l=[],c=[];const I=id(42);for(;l.length<10;){const F=2+Math.floor(I()*(r.w-4)),H=2+Math.floor(I()*(r.h-5)),Z=r.map[H][F];(Z===Me.SAND||Z===Me.GRASS)&&l.push({x:F+.5,y:H+.5,got:!1})}for(;c.length<3;){const F=3+Math.floor(I()*(r.w-6)),H=2+Math.floor(I()*(r.h-6));r.map[H][F]===Me.GRASS&&c.push({x:F+.5,y:H+.5,got:!1})}}function y(){Xs(o,{title:"🏝️ Island Adventure",scoreText:`🐚 ${h.shells}/8 · 🗺️ ${h.maps}/3 · ${u}`,onHome:()=>{N(),t()},onMenu:_}),nr(o,`🐚 ${h.shells} · 🗺️ ${h.maps} · Score ${u}`)}function _(){an(e,{title:"Island Adventure",bodyHtml:`<p>${g}</p><p>Move with WASD / arrows or on-screen stick. Gather seashells and map pieces, then build a raft at the dock.</p>`,buttons:[{label:"Sail On",className:"skg-btn-primary",onClick:()=>{}},{label:"Restart Island",className:"skg-btn-ghost",onClick:()=>x()},{label:"Game Center",className:"skg-btn-ghost",onClick:()=>{N(),t()}}]})}function x(){r=sh(7+Math.floor(Math.random()*20)),a={x:r.w/2,y:r.h-3.5,facing:0},h={shells:0,maps:0},m=!1,g="Explore the island! Collect 8 shells & 3 map pieces.",f(),Ni(e),y()}function T(I,F){const H=Math.floor(I),Z=Math.floor(F);if(H<0||Z<0||H>=r.w||Z>=r.h)return!1;const it=r.map[Z][H];return it===Me.WATER?m:it!==Me.TREE&&it!==Me.ROCK}function S(){var H;const I=Math.floor(a.x),F=Math.floor(a.y);if(((H=r.map[F])==null?void 0:H[I])!==Me.DOCK){ln(e,"Visit the wooden dock to build your raft.");return}if(h.shells<8||h.maps<3){ln(e,"Need 8 shells and 3 map pieces first!");return}m=!0,u+=100,Vn("island-adventure",{score:u}),g="Raft ready! Sail the shallow waters around the cove.",an(e,{title:"Raft Built!",bodyHtml:"<p>You crafted a driftwood raft. Explore the shoreline waters and enjoy your island!</p>",buttons:[{label:"Keep Exploring",className:"skg-btn-primary",onClick:()=>{}},{label:"New Island",className:"skg-btn-ghost",onClick:()=>x()}]}),y()}const w=document.createElement("div");w.style.cssText="position:fixed;left:24px;bottom:24px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,0.2);border:2px solid rgba(255,255,255,0.35);z-index:30;touch-action:none;";const A=document.createElement("div");A.style.cssText="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.7);",w.appendChild(A),e.appendChild(w);let M={x:0,y:0};const b=document.createElement("button");b.className="skg-btn skg-btn-amber",b.textContent="Build Raft",b.style.cssText="position:fixed;right:18px;bottom:24px;z-index:30;",b.onclick=S,e.appendChild(b);function L(I){const F=w.getBoundingClientRect(),H=F.left+F.width/2,Z=F.top+F.height/2,it=(I.touches?I.touches[0].clientX:I.clientX)-H,G=(I.touches?I.touches[0].clientY:I.clientY)-Z,Y=Math.hypot(it,G)||1,tt=32,nt=it/Y*Math.min(Y,tt),dt=G/Y*Math.min(Y,tt);M={x:nt/tt,y:dt/tt},A.style.left=`${35+nt}px`,A.style.top=`${35+dt}px`}w.addEventListener("pointerdown",I=>{w.setPointerCapture(I.pointerId),L(I)}),w.addEventListener("pointermove",I=>{(I.buttons||I.pressure)&&L(I)}),w.addEventListener("pointerup",()=>{M={x:0,y:0},A.style.left="35px",A.style.top="35px"});function O(I){let F=0,H=0;(d.ArrowLeft||d.a||d.A)&&(F-=1),(d.ArrowRight||d.d||d.D)&&(F+=1),(d.ArrowUp||d.w||d.W)&&(H-=1),(d.ArrowDown||d.s||d.S)&&(H+=1),F+=M.x,H+=M.y;const Z=Math.hypot(F,H);Z>1&&(F/=Z,H/=Z);const it=3.2*I,G=a.x+F*it,Y=a.y+H*it;T(G,a.y)&&(a.x=G),T(a.x,Y)&&(a.y=Y),(F||H)&&(a.facing=Math.atan2(H,F));for(const tt of l)!tt.got&&Math.hypot(a.x-tt.x,a.y-tt.y)<.55&&(tt.got=!0,h.shells++,u+=10,Vn("island-adventure",{score:u}),ln(e,"Seashell!"),y());for(const tt of c)!tt.got&&Math.hypot(a.x-tt.x,a.y-tt.y)<.55&&(tt.got=!0,h.maps++,u+=30,Vn("island-adventure",{score:u}),ln(e,"Map piece found!"),y());v.x+=(a.x-v.x)*.12,v.y+=(a.y-v.y)*.12}let z=performance.now();function P(I){const F=Math.min(.05,(I-z)/1e3);z=I,e.querySelector(".skg-overlay")||O(F);const H=Math.min(window.devicePixelRatio||1,2),Z=window.innerWidth,it=window.innerHeight;(n.width!==Z*H||n.height!==it*H)&&(n.width=Z*H,n.height=it*H,n.style.width=`${Z}px`,n.style.height=`${it}px`),s.setTransform(H,0,0,H,0,0),s.fillStyle="#0284c7",s.fillRect(0,0,Z,it);const G=Math.min(Z,it)/12,Y=Z/2-v.x*G,tt=it/2-v.y*G;for(let j=0;j<r.h;j++)for(let ot=0;ot<r.w;ot++){const yt=r.map[j][ot],ut=Y+ot*G,At=tt+j*G;yt===Me.WATER?s.fillStyle=m?"#38bdf8":"#0369a1":yt===Me.SAND?s.fillStyle="#fde68a":yt===Me.GRASS?s.fillStyle="#4ade80":yt===Me.TREE?s.fillStyle="#15803d":yt===Me.ROCK?s.fillStyle="#78716c":yt===Me.DOCK&&(s.fillStyle="#a16207"),s.fillRect(ut,At,G+1,G+1),yt===Me.TREE&&(s.fillStyle="#166534",s.beginPath(),s.arc(ut+G/2,At+G/2,G*.28,0,Math.PI*2),s.fill())}for(const j of l)j.got||(s.fillStyle="#fb7185",s.beginPath(),s.arc(Y+j.x*G,tt+j.y*G,G*.18,0,Math.PI*2),s.fill());for(const j of c)j.got||(s.fillStyle="#fef3c7",s.fillRect(Y+j.x*G-G*.15,tt+j.y*G-G*.2,G*.3,G*.4),s.strokeStyle="#b45309",s.strokeRect(Y+j.x*G-G*.15,tt+j.y*G-G*.2,G*.3,G*.4));const nt=Y+a.x*G,dt=tt+a.y*G;s.fillStyle="#0f766e",s.beginPath(),s.arc(nt,dt,G*.28,0,Math.PI*2),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(nt+Math.cos(a.facing)*G*.12,dt+Math.sin(a.facing)*G*.12,G*.08,0,Math.PI*2),s.fill(),s.fillStyle="rgba(15,23,42,0.65)",s.fillRect(Z/2-180,64,360,36),s.fillStyle="#fff",s.font="700 13px Nunito,sans-serif",s.textAlign="center",s.fillText(g,Z/2,88),p&&requestAnimationFrame(P)}function U(I){d[I.key]=!0,(I.key==="e"||I.key==="E")&&S()}function k(I){d[I.key]=!1}window.addEventListener("keydown",U),window.addEventListener("keyup",k);function N(){p=!1,window.removeEventListener("keydown",U),window.removeEventListener("keyup",k),e.remove()}const D=await bs("island-adventure");return u=Number(D.score||0),f(),y(),_(),requestAnimationFrame(P),N}async function Yy({container:i,onExitToHome:t}){const e=$s(i,"msa-root");e.style.background="linear-gradient(160deg,#fef2f2,#fecaca 45%,#86efac)";const n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=n.getContext("2d"),o=qs(e);let r="soccer",a=!0,l=0,c=0,h={x:.5,y:.7,vx:0,vy:0},u={x:.5,y:.82},d={x:.5,y:.18},p={you:0,ai:0},m=0,v=.5,g=0,f=!1,y=null,_=[],x=8;function T(){const j=r==="soccer"?`⚽ ${p.you}–${p.ai} · Score ${l}`:`🏹 Arrows ${x} · Score ${l}`;Xs(o,{title:r==="soccer"?"⚽ Tabletop Soccer":"🏹 Target Archery",scoreText:j,onHome:()=>{nt(),t()},onMenu:S}),nr(o,j)}function S(){an(e,{title:"Mini Sports Arena",bodyHtml:"<p>Cheerful backyard sports! Drag/aim with touch or mouse. First to 3 goals wins soccer; hit the bullseyes in archery.</p>",buttons:[{label:"Play Soccer",className:"skg-btn-primary",onClick:()=>w()},{label:"Play Archery",className:"skg-btn-amber",onClick:()=>A()},{label:"Game Center",className:"skg-btn-ghost",onClick:()=>{nt(),t()}}]})}function w(){r="soccer",p={you:0,ai:0},M(!0),Ni(e),T()}function A(){r="archery",x=8,y=null,f=!1,g=0,_=[{x:.25,y:.28,r:.06,hit:!1},{x:.5,y:.22,r:.07,hit:!1},{x:.75,y:.3,r:.055,hit:!1},{x:.4,y:.42,r:.045,hit:!1},{x:.65,y:.4,r:.05,hit:!1}],Ni(e),T()}function M(j){h={x:.5,y:j?.55:.45,vx:0,vy:0},u.x=.5,d.x=.5,m=40}function b(j){l+=j,l>c&&(c=l),Vn("mini-sports-arena",{score:l,best:c})}function L(){if(m>0&&m--,d.x+=(h.x-d.x)*.04,d.x=Math.max(.12,Math.min(.88,d.x)),h.x+=h.vx,h.y+=h.vy,h.vx*=.985,h.vy*=.985,(h.x<.04||h.x>.96)&&(h.vx*=-1),h.x=Math.max(.04,Math.min(.96,h.x)),h.y<.08){if(h.x>.38&&h.x<.62&&m<=0){p.you++,b(25),ln(e,"Goal!"),T(),p.you>=3?z(!0):M(!1);return}h.vy*=-1,h.y=.08}if(h.y>.92){if(h.x>.38&&h.x<.62&&m<=0){p.ai++,ln(e,"AI scores!"),T(),p.ai>=3?z(!1):M(!0);return}h.vy*=-1,h.y=.92}O(u,.9),O(d,-.7)}function O(j,ot){const yt=h.x-j.x,ut=h.y-j.y,At=Math.hypot(yt,ut);At<.07&&At>0&&(h.vx+=yt/At*.025*Math.abs(ot),h.vy+=ut/At*.03*ot)}function z(j){an(e,{title:j?"You Win!":"Nice Try!",bodyHtml:`<p>Final score ${p.you}–${p.ai}. Total points: ${l}</p>`,buttons:[{label:"Rematch",className:"skg-btn-primary",onClick:w},{label:"Sports Menu",className:"skg-btn-ghost",onClick:S}]})}function P(){if(f&&(g=Math.min(1,g+.018)),!!y){y.x+=y.vx,y.y+=y.vy,y.vy+=35e-5;for(const j of _)if(!j.hit&&Math.hypot(y.x-j.x,y.y-j.y)<j.r){j.hit=!0;const ot=Math.round(40/(j.r*40));b(ot),ln(e,`Hit! +${ot}`),y=null,T(),U();return}(y.y>1.05||y.x<-.1||y.x>1.1)&&(y=null,U())}}function U(){if(_.every(j=>j.hit)){b(50),an(e,{title:"Bullseye Master!",bodyHtml:`<p>All targets cleared. Score ${l}</p>`,buttons:[{label:"Again",className:"skg-btn-amber",onClick:A},{label:"Menu",className:"skg-btn-ghost",onClick:S}]});return}x<=0&&!y&&an(e,{title:"Round Over",bodyHtml:`<p>Hits: ${_.filter(j=>j.hit).length}/${_.length}</p>`,buttons:[{label:"Retry",className:"skg-btn-amber",onClick:A},{label:"Menu",className:"skg-btn-ghost",onClick:S}]})}function k(){if(r!=="archery"||y||x<=0||e.querySelector(".skg-overlay"))return;x--;const j=-1.1+v*.9,ot=.012+g*.028;y={x:.5,y:.88,vx:Math.cos(j)*ot*(v<.5?-1:1)*Math.abs(v-.5)*2.2,vy:-ot},y.vx=(v-.5)*ot*2.4,y.vy=-ot,f=!1,g=0,T()}function N(){r==="soccer"&&!e.querySelector(".skg-overlay")&&L(),r==="archery"&&!e.querySelector(".skg-overlay")&&P();const j=Math.min(window.devicePixelRatio||1,2),ot=window.innerWidth,yt=window.innerHeight;(n.width!==ot*j||n.height!==yt*j)&&(n.width=ot*j,n.height=yt*j,n.style.width=`${ot}px`,n.style.height=`${yt}px`),s.setTransform(j,0,0,j,0,0),s.clearRect(0,0,ot,yt),r==="soccer"?D(ot,yt):I(ot,yt),a&&requestAnimationFrame(N)}function D(j,ot){const ut=j-48,At=ot-48-40,V=24,Gt=54;s.fillStyle="#15803d",H(V,Gt,ut,At,18),s.fill(),s.strokeStyle="rgba(255,255,255,0.7)",s.lineWidth=3,s.stroke(),s.beginPath(),s.moveTo(V,Gt+At/2),s.lineTo(V+ut,Gt+At/2),s.stroke(),s.beginPath(),s.arc(V+ut/2,Gt+At/2,Math.min(ut,At)*.12,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(255,255,255,0.35)",s.fillRect(V+ut*.38,Gt-4,ut*.24,10),s.fillRect(V+ut*.38,Gt+At-6,ut*.24,10),F(V+u.x*ut,Gt+u.y*At,16,"#2563eb"),F(V+d.x*ut,Gt+d.y*At,16,"#dc2626"),F(V+h.x*ut,Gt+h.y*At,11,"#f8fafc"),s.fillStyle="#fff",s.font="900 18px Nunito,sans-serif",s.textAlign="center",s.fillText(`${p.you}  –  ${p.ai}`,j/2,Gt-10)}function I(j,ot){s.fillStyle="#86efac",s.fillRect(0,ot*.75,j,ot*.25);for(const At of _){if(At.hit)continue;const V=At.x*j,Gt=At.y*ot,Ht=At.r*Math.min(j,ot),Vt=["#ef4444","#fff","#ef4444","#fbbf24"];for(let ft=0;ft<4;ft++)s.fillStyle=Vt[ft],s.beginPath(),s.arc(V,Gt,Ht*(1-ft*.22),0,Math.PI*2),s.fill()}const yt=j*.5,ut=ot*.88;s.strokeStyle="#78350f",s.lineWidth=4,s.beginPath(),s.arc(yt,ut,40,-2.2,-.9),s.stroke(),f&&(s.strokeStyle="#dc2626",s.beginPath(),s.moveTo(yt,ut),s.lineTo(yt+(v-.5)*120,ut-40-g*80),s.stroke()),y&&(s.strokeStyle="#1e293b",s.lineWidth=3,s.beginPath(),s.moveTo(y.x*j,y.y*ot),s.lineTo(y.x*j-y.vx*400,y.y*ot-y.vy*400),s.stroke()),s.fillStyle="#7f1d1d",s.font="800 14px Nunito,sans-serif",s.textAlign="center",s.fillText("Hold to charge, release to fire · move left/right to aim",j/2,ot-18)}function F(j,ot,yt,ut){s.fillStyle=ut,s.beginPath(),s.arc(j,ot,yt,0,Math.PI*2),s.fill()}function H(j,ot,yt,ut,At){s.beginPath(),s.moveTo(j+At,ot),s.arcTo(j+yt,ot,j+yt,ot+ut,At),s.arcTo(j+yt,ot+ut,j,ot+ut,At),s.arcTo(j,ot+ut,j,ot,At),s.arcTo(j,ot,j+yt,ot,At),s.closePath()}function Z(j){return(j.touches?j.touches[0].clientX:j.clientX)/window.innerWidth}function it(j){const ot=Z(j);r==="soccer"?u.x=Math.max(.1,Math.min(.9,ot)):v=Math.max(.05,Math.min(.95,ot))}function G(j){if(it(j),r==="soccer"){const ot=h.x-u.x,yt=h.y-u.y;Math.hypot(ot,yt)<.12?(h.vx+=ot*.15,h.vy-=.04):(h.vy-=.01,h.vx+=(Y(j)-.5)*.02)}else f=!0,g=.15}function Y(j){return Z(j)}function tt(){r==="archery"&&f&&k(),f=!1}window.addEventListener("pointermove",it),n.addEventListener("pointerdown",G),window.addEventListener("pointerup",tt);function nt(){a=!1,window.removeEventListener("pointermove",it),n.removeEventListener("pointerdown",G),window.removeEventListener("pointerup",tt),e.remove()}const dt=await bs("mini-sports-arena");return l=Number(dt.score||0),c=Number(dt.best||0),S(),requestAnimationFrame(N),nt}const Ot=48,Mi=16,wi=10;function sd(i,t){return i.x<t.x+t.w&&i.x+i.w>t.x&&i.y<t.y+t.h&&i.y+i.h>t.y}function ts(i,t,e,n){if(e<0||e>=i.length||t<0||t>=i[0].length)return!0;const s=i[e][t];return s==="#"||s==="="||s==="L"||s==="G"&&!n.has(`${t},${e}`)}function Ga(i,t,e,n=1/60){const s=i.w,o=i.h;i.x+=i.vx*n;{const l=Math.floor((i.y-o+1)/Ot),c=Math.floor((i.y-1)/Ot),h=Math.floor(i.x/Ot),u=Math.floor((i.x+s-1)/Ot);for(let d=l;d<=c;d++)for(let p=h;p<=u;p++){if(!ts(t,p,d,e))continue;const m=p*Ot,v=m+Ot;i.vx>0?i.x=m-s:i.vx<0&&(i.x=v),i.vx=0}}i.y+=i.vy*n,i.onGround=!1,i.canHang=!1;const r=Math.floor(i.x/Ot),a=Math.floor((i.x+s-1)/Ot);if(i.vy<0){const l=Math.floor((i.y-o)/Ot);for(let c=r;c<=a;c++)if(ts(t,c,l,e)){i.y=(l+1)*Ot+o,i.vy=0;break}}else{const l=Math.floor(i.y/Ot);for(let c=r;c<=a;c++)if(ts(t,c,l,e)){i.y=l*Ot,i.vy=0,i.onGround=!0;break}}if(!i.onGround&&i.vy>=0){const l=Math.floor((i.y+2)/Ot);for(let c=r;c<=a;c++)if(ts(t,c,l,e)){i.y=l*Ot,i.vy=0,i.onGround=!0;break}}if(!i.onGround&&i.vy>=0){const c=(i.facing>=0?1:-1)>0?i.x+s+2:i.x-2,h=i.y-o+10,u=Math.floor(c/Ot),d=Math.floor(h/Ot),p=!ts(t,u,d-1,e);ts(t,u,d,e)&&p&&(i.canHang=!0,i.hangTile={x:u,y:d})}}class Ky{constructor(){this.keys=Object.create(null),this.touch={left:!1,right:!1,up:!1,down:!1,jump:!1,sword:!1},this._prevJump=!1,this._jumpPressed=!1,this._onKeyDown=t=>{this.keys[t.code]=!0,this.keys[t.key]=!0,(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)||["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key))&&t.preventDefault()},this._onKeyUp=t=>{this.keys[t.code]=!1,this.keys[t.key]=!1},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}endFrame(){this._prevJump=this.jumpHeld}bindTouch(t){const e=(n,s)=>{this.touch[n]=s};t.querySelectorAll("[data-dir]").forEach(n=>{const s=n.dataset.dir,o=a=>{a.preventDefault(),e(s,!0)},r=a=>{a.preventDefault(),e(s,!1)};n.addEventListener("pointerdown",o),n.addEventListener("pointerup",r),n.addEventListener("pointerleave",r),n.addEventListener("pointercancel",r)}),t.querySelectorAll("[data-act]").forEach(n=>{const s=n.dataset.act,o=a=>{a.preventDefault(),e(s,!0)},r=a=>{a.preventDefault(),e(s,!1)};n.addEventListener("pointerdown",o),n.addEventListener("pointerup",r),n.addEventListener("pointerleave",r),n.addEventListener("pointercancel",r)})}get left(){return!!(this.keys.ArrowLeft||this.keys.KeyA||this.keys.a||this.keys.A||this.touch.left)}get right(){return!!(this.keys.ArrowRight||this.keys.KeyD||this.keys.d||this.keys.D||this.touch.right)}get up(){return!!(this.keys.ArrowUp||this.keys.KeyW||this.keys.w||this.keys.W||this.touch.up)}get down(){return!!(this.keys.ArrowDown||this.keys.KeyS||this.keys.s||this.keys.S||this.touch.down)}get jumpHeld(){return!!(this.keys.Space||this.keys[" "]||this.keys.KeyZ||this.keys.z||this.keys.Z||this.touch.jump||this.up)}get jump(){return this.jumpHeld}get jumpPressed(){return this.jumpHeld&&!this._prevJump}get sword(){return!!(this.keys.KeyX||this.keys.ControlLeft||this.keys.ControlRight||this.touch.sword)}get careful(){return!!(this.keys.ShiftLeft||this.keys.ShiftRight)}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp)}}class jy{constructor(t,e){this.spawnX=t,this.spawnY=e,this.x=t,this.y=e,this.w=18,this.h=42,this.vx=0,this.vy=0,this.facing=1,this.onGround=!1,this.canHang=!1,this.hanging=!1,this.hangTile=null,this.anim="idle",this.frame=0,this.hp=5,this.maxHp=5,this.invuln=0,this.fighting=!1,this.strikeTimer=0,this.dead=!1,this.fallStartY=e,this.coyote=0,this.jumpBuffer=0}respawn(){this.x=this.spawnX,this.y=this.spawnY,this.vx=0,this.vy=0,this.hanging=!1,this.fighting=!1,this.dead=!1,this.anim="idle",this.invuln=1.4,this.coyote=0,this.jumpBuffer=0}setSpawn(t,e){this.spawnX=t,this.spawnY=e,this.x=t,this.y=e}hurt(t,e){this.invuln>0||this.dead||(this.hp-=t,this.invuln=1.6,e==null||e.hurt(),this.hp<=0&&(this.hp=0,this.dead=!0))}heal(t){this.hp=Math.min(this.maxHp,this.hp+t)}update(t,e,n,s,o){if(this.dead)return null;if(this.frame+=t*12,this.invuln>0&&(this.invuln-=t),this.strikeTimer>0&&(this.strikeTimer-=t),this.coyote>0&&(this.coyote-=t),this.jumpBuffer>0&&(this.jumpBuffer-=t),e.jumpPressed&&(this.jumpBuffer=.14),o&&(e.sword||e.down)?this.fighting=!0:o||(this.fighting=!1),this.hanging)return this.vx=0,this.vy=0,this.anim="hang",e.jumpPressed||e.up?(this.hanging=!1,this.y=this.hangTile.y*Ot,this.x=this.hangTile.x*Ot+(this.facing>0?-this.w:Ot),this.onGround=!0,this.anim="climb"):e.down&&(this.hanging=!1,this.vy=60),null;let r=null;const a=1400,l=e.careful?90:195,c=this.onGround?1600:400;if(this.fighting)return this.anim=this.strikeTimer>0?"strike":"fight",e.left?(this.facing=-1,this.vx=-70):e.right?(this.facing=1,this.vx=70):this.vx*=Math.max(0,1-8*t),(e.sword||e.jumpPressed)&&this.strikeTimer<=0&&(this.strikeTimer=.28,this.anim="strike"),this.vy+=820*t,this.vy>480&&(this.vy=480),Ga(this,n,s,t),this.onGround&&(this.coyote=.12),null;let h=0;if(e.left&&(h=-1,this.facing=-1),e.right&&(h=1,this.facing=1),h!==0)this.vx+=h*a*t,Math.abs(this.vx)>l&&(this.vx=Math.sign(this.vx)*l);else if(this.onGround){const m=Math.sign(this.vx);this.vx-=m*c*t,Math.sign(this.vx)!==m&&(this.vx=0)}else this.vx*=Math.max(0,1-1.2*t);e.down&&this.onGround?(this.anim="crouch",this.vx*=.55):this.onGround?Math.abs(this.vx)>120?this.anim="run":Math.abs(this.vx)>18?this.anim="walk":this.anim="idle":this.anim=this.vy<0?"jump":"fall";const u=(this.onGround||this.coyote>0)&&!e.down;this.jumpBuffer>0&&u?(this.vy=-390,this.onGround=!1,this.coyote=0,this.jumpBuffer=0,this.fallStartY=this.y,this.anim="jump",r={jumped:!0}):(!e.jumpHeld&&this.vy<-120&&(this.vy+=900*t),this.vy+=860*t),this.vy>500&&(this.vy=500);const d=this.onGround,p=this.y;if(Ga(this,n,s,t),this.onGround?this.coyote=.14:d&&(this.coyote=.14),!d&&this.onGround){const m=this.y-this.fallStartY;m>Ot*4.5?r={hardLanding:!0,fallDist:m}:r||(r={landed:!0})}return this.onGround?this.fallStartY=this.y:(this.vy>0&&this.y<this.fallStartY&&(this.fallStartY=p),this.canHang&&(e.up||e.jumpHeld)&&(this.hanging=!0,this.x=this.hangTile.x*Ot+(this.facing>0?-4:Ot-this.w+4),this.y=this.hangTile.y*Ot+4,this.vx=0,this.vy=0,this.anim="hang")),r}bodyBox(){return{x:this.x,y:this.y-this.h,w:this.w,h:this.h}}swordBox(){if(this.strikeTimer<=0&&this.anim!=="strike")return null;const t=30;return{x:this.facing>0?this.x+this.w:this.x-t,y:this.y-36,w:t,h:16}}}class Zy{constructor({x:t,y:e,hp:n=1,skill:s=.22}){this.x=t,this.y=e,this.w=18,this.h=42,this.vx=0,this.vy=0,this.facing=-1,this.onGround=!1,this.hp=n,this.maxHp=n,this.skill=s,this.anim="idle",this.frame=0,this.fighting=!1,this.strikeTimer=0,this.cooldown=0,this.alive=!0,this.patrolDir=-1}update(t,e,n,s){if(!this.alive)return null;this.frame+=t*8,this.strikeTimer>0&&(this.strikeTimer-=t),this.cooldown>0&&(this.cooldown-=t);const o=e.x-this.x,r=Math.abs(o);Math.abs(e.y-this.y)<30&&r<120?(this.fighting=!0,this.facing=o>=0?1:-1,r>42?(this.vx=this.facing*48,this.anim="walk"):(this.vx=0,this.anim="fight",this.cooldown<=0&&Math.random()<this.skill*t*1.6&&(this.strikeTimer=.38,this.cooldown=1.15+Math.random()*.5,this.anim="strike"))):(this.fighting=!1,this.vx=this.patrolDir*36,this.anim="walk",this.facing=this.patrolDir),this.vy+=860*t,this.vy>500&&(this.vy=500);const l=this.x;if(Ga(this,n,s,t),Math.abs(this.x-l)<.5&&!this.fighting&&(this.patrolDir*=-1),this.strikeTimer>.18&&this.strikeTimer<.3){const c=this.swordBox();if(!c)return null;if(sd(c,e.bodyBox()))return e.fighting&&(e.strikeTimer>0||Math.random()<.65)?{clash:!0}:{hitPrince:!0}}return null}takeHit(){return this.hp-=1,this.hp<=0?(this.alive=!1,!0):(this.cooldown=.65,!1)}bodyBox(){return{x:this.x,y:this.y-this.h,w:this.w,h:this.h}}swordBox(){if(this.strikeTimer<=0)return null;const t=24;return{x:this.facing>0?this.x+this.w:this.x-t,y:this.y-36,w:t,h:16}}}function gn(i){const t=i.map(e=>e.split(""));for(let e=0;e<t.length;e++)if(t[e].length!==16)throw new Error(`Bad row length ${t[e].length}: ${i[e]}`);return t}const ls=[{id:1,name:"Dungeon Gate",startRoom:"0,0",rooms:{"0,0":{hint:"Stand on the gray PLATE → gate opens → walk RIGHT →",objective:"gate",map:gn(["################","#T............T#","#..............#","#..............#","#..............#","#..............#","#S...o.G....+...","################","#..............#","################"]),links:{right:"1,0"},gates:[{plate:[5,6],gate:[7,6]}]},"1,0":{hint:"Walk RIGHT into the glowing golden EXIT door!",objective:"exit",map:gn(["################","#T............T#","#..............#","#..............#","#..............#","#..............#",".........E....X#","################","#..............#","################"]),links:{left:"0,0"},enemies:[{x:9,y:6,hp:1,skill:.1}]}}},{id:2,name:"Shadow Halls",startRoom:"0,1",rooms:{"0,1":{map:gn(["#######..#######","#T....+.......T#","#..............#","#..######......#","#..............#","#..............#","#S.............#","######.........#","#.............#.","################"]),links:{right:"1,1",up:"0,0"}},"0,0":{map:gn(["################","#T............T#","#..............#","#....E.........#","#........######.","#..............#","#......o...+...#","#####..G..######","#..............#","#######..#######"]),links:{down:"0,1",right:"1,0"},enemies:[{x:6,y:3,hp:1,skill:.2}],gates:[{plate:[7,6],gate:[7,7]}]},"1,1":{map:gn(["#######..#######","#T............T#","#..............#",".=====.........#","#..............#","#........E.....#","#..........+...#","#....###########","#..............#","################"]),links:{left:"0,1",up:"1,0"},enemies:[{x:10,y:5,hp:1,skill:.2}]},"1,0":{map:gn(["################","#T............T#","#..............#","#..............#",".#...o.........#",".####G##########","#..........+...#","#..............#","#.............X#","#######..#######"]),links:{left:"0,0",down:"1,1"},gates:[{plate:[5,4],gate:[5,5]}]}}},{id:3,name:"Throne Ascent",startRoom:"0,2",rooms:{"0,2":{map:gn(["#######..#######","#T............T#","#..............#","#..#####.......#","#..............#","#......#####...#","#S.............#","#######........#","#.............#.","################"]),links:{right:"1,2",up:"0,1"}},"1,2":{map:gn(["#######..#######","#T....+.......T#","#..............#","#........E.....#",".=====.........#","#..............#","#..............#","#..........#####","#..............#","################"]),links:{left:"0,2",up:"1,1"},enemies:[{x:10,y:3,hp:1,skill:.22}]},"0,1":{map:gn(["################","#T............T#","#..............#","#....o.........#","#####G##########","#..........+...#","#........E....#.","#....##########.","#..............#","#######..#######"]),links:{down:"0,2",right:"1,1"},enemies:[{x:10,y:6,hp:1,skill:.2}],gates:[{plate:[5,3],gate:[5,4]}]},"1,1":{map:gn(["#######..#######","#T............T#","#..........+...#","#..............#","#....#####.....#","#..............#",".#.....E.......#",".====......#####","#..............#","#######..#######"]),links:{left:"0,1",down:"1,2",up:"1,0"},enemies:[{x:8,y:6,hp:1,skill:.22}]},"1,0":{map:gn(["################","#T.....+......T#","#..............#","#......E.......#","#..........#####","#..............#","#......o...+...#","#####..G..######","#.............X#","#######..#######"]),links:{down:"1,1"},enemies:[{x:8,y:3,hp:2,skill:.28}],gates:[{plate:[7,6],gate:[7,7]}]}}}];function Jy(i,t="S"){for(let e=0;e<i.length;e++)for(let n=0;n<i[0].length;n++)if(i[e][n]===t)return{x:n*48+16,y:e*48+48};return{x:96,y:288}}const qt={skyTop:"#0f2744",skyMid:"#1e3a5f",skyBot:"#3b1d12",wall:"#b45309",wallDark:"#78350f",wallDeep:"#451a03",wallLight:"#fdba74",spike:"#e2e8f0",spikeDark:"#64748b",gate:"#1e293b",gateBar:"#94a3b8",gateShine:"#cbd5e1",plate:"#78716c",plateOn:"#a8a29e",potion:"#4ade80",exit:"#fbbf24",exitDark:"#b45309",torch:"#fde68a",torchCore:"#fb923c",prince:"#f8fafc",princeShade:"#cbd5e1",princeSash:"#dc2626",princeHair:"#1c1917",guard:"#64748b",guardShade:"#475569",guardHelm:"#0f172a",sword:"#f1f5f9"},ni=10;function xn(i,t,e,n,s,o){const r=Math.min(o,n/2,s/2);i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function Ns(i,t,e,n,s,o,r,a){i.fillStyle=a,i.beginPath(),i.moveTo(t+n,e),i.lineTo(t+n+ni,e-ni*.55),i.lineTo(t+n+ni,e+s-ni*.55),i.lineTo(t+n,e+s),i.closePath(),i.fill(),i.fillStyle=o,i.beginPath(),i.moveTo(t,e),i.lineTo(t+ni,e-ni*.55),i.lineTo(t+n+ni,e-ni*.55),i.lineTo(t+n,e),i.closePath(),i.fill(),i.fillStyle=r,i.fillRect(t,e,n,s),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(t,e,n,3),i.fillStyle="rgba(0,0,0,0.18)",i.fillRect(t,e+s-4,n,4)}function Qy(i,t,e,n,s,o,r){i.save(),i.translate(t,e),i.scale(n<0?-1:1,1);const a=s==="run"||s==="walk"?Math.sin(o*.9)*2:0,l=s==="crouch"||s==="fight"?7:0,c=s==="run"||s==="walk"?Math.sin(o*1.1):0;i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.ellipse(0,2,12,4,0,0,Math.PI*2),i.fill(),i.strokeStyle=qt.princeShade,i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(-1,-10-l+a),i.lineTo(-5-c*6,1),i.moveTo(1,-10-l+a),i.lineTo(5+c*6,1),i.stroke(),i.strokeStyle=qt.prince,i.lineWidth=3,i.stroke();const h=i.createLinearGradient(-8,-36,8,-10);h.addColorStop(0,qt.prince),h.addColorStop(1,qt.princeShade),i.fillStyle=h,xn(i,-7,-36-l+a,14,26,5),i.fill(),i.fillStyle=qt.princeSash,xn(i,-7,-22-l+a,14,5,2),i.fill();const u=i.createRadialGradient(-2,-42-l+a,1,0,-40-l+a,8);if(u.addColorStop(0,"#ffffff"),u.addColorStop(1,qt.princeShade),i.fillStyle=u,i.beginPath(),i.arc(0,-41-l+a,8,0,Math.PI*2),i.fill(),i.fillStyle=qt.princeHair,i.beginPath(),i.ellipse(-1,-44-l+a,7,5,-.3,Math.PI*1.05,Math.PI*1.95),i.fill(),i.lineCap="round",r||s==="strike"){i.strokeStyle=qt.prince,i.lineWidth=3.5,i.beginPath(),i.moveTo(3,-28-l+a),i.lineTo(15,-30-l+a),i.stroke();const d=s==="strike"?20+Math.sin(o*2.4)*5:17;i.strokeStyle=qt.sword,i.lineWidth=3,i.shadowColor="rgba(253,230,138,0.55)",i.shadowBlur=8,i.beginPath(),i.moveTo(15,-30-l+a),i.lineTo(15+d,-38-l+a),i.stroke(),i.shadowBlur=0}else s==="hang"||s==="climb"?(i.strokeStyle=qt.prince,i.lineWidth=3.5,i.beginPath(),i.moveTo(-3,-30+a),i.lineTo(-11,-46+a),i.moveTo(3,-30+a),i.lineTo(9,-44+a),i.stroke()):(i.strokeStyle=qt.prince,i.lineWidth=3.5,i.beginPath(),i.moveTo(-4,-28+a),i.lineTo(-9-c*2,-12+a),i.moveTo(4,-28+a),i.lineTo(9+c*2,-12+a),i.stroke());i.restore()}function tx(i,t,e,n,s,o,r){i.save(),i.translate(t,e),i.scale(n<0?-1:1,1);const a=s==="walk"?Math.sin(o*.7)*1.5:0,l=Math.sin(o*.7)*5;i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.ellipse(0,2,13,4,0,0,Math.PI*2),i.fill(),i.strokeStyle=qt.guardShade,i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(0,-10+a),i.lineTo(-5-l,1),i.moveTo(0,-10+a),i.lineTo(5+l,1),i.stroke(),i.strokeStyle=qt.guard,i.lineWidth=3,i.stroke();const c=i.createLinearGradient(-8,-36,8,-8);c.addColorStop(0,qt.guard),c.addColorStop(1,qt.guardShade),i.fillStyle=c,xn(i,-8,-36+a,16,26,4),i.fill(),i.fillStyle=qt.guardHelm,xn(i,-9,-48+a,18,15,4),i.fill(),i.fillStyle="#38bdf8",i.globalAlpha=.35,i.fillRect(-6,-44+a,12,5),i.globalAlpha=1,i.strokeStyle=qt.guard,i.lineWidth=3.5,i.beginPath(),i.moveTo(3,-28+a),i.lineTo(13,-26+a),i.stroke(),i.strokeStyle=qt.sword,i.lineWidth=3,i.beginPath(),i.moveTo(13,-26+a),i.lineTo(13+(r?22:15),-33+a),i.stroke(),i.restore()}function Po(i,t,e,n,s,o,r=0){const a=Math.sin(o*3+r)*4;i.save(),i.font="bold 11px Nunito,sans-serif",i.textAlign="center",i.textBaseline="bottom";const l=i.measureText(n).width,c=t,h=e+a;i.fillStyle="rgba(15,23,42,0.72)",xn(i,c-l/2-8,h-18,l+16,18,8),i.fill(),i.fillStyle=s,i.fillText(n,c,h-4),i.beginPath(),i.moveTo(c-5,h),i.lineTo(c+5,h),i.lineTo(c,h+7),i.closePath(),i.fillStyle="rgba(15,23,42,0.72)",i.fill(),i.restore()}function ex(i,t,e,n,s,o=[]){const r=t.length,a=t[0].length;i.fillStyle="rgba(28, 15, 8, 0.55)",i.fillRect(-6,-6,a*48+12,r*48+12);for(let l=0;l<r;l++)for(let c=0;c<a;c++){const h=t[l][c],u=c*48,d=l*48;if(!(h==="."||h===" "||h==="P"||h==="E"||h==="S")){if(h==="#"||h==="=")Ns(i,u,d,48,48,qt.wallLight,qt.wall,qt.wallDark),i.fillStyle="rgba(255,237,213,0.14)",i.fillRect(u+10,d+14,28,4),i.fillRect(u+14,d+26,20,4),(c+l)%2===0&&(i.strokeStyle="rgba(69,26,3,0.35)",i.strokeRect(u+8,d+8,32,32));else if(h==="L")Ns(i,u,d+Math.sin(n*6+c)*1.5,48,48,"#a16207",qt.wallDark,qt.wallDeep),i.strokeStyle="rgba(254,243,199,0.25)",i.setLineDash([4,4]),i.strokeRect(u+6,d+6,36,36),i.setLineDash([]);else if(h==="^")for(let p=0;p<4;p++){const m=u+6+p*11;i.fillStyle=qt.spikeDark,i.beginPath(),i.moveTo(m,d+48),i.lineTo(m+5,d+18),i.lineTo(m+10,d+48),i.fill(),i.fillStyle=qt.spike,i.beginPath(),i.moveTo(m+1,d+48),i.lineTo(m+5,d+22),i.lineTo(m+8,d+48),i.fill()}else if(h==="G")if(e.has(`${c},${l}`))Ns(i,u+16,d,16,14,qt.gateShine,qt.gate,"#020617"),Po(i,u+24,d-6,"OPEN →","#86efac",n,c);else{const m=.25+Math.sin(n*4)*.15;i.fillStyle=`rgba(148,163,184,${m})`,i.fillRect(u+4,d-4,40,56),Ns(i,u+12,d,24,48,qt.gateShine,qt.gate,"#020617"),i.fillStyle=qt.gateBar;for(let v=0;v<4;v++)i.fillRect(u+17,d+8+v*10,14,3);Po(i,u+24,d-6,"GATE","#e2e8f0",n,c)}else if(h==="o"){const p=.35+Math.sin(n*5)*.25;i.fillStyle=`rgba(253,224,71,${p})`,i.beginPath(),i.arc(u+24,d+34,22,0,Math.PI*2),i.fill(),i.fillStyle="rgba(0,0,0,0.25)",i.fillRect(u+4,d+42,44,6),i.fillStyle=qt.plate,xn(i,u+6,d+38,36,10,3),i.fill(),i.fillStyle=qt.plateOn,xn(i,u+10,d+40,28,5,2),i.fill(),i.strokeStyle="#fde68a",i.lineWidth=2,i.strokeRect(u+4,d+36,40,12),Po(i,u+24,d+8,"STAND HERE","#fde68a",n,c)}else if(h==="+"){const p=.55+Math.sin(n*4)*.35;i.fillStyle=`rgba(134,239,172,${p})`,i.beginPath(),i.arc(u+24,d+26,16,0,Math.PI*2),i.fill();const m=i.createLinearGradient(u+18,d+16,u+30,d+40);m.addColorStop(0,"#bbf7d0"),m.addColorStop(1,qt.potion),i.fillStyle=m,xn(i,u+18,d+18,12,20,4),i.fill(),i.fillStyle="#fff",i.fillRect(u+20,d+14,8,6)}else if(h==="X"){const p=.45+Math.sin(n*5)*.35;i.fillStyle=`rgba(251,191,36,${p})`,i.beginPath(),i.arc(u+24,d+24,30,0,Math.PI*2),i.fill(),Ns(i,u+6,d+4,36,44,"#fde68a",qt.exit,qt.exitDark),i.fillStyle=qt.exitDark,xn(i,u+12,d+12,24,30,3),i.fill(),i.fillStyle="#fde68a",i.beginPath(),i.arc(u+30,d+28,3,0,Math.PI*2),i.fill(),Po(i,u+24,d-4,"EXIT →","#fbbf24",n,c)}else if(h==="T"){i.fillStyle=qt.wallDeep,xn(i,u+20,d+18,8,30,2),i.fill();const p=14+Math.sin(n*10+c)*4;i.fillStyle="rgba(251,146,60,0.22)",i.beginPath(),i.arc(u+24,d+14,p+6,0,Math.PI*2),i.fill(),i.fillStyle=qt.torch,i.beginPath(),i.arc(u+24,d+14,6,0,Math.PI*2),i.fill(),i.fillStyle=qt.torchCore,i.beginPath(),i.arc(u+24,d+13,3,0,Math.PI*2),i.fill()}}}for(const l of s)i.globalAlpha=Math.max(0,l.life),i.fillStyle=l.color,i.beginPath(),i.arc(l.x,l.y,l.s||2.5,0,Math.PI*2),i.fill(),i.globalAlpha=1}function nx(i,{map:t,gatesOpen:e,gateDefs:n,objective:s,links:o,time:r,princeX:a}){if(!(t!=null&&t.length))return;let l=null,c=null,h="";const u=m=>{for(let v=0;v<t.length;v++)for(let g=0;g<t[0].length;g++)if(t[v][g]===m)return{tx:g,ty:v};return null},d=(n||[]).find(m=>{const[v,g]=m.gate;return!e.has(`${v},${g}`)});if(s==="gate"||s==="plate")if(d){const[m,v]=d.plate;if(a<m*48+20)l=m*48+24,c=v*48+10,h="→ plate";else{const[g,f]=d.gate;l=g*48+24,c=f*48+10,h="stand on plate"}}else o!=null&&o.right&&(l=t[0].length*48-20,c=298,h="→ next room");else if(s==="exit"){const m=u("X");m&&(l=m.tx*48+24,c=m.ty*48-4,h="→ EXIT")}if(l==null)if(o!=null&&o.right)l=t[0].length*48-24,c=288,h="→";else return;const p=Math.sin(r*4)*6;if(i.save(),i.translate(l,c+p),i.fillStyle="rgba(251,191,36,0.95)",i.strokeStyle="rgba(15,23,42,0.85)",i.lineWidth=3,i.beginPath(),i.moveTo(-10,-18),i.lineTo(10,0),i.lineTo(-10,18),i.lineTo(-4,0),i.closePath(),i.fill(),i.stroke(),h){i.font="bold 12px Nunito,sans-serif",i.textAlign="center",i.fillStyle="rgba(15,23,42,0.75)";const m=i.measureText(h).width;xn(i,-m/2-6,-40,m+12,16,6),i.fill(),i.fillStyle="#fde68a",i.fillText(h,0,-28)}i.restore()}function ix(i,t,e,n,s){const o=i.createLinearGradient(0,0,0,e);o.addColorStop(0,qt.skyTop),o.addColorStop(.45,qt.skyMid),o.addColorStop(1,qt.skyBot),i.fillStyle=o,i.fillRect(0,0,t,e),i.fillStyle="rgba(255,255,255,0.55)";for(let h=0;h<40;h++){const u=((h*97+s*.02)%t+t)%t,d=h*53%(e*.45),p=.35+Math.sin(n*2+h)*.25;i.globalAlpha=p,i.fillRect(u,d,2,2)}i.globalAlpha=1;const r=t*.78,a=e*.14,l=i.createRadialGradient(r,a,4,r,a,70);l.addColorStop(0,"rgba(254,243,199,0.9)"),l.addColorStop(.35,"rgba(253,224,71,0.35)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.beginPath(),i.arc(r,a,70,0,Math.PI*2),i.fill(),i.fillStyle="#fef9c3",i.beginPath(),i.arc(r,a,26,0,Math.PI*2),i.fill(),i.fillStyle=qt.skyMid,i.beginPath(),i.arc(r+10,a-4,22,0,Math.PI*2),i.fill(),i.fillStyle="rgba(15,23,42,0.55)";for(let h=0;h<6;h++){const u=((h*210-s*.08)%(t+210)+t+210)%(t+210)-60;i.fillRect(u,e*.38,70,e*.62),i.fillRect(u+12,e*.3,46,e*.1),i.fillRect(u+22,e*.22,26,e*.1)}for(let h=0;h<7;h++){const u=((h*170-s*.2)%(t+170)+t+170)%(t+170)-50,d=42,p=e*.28;i.fillStyle="rgba(69,26,3,0.55)",i.fillRect(u+d,p,12,e-p),i.fillStyle="rgba(146,64,14,0.65)",i.fillRect(u,p,d,e-p),i.fillStyle="rgba(253,186,116,0.35)",i.fillRect(u,p,6,e-p),i.fillStyle="rgba(120,53,15,0.8)",i.fillRect(u-10,p-14,d+32,18)}const c=i.createLinearGradient(0,e*.7,0,e);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(67,20,7,0.45)"),i.fillStyle=c,i.fillRect(0,e*.7,t,e*.3)}function sx(i,t,e,n){const s=i.swordBox();if(s)for(const o of t){if(!o.alive||!sd(s,o.bodyBox()))continue;if(o.fighting&&o.strikeTimer>0){e.clash(),oh(n,(s.x+o.x)/2,s.y);continue}const r=o.takeHit();if(e.clash(),oh(n,o.x+8,o.y-28),r)for(let a=0;a<8;a++)n.push({x:o.x+8,y:o.y-20,vx:(Math.random()-.5)*80,vy:-40-Math.random()*60,life:.6,color:"#94a3b8",s:3});i.strikeTimer=Math.min(i.strikeTimer,.1);break}}function oh(i,t,e){for(let n=0;n<6;n++)i.push({x:t,y:e,vx:(Math.random()-.5)*120,vy:(Math.random()-.5)*120,life:.35,color:"#fde68a",s:2})}class ox{constructor(){this.ctx=null}unlock(){this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext)),this.ctx.state==="suspended"&&this.ctx.resume()}_beep(t,e,n="square",s=.04){if(!this.ctx)return;const o=this.ctx.currentTime,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type=n,r.frequency.setValueAtTime(t,o),a.gain.setValueAtTime(s,o),a.gain.exponentialRampToValueAtTime(.001,o+e),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+e)}jump(){this._beep(220,.08,"triangle",.05),this._beep(330,.1,"triangle",.04)}land(){this._beep(90,.06,"sine",.05)}step(){this._beep(120+Math.random()*40,.03,"triangle",.02)}clash(){this._beep(600,.05,"sawtooth",.04),this._beep(180,.08,"square",.03)}hurt(){this._beep(160,.12,"sawtooth",.05)}potion(){this._beep(440,.08,"sine",.04),this._beep(660,.12,"sine",.04)}gate(){this._beep(80,.2,"sawtooth",.035)}win(){[523,659,784,1046].forEach((t,e)=>{setTimeout(()=>this._beep(t,.15,"triangle",.05),e*120)})}}const Xr=1500;class rx{constructor({canvas:t,onEvent:e}){this.canvas=t,this.ctx=t.getContext("2d"),this.onEvent=e||(()=>{}),this.input=new Ky,this.sfx=new ox,this.running=!1,this.mode="menu",this.levelIndex=0,this.roomKey="0,0",this.map=[],this.gatesOpen=new Set,this.gateDefs=[],this.links={},this.roomHint="",this.roomObjective="",this.prince=new jy(96,288),this.guards=[],this.particles=[],this.looseTimers=new Map,this.timeLeft=Xr,this.elapsed=0,this.levelsCleared=0,this.camX=0,this.camY=0,this.best=0,this._last=0,this._boundFrame=n=>this.frame(n)}start(){this.running=!0,this._last=performance.now(),requestAnimationFrame(this._boundFrame)}stop(){this.running=!1,this.input.dispose()}loadLevel(t){this.levelIndex=t;const e=ls[t];this.roomKey=e.startRoom,this.timeLeft=Xr-this.elapsed,this.loadRoom(this.roomKey,!0),this.mode="play",this.onEvent({type:"hud"})}loadRoom(t,e=!1){const n=ls[this.levelIndex],s=n.rooms[t];if(!s)return;this.roomKey=t;const o=s.map;this.map=o.map(a=>a.map(l=>l==="S"||l==="E"?".":l)),this.links=s.links||{},this.gateDefs=s.gates||[],this.roomHint=s.hint||n.hint||"",this.roomObjective=s.objective||"",this.gatesOpen=new Set,this.looseTimers=new Map,this.particles=[],this.onEvent({type:"hud"});const r=Jy(o,"S");if(!e&&this._enterFrom){const a=this._enterY!=null?this._enterY:r.y;this._enterFrom==="left"?this.prince.setSpawn(Ot*1.1,a):this._enterFrom==="right"?this.prince.setSpawn(Ot*(Mi-2.2),a):this._enterFrom==="up"?this.prince.setSpawn(this._enterX??r.x,Ot*1.5):this._enterFrom==="down"?this.prince.setSpawn(this._enterX??r.x,Ot*(wi-2.2)):this.prince.setSpawn(r.x,r.y),this.prince.respawn()}else this.prince.setSpawn(r.x,r.y),this.prince.respawn(),e&&(this.prince.hp=this.prince.maxHp);this._enterFrom=null,this._enterX=null,this._enterY=null,this.guards=(s.enemies||[]).map(a=>new Zy({x:a.x*Ot+16,y:a.y*Ot+48,hp:a.hp,skill:a.skill}))}tryRoomTransition(){const t=this.prince;let e=null;if(t.x<Ot*.35&&this.links.left?e="left":t.x+t.w>Mi*Ot-Ot*.35&&this.links.right?e="right":t.y-t.h<Ot*.35&&this.links.up?e="up":t.y>wi*Ot-Ot*.35&&this.links.down&&(e="down"),!e||!this.links[e]){t.y>wi*Ot+80&&this.killPrince("fall");return}const n={left:"right",right:"left",up:"down",down:"up"};this._enterFrom=n[e],this._enterX=this.prince.x,this._enterY=this.prince.y,this.loadRoom(this.links[e],!1)}updateHazards(t){var a,l,c,h,u,d,p,m,v;const e=this.prince;e.bodyBox();const n=Math.floor((e.x+e.w/2)/Ot),s=Math.floor((e.y-4)/Ot),o=Math.floor(e.y/Ot);for(const g of this.gateDefs){const[f,y]=g.plate,[_,x]=g.gate,T=n===f&&(o===y||s===y||Math.floor((e.y-20)/Ot)===y),S=`${_},${x}`;T&&(this.gatesOpen.has(S)||(this.gatesOpen.add(S),this.sfx.gate(),(a=this.links)!=null&&a.right&&(this.roomHint="Gate open! Walk RIGHT into the next room →",this.onEvent({type:"hud"}))))}if((((l=this.map[o])==null?void 0:l[n])==="^"||((c=this.map[s])==null?void 0:c[n])==="^")&&(e.onGround||e.vy>50)&&e.invuln<=0&&(e.hurt(1,this.sfx),e.vy=-220,this.onEvent({type:"hud"}),e.dead&&(this.mode="dead",this.onEvent({type:"dead",reason:"spikes"}))),((h=this.map[s])==null?void 0:h[n])==="+"||((u=this.map[o])==null?void 0:u[n])==="+"){const g=((d=this.map[s])==null?void 0:d[n])==="+"?s:o;this.map[g][n]=".",e.heal(1),this.sfx.potion(),this.onEvent({type:"hud"})}if(((p=this.map[o])==null?void 0:p[n])==="L"&&e.onGround){const g=`${n},${o}`,f=(this.looseTimers.get(g)||0)+t;if(this.looseTimers.set(g,f),f>1.1){this.map[o][n]=".",this.looseTimers.delete(g);for(let y=0;y<10;y++)this.particles.push({x:n*Ot+24,y:o*Ot+24,vx:(Math.random()-.5)*100,vy:Math.random()*40,life:.5,color:"#78350f",s:4})}}(((m=this.map[s])==null?void 0:m[n])==="X"||((v=this.map[o])==null?void 0:v[n])==="X")&&this.completeLevel()}completeLevel(){if(this.levelsCleared=Math.max(this.levelsCleared,this.levelIndex+1),this.sfx.win(),this.levelIndex>=ls.length-1){this.mode="win";const t=this.elapsed;this.onEvent({type:"win",clearTime:t,levels:this.levelsCleared})}else this.onEvent({type:"levelClear",level:this.levelIndex+1}),this.loadLevel(this.levelIndex+1)}killPrince(t){this.prince.dead||(this.prince.hurt(99,this.sfx),this.mode="dead",this.onEvent({type:"dead",reason:t}))}update(t){if(this.mode!=="play")return;if(this.elapsed+=t,this.timeLeft=Xr-this.elapsed,this.timeLeft<=0){this.timeLeft=0,this.mode="timeup",this.onEvent({type:"timeup"});return}const e=this.guards.some(o=>o.alive&&Math.abs(o.x-this.prince.x)<120&&Math.abs(o.y-this.prince.y)<40),n=this.prince.update(t,this.input,this.map,this.gatesOpen,e);if(n!=null&&n.jumped&&this.sfx.jump(),n!=null&&n.landed&&this.sfx.land(),n!=null&&n.hardLanding&&(this.prince.hurt(1,this.sfx),this.onEvent({type:"hud"}),this.prince.dead)){this.mode="dead",this.onEvent({type:"dead",reason:"fall"}),this.input.endFrame();return}for(const o of this.guards){const r=o.update(t,this.prince,this.map,this.gatesOpen);if(r!=null&&r.clash&&this.sfx.clash(),r!=null&&r.hitPrince&&(this.prince.hurt(1,this.sfx),this.onEvent({type:"hud"}),this.prince.dead)){this.mode="dead",this.onEvent({type:"dead",reason:"guard"});return}}(this.prince.fighting||this.prince.strikeTimer>0)&&sx(this.prince,this.guards,this.sfx,this.particles),this.updateHazards(t),this.tryRoomTransition(),this.input.endFrame();for(const o of this.particles)o.x+=o.vx*t,o.y+=o.vy*t,o.vy+=120*t,o.life-=t;this.particles=this.particles.filter(o=>o.life>0);const s=this.prince.x-this.canvas.clientWidth/(2*this._scale());this.camX+=(Math.max(0,Math.min(Mi*Ot-this.canvas.clientWidth/this._scale(),s))-this.camX)*.12,this.camY=0}_scale(){const t=this.canvas.clientWidth,e=this.canvas.clientHeight;return Math.min(t/(Mi*Ot),e/(wi*Ot))}draw(){var h;const t=this.ctx,e=Math.min(window.devicePixelRatio||1,2),n=Math.max(1,this.canvas.clientWidth),s=Math.max(1,this.canvas.clientHeight),o=Math.floor(n*e),r=Math.floor(s*e);(this.canvas.width!==o||this.canvas.height!==r)&&(this.canvas.width=o,this.canvas.height=r),t.setTransform(e,0,0,e,0,0),t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high";const a=this._scale();if(ix(t,n,s,this.elapsed,this.camX*a),!((h=this.map)!=null&&h.length)){t.fillStyle="#fde68a",t.font="bold 18px Nunito,sans-serif",t.fillText("Loading palace…",24,s/2);return}t.save();const l=(n-Mi*Ot*a)/2,c=(s-wi*Ot*a)/2;t.translate(l,c),t.scale(a,a),t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(6,8,Mi*Ot+8,wi*Ot+8),t.fillStyle="rgba(15,23,42,0.5)",t.fillRect(-4,-4,Mi*Ot+8,wi*Ot+8),ex(t,this.map,this.gatesOpen,this.elapsed,this.particles,this.gateDefs);for(const u of this.guards)u.alive&&tx(t,u.x+u.w/2,u.y,u.facing,u.anim,u.frame,u.fighting);(!this.prince.dead||this.mode==="dead")&&(this.prince.invuln<=0||Math.floor(this.elapsed*20)%2===0)&&Qy(t,this.prince.x+this.prince.w/2,this.prince.y,this.prince.facing,this.prince.anim,this.prince.frame,this.prince.fighting),nx(t,{map:this.map,gatesOpen:this.gatesOpen,gateDefs:this.gateDefs,objective:this.roomObjective,links:this.links,time:this.elapsed,princeX:this.prince.x,princeY:this.prince.y}),t.restore()}frame(t){if(!this.running)return;const e=Math.min(.05,(t-this._last)/1e3);this._last=t;try{this.update(e),this.draw()}catch(n){console.error("Palace Runner frame error",n),this._lastDrawError=String((n==null?void 0:n.message)||n)}this.mode==="play"&&Math.floor(this.elapsed)!==Math.floor(this.elapsed-e)&&this.onEvent({type:"hud"}),requestAnimationFrame(this._boundFrame)}formatTime(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/60),s=e%60;return`${n}:${String(s).padStart(2,"0")}`}}async function ax({container:i,onExitToHome:t}){const e=document.createElement("div");e.className="pr-root",i.appendChild(e);const n=document.createElement("canvas");n.className="pr-canvas",n.tabIndex=0,n.setAttribute("aria-label","Palace Runner game"),e.appendChild(n);const s=document.createElement("div");s.className="pr-hud",e.appendChild(s);const o=document.createElement("div");o.className="pr-touch",o.innerHTML=`
    <div class="pr-dpad">
      <button class="pr-pad-btn" data-dir="up" type="button">▲</button>
      <button class="pr-pad-btn" data-dir="down" type="button">▼</button>
      <button class="pr-pad-btn" data-dir="left" type="button">◀</button>
      <button class="pr-pad-btn" data-dir="right" type="button">▶</button>
    </div>
    <div class="pr-action-btns">
      <button class="pr-pad-btn" data-act="sword" type="button">⚔</button>
      <button class="pr-pad-btn" data-act="jump" type="button">⬆</button>
    </div>
  `,e.appendChild(o);let r=0,a=0;const l=await bs("palace-runner");r=Number(l.best||0),a=Number(l.levels||0);const c=new rx({canvas:n,onEvent:_=>g(_)});c.input.bindTouch(o),c.best=r;function h(_,x){let T='<span class="pr-health">';for(let S=0;S<x;S++)T+=`<span class="pr-heart ${S<_?"":"empty"}"></span>`;return T+"</span>"}function u(){if(c.mode!=="play")return;const _=ls[c.levelIndex],x=c.roomHint||"Explore the palace — find the golden EXIT.";s.innerHTML=`
      <div class="pr-top">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="pr-btn pr-btn-ghost" data-act="home" type="button">← Home</button>
          <button class="pr-btn pr-btn-ghost" data-act="menu" type="button">Menu</button>
        </div>
        <div class="pr-pill">${_.name} · Room ${c.roomKey}</div>
        <div class="pr-pill">${h(c.prince.hp,c.prince.maxHp)}
          · ⏱ ${c.formatTime(c.timeLeft)}
          · Best ${r?c.formatTime(r):"—"}
        </div>
      </div>
      <div class="pr-objective" role="status">${x}</div>
    `,s.querySelector('[data-act="home"]').onclick=()=>{f(),t()},s.querySelector('[data-act="menu"]').onclick=()=>m()}function d(){e.querySelectorAll(".pr-overlay").forEach(_=>_.remove())}function p({title:_,body:x,buttons:T}){d();const S=document.createElement("div");S.className="pr-overlay",S.innerHTML=`
      <div class="pr-panel">
        <h2>${_}</h2>
        <div>${x}</div>
        <div class="pr-stack" style="margin-top:16px;" data-actions></div>
      </div>
    `;const w=S.querySelector("[data-actions]");for(const A of T){const M=document.createElement("button");M.className=`pr-btn ${A.ghost?"pr-btn-ghost":""}`,M.textContent=A.label,M.onclick=()=>{var b;A.close!==!1&&d(),(b=A.onClick)==null||b.call(A)},w.appendChild(M)}e.appendChild(S)}function m(){c.mode=c.mode==="play"?"paused":c.mode;const _=ls.map((x,T)=>`<button class="pr-btn ${T===0?"":"pr-btn-ghost"}" data-lv="${T}" style="width:100%;">
          Level ${x.id}: ${x.name}${a>=T?"":T>a?" 🔒":""}
        </button>`).join("");p({title:"Palace Runner",body:`
        <p>Escape the moonlit sandstone palace. Run, jump, hang from ledges, open gates with pressure plates, and duel guards with your sword.</p>
        <p><strong>Level 1 tip:</strong> Stand on the glowing gray plate to open the gate, walk right into the next room, then enter the golden EXIT door.</p>
        <p><strong>Controls:</strong> Arrows/WASD move · Space/Up jump · Down/X fight · Shift careful step</p>
        <p>Best escape: <strong>${r?c.formatTime(r):"—"}</strong> · Levels cleared: <strong>${a}</strong></p>
        <div class="pr-stack">${_}</div>
      `,buttons:[{label:"Continue Escape",onClick:()=>{c.mode==="paused"?(c.mode="play",u(),n.focus({preventScroll:!0})):v(Math.min(a,ls.length-1))}},{label:"Restart Level 1",ghost:!0,onClick:()=>v(0)},{label:"Back to Game Center",ghost:!0,onClick:()=>{f(),t()}}]}),e.querySelectorAll("[data-lv]").forEach(x=>{x.addEventListener("click",()=>{const T=Number(x.dataset.lv);T>a||(d(),v(T))})})}function v(_){c.sfx.unlock(),c.elapsed=_===0?0:c.elapsed,_===0&&(c.elapsed=0),c.levelsCleared=Math.max(c.levelsCleared,a),c.loadLevel(_),u(),n.focus({preventScroll:!0})}async function g(_){_.type==="hud"&&u(),_.type==="dead"&&p({title:"Fallen!",body:`<p>${_.reason==="spikes"?"The spikes caught you.":_.reason==="guard"?"A palace guard bested you.":"A hard fall ended your run."} Restart the room with your remaining courage.</p>`,buttons:[{label:"Retry Room",onClick:()=>{c.prince.hp=c.prince.maxHp,c.prince.dead=!1,c.prince.respawn(),c.mode="play",u(),n.focus({preventScroll:!0})}},{label:"Menu",ghost:!0,onClick:()=>m()}]}),_.type==="timeup"&&p({title:"Time Has Run Out",body:"<p>The palace doors seal shut. Try a faster escape!</p>",buttons:[{label:"Try Again",onClick:()=>v(0)},{label:"Menu",ghost:!0,onClick:()=>m()}]}),_.type==="levelClear"&&(a=Math.max(a,_.level),await Vn("palace-runner",{levels:a,best:r})),_.type==="win"&&(a=Math.max(a,_.levels),(!r||_.clearTime<r)&&(r=_.clearTime),await Vn("palace-runner",{best:r,levels:a}),p({title:"You Escaped!",body:`<p>Moonlight on the balcony — freedom! Time <strong>${c.formatTime(_.clearTime)}</strong>.</p>`,buttons:[{label:"Play Again",onClick:()=>v(0)},{label:"Menu",ghost:!0,onClick:()=>m()},{label:"Game Center",ghost:!0,onClick:()=>{f(),t()}}]}))}function f(){c.stop(),e.remove()}const y=()=>c.sfx.unlock();return e.addEventListener("pointerdown",y,{once:!0}),window.addEventListener("keydown",y,{once:!0}),c.start(),m(),f}const on=document.getElementById("app");let oi=null,cs=cd();const lx={"/games/velocity-rush":Hy,"/games/puzzle-workshop":Vy,"/games/sky-rally":$y,"/games/logic-lab":qy,"/games/island-adventure":Xy,"/games/mini-sports-arena":Yy,"/games/palace-runner":ax};async function cx(){if(!rh())return cs=null,!1;try{return cs=await ee.getMe(),!0}catch{return Wa(),cs=null,!1}}function od(){typeof oi=="function"&&(oi(),oi=null),on.innerHTML="",on.appendChild(pd({onAuthenticated:i=>{cs=i,ir(window.location.pathname||"/",!1)}}))}async function hx(){try{await ee.logout()}catch{}Wa(),cs=null,od()}async function ir(i,t=!1){if(!await cx()){od();return}t&&window.location.pathname!==i&&window.history.pushState({},"",i),typeof oi=="function"&&(oi(),oi=null);const n=i.replace(/\/+$/,"")||"/",s={health:null,user:cs,onNavigate:es,onLogout:hx},o=lx[n];if(o){on.innerHTML="",oi=await o({container:on,onExitToHome:()=>es("/")});return}const r=n.match(/^\/games\/blockwood\/play\/([a-zA-Z0-9_-]+)$/);if(r){const h=decodeURIComponent(r[1]);on.innerHTML="",oi=await Mv({container:on,worldId:h,onExitToLobby:()=>es("/games/blockwood"),onExitToHome:()=>es("/")});return}if(n==="/games/blockwood"){const[h,u]=await Promise.all([ee.getHealth().catch(()=>null),ee.listWorlds().catch(()=>[])]);on.innerHTML="",on.appendChild(Sl({...s,activeNav:"games",health:h})),on.appendChild(md({initialWorlds:u,onNavigate:es}));return}const[a,l,c]=await Promise.all([ee.getHealth().catch(()=>null),ee.getGames().catch(()=>({games:[]})),ee.listWorlds().catch(()=>[])]);on.innerHTML="",on.appendChild(Sl({...s,activeNav:"home",health:a})),on.appendChild(fd({gamesCatalog:l,worlds:c,health:a,onNavigate:es}))}function es(i){ir(i,!0)}window.addEventListener("popstate",()=>{ir(window.location.pathname,!1)});ir(window.location.pathname,!1);
