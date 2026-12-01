(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const ql="bgc_auth_token",Xl="bgc_auth_user";function bd(){return localStorage.getItem(ql)||""}function Cu(){try{const i=localStorage.getItem(Xl);return i?JSON.parse(i):null}catch{return null}}function Ru({token:i,user:t}){localStorage.setItem(ql,i),localStorage.setItem(Xl,JSON.stringify(t))}function Yl(){localStorage.removeItem(ql),localStorage.removeItem(Xl)}function Lu(){const i=bd();return i?{Authorization:`Bearer ${i}`}:{}}async function de(i,t={}){const e=await fetch(i,{headers:{"Content-Type":"application/json",...Lu(),...t.headers||{}},...t});let n=null;const s=await e.text();if(s)try{n=JSON.parse(s)}catch{n={detail:s}}if(!e.ok){e.status===401&&i.includes("/api/v1/auth/me")&&Yl();const o=new Error((n==null?void 0:n.detail)||`Request failed (${e.status})`);throw o.status=e.status,o.code=(n==null?void 0:n.error)||"api_error",o.payload=n,o}return n}const se={register(i){return de("/api/v1/auth/register",{method:"POST",body:JSON.stringify(i)})},login(i){return de("/api/v1/auth/login",{method:"POST",body:JSON.stringify(i)})},getMe(){return de("/api/v1/auth/me")},logout(){return de("/api/v1/auth/logout",{method:"POST"})},getMyScores(){return de("/api/v1/scores/me")},getMyGameScores(i){return de(`/api/v1/scores/me/${encodeURIComponent(i)}`)},patchMyGameScores(i,t){return de(`/api/v1/scores/me/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify({scores:t})})},getHealth(){return de("/api/v1/health")},getGames(){return de("/api/v1/games")},listWorlds(){return de("/api/v1/worlds")},createWorld(i){return de("/api/v1/worlds",{method:"POST",body:JSON.stringify(i)})},getWorld(i){return de(`/api/v1/worlds/${encodeURIComponent(i)}`)},renameWorld(i,t){return de(`/api/v1/worlds/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify({name:t})})},deleteWorld(i){return de(`/api/v1/worlds/${encodeURIComponent(i)}`,{method:"DELETE"})},getChunk(i,t,e){return de(`/api/v1/worlds/${encodeURIComponent(i)}/chunks/${t}/${e}`)},saveWorld(i,t){return de(`/api/v1/worlds/${encodeURIComponent(i)}/save`,{method:"POST",body:JSON.stringify(t)})},exportWorldUrl(i){return`/api/v1/worlds/${encodeURIComponent(i)}/export`},importWorld(i){return de("/api/v1/worlds/import",{method:"POST",body:JSON.stringify(i)})},vrGetCars(){return de("/api/v1/velocity-rush/cars")},vrGetTracks(){return de("/api/v1/velocity-rush/tracks")},vrGetConfig(){return de("/api/v1/velocity-rush/config")},vrGetProfile(){return de("/api/v1/velocity-rush/profile")},vrPatchProfile(i){return de("/api/v1/velocity-rush/profile",{method:"PATCH",body:JSON.stringify(i)})},vrRecordRace(i){return de("/api/v1/velocity-rush/races",{method:"POST",body:JSON.stringify(i)})},vrGetHistory(){return de("/api/v1/velocity-rush/history")},vrGetLeaderboard(){return de("/api/v1/velocity-rush/leaderboard")},vrGetAchievements(){return de("/api/v1/velocity-rush/achievements")},vrClaimReward(i){return de("/api/v1/velocity-rush/rewards/claim",{method:"POST",body:JSON.stringify(i)})},vrListChampionships(){return de("/api/v1/velocity-rush/championships")},vrCreateChampionship(i){return de("/api/v1/velocity-rush/championships",{method:"POST",body:JSON.stringify(i)})},vrAdvanceChampionship(i,t){return de(`/api/v1/velocity-rush/championships/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify(t)})}};function _d(){return`
    <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,8 54,19 32,30 10,19" fill="#9ef01a"/>
      <polygon points="10,19 32,30 32,54 10,43" fill="#b07d4f"/>
      <polygon points="54,19 32,30 32,54 54,43" fill="#8b5e34"/>
      <polygon points="10,19 32,30 32,36 10,25" fill="#70e000"/>
      <polygon points="54,19 32,30 32,36 54,25" fill="#38b000"/>
    </svg>
  `}function Pu(){return`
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
  `}const Ac={blockwood:{bg:"linear-gradient(135deg, #dcfce7 0%, #bae6fd 100%)",svg:`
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
      </svg>`},"neon-bay":{bg:"linear-gradient(145deg, #0b1026 0%, #4c1d95 48%, #9a3412 100%)",svg:`
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <rect x="0" y="0" width="180" height="140" fill="#0b1026"/>
        <rect x="18" y="48" width="22" height="70" fill="#312e81"/>
        <rect x="48" y="28" width="28" height="90" fill="#1e3a5f"/>
        <rect x="84" y="40" width="24" height="78" fill="#4c1d95"/>
        <rect x="116" y="22" width="32" height="96" fill="#0e7490"/>
        <rect x="22" y="58" width="6" height="6" fill="#fde68a"/>
        <rect x="54" y="44" width="6" height="6" fill="#67e8f9"/>
        <rect x="90" y="56" width="6" height="6" fill="#f472b6"/>
        <rect x="124" y="36" width="6" height="6" fill="#fbbf24"/>
        <rect x="0" y="112" width="180" height="28" fill="#1e293b"/>
        <rect x="0" y="124" width="180" height="4" fill="#f8fafc" opacity="0.35"/>
        <rect x="70" y="100" width="40" height="16" rx="4" fill="#ef4444"/>
        <circle cx="78" cy="118" r="5" fill="#0f172a"/>
        <circle cx="102" cy="118" r="5" fill="#0f172a"/>
        <rect x="72" y="104" width="10" height="4" fill="#22d3ee"/>
        <circle cx="150" cy="24" r="10" fill="#fbbf24" opacity="0.85"/>
      </svg>`}};function Cc(i){return Ac[i]||Ac.blockwood}function At(i){return String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function wd(i){if(!i)return"Recently";const t=new Date(i);if(Number.isNaN(t.getTime()))return"Recently";const e=Math.max(0,Math.floor((Date.now()-t.getTime())/1e3));return e<60?"Just now":e<3600?`${Math.floor(e/60)}m ago`:e<86400?`${Math.floor(e/3600)}h ago`:t.toLocaleDateString(void 0,{month:"short",day:"numeric"})}let Qr=null;function Pe(i,t=3200){let e=document.getElementById("global-toast");e||(e=document.createElement("div"),e.id="global-toast",e.className="toast-banner",document.body.appendChild(e)),e.textContent=i,e.style.display="block",Qr&&clearTimeout(Qr),Qr=setTimeout(()=>{e.style.display="none"},t)}function Tr({title:i,bodyHtml:t,onMount:e}){ai();const n=document.createElement("div");n.id="global-modal",n.className="modal-backdrop",n.innerHTML=`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-header">
        <h3 class="modal-title">${At(i)}</h3>
        <button class="close-btn" id="modal-close-btn" aria-label="Close">×</button>
      </div>
      <div class="modal-body">${t}</div>
    </div>
  `,document.body.appendChild(n),n.querySelector("#modal-close-btn").addEventListener("click",ai),n.addEventListener("click",s=>{s.target===n&&ai()}),typeof e=="function"&&e(n)}function ai(){const i=document.getElementById("global-modal");i&&i.remove()}function Rc({activeNav:i="home",health:t=null,user:e=null,onNavigate:n,onLogout:s}){var c;const o=(t==null?void 0:t.status)==="ok",r=(t==null?void 0:t.network_url)||`http://${window.location.host}`,a=(e==null?void 0:e.name)||(e==null?void 0:e.username)||"",l=document.createElement("header");return l.className="site-header",l.innerHTML=`
    <div class="container header-inner">
      <div class="brand-logo" id="brand-home-link" role="button" tabindex="0">
        <div class="brand-badge">${_d()}</div>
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
        ${a?`<span class="user-pill" title="@${At((e==null?void 0:e.username)||"")}">Hi, ${At(a)}</span>
               <button class="btn btn-secondary btn-sm" id="logout-btn" type="button">Log out</button>`:""}
        <button class="server-pill" id="server-status-btn" title="Local server status">
          <span class="server-dot ${o?"":"offline"}"></span>
          <span>${o?"Local Server Online":"Connecting..."}</span>
        </button>
      </div>
    </div>
  `,(c=l.querySelector("#logout-btn"))==null||c.addEventListener("click",()=>s==null?void 0:s()),l.querySelector("#brand-home-link").addEventListener("click",()=>n("/")),l.querySelectorAll("[data-nav]").forEach(h=>{h.addEventListener("click",()=>{const d=h.dataset.nav;d==="home"?n("/"):d==="games"?(n("/"),setTimeout(()=>{var u;(u=document.getElementById("games-catalog"))==null||u.scrollIntoView({behavior:"smooth"})},40)):d==="about"&&(n("/"),setTimeout(()=>{var u;(u=document.getElementById("about-section"))==null||u.scrollIntoView({behavior:"smooth"})},40))})}),l.querySelector("#server-status-btn").addEventListener("click",()=>{Tr({title:"Local Home Server Status",bodyHtml:`
        <p style="margin-top:0;color:var(--ink-secondary);line-height:1.55;">
          Blockwood Game Center is running privately on your home network. Sign in with a local account — no internet required.
        </p>
        <div style="background:#f1f5f9;padding:14px;border-radius:14px;margin:14px 0;">
          <div style="font-size:0.82rem;font-weight:800;color:var(--ink-muted);margin-bottom:4px;">SHARE ON HOME WI-FI</div>
          <code style="font-size:1.05rem;font-weight:800;color:#0f172a;">${At(r)}</code>
        </div>
        <p style="font-size:0.88rem;color:var(--ink-secondary);margin-bottom:0;">
          <strong>Note:</strong> Anyone on your home Wi-Fi using this address can view and edit the saved worlds on this server.
        </p>
      `})}),l}function ku({gamesCatalog:i,worlds:t,health:e,onNavigate:n}){var h,d,u,f;const s=document.createElement("main"),o=(i==null?void 0:i.games)||[],r=o.find(m=>m.featured)||o[0],a=(t||[]).slice(0,4);s.innerHTML=`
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
          <div class="hero-art">${Pu()}</div>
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
          <div class="featured-art">${Cc(r.illustration_key).svg}</div>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <span class="pill pill-green">Playable Today</span>
              <span class="pill pill-sky">${At(r.category)}</span>
              <span class="pill pill-amber">Creative & Adventure</span>
            </div>
            <h3 style="margin:0 0 8px;font-size:1.75rem;font-weight:900;">${At(r.name)}</h3>
            <p style="margin:0 0 18px;color:var(--ink-secondary);line-height:1.58;font-size:1.03rem;">
              ${At(r.description)}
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
            <p>Everything loads directly from this computer (${At((e==null?void 0:e.network_url)||window.location.origin)}). Once running, no internet connection is needed.</p>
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
  `,(h=s.querySelector("#hero-play-blockwood"))==null||h.addEventListener("click",()=>{n("/games/blockwood")}),(d=s.querySelector("#hero-browse-games"))==null||d.addEventListener("click",()=>{var m;(m=s.querySelector("#games-catalog"))==null||m.scrollIntoView({behavior:"smooth"})}),(u=s.querySelector("#featured-launch-btn"))==null||u.addEventListener("click",()=>{n("/games/blockwood")}),(f=s.querySelector("#manage-all-worlds-btn"))==null||f.addEventListener("click",()=>{n("/games/blockwood")});const l=s.querySelector("#recent-worlds-grid");if(l)for(const m of a){const v=document.createElement("article");v.className="world-card",v.innerHTML=`
        <div class="world-card-top">
          <h3 class="world-card-name">${At(m.name)}</h3>
          <span class="pill ${m.game_mode==="creative"?"pill-green":"pill-amber"}">
            ${m.game_mode==="creative"?"Creative":"Survival"}
          </span>
        </div>
        <div class="world-meta">
          <span>Biome: ${At(m.biome_preference)}</span>
          <span>•</span>
          <span>Saved ${At(wd(m.updated_at))}</span>
        </div>
        <div class="world-actions">
          <button class="btn btn-primary btn-sm" data-play-world="${At(m.world_id)}">Continue Playing</button>
        </div>
      `,v.querySelector("[data-play-world]").addEventListener("click",()=>{n(`/games/blockwood/play/${encodeURIComponent(m.world_id)}`)}),l.appendChild(v)}const c=s.querySelector("#games-grid");for(const m of o){const v=Cc(m.illustration_key),g=m.status==="playable",p=document.createElement("article");p.className=`game-card ${g?"playable":""}`,p.innerHTML=`
      <div class="game-card-art" style="background:${v.bg};">
        <span class="pill ${g?"pill-green":"pill-slate"} game-card-badge">
          ${g?"Playable":"Coming Soon"}
        </span>
        ${v.svg}
      </div>
      <div class="game-card-body">
        <span class="pill pill-sky" style="align-self:flex-start;">${At(m.category)}</span>
        <h3 class="game-card-title">${At(m.name)}</h3>
        <p class="game-card-desc">${At(m.tagline)}</p>
        <div class="game-card-footer">
          <span style="font-size:0.82rem;font-weight:800;color:var(--ink-muted);">Ages ${At(m.age_range)}</span>
          <button class="btn ${g?"btn-primary":"btn-secondary"} btn-sm" data-game-action>
            ${g?"Play":"Preview"}
          </button>
        </div>
      </div>
    `,p.querySelector("[data-game-action]").addEventListener("click",()=>{g?n(m.route):Tr({title:m.name,bodyHtml:`
            <div style="border-radius:16px;padding:14px;background:${v.bg};display:grid;place-items:center;margin-bottom:14px;">
              <div style="width:150px;">${v.svg}</div>
            </div>
            <span class="pill pill-amber" style="margin-bottom:10px;">Coming Soon to Blockwood Game Center</span>
            <p style="color:var(--ink-secondary);line-height:1.55;margin:10px 0 18px;">
              ${At(m.description)}
            </p>
            <div style="display:flex;justify-content:flex-end;gap:10px;">
              <button class="btn btn-primary btn-sm" id="preview-play-bw">Play Blockwood Instead</button>
              <button class="btn btn-secondary btn-sm" id="preview-close">Close</button>
            </div>
          `,onMount:y=>{y.querySelector("#preview-close").addEventListener("click",ai),y.querySelector("#preview-play-bw").addEventListener("click",()=>{ai(),n("/games/blockwood")})}})}),c.appendChild(p)}return s}function Iu({onAuthenticated:i}){const t=document.createElement("div");t.className="auth-page",t.innerHTML=`
    <div class="auth-shell">
      <div class="auth-brand">
        <div class="brand-badge">${_d()}</div>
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
  `;const e=t.querySelector("[data-error]"),n=t.querySelector('[data-form="login"]'),s=t.querySelector('[data-form="register"]'),o=t.querySelector('[data-panel="login"]'),r=t.querySelector('[data-panel="register"]');function a(h){e.hidden=!h,e.textContent=h||""}function l(h){const d=h==="login";t.querySelectorAll(".auth-tab").forEach(u=>{const f=u.dataset.tab===h;u.classList.toggle("active",f),u.setAttribute("aria-selected",f?"true":"false")}),o.hidden=!d,r.hidden=d,o.classList.toggle("active",d),r.classList.toggle("active",!d),a("")}t.querySelectorAll(".auth-tab").forEach(h=>{h.addEventListener("click",()=>l(h.dataset.tab))});async function c(h,d){a("");const u=new FormData(d),f=String(u.get("username")||"").trim(),m=String(u.get("password")||"").trim(),v=String(u.get("name")||"").trim();if(!f||!m){a("Enter a username and password.");return}if(m.length>8){a("Password can be at most 8 characters.");return}if(h==="register"&&!v){a("Please enter your name.");return}const g=d.querySelector(".auth-submit");g.disabled=!0;try{const p=h==="register"?await se.register({name:v,username:f,password:m}):await se.login({username:f,password:m});Ru({token:p.token,user:p.user}),i(p.user)}catch(p){a(At(p.message||"Could not sign in."))}finally{g.disabled=!1}}return n.addEventListener("submit",h=>{h.preventDefault(),c("login",n)}),s.addEventListener("submit",h=>{h.preventDefault(),c("register",s)}),t}function ta(){return Math.floor(Math.random()*99999999)+1e3}function Du({initialWorlds:i=[],onNavigate:t}){const e=document.createElement("main");let n=[...i];e.innerHTML=`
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
                <input id="cw-seed" type="number" min="1" max="2147483647" value="${ta()}" required />
                <button type="button" class="btn btn-secondary btn-sm" id="cw-rand-seed" title="Generate Random Seed">🎲</button>
              </div>
            </div>
            <div class="field">
              <label for="cw-mode">Game Mode</label>
              <select id="cw-mode">
                <option value="creative">Creative Mode (Unlimited Blocks)</option>
                <option value="survival">Survival Mode (Gather, Craft & Lives)</option>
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
                <option value="cozy">Cozy</option>
                <option value="standard" selected>Standard</option>
                <option value="vast">Vast Explorer</option>
              </select>
              <p style="margin:6px 0 0;font-size:0.78rem;color:#64748b;">Every world is infinite. You can walk as far as you like.</p>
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
  `,e.querySelector("#back-home-btn").addEventListener("click",()=>t("/")),e.querySelector("#cw-rand-seed").addEventListener("click",()=>{e.querySelector("#cw-seed").value=String(ta())});const s=e.querySelector("#cw-render"),o=e.querySelector("#cw-render-val");s.addEventListener("input",()=>{o.textContent=s.value});async function r(){try{n=await se.listWorlds(),a()}catch(l){Pe(l.message||"Could not refresh worlds")}}function a(){const l=e.querySelector("#lobby-worlds-grid");if(e.querySelector("#worlds-count").textContent=String(n.length),l.innerHTML="",n.length===0){l.innerHTML=`
        <div class="panel-card" style="grid-column:1 / -1;text-align:center;padding:38px 20px;">
          <h3 style="margin:0 0 8px;">No worlds yet!</h3>
          <p style="margin:0;color:var(--ink-secondary);">Use the "Create a New World" box above to start building your first Blockwood adventure.</p>
        </div>
      `;return}for(const c of n){const h=document.createElement("article");h.className="world-card",h.innerHTML=`
        <div class="world-card-top">
          <h3 class="world-card-name">${At(c.name)}</h3>
          <span class="pill ${c.game_mode==="creative"?"pill-green":"pill-amber"}">
            ${c.game_mode==="creative"?"Creative":"Survival"}
          </span>
        </div>
        <div class="world-meta">
          <span>Seed: <code>${At(c.seed)}</code></span>
          <span>•</span>
          <span>Biome: ${At(c.biome_preference)}</span>
          <span>•</span>
          <span>Rev #${At(c.revision)}</span>
        </div>
        <div style="font-size:0.84rem;color:var(--ink-muted);font-weight:700;">
          Last saved: ${At(wd(c.updated_at))}
        </div>
        <div class="world-actions">
          <button class="btn btn-primary btn-sm" data-play>▶ Play</button>
          <button class="btn btn-secondary btn-sm" data-rename>Rename</button>
          <a class="btn btn-secondary btn-sm" href="${se.exportWorldUrl(c.world_id)}" download>Export</a>
          <button class="btn btn-danger btn-sm" data-delete>Delete</button>
        </div>
      `,h.querySelector("[data-play]").addEventListener("click",()=>{t(`/games/blockwood/play/${encodeURIComponent(c.world_id)}`)}),h.querySelector("[data-rename]").addEventListener("click",()=>{Tr({title:"Rename World",bodyHtml:`
            <form id="rename-world-form">
              <div class="field" style="margin-bottom:16px;">
                <label for="rw-input">New World Name</label>
                <input id="rw-input" type="text" maxlength="60" value="${At(c.name)}" required />
              </div>
              <div style="display:flex;justify-content:flex-end;gap:10px;">
                <button type="button" class="btn btn-secondary btn-sm" id="rw-cancel">Cancel</button>
                <button type="submit" class="btn btn-primary btn-sm">Save Name</button>
              </div>
            </form>
          `,onMount:d=>{d.querySelector("#rw-cancel").addEventListener("click",ai),d.querySelector("#rename-world-form").addEventListener("submit",async u=>{u.preventDefault();const f=d.querySelector("#rw-input").value.trim();if(f)try{await se.renameWorld(c.world_id,f),ai(),Pe(`Renamed to "${f}"`),await r()}catch(m){Pe(m.message||"Failed to rename world")}})}})}),h.querySelector("[data-delete]").addEventListener("click",()=>{Tr({title:"Delete World?",bodyHtml:`
            <p style="margin-top:0;color:var(--ink-secondary);line-height:1.5;">
              Are you sure you want to permanently delete <strong>${At(c.name)}</strong>? This cannot be undone!
            </p>
            <div style="display:flex;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-secondary btn-sm" id="del-cancel">Keep World</button>
              <button type="button" class="btn btn-danger btn-sm" id="del-confirm">Yes, Delete</button>
            </div>
          `,onMount:d=>{d.querySelector("#del-cancel").addEventListener("click",ai),d.querySelector("#del-confirm").addEventListener("click",async()=>{try{await se.deleteWorld(c.world_id),ai(),Pe(`Deleted "${c.name}"`),await r()}catch(u){Pe(u.message||"Delete failed")}})}})}),l.appendChild(h)}}return e.querySelector("#refresh-worlds-btn").addEventListener("click",r),e.querySelector("#create-world-form").addEventListener("submit",async l=>{l.preventDefault();const c=e.querySelector("#cw-submit-btn");c.disabled=!0,c.textContent="Creating...";try{const h=await se.createWorld({name:e.querySelector("#cw-name").value.trim(),seed:Number(e.querySelector("#cw-seed").value)||ta(),game_mode:e.querySelector("#cw-mode").value,biome_preference:e.querySelector("#cw-biome").value,world_size:e.querySelector("#cw-size").value,render_distance:Number(e.querySelector("#cw-render").value)});Pe(`Created "${h.name}"!`),t(`/games/blockwood/play/${encodeURIComponent(h.world_id)}`)}catch(h){Pe(h.message||"Could not create world"),c.disabled=!1,c.textContent="Create & Launch World"}}),e.querySelector("#import-world-input").addEventListener("change",async l=>{var h;const c=(h=l.target.files)==null?void 0:h[0];if(c)try{const d=await c.text(),u=JSON.parse(d),f=await se.importWorld(u);Pe(`Imported "${f.name}"!`),await r()}catch(d){Pe(d.message||"Invalid world export file")}finally{l.target.value=""}}),a(),e}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jl="170",Nu=0,Lc=1,Uu=2,Md=1,Fr=2,oi=3,Li=0,Ue=1,en=2,Ci=0,Ts=1,ks=2,Pc=3,kc=4,zu=5,Xi=100,Fu=101,Ou=102,Bu=103,Gu=104,Hu=200,Vu=201,Wu=202,$u=203,Xa=204,Ya=205,qu=206,Xu=207,Yu=208,ju=209,Ku=210,Zu=211,Ju=212,Qu=213,tf=214,ja=0,Ka=1,Za=2,Is=3,Ja=4,Qa=5,tl=6,el=7,Sd=0,ef=1,nf=2,Ri=0,sf=1,of=2,rf=3,Or=4,af=5,lf=6,cf=7,Ed=300,Ds=301,Ns=302,nl=303,il=304,Br=306,ze=1e3,Ti=1001,sl=1002,$e=1003,hf=1004,Io=1005,Bn=1006,ea=1007,Ai=1008,ui=1009,Td=1010,Ad=1011,xo=1012,Kl=1013,ji=1014,Gn=1015,bo=1016,Zl=1017,Jl=1018,Us=1020,Cd=35902,Rd=1021,Ld=1022,In=1023,Pd=1024,kd=1025,As=1026,zs=1027,Ql=1028,tc=1029,Id=1030,ec=1031,nc=1033,yr=33776,xr=33777,br=33778,_r=33779,ol=35840,rl=35841,al=35842,ll=35843,cl=36196,hl=37492,dl=37496,ul=37808,fl=37809,pl=37810,ml=37811,gl=37812,vl=37813,yl=37814,xl=37815,bl=37816,_l=37817,wl=37818,Ml=37819,Sl=37820,El=37821,wr=36492,Tl=36494,Al=36495,Dd=36283,Cl=36284,Rl=36285,Ll=36286,df=3200,uf=3201,Nd=0,ff=1,Si="",me="srgb",Bs="srgb-linear",Gr="linear",ge="srgb",ss=7680,Ic=519,pf=512,mf=513,gf=514,Ud=515,vf=516,yf=517,xf=518,bf=519,Pl=35044,Dc="300 es",li=2e3,Ar=2001;class Gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nc=1234567;const Cs=Math.PI/180,Fs=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function _f(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wf(i,t,e){return i!==t?(e-i)/(t-i):0}function fo(i,t,e){return(1-e)*i+e*t}function Mf(i,t,e,n){return fo(i,t,1-Math.exp(-e*n))}function Sf(i,t=1){return t-Math.abs(ic(i,t*2)-t)}function Ef(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Af(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cf(i,t){return i+Math.random()*(t-i)}function Rf(i){return i*(.5-Math.random())}function Lf(i){i!==void 0&&(Nc=i);let t=Nc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pf(i){return i*Cs}function kf(i){return i*Fs}function If(i){return(i&i-1)===0&&i!==0}function Df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uf(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),d=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),m=r((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Hn={DEG2RAD:Cs,RAD2DEG:Fs,generateUUID:hi,clamp:ke,euclideanModulo:ic,mapLinear:_f,inverseLerp:wf,lerp:fo,damp:Mf,pingpong:Sf,smoothstep:Ef,smootherstep:Tf,randInt:Af,randFloat:Cf,randFloatSpread:Rf,seededRandom:Lf,degToRad:Pf,radToDeg:kf,isPowerOfTwo:If,ceilPowerOfTwo:Df,floorPowerOfTwo:Nf,setQuaternionFromProperEuler:Uf,normalize:pe,denormalize:Pn};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,o,r,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],b=s[4],x=s[7],E=s[2],S=s[5],M=s[8];return o[0]=r*v+a*y+l*E,o[3]=r*g+a*b+l*S,o[6]=r*p+a*x+l*M,o[1]=c*v+h*y+d*E,o[4]=c*g+h*b+d*S,o[7]=c*p+h*x+d*M,o[2]=u*v+f*y+m*E,o[5]=u*g+f*b+m*S,o[8]=u*p+f*x+m*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*o,f=c*o-r*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(na.makeScale(t,e)),this}rotate(t){return this.premultiply(na.makeRotation(-t)),this}translate(t,e){return this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const na=new Zt;function zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){const i=Cr("canvas");return i.style.display="block",i}const Uc={};function ho(i){i in Uc||(Uc[i]=!0,console.warn(i))}function Ff(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Of(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?Gr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const zc=[.64,.33,.3,.6,.15,.06],Fc=[.2126,.7152,.0722],Oc=[.3127,.329],Bc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[Bs]:{primaries:zc,whitePoint:Oc,transfer:Gr,toXYZ:Bc,fromXYZ:Gc,luminanceCoefficients:Fc,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:zc,whitePoint:Oc,transfer:ge,toXYZ:Bc,fromXYZ:Gc,luminanceCoefficients:Fc,outputColorSpaceConfig:{drawingBufferColorSpace:me}}});let os;class Gf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{os===void 0&&(os=Cr("canvas")),os.width=t.width,os.height=t.height;const n=os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=di(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hf=0;class Fd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ia(s[r].image)):o.push(ia(s[r]))}else o=ia(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vf=0;class qe extends Gs{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=Ti,s=Ti,o=Bn,r=Ai,a=In,l=ui,c=qe.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=hi(),this.name="",this.source=new Fd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ze:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ze:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Ed;qe.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,x=(f+1)/2,E=(p+1)/2,S=(h+u)/4,M=(d+v)/4,A=(m+g)/4;return b>x&&b>E?b<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(b),s=S/n,o=M/n):x>E?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=S/s,o=A/s):E<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),n=M/o,s=A/o),this.set(n,s,o,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wf extends Gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Fd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends Wf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Od extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $f extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _o{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=o[r+0],f=o[r+1],m=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==m){let g=1-a;const p=l*u+c*f+h*m+d*v,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const E=Math.sqrt(b),S=Math.atan2(E,p*y);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}const x=a*y;if(l=l*g+u*x,c=c*g+f*x,h=h*g+m*x,d=d*g+v*x,g===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=o[r],u=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(o/2),u=l(n/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new O,Hc=new _o;class ts{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Tn):Tn.fromBufferAttribute(o,r),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),No.subVectors(this.max,qs),rs.subVectors(t.a,qs),as.subVectors(t.b,qs),ls.subVectors(t.c,qs),mi.subVectors(as,rs),gi.subVectors(ls,as),Ii.subVectors(rs,ls);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ii.z,Ii.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ii.z,0,-Ii.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ii.y,Ii.x,0];return!oa(e,rs,as,ls,No)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,rs,as,ls,No))?!1:(Uo.crossVectors(mi,gi),e=[Uo.x,Uo.y,Uo.z],oa(e,rs,as,ls,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Qn=[new O,new O,new O,new O,new O,new O,new O,new O],Tn=new O,Do=new ts,rs=new O,as=new O,ls=new O,mi=new O,gi=new O,Ii=new O,qs=new O,No=new O,Uo=new O,Di=new O;function oa(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Di.fromArray(i,o);const a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const qf=new ts,Xs=new O,ra=new O;class es{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);const e=Xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(ra)),this.expandByPoint(Xs.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new O,aa=new O,zo=new O,vi=new O,la=new O,Fo=new O,ca=new O;class sc{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){aa.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(aa);const o=t.distanceTo(e)*.5,r=-this.direction.dot(zo),a=vi.dot(this.direction),l=-vi.dot(zo),c=vi.lengthSq(),h=Math.abs(1-r*r);let d,u,f,m;if(h>0)if(d=r*l-a,u=r*a-l,m=o*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(aa).addScaledVector(zo,u),f}intersectSphere(t,e){ti.subVectors(t.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,o){la.subVectors(e,t),Fo.subVectors(n,t),ca.crossVectors(la,Fo);let r=this.direction.dot(ca),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;vi.subVectors(this.origin,t);const l=a*this.direction.dot(Fo.crossVectors(vi,Fo));if(l<0)return null;const c=a*this.direction.dot(la.cross(vi));if(c<0||l+c>r)return null;const h=-a*vi.dot(ca);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,s,o,r,a,l,c,h,d,u,f,m,v,g){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,d,u,f,m,v,g)}set(t,e,n,s,o,r,a,l,c,h,d,u,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),o=1/cs.setFromMatrixColumn(t,1).length(),r=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const u=r*h,f=r*d,m=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=m+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u+v*a,e[4]=m*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-m,e[6]=v+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u-v*a,e[4]=-r*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*h,e[9]=v-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,m=a*h,v=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,f=r*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,Yf)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),yi.crossVectors(n,ln),yi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),yi.crossVectors(n,ln)),yi.normalize(),Oo.crossVectors(ln,yi),s[0]=yi.x,s[4]=Oo.x,s[8]=ln.x,s[1]=yi.y,s[5]=Oo.y,s[9]=ln.y,s[2]=yi.z,s[6]=Oo.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],b=n[7],x=n[11],E=n[15],S=s[0],M=s[4],A=s[8],_=s[12],w=s[1],C=s[5],H=s[9],D=s[13],k=s[2],F=s[6],P=s[10],U=s[14],z=s[3],N=s[7],B=s[11],G=s[15];return o[0]=r*S+a*w+l*k+c*z,o[4]=r*M+a*C+l*F+c*N,o[8]=r*A+a*H+l*P+c*B,o[12]=r*_+a*D+l*U+c*G,o[1]=h*S+d*w+u*k+f*z,o[5]=h*M+d*C+u*F+f*N,o[9]=h*A+d*H+u*P+f*B,o[13]=h*_+d*D+u*U+f*G,o[2]=m*S+v*w+g*k+p*z,o[6]=m*M+v*C+g*F+p*N,o[10]=m*A+v*H+g*P+p*B,o[14]=m*_+v*D+g*U+p*G,o[3]=y*S+b*w+x*k+E*z,o[7]=y*M+b*C+x*F+E*N,o[11]=y*A+b*H+x*P+E*B,o[15]=y*_+b*D+x*U+E*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+o*l*d-s*c*d-o*a*u+n*c*u+s*a*f-n*l*f)+v*(+e*l*f-e*c*u+o*r*u-s*r*f+s*c*h-o*l*h)+g*(+e*c*d-e*a*f-o*r*d+n*r*f+o*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=d*g*c-v*u*c+v*l*f-a*g*f-d*l*p+a*u*p,b=m*u*c-h*g*c-m*l*f+r*g*f+h*l*p-r*u*p,x=h*v*c-m*d*c+m*a*f-r*v*f-h*a*p+r*d*p,E=m*d*l-h*v*l-m*a*u+r*v*u+h*a*g-r*d*g,S=e*y+n*b+s*x+o*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/S;return t[0]=y*M,t[1]=(v*u*o-d*g*o-v*s*f+n*g*f+d*s*p-n*u*p)*M,t[2]=(a*g*o-v*l*o+v*s*c-n*g*c-a*s*p+n*l*p)*M,t[3]=(d*l*o-a*u*o-d*s*c+n*u*c+a*s*f-n*l*f)*M,t[4]=b*M,t[5]=(h*g*o-m*u*o+m*s*f-e*g*f-h*s*p+e*u*p)*M,t[6]=(m*l*o-r*g*o-m*s*c+e*g*c+r*s*p-e*l*p)*M,t[7]=(r*u*o-h*l*o+h*s*c-e*u*c-r*s*f+e*l*f)*M,t[8]=x*M,t[9]=(m*d*o-h*v*o-m*n*f+e*v*f+h*n*p-e*d*p)*M,t[10]=(r*v*o-m*a*o+m*n*c-e*v*c-r*n*p+e*a*p)*M,t[11]=(h*a*o-r*d*o-h*n*c+e*d*c+r*n*f-e*a*f)*M,t[12]=E*M,t[13]=(h*v*s-m*d*s+m*n*u-e*v*u-h*n*g+e*d*g)*M,t[14]=(m*a*s-r*v*s-m*n*l+e*v*l+r*n*g-e*a*g)*M,t[15]=(r*d*s-h*a*s+h*n*l-e*d*l-r*n*u+e*a*u)*M,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,u=o*c,f=o*h,m=o*d,v=r*h,g=r*d,p=a*d,y=l*c,b=l*h,x=l*d,E=n.x,S=n.y,M=n.z;return s[0]=(1-(v+p))*E,s[1]=(f+x)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(u+p))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(m+b)*M,s[9]=(g-y)*M,s[10]=(1-(u+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=cs.set(s[0],s[1],s[2]).length();const r=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);const c=1/o,h=1/r,d=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,e.setFromRotationMatrix(An),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=li){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,m;if(a===li)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===Ar)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=li){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(r-o),u=(e+t)*c,f=(n+s)*h;let m,v;if(a===li)m=(r+o)*d,v=-2*d;else if(a===Ar)m=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cs=new O,An=new ue,Xf=new O(0,0,0),Yf=new O(1,1,1),yi=new O,Oo=new O,ln=new O,Vc=new ue,Wc=new _o;class $n{constructor(t=0,e=0,n=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Bd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jf=0;const $c=new O,hs=new _o,ei=new ue,Bo=new O,Ys=new O,Kf=new O,Zf=new _o,qc=new O(1,0,0),Xc=new O(0,1,0),Yc=new O(0,0,1),jc={type:"added"},Jf={type:"removed"},ds={type:"childadded",child:null},ha={type:"childremoved",child:null};class ye extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new O,e=new $n,n=new _o,s=new O(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Zt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Xc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Xc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bo.copy(t):Bo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Ys,Bo,this.up):ei.lookAt(Bo,Ys,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ei),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jf),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new O(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new O,ni=new O,da=new O,ii=new O,us=new O,fs=new O,Kc=new O,ua=new O,fa=new O,pa=new O,ma=new ve,ga=new ve,va=new ve;class dn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Cn.subVectors(s,e),ni.subVectors(n,e),da.subVectors(t,e);const r=Cn.dot(Cn),a=Cn.dot(ni),l=Cn.dot(da),c=ni.dot(ni),h=ni.dot(da),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,m=(r*h-a*l)*u;return o.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ii.x),l.addScaledVector(r,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return ma.setScalar(0),ga.setScalar(0),va.setScalar(0),ma.fromBufferAttribute(t,e),ga.fromBufferAttribute(t,n),va.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ma,o.x),r.addScaledVector(ga,o.y),r.addScaledVector(va,o.z),r}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ni.subVectors(t,e),Cn.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Cn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;us.subVectors(s,n),fs.subVectors(o,n),ua.subVectors(t,n);const l=us.dot(ua),c=fs.dot(ua);if(l<=0&&c<=0)return e.copy(n);fa.subVectors(t,s);const h=us.dot(fa),d=fs.dot(fa);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(us,r);pa.subVectors(t,o);const f=us.dot(pa),m=fs.dot(pa);if(m>=0&&f<=m)return e.copy(o);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(fs,a);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Kc.subVectors(o,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Kc,a);const p=1/(g+v+u);return r=v*p,a=u*p,e.copy(n).addScaledVector(us,r).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=ic(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=ya(r,o,t+1/3),this.g=ya(r,o,t),this.b=ya(r,o,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=me){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){const n=Gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return oe.fromWorkingColorSpace(Ve.copy(this),t),Math.round(ke(Ve.r*255,0,255))*65536+Math.round(ke(Ve.g*255,0,255))*256+Math.round(ke(Ve.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,o=Ve.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=me){oe.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Go);const n=fo(xi.h,Go.h,e),s=fo(xi.s,Go.s,e),o=fo(xi.l,Go.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new kt;kt.NAMES=Gd;let Qf=0;class Pi extends Gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=hi(),this.name="",this.blending=Ts,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=Ya,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Te extends Pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new O,Ho=new xt;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),o=pe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pl&&(t.usage=this.usage),t}}class Hd extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vd extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let tp=0;const gn=new ue,xa=new ye,ps=new O,cn=new ts,js=new ts,Ne=new O;class _e extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?Vd:Hd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Zt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];cn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];js.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(cn.min,js.min),cn.expandByPoint(Ne),Ne.addVectors(cn.max,js.max),cn.expandByPoint(Ne)):(cn.expandByPoint(js.min),cn.expandByPoint(js.max))}cn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ne.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(t,c),Ne.add(ps)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;const c=new O,h=new O,d=new O,u=new xt,f=new xt,m=new xt,v=new O,g=new O;function p(A,_,w){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,w),u.fromBufferAttribute(o,A),f.fromBufferAttribute(o,_),m.fromBufferAttribute(o,w),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(C),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[A].add(v),a[_].add(v),a[w].add(v),l[A].add(g),l[_].add(g),l[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,_=y.length;A<_;++A){const w=y[A],C=w.start,H=w.count;for(let D=C,k=C+H;D<k;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const b=new O,x=new O,E=new O,S=new O;function M(A){E.fromBufferAttribute(s,A),S.copy(E);const _=a[A];b.copy(_),b.sub(E.multiplyScalar(E.dot(_))).normalize(),x.crossVectors(S,_);const C=x.dot(l[A])<0?-1:1;r.setXYZW(A,b.x,b.y,b.z,C)}for(let A=0,_=y.length;A<_;++A){const w=y[A],C=w.start,H=w.count;for(let D=C,k=C+H;D<k;D+=3)M(t.getX(D+0)),M(t.getX(D+1)),M(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new O,o=new O,r=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Be(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zc=new ue,Ni=new sc,Vo=new es,Jc=new O,Wo=new O,$o=new O,qo=new O,ba=new O,Xo=new O,Qc=new O,Yo=new O;class Z extends ye{constructor(t=new _e,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Xo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],d=o[l];h!==0&&(ba.fromBufferAttribute(d,t),r?Xo.addScaledVector(ba,h):Xo.addScaledVector(ba.sub(e),h))}e.add(Xo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(o),Ni.copy(t.ray).recast(t.near),!(Vo.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Vo,Jc)===null||Ni.origin.distanceToSquared(Jc)>(t.far-t.near)**2))&&(Zc.copy(o).invert(),Ni.copy(t.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,E=b;x<E;x+=3){const S=a.getX(x),M=a.getX(x+1),A=a.getX(x+2);s=jo(this,p,t,n,c,h,d,S,M,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=a.getX(g),b=a.getX(g+1),x=a.getX(g+2);s=jo(this,r,t,n,c,h,d,y,b,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,E=b;x<E;x+=3){const S=x,M=x+1,A=x+2;s=jo(this,p,t,n,c,h,d,S,M,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=g,b=g+1,x=g+2;s=jo(this,r,t,n,c,h,d,y,b,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function ep(i,t,e,n,s,o,r,a){let l;if(t.side===Ue?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===Li,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:i}}function jo(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Wo),i.getVertexPosition(l,$o),i.getVertexPosition(c,qo);const h=ep(i,t,e,n,Wo,$o,qo,Qc);if(h){const d=new O;dn.getBarycoord(Qc,Wo,$o,qo,d),s&&(h.uv=dn.getInterpolatedAttribute(s,a,l,c,d,new xt)),o&&(h.uv1=dn.getInterpolatedAttribute(o,a,l,c,d,new xt)),r&&(h.normal=dn.getInterpolatedAttribute(r,a,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new O,materialIndex:0};dn.getNormal(Wo,$o,qo,u.normal),h.face=u,h.barycoord=d}return h}class Lt extends _e{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,r,o,0),m("z","y","x",1,-1,n,e,-t,r,o,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,o,4),m("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function m(v,g,p,y,b,x,E,S,M,A,_){const w=x/M,C=E/A,H=x/2,D=E/2,k=S/2,F=M+1,P=A+1;let U=0,z=0;const N=new O;for(let B=0;B<P;B++){const G=B*C-D;for(let $=0;$<F;$++){const J=$*w-H;N[v]=J*y,N[g]=G*b,N[p]=k,c.push(N.x,N.y,N.z),N[v]=0,N[g]=0,N[p]=S>0?1:-1,h.push(N.x,N.y,N.z),d.push($/M),d.push(1-B/A),U+=1}}for(let B=0;B<A;B++)for(let G=0;G<M;G++){const $=u+G+F*B,J=u+G+F*(B+1),I=u+(G+1)+F*(B+1),V=u+(G+1)+F*B;l.push($,J,V),l.push(J,I,V),z+=6}a.addGroup(f,z,_),f+=z,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Os(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){const t={};for(let e=0;e<i.length;e++){const n=Os(i[e]);for(const s in n)t[s]=n[s]}return t}function np(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const ip={clone:Os,merge:je};var sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends Pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $d extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new O,th=new xt,eh=new xt;class Oe extends $d{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,th,eh),e.subVectors(eh,th)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ms=-90,gs=1;class rp extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Oe(ms,gs,t,e);s.layers=this.layers,this.add(s);const o=new Oe(ms,gs,t,e);o.layers=this.layers,this.add(o);const r=new Oe(ms,gs,t,e);r.layers=this.layers,this.add(r);const a=new Oe(ms,gs,t,e);a.layers=this.layers,this.add(a);const l=new Oe(ms,gs,t,e);l.layers=this.layers,this.add(l);const c=new Oe(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class qd extends qe{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ap extends Ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),o=new qn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Ci});o.uniforms.tEquirect.value=e;const r=new Z(s,o),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Bn),new rp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const _a=new O,lp=new O,cp=new Zt;class Wi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=_a.subVectors(n,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cp.getNormalMatrix(t),s=this.coplanarPoint(_a).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new es,Ko=new O;class oc{constructor(t=new Wi,e=new Wi,n=new Wi,s=new Wi,o=new Wi,r=new Wi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],y=s[13],b=s[14],x=s[15];if(n[0].setComponents(l-o,u-c,g-f,x-p).normalize(),n[1].setComponents(l+o,u+c,g+f,x+p).normalize(),n[2].setComponents(l+r,u+h,g+m,x+y).normalize(),n[3].setComponents(l-r,u-h,g-m,x-y).normalize(),n[4].setComponents(l-a,u-d,g-v,x-b).normalize(),e===li)n[5].setComponents(l+a,u+d,g+v,x+b).normalize();else if(e===Ar)n[5].setComponents(a,d,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xd(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function hp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class pn extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*u-r;for(let b=0;b<c;b++){const x=b*d-o;m.push(x,-y,0),v.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const b=y+c*p,x=y+c*(p+1),E=y+1+c*(p+1),S=y+1+c*p;f.push(b,x,S),f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.width,t.height,t.widthSegments,t.heightSegments)}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Up=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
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
#endif`,cm=`struct PhysicalMaterial {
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
}`,hm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,P0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,D0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,U0=`#define TOON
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
}`,z0=`#define TOON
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
}`,F0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:dp,alphahash_pars_fragment:up,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:vp,aomap_pars_fragment:yp,batching_pars_vertex:xp,batching_vertex:bp,begin_vertex:_p,beginnormal_vertex:wp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Rp,color_fragment:Lp,color_pars_fragment:Pp,color_pars_vertex:kp,color_vertex:Ip,common:Dp,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Up,displacementmap_pars_vertex:zp,displacementmap_vertex:Fp,emissivemap_fragment:Op,emissivemap_pars_fragment:Bp,colorspace_fragment:Gp,colorspace_pars_fragment:Hp,envmap_fragment:Vp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:$p,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:Xp,fog_vertex:Yp,fog_pars_vertex:jp,fog_fragment:Kp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:om,lights_phong_fragment:rm,lights_phong_pars_fragment:am,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:dm,lights_fragment_end:um,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:vm,map_pars_fragment:ym,map_particle_fragment:xm,map_particle_pars_fragment:bm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:wm,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:Em,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Cm,normal_fragment_maps:Rm,normal_pars_fragment:Lm,normal_pars_vertex:Pm,normal_vertex:km,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:zm,opaque_fragment:Fm,packing:Om,premultiplied_alpha_fragment:Bm,project_vertex:Gm,dithering_fragment:Hm,dithering_pars_fragment:Vm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Xm,shadowmap_vertex:Ym,shadowmask_pars_fragment:jm,skinbase_vertex:Km,skinning_pars_vertex:Zm,skinning_vertex:Jm,skinnormal_vertex:Qm,specularmap_fragment:t0,specularmap_pars_fragment:e0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:o0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:l0,worldpos_vertex:c0,background_vert:h0,background_frag:d0,backgroundCube_vert:u0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:v0,distanceRGBA_vert:y0,distanceRGBA_frag:x0,equirect_vert:b0,equirect_frag:_0,linedashed_vert:w0,linedashed_frag:M0,meshbasic_vert:S0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:C0,meshmatcap_frag:R0,meshnormal_vert:L0,meshnormal_frag:P0,meshphong_vert:k0,meshphong_frag:I0,meshphysical_vert:D0,meshphysical_frag:N0,meshtoon_vert:U0,meshtoon_frag:z0,points_vert:F0,points_frag:O0,shadow_vert:B0,shadow_frag:G0,sprite_vert:H0,sprite_frag:V0},St={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},On={basic:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:je([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:je([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:je([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:je([St.points,St.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:je([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:je([St.common,St.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:je([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:je([St.sprite,St.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:je([St.common,St.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:je([St.lights,St.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};On.physical={uniforms:je([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Zo={r:0,b:0,g:0},zi=new $n,W0=new ue;function $0(i,t,e,n,s,o,r){const a=new kt(0);let l=o===!0?0:1,c,h,d=null,u=0,f=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function v(y){let b=!1;const x=m(y);x===null?p(a,l):x&&x.isColor&&(p(x,1),b=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,b){const x=m(b);x&&(x.isCubeTexture||x.mapping===Br)?(h===void 0&&(h=new Z(new Lt(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Os(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(b.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(zi)),h.material.toneMapped=oe.getTransfer(x.colorSpace)!==ge,(d!==x||u!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Z(new pn(2,2),new qn({name:"BackgroundMaterial",uniforms:Os(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=oe.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(Zo,Wd(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,b,r)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:g}}function q0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(w,C,H,D,k){let F=!1;const P=d(D,H,C);o!==P&&(o=P,c(o.object)),F=f(w,D,H,k),F&&m(w,D,H,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,x(w,C,H,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,C,H){const D=H.wireframe===!0;let k=n[w.id];k===void 0&&(k={},n[w.id]=k);let F=k[C.id];F===void 0&&(F={},k[C.id]=F);let P=F[D];return P===void 0&&(P=u(l()),F[D]=P),P}function u(w){const C=[],H=[],D=[];for(let k=0;k<e;k++)C[k]=0,H[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,C,H,D){const k=o.attributes,F=C.attributes;let P=0;const U=H.getAttributes();for(const z in U)if(U[z].location>=0){const B=k[z];let G=F[z];if(G===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),B===void 0||B.attribute!==G||G&&B.data!==G.data)return!0;P++}return o.attributesNum!==P||o.index!==D}function m(w,C,H,D){const k={},F=C.attributes;let P=0;const U=H.getAttributes();for(const z in U)if(U[z].location>=0){let B=F[z];B===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));const G={};G.attribute=B,B&&B.data&&(G.data=B.data),k[z]=G,P++}o.attributes=k,o.attributesNum=P,o.index=D}function v(){const w=o.newAttributes;for(let C=0,H=w.length;C<H;C++)w[C]=0}function g(w){p(w,0)}function p(w,C){const H=o.newAttributes,D=o.enabledAttributes,k=o.attributeDivisors;H[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),k[w]!==C&&(i.vertexAttribDivisor(w,C),k[w]=C)}function y(){const w=o.newAttributes,C=o.enabledAttributes;for(let H=0,D=C.length;H<D;H++)C[H]!==w[H]&&(i.disableVertexAttribArray(H),C[H]=0)}function b(w,C,H,D,k,F,P){P===!0?i.vertexAttribIPointer(w,C,H,k,F):i.vertexAttribPointer(w,C,H,D,k,F)}function x(w,C,H,D){v();const k=D.attributes,F=H.getAttributes(),P=C.defaultAttributeValues;for(const U in F){const z=F[U];if(z.location>=0){let N=k[U];if(N===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(N=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(N=w.instanceColor)),N!==void 0){const B=N.normalized,G=N.itemSize,$=t.get(N);if($===void 0)continue;const J=$.buffer,I=$.type,V=$.bytesPerElement,Q=I===i.INT||I===i.UNSIGNED_INT||N.gpuType===Kl;if(N.isInterleavedBufferAttribute){const tt=N.data,ht=tt.stride,X=N.offset;if(tt.isInstancedInterleavedBuffer){for(let st=0;st<z.locationSize;st++)p(z.location+st,tt.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let st=0;st<z.locationSize;st++)g(z.location+st);i.bindBuffer(i.ARRAY_BUFFER,J);for(let st=0;st<z.locationSize;st++)b(z.location+st,G/z.locationSize,I,B,ht*V,(X+G/z.locationSize*st)*V,Q)}else{if(N.isInstancedBufferAttribute){for(let tt=0;tt<z.locationSize;tt++)p(z.location+tt,N.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let tt=0;tt<z.locationSize;tt++)g(z.location+tt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let tt=0;tt<z.locationSize;tt++)b(z.location+tt,G/z.locationSize,I,B,G*V,G/z.locationSize*tt*V,Q)}}else if(P!==void 0){const B=P[U];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(z.location,B);break;case 3:i.vertexAttrib3fv(z.location,B);break;case 4:i.vertexAttrib4fv(z.location,B);break;default:i.vertexAttrib1fv(z.location,B)}}}}y()}function E(){A();for(const w in n){const C=n[w];for(const H in C){const D=C[H];for(const k in D)h(D[k].object),delete D[k];delete C[H]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const C=n[w.id];for(const H in C){const D=C[H];for(const k in D)h(D[k].object),delete D[k];delete C[H]}delete n[w.id]}function M(w){for(const C in n){const H=n[C];if(H[w.id]===void 0)continue;const D=H[w.id];for(const k in D)h(D[k].object),delete D[k];delete H[w.id]}}function A(){_(),r=!0,o!==s&&(o=s,c(o.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function X0(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Y0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==In&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const A=M===bo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ui&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Gn&&!A)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:E,maxSamples:S}}function j0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Wi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||o&&!g)o?h(null):c();else{const y=o?0:n,b=y*4;let x=p.clippingState||null;l.value=x,x=h(m,u,b,f);for(let E=0;E!==b;++E)x[E]=e[E];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,x=f;b!==v;++b,x+=4)r.copy(d[b]).applyMatrix4(y,a),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function K0(i){let t=new WeakMap;function e(r,a){return a===nl?r.mapping=Ds:a===il&&(r.mapping=Ns),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===nl||a===il)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new ap(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Yd extends $d{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Es=4,nh=[.125,.215,.35,.446,.526,.582],Yi=20,wa=new Yd,ih=new kt;let Ma=null,Sa=0,Ea=0,Ta=!1;const $i=(1+Math.sqrt(5))/2,vs=1/$i,sh=[new O(-$i,vs,0),new O($i,vs,0),new O(-vs,0,$i),new O(vs,0,$i),new O(0,$i,-vs),new O(0,$i,vs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class kl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,Sa,Ea),this._renderer.xr.enabled=Ta,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:bo,format:In,colorSpace:Bs,depthBuffer:!1},s=oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z0(o)),this._blurMaterial=J0(o,t,e)}return s}_compileMaterial(t){const e=new Z(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,s){const a=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(ih),h.toneMapping=Ri,h.autoClear=!1;const f=new Te({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),m=new Z(new Lt,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(ih),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const b=this._cubeSize;Jo(s,y*b,p>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ds||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Z(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Jo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,wa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=sh[(s-o-1)%sh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Z(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),v=o/m,g=isFinite(o)?1+Math.floor(h*v):Yi;g>Yi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);const p=[];let y=0;for(let M=0;M<Yi;++M){const A=M/v,_=Math.exp(-A*A/2);p.push(_),M===0?y+=_:M<g&&(y+=2*_)}for(let M=0;M<p.length;M++)p[M]=p[M]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-n;const x=this._sizeLods[s],E=3*x*(s>b-Es?s-b+Es:0),S=4*(this._cubeSize-x);Jo(e,E,S,3*x,2*x),l.setRenderTarget(e),l.render(d,wa)}}function Z0(i){const t=[],e=[],n=[];let s=i;const o=i-Es+1+nh.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Es?l=nh[r-i+Es-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),b=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let S=0;S<f;S++){const M=S%3*2/3-1,A=S>2?0:-1,_=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];y.set(_,v*m*S),b.set(u,g*m*S);const w=[S,S,S,S,S,S];x.set(w,p*m*S)}const E=new _e;E.setAttribute("position",new Be(y,v)),E.setAttribute("uv",new Be(b,g)),E.setAttribute("faceIndex",new Be(x,p)),t.push(E),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function oh(i,t,e){const n=new Ki(i,t,e);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function J0(i,t,e){const n=new Float32Array(Yi),s=new O(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function rh(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function ah(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function rc(){return`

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
	`}function Q0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===nl||l===il,h=l===Ds||l===Ns;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new kl(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new kl(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function tg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function eg(i,t,e,n){const s={},o=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)t.update(u[m],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let b=0,x=y.length;b<x;b+=3){const E=y[b+0],S=y[b+1],M=y[b+2];u.push(E,S,S,M,M,E)}}else if(m!==void 0){const y=m.array;v=m.version;for(let b=0,x=y.length/3-1;b<x;b+=3){const E=b+0,S=b+1,M=b+2;u.push(E,S,S,M,M,E)}}else return;const g=new(zd(u)?Vd:Hd)(u,1);g.version=v;const p=o.get(d);p&&t.remove(p),o.set(d,g)}function h(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function ng(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,o,u*r,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ig(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,t,e){const n=new WeakMap,s=new ve;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let E=a.attributes.position.count*x,S=1;E>t.maxTextureSize&&(S=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const M=new Float32Array(E*S*4*d),A=new Od(M,E,S,d);A.type=Gn,A.needsUpdate=!0;const _=x*4;for(let C=0;C<d;C++){const H=p[C],D=y[C],k=b[C],F=E*S*4*C;for(let P=0;P<H.count;P++){const U=P*_;m===!0&&(s.fromBufferAttribute(H,P),M[F+U+0]=s.x,M[F+U+1]=s.y,M[F+U+2]=s.z,M[F+U+3]=0),v===!0&&(s.fromBufferAttribute(D,P),M[F+U+4]=s.x,M[F+U+5]=s.y,M[F+U+6]=s.z,M[F+U+7]=0),g===!0&&(s.fromBufferAttribute(k,P),M[F+U+8]=s.x,M[F+U+9]=s.y,M[F+U+10]=s.z,M[F+U+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new xt(E,S)},n.set(a,u),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function og(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class jd extends qe{constructor(t,e,n,s,o,r,a,l,c,h=As){if(h!==As&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=ji),n===void 0&&h===zs&&(n=Us),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Kd=new qe,lh=new jd(1,1),Zd=new Od,Jd=new $f,Qd=new qd,ch=[],hh=[],dh=new Float32Array(16),uh=new Float32Array(9),fh=new Float32Array(4);function Hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=ch[s];if(o===void 0&&(o=new Float32Array(s),ch[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hr(i,t){let e=hh[t];e===void 0&&(e=new Int32Array(t),hh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function hg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),De(e,n)}}function dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),De(e,n)}}function ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;dh.set(n),i.uniformMatrix4fv(this.addr,!1,dh),De(e,n)}}function fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function _g(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(lh.compareFunction=Ud,o=lh):o=Kd,e.setTexture2D(t||o,s)}function wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jd,s)}function Mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qd,s)}function Sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zd,s)}function Eg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return dg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return yg;case 36295:return xg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Tg(i,t){i.uniform1fv(this.addr,t)}function Ag(i,t){const e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){const e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Rg(i,t){const e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function Lg(i,t){const e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pg(i,t){const e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kg(i,t){const e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ig(i,t){i.uniform1iv(this.addr,t)}function Dg(i,t){i.uniform2iv(this.addr,t)}function Ng(i,t){i.uniform3iv(this.addr,t)}function Ug(i,t){i.uniform4iv(this.addr,t)}function zg(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function Og(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function Gg(i,t,e){const n=this.cache,s=t.length,o=Hr(e,s);Ie(n,o)||(i.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Kd,o[r])}function Hg(i,t,e){const n=this.cache,s=t.length,o=Hr(e,s);Ie(n,o)||(i.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Jd,o[r])}function Vg(i,t,e){const n=this.cache,s=t.length,o=Hr(e,s);Ie(n,o)||(i.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Qd,o[r])}function Wg(i,t,e){const n=this.cache,s=t.length,o=Hr(e,s);Ie(n,o)||(i.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Zd,o[r])}function $g(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Lg;case 35675:return Pg;case 35676:return kg;case 5124:case 35670:return Ig;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return zg;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}class qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Eg(e.type)}}class Xg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$g(e.type)}}class Yg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function ph(i,t){i.seq.push(t),i.map[t.id]=t}function jg(i,t,e){const n=i.name,s=n.length;for(Aa.lastIndex=0;;){const o=Aa.exec(n),r=Aa.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){ph(e,c===void 0?new qg(a,i,t):new Xg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Yg(a),ph(e,d)),e=d}}}class Mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);jg(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function mh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Kg=37297;let Zg=0;function Jg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const gh=new Zt;function Qg(i){oe._getMatrix(gh,oe.workingColorSpace,i);const t=`mat3( ${gh.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Jg(i.getShaderSource(t),r)}else return s}function tv(i,t){const e=Qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ev(i,t){let e;switch(t){case sf:e="Linear";break;case of:e="Reinhard";break;case rf:e="Cineon";break;case Or:e="ACESFilmic";break;case lf:e="AgX";break;case cf:e="Neutral";break;case af:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qo=new O;function nv(){oe.getLuminanceCoefficients(Qo);const i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function sv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function uo(i){return i!==""}function yh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(rv,lv)}const av=new Map;function lv(i,t){let e=Jt[t];if(e===void 0){const n=av.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}const cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(cv,hv)}function hv(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function _h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fr?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function uv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Ns:t="ENVMAP_TYPE_CUBE";break;case Br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ns:t="ENVMAP_MODE_REFRACTION";break}return t}function pv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sd:t="ENVMAP_BLENDING_MULTIPLY";break;case ef:t="ENVMAP_BLENDING_MIX";break;case nf:t="ENVMAP_BLENDING_ADD";break}return t}function mv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function gv(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=dv(e),c=uv(e),h=fv(e),d=pv(e),u=mv(e),f=iv(e),m=sv(o),v=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(uo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(g=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,tv("linearToOutputTexel",e.outputColorSpace),nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),r=Il(r),r=yh(r,e),r=xh(r,e),a=Il(a),a=yh(a,e),a=xh(a,e),r=bh(r),a=bh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+g+r,x=y+p+a,E=mh(s,s.VERTEX_SHADER,b),S=mh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(C){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(E).trim(),k=s.getShaderInfoLog(S).trim();let F=!0,P=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,S);else{const U=vh(s,E,"vertex"),z=vh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+U+`
`+z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(D===""||k==="")&&(P=!1);P&&(C.diagnostics={runnable:F,programLog:H,vertexShader:{log:D,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(E),s.deleteShader(S),A=new Mr(s,v),_=ov(s,v)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,Kg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}let vv=0;class yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xv(t),e.set(t,n)),n}}class xv{constructor(t){this.id=vv++,this.code=t,this.usedTimes=0}}function bv(i,t,e,n,s,o,r){const a=new Bd,l=new yv,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,w,C,H,D){const k=H.fog,F=D.geometry,P=_.isMeshStandardMaterial?H.environment:null,U=(_.isMeshStandardMaterial?e:t).get(_.envMap||P),z=U&&U.mapping===Br?U.image.height:null,N=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,G=B!==void 0?B.length:0;let $=0;F.morphAttributes.position!==void 0&&($=1),F.morphAttributes.normal!==void 0&&($=2),F.morphAttributes.color!==void 0&&($=3);let J,I,V,Q;if(N){const fe=On[N];J=fe.vertexShader,I=fe.fragmentShader}else J=_.vertexShader,I=_.fragmentShader,l.update(_),V=l.getVertexShaderID(_),Q=l.getFragmentShaderID(_);const tt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,st=D.isBatchedMesh===!0,ut=!!_.map,dt=!!_.matcap,Mt=!!U,W=!!_.aoMap,Ot=!!_.lightMap,Ht=!!_.bumpMap,Vt=!!_.normalMap,ft=!!_.displacementMap,Nt=!!_.emissiveMap,pt=!!_.metalnessMap,R=!!_.roughnessMap,T=_.anisotropy>0,K=_.clearcoat>0,rt=_.dispersion>0,lt=_.iridescence>0,it=_.sheen>0,Dt=_.transmission>0,Et=T&&!!_.anisotropyMap,Pt=K&&!!_.clearcoatMap,ee=K&&!!_.clearcoatNormalMap,gt=K&&!!_.clearcoatRoughnessMap,ot=lt&&!!_.iridescenceMap,mt=lt&&!!_.iridescenceThicknessMap,It=it&&!!_.sheenColorMap,_t=it&&!!_.sheenRoughnessMap,Yt=!!_.specularMap,Wt=!!_.specularColorMap,ie=!!_.specularIntensityMap,q=Dt&&!!_.transmissionMap,Tt=Dt&&!!_.thicknessMap,at=!!_.gradientMap,ct=!!_.alphaMap,vt=_.alphaTest>0,Ct=!!_.alphaHash,jt=!!_.extensions;let Ae=Ri;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);const Ge={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:I,defines:_.defines,customVertexShaderID:V,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:st,batchingColor:st&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Bs,alphaToCoverage:!!_.alphaToCoverage,map:ut,matcap:dt,envMap:Mt,envMapMode:Mt&&U.mapping,envMapCubeUVHeight:z,aoMap:W,lightMap:Ot,bumpMap:Ht,normalMap:Vt,displacementMap:u&&ft,emissiveMap:Nt,normalMapObjectSpace:Vt&&_.normalMapType===ff,normalMapTangentSpace:Vt&&_.normalMapType===Nd,metalnessMap:pt,roughnessMap:R,anisotropy:T,anisotropyMap:Et,clearcoat:K,clearcoatMap:Pt,clearcoatNormalMap:ee,clearcoatRoughnessMap:gt,dispersion:rt,iridescence:lt,iridescenceMap:ot,iridescenceThicknessMap:mt,sheen:it,sheenColorMap:It,sheenRoughnessMap:_t,specularMap:Yt,specularColorMap:Wt,specularIntensityMap:ie,transmission:Dt,transmissionMap:q,thicknessMap:Tt,gradientMap:at,opaque:_.transparent===!1&&_.blending===Ts&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:vt,alphaHash:Ct,combine:_.combine,mapUv:ut&&v(_.map.channel),aoMapUv:W&&v(_.aoMap.channel),lightMapUv:Ot&&v(_.lightMap.channel),bumpMapUv:Ht&&v(_.bumpMap.channel),normalMapUv:Vt&&v(_.normalMap.channel),displacementMapUv:ft&&v(_.displacementMap.channel),emissiveMapUv:Nt&&v(_.emissiveMap.channel),metalnessMapUv:pt&&v(_.metalnessMap.channel),roughnessMapUv:R&&v(_.roughnessMap.channel),anisotropyMapUv:Et&&v(_.anisotropyMap.channel),clearcoatMapUv:Pt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(_.sheenRoughnessMap.channel),specularMapUv:Yt&&v(_.specularMap.channel),specularColorMapUv:Wt&&v(_.specularColorMap.channel),specularIntensityMapUv:ie&&v(_.specularIntensityMap.channel),transmissionMapUv:q&&v(_.transmissionMap.channel),thicknessMapUv:Tt&&v(_.thicknessMap.channel),alphaMapUv:ct&&v(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Vt||T),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(ut||ct),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:$,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ut&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===Ue,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function p(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(y(w,_),b(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function y(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function b(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){const w=m[_.type];let C;if(w){const H=On[w];C=ip.clone(H.uniforms)}else C=_.uniforms;return C}function E(_,w){let C;for(let H=0,D=h.length;H<D;H++){const k=h[H];if(k.cacheKey===w){C=k,++C.usedTimes;break}}return C===void 0&&(C=new gv(i,w,_,o),h.push(C)),C}function S(_){if(--_.usedTimes===0){const w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),_.destroy()}}function M(_){l.remove(_)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:M,programs:h,dispose:A}}function _v(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,u,f,m,v,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,u,f,m,v,g){const p=r(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,m,v,g){const p=r(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||wv),n.length>1&&n.sort(u||wh),s.length>1&&s.sort(u||wh)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function Mv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Mh,i.set(n,[r])):s>=o.length?(r=new Mh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new kt};break;case"SpotLight":e={position:new O,direction:new O,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Ev(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Tv=0;function Av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cv(i){const t=new Sv,e=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const s=new O,o=new ue,r=new ue;function a(c){let h=0,d=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,b=0,x=0,E=0,S=0,M=0;c.sort(Av);for(let _=0,w=c.length;_<w;_++){const C=c[_],H=C.color,D=C.intensity,k=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=H.r*D,d+=H.g*D,u+=H.b*D;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],D);M++}else if(C.isDirectionalLight){const P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const U=C.shadow,z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=P,f++}else if(C.isSpotLight){const P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(H).multiplyScalar(D),P.distance=k,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[v]=P;const U=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,U.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=U.matrix,C.castShadow){const z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=F,x++}v++}else if(C.isRectAreaLight){const P=t.get(C);P.color.copy(H).multiplyScalar(D),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=P,g++}else if(C.isPointLight){const P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){const U=C.shadow,z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=C.shadow.matrix,b++}n.point[m]=P,m++}else if(C.isHemisphereLight){const P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(D),P.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=P,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==E||A.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=M,A.directionalLength=f,A.pointLength=m,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=E,A.numLightProbes=M,n.version=Tv++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const b=c[p];if(b.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(b.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(b.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),r.identity(),o.copy(b.matrixWorld),o.premultiply(g),r.extractRotation(o),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(b.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Sh(i){const t=new Cv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Rv(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Sh(i),t.set(s,[a])):o>=r.length?(a=new Sh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Lv extends Pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pv extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Dv(i,t,e){let n=new oc;const s=new xt,o=new xt,r=new ve,a=new Lv({depthPacking:uf}),l=new Pv,c={},h=e.maxTextureSize,d={[Li]:Ue,[Ue]:Li,[en]:en},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:kv,fragmentShader:Iv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Z(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let p=this.type;this.render=function(S,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const _=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ci),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const D=p!==oi&&this.type===oi,k=p===oi&&this.type!==oi;for(let F=0,P=S.length;F<P;F++){const U=S[F],z=U.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const N=z.getFrameExtents();if(s.multiply(N),o.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/N.x),s.x=o.x*N.x,z.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/N.y),s.y=o.y*N.y,z.mapSize.y=o.y)),z.map===null||D===!0||k===!0){const G=this.type!==oi?{minFilter:$e,magFilter:$e}:{};z.map!==null&&z.map.dispose(),z.map=new Ki(s.x,s.y,G),z.map.texture.name=U.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const B=z.getViewportCount();for(let G=0;G<B;G++){const $=z.getViewport(G);r.set(o.x*$.x,o.y*$.y,o.x*$.z,o.y*$.w),H.viewport(r),z.updateMatrices(U,G),n=z.getFrustum(),x(M,A,z.camera,U,this.type)}z.isPointLightShadow!==!0&&this.type===oi&&y(z,A),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,w,C)};function y(S,M){const A=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ki(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,A,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,A,f,v,null)}function b(S,M,A,_){let w=null;const C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=A.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const H=w.uuid,D=M.uuid;let k=c[H];k===void 0&&(k={},c[H]=k);let F=k[D];F===void 0&&(F=w.clone(),k[D]=F,M.addEventListener("dispose",E)),w=F}if(w.visible=M.visible,w.wireframe=M.wireframe,_===oi?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:d[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const H=i.properties.get(w);H.light=A}return w}function x(S,M,A,_,w){if(S.visible===!1)return;if(S.layers.test(M.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===oi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const D=t.update(S),k=S.material;if(Array.isArray(k)){const F=D.groups;for(let P=0,U=F.length;P<U;P++){const z=F[P],N=k[z.materialIndex];if(N&&N.visible){const B=b(S,N,_,w);S.onBeforeShadow(i,S,M,A,D,B,z),i.renderBufferDirect(A,null,D,B,S,z),S.onAfterShadow(i,S,M,A,D,B,z)}}}else if(k.visible){const F=b(S,k,_,w);S.onBeforeShadow(i,S,M,A,D,F,null),i.renderBufferDirect(A,null,D,F,S,null),S.onAfterShadow(i,S,M,A,D,F,null)}}const H=S.children;for(let D=0,k=H.length;D<k;D++)x(H[D],M,A,_,w)}function E(S){S.target.removeEventListener("dispose",E);for(const A in c){const _=c[A],w=S.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}const Nv={[ja]:Ka,[Za]:tl,[Ja]:el,[Is]:Qa,[Ka]:ja,[tl]:Za,[el]:Ja,[Qa]:Is};function Uv(i,t){function e(){let q=!1;const Tt=new ve;let at=null;const ct=new ve(0,0,0,0);return{setMask:function(vt){at!==vt&&!q&&(i.colorMask(vt,vt,vt,vt),at=vt)},setLocked:function(vt){q=vt},setClear:function(vt,Ct,jt,Ae,Ge){Ge===!0&&(vt*=Ae,Ct*=Ae,jt*=Ae),Tt.set(vt,Ct,jt,Ae),ct.equals(Tt)===!1&&(i.clearColor(vt,Ct,jt,Ae),ct.copy(Tt))},reset:function(){q=!1,at=null,ct.set(-1,0,0,0)}}}function n(){let q=!1,Tt=!1,at=null,ct=null,vt=null;return{setReversed:function(Ct){if(Tt!==Ct){const jt=t.get("EXT_clip_control");Tt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const Ae=vt;vt=null,this.setClear(Ae)}Tt=Ct},getReversed:function(){return Tt},setTest:function(Ct){Ct?tt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Ct){at!==Ct&&!q&&(i.depthMask(Ct),at=Ct)},setFunc:function(Ct){if(Tt&&(Ct=Nv[Ct]),ct!==Ct){switch(Ct){case ja:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Ct}},setLocked:function(Ct){q=Ct},setClear:function(Ct){vt!==Ct&&(Tt&&(Ct=1-Ct),i.clearDepth(Ct),vt=Ct)},reset:function(){q=!1,at=null,ct=null,vt=null,Tt=!1}}}function s(){let q=!1,Tt=null,at=null,ct=null,vt=null,Ct=null,jt=null,Ae=null,Ge=null;return{setTest:function(fe){q||(fe?tt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(fe){Tt!==fe&&!q&&(i.stencilMask(fe),Tt=fe)},setFunc:function(fe,Sn,Zn){(at!==fe||ct!==Sn||vt!==Zn)&&(i.stencilFunc(fe,Sn,Zn),at=fe,ct=Sn,vt=Zn)},setOp:function(fe,Sn,Zn){(Ct!==fe||jt!==Sn||Ae!==Zn)&&(i.stencilOp(fe,Sn,Zn),Ct=fe,jt=Sn,Ae=Zn)},setLocked:function(fe){q=fe},setClear:function(fe){Ge!==fe&&(i.clearStencil(fe),Ge=fe)},reset:function(){q=!1,Tt=null,at=null,ct=null,vt=null,Ct=null,jt=null,Ae=null,Ge=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,b=null,x=null,E=null,S=null,M=new kt(0,0,0),A=0,_=!1,w=null,C=null,H=null,D=null,k=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,U=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=U>=1):z.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=U>=2);let N=null,B={};const G=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),J=new ve().fromArray(G),I=new ve().fromArray($);function V(q,Tt,at,ct){const vt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(q,Ct),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<at;jt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Tt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Ct}const Q={};Q[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),r.setFunc(Is),Ht(!1),Vt(Lc),tt(i.CULL_FACE),W(Ci);function tt(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function ht(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function X(q,Tt){return d[q]!==Tt?(i.bindFramebuffer(q,Tt),d[q]=Tt,q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Tt),q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function st(q,Tt){let at=f,ct=!1;if(q){at=u.get(Tt),at===void 0&&(at=[],u.set(Tt,at));const vt=q.textures;if(at.length!==vt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,jt=vt.length;Ct<jt;Ct++)at[Ct]=i.COLOR_ATTACHMENT0+Ct;at.length=vt.length,ct=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ct=!0);ct&&i.drawBuffers(at)}function ut(q){return m!==q?(i.useProgram(q),m=q,!0):!1}const dt={[Xi]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};dt[Bu]=i.MIN,dt[Gu]=i.MAX;const Mt={[Hu]:i.ZERO,[Vu]:i.ONE,[Wu]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[qu]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Xu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function W(q,Tt,at,ct,vt,Ct,jt,Ae,Ge,fe){if(q===Ci){v===!0&&(ht(i.BLEND),v=!1);return}if(v===!1&&(tt(i.BLEND),v=!0),q!==zu){if(q!==g||fe!==_){if((p!==Xi||x!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,x=Xi),fe)switch(q){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ks:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ks:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}y=null,b=null,E=null,S=null,M.set(0,0,0),A=0,g=q,_=fe}return}vt=vt||Tt,Ct=Ct||at,jt=jt||ct,(Tt!==p||vt!==x)&&(i.blendEquationSeparate(dt[Tt],dt[vt]),p=Tt,x=vt),(at!==y||ct!==b||Ct!==E||jt!==S)&&(i.blendFuncSeparate(Mt[at],Mt[ct],Mt[Ct],Mt[jt]),y=at,b=ct,E=Ct,S=jt),(Ae.equals(M)===!1||Ge!==A)&&(i.blendColor(Ae.r,Ae.g,Ae.b,Ge),M.copy(Ae),A=Ge),g=q,_=!1}function Ot(q,Tt){q.side===en?ht(i.CULL_FACE):tt(i.CULL_FACE);let at=q.side===Ue;Tt&&(at=!at),Ht(at),q.blending===Ts&&q.transparent===!1?W(Ci):W(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),o.setMask(q.colorWrite);const ct=q.stencilWrite;a.setTest(ct),ct&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Nt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(q){w!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),w=q)}function Vt(q){q!==Nu?(tt(i.CULL_FACE),q!==C&&(q===Lc?i.cullFace(i.BACK):q===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),C=q}function ft(q){q!==H&&(P&&i.lineWidth(q),H=q)}function Nt(q,Tt,at){q?(tt(i.POLYGON_OFFSET_FILL),(D!==Tt||k!==at)&&(i.polygonOffset(Tt,at),D=Tt,k=at)):ht(i.POLYGON_OFFSET_FILL)}function pt(q){q?tt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function R(q){q===void 0&&(q=i.TEXTURE0+F-1),N!==q&&(i.activeTexture(q),N=q)}function T(q,Tt,at){at===void 0&&(N===null?at=i.TEXTURE0+F-1:at=N);let ct=B[at];ct===void 0&&(ct={type:void 0,texture:void 0},B[at]=ct),(ct.type!==q||ct.texture!==Tt)&&(N!==at&&(i.activeTexture(at),N=at),i.bindTexture(q,Tt||Q[q]),ct.type=q,ct.texture=Tt)}function K(){const q=B[N];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ot(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(q){J.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),J.copy(q))}function _t(q){I.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),I.copy(q))}function Yt(q,Tt){let at=c.get(Tt);at===void 0&&(at=new WeakMap,c.set(Tt,at));let ct=at.get(q);ct===void 0&&(ct=i.getUniformBlockIndex(Tt,q.name),at.set(q,ct))}function Wt(q,Tt){const ct=c.get(Tt).get(q);l.get(Tt)!==ct&&(i.uniformBlockBinding(Tt,ct,q.__bindingPointIndex),l.set(Tt,ct))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,B={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,b=null,x=null,E=null,S=null,M=new kt(0,0,0),A=0,_=!1,w=null,C=null,H=null,D=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:ht,bindFramebuffer:X,drawBuffers:st,useProgram:ut,setBlending:W,setMaterial:Ot,setFlipSided:Ht,setCullFace:Vt,setLineWidth:ft,setPolygonOffset:Nt,setScissorTest:pt,activeTexture:R,bindTexture:T,unbindTexture:K,compressedTexImage2D:rt,compressedTexImage3D:lt,texImage2D:ot,texImage3D:mt,updateUBOMapping:Yt,uniformBlockBinding:Wt,texStorage2D:ee,texStorage3D:gt,texSubImage2D:it,texSubImage3D:Dt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Pt,scissor:It,viewport:_t,reset:ie}}function Eh(i,t,e,n){const s=zv(n);switch(e){case Rd:return i*t;case Pd:return i*t;case kd:return i*t*2;case Ql:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Id:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case Ld:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case yr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case ll:return Math.max(i,16)*Math.max(t,8)/4;case ol:case al:return Math.max(i,8)*Math.max(t,8)/2;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wr:case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dd:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zv(i){switch(i){case ui:case Td:return{byteLength:1,components:1};case xo:case Ad:case bo:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case ji:case Kl:case Gn:return{byteLength:4,components:1};case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Fv(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return f?new OffscreenCanvas(R,T):Cr("canvas")}function v(R,T,K){let rt=1;const lt=pt(R);if((lt.width>K||lt.height>K)&&(rt=K/Math.max(lt.width,lt.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const it=Math.floor(rt*lt.width),Dt=Math.floor(rt*lt.height);d===void 0&&(d=m(it,Dt));const Et=T?m(it,Dt):d;return Et.width=it,Et.height=Dt,Et.getContext("2d").drawImage(R,0,0,it,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+Dt+")."),Et}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,T,K,rt,lt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it=T;if(T===i.RED&&(K===i.FLOAT&&(it=i.R32F),K===i.HALF_FLOAT&&(it=i.R16F),K===i.UNSIGNED_BYTE&&(it=i.R8)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.R8UI),K===i.UNSIGNED_SHORT&&(it=i.R16UI),K===i.UNSIGNED_INT&&(it=i.R32UI),K===i.BYTE&&(it=i.R8I),K===i.SHORT&&(it=i.R16I),K===i.INT&&(it=i.R32I)),T===i.RG&&(K===i.FLOAT&&(it=i.RG32F),K===i.HALF_FLOAT&&(it=i.RG16F),K===i.UNSIGNED_BYTE&&(it=i.RG8)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RG8UI),K===i.UNSIGNED_SHORT&&(it=i.RG16UI),K===i.UNSIGNED_INT&&(it=i.RG32UI),K===i.BYTE&&(it=i.RG8I),K===i.SHORT&&(it=i.RG16I),K===i.INT&&(it=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RGB8UI),K===i.UNSIGNED_SHORT&&(it=i.RGB16UI),K===i.UNSIGNED_INT&&(it=i.RGB32UI),K===i.BYTE&&(it=i.RGB8I),K===i.SHORT&&(it=i.RGB16I),K===i.INT&&(it=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),K===i.UNSIGNED_INT&&(it=i.RGBA32UI),K===i.BYTE&&(it=i.RGBA8I),K===i.SHORT&&(it=i.RGBA16I),K===i.INT&&(it=i.RGBA32I)),T===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),T===i.RGBA){const Dt=lt?Gr:oe.getTransfer(rt);K===i.FLOAT&&(it=i.RGBA32F),K===i.HALF_FLOAT&&(it=i.RGBA16F),K===i.UNSIGNED_BYTE&&(it=Dt===ge?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(R,T){let K;return R?T===null||T===ji||T===Us?K=i.DEPTH24_STENCIL8:T===Gn?K=i.DEPTH32F_STENCIL8:T===xo&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===Us?K=i.DEPTH_COMPONENT24:T===Gn?K=i.DEPTH_COMPONENT32F:T===xo&&(K=i.DEPTH_COMPONENT16),K}function E(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==Bn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function S(R){const T=R.target;T.removeEventListener("dispose",S),A(T),T.isVideoTexture&&h.delete(T)}function M(R){const T=R.target;T.removeEventListener("dispose",M),w(T)}function A(R){const T=n.get(R);if(T.__webglInit===void 0)return;const K=R.source,rt=u.get(K);if(rt){const lt=rt[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&_(R),Object.keys(rt).length===0&&u.delete(K)}n.remove(R)}function _(R){const T=n.get(R);i.deleteTexture(T.__webglTexture);const K=R.source,rt=u.get(K);delete rt[T.__cacheKey],r.memory.textures--}function w(R){const T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let lt=0;lt<T.__webglFramebuffer[rt].length;lt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][lt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const K=R.textures;for(let rt=0,lt=K.length;rt<lt;rt++){const it=n.get(K[rt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(K[rt])}n.remove(R)}let C=0;function H(){C=0}function D(){const R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function k(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function F(R,T){const K=n.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){const rt=R.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(K,R,T);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function P(R,T){const K=n.get(R);if(R.version>0&&K.__version!==R.version){I(K,R,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function U(R,T){const K=n.get(R);if(R.version>0&&K.__version!==R.version){I(K,R,T);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function z(R,T){const K=n.get(R);if(R.version>0&&K.__version!==R.version){V(K,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}const N={[ze]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},B={[$e]:i.NEAREST,[hf]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},G={[pf]:i.NEVER,[bf]:i.ALWAYS,[mf]:i.LESS,[Ud]:i.LEQUAL,[gf]:i.EQUAL,[xf]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function $(R,T){if(T.type===Gn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Bn||T.magFilter===ea||T.magFilter===Io||T.magFilter===Ai||T.minFilter===Bn||T.minFilter===ea||T.minFilter===Io||T.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,N[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,N[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,N[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,B[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,B[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==Io&&T.minFilter!==Ai||T.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function J(R,T){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",S));const rt=T.source;let lt=u.get(rt);lt===void 0&&(lt={},u.set(rt,lt));const it=k(T);if(it!==R.__cacheKey){lt[it]===void 0&&(lt[it]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),lt[it].usedTimes++;const Dt=lt[R.__cacheKey];Dt!==void 0&&(lt[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&_(T)),R.__cacheKey=it,R.__webglTexture=lt[it].texture}return K}function I(R,T,K){let rt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=i.TEXTURE_3D);const lt=J(R,T),it=T.source;e.bindTexture(rt,R.__webglTexture,i.TEXTURE0+K);const Dt=n.get(it);if(it.version!==Dt.__version||lt===!0){e.activeTexture(i.TEXTURE0+K);const Et=oe.getPrimaries(oe.workingColorSpace),Pt=T.colorSpace===Si?null:oe.getPrimaries(T.colorSpace),ee=T.colorSpace===Si||Et===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let gt=v(T.image,!1,s.maxTextureSize);gt=Nt(T,gt);const ot=o.convert(T.format,T.colorSpace),mt=o.convert(T.type);let It=b(T.internalFormat,ot,mt,T.colorSpace,T.isVideoTexture);$(rt,T);let _t;const Yt=T.mipmaps,Wt=T.isVideoTexture!==!0,ie=Dt.__version===void 0||lt===!0,q=it.dataReady,Tt=E(T,gt);if(T.isDepthTexture)It=x(T.format===zs,T.type),ie&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,It,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,It,gt.width,gt.height,0,ot,mt,null));else if(T.isDataTexture)if(Yt.length>0){Wt&&ie&&e.texStorage2D(i.TEXTURE_2D,Tt,It,Yt[0].width,Yt[0].height);for(let at=0,ct=Yt.length;at<ct;at++)_t=Yt[at],Wt?q&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,ot,mt,_t.data):e.texImage2D(i.TEXTURE_2D,at,It,_t.width,_t.height,0,ot,mt,_t.data);T.generateMipmaps=!1}else Wt?(ie&&e.texStorage2D(i.TEXTURE_2D,Tt,It,gt.width,gt.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,ot,mt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,It,gt.width,gt.height,0,ot,mt,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Wt&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,It,Yt[0].width,Yt[0].height,gt.depth);for(let at=0,ct=Yt.length;at<ct;at++)if(_t=Yt[at],T.format!==In)if(ot!==null)if(Wt){if(q)if(T.layerUpdates.size>0){const vt=Eh(_t.width,_t.height,T.format,T.type);for(const Ct of T.layerUpdates){const jt=_t.data.subarray(Ct*vt/_t.data.BYTES_PER_ELEMENT,(Ct+1)*vt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Ct,_t.width,_t.height,1,ot,jt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,gt.depth,ot,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,It,_t.width,_t.height,gt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,gt.depth,ot,mt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,It,_t.width,_t.height,gt.depth,0,ot,mt,_t.data)}else{Wt&&ie&&e.texStorage2D(i.TEXTURE_2D,Tt,It,Yt[0].width,Yt[0].height);for(let at=0,ct=Yt.length;at<ct;at++)_t=Yt[at],T.format!==In?ot!==null?Wt?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,ot,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,at,It,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?q&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,ot,mt,_t.data):e.texImage2D(i.TEXTURE_2D,at,It,_t.width,_t.height,0,ot,mt,_t.data)}else if(T.isDataArrayTexture)if(Wt){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,It,gt.width,gt.height,gt.depth),q)if(T.layerUpdates.size>0){const at=Eh(gt.width,gt.height,T.format,T.type);for(const ct of T.layerUpdates){const vt=gt.data.subarray(ct*at/gt.data.BYTES_PER_ELEMENT,(ct+1)*at/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,gt.width,gt.height,1,ot,mt,vt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,ot,mt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,gt.width,gt.height,gt.depth,0,ot,mt,gt.data);else if(T.isData3DTexture)Wt?(ie&&e.texStorage3D(i.TEXTURE_3D,Tt,It,gt.width,gt.height,gt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,ot,mt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,It,gt.width,gt.height,gt.depth,0,ot,mt,gt.data);else if(T.isFramebufferTexture){if(ie)if(Wt)e.texStorage2D(i.TEXTURE_2D,Tt,It,gt.width,gt.height);else{let at=gt.width,ct=gt.height;for(let vt=0;vt<Tt;vt++)e.texImage2D(i.TEXTURE_2D,vt,It,at,ct,0,ot,mt,null),at>>=1,ct>>=1}}else if(Yt.length>0){if(Wt&&ie){const at=pt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,It,at.width,at.height)}for(let at=0,ct=Yt.length;at<ct;at++)_t=Yt[at],Wt?q&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ot,mt,_t):e.texImage2D(i.TEXTURE_2D,at,It,ot,mt,_t);T.generateMipmaps=!1}else if(Wt){if(ie){const at=pt(gt);e.texStorage2D(i.TEXTURE_2D,Tt,It,at.width,at.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,mt,gt)}else e.texImage2D(i.TEXTURE_2D,0,It,ot,mt,gt);g(T)&&p(rt),Dt.__version=it.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function V(R,T,K){if(T.image.length!==6)return;const rt=J(R,T),lt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);const it=n.get(lt);if(lt.version!==it.__version||rt===!0){e.activeTexture(i.TEXTURE0+K);const Dt=oe.getPrimaries(oe.workingColorSpace),Et=T.colorSpace===Si?null:oe.getPrimaries(T.colorSpace),Pt=T.colorSpace===Si||Dt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ee=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,ot=[];for(let ct=0;ct<6;ct++)!ee&&!gt?ot[ct]=v(T.image[ct],!0,s.maxCubemapSize):ot[ct]=gt?T.image[ct].image:T.image[ct],ot[ct]=Nt(T,ot[ct]);const mt=ot[0],It=o.convert(T.format,T.colorSpace),_t=o.convert(T.type),Yt=b(T.internalFormat,It,_t,T.colorSpace),Wt=T.isVideoTexture!==!0,ie=it.__version===void 0||rt===!0,q=lt.dataReady;let Tt=E(T,mt);$(i.TEXTURE_CUBE_MAP,T);let at;if(ee){Wt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Yt,mt.width,mt.height);for(let ct=0;ct<6;ct++){at=ot[ct].mipmaps;for(let vt=0;vt<at.length;vt++){const Ct=at[vt];T.format!==In?It!==null?Wt?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt,0,0,Ct.width,Ct.height,It,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt,Yt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt,0,0,Ct.width,Ct.height,It,_t,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt,Yt,Ct.width,Ct.height,0,It,_t,Ct.data)}}}else{if(at=T.mipmaps,Wt&&ie){at.length>0&&Tt++;const ct=pt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Yt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(gt){Wt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,ot[ct].width,ot[ct].height,It,_t,ot[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Yt,ot[ct].width,ot[ct].height,0,It,_t,ot[ct].data);for(let vt=0;vt<at.length;vt++){const jt=at[vt].image[ct].image;Wt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt+1,0,0,jt.width,jt.height,It,_t,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt+1,Yt,jt.width,jt.height,0,It,_t,jt.data)}}else{Wt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,It,_t,ot[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Yt,It,_t,ot[ct]);for(let vt=0;vt<at.length;vt++){const Ct=at[vt];Wt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt+1,0,0,It,_t,Ct.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt+1,Yt,It,_t,Ct.image[ct])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),it.__version=lt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Q(R,T,K,rt,lt,it){const Dt=o.convert(K.format,K.colorSpace),Et=o.convert(K.type),Pt=b(K.internalFormat,Dt,Et,K.colorSpace),ee=n.get(T),gt=n.get(K);if(gt.__renderTarget=T,!ee.__hasExternalTextures){const ot=Math.max(1,T.width>>it),mt=Math.max(1,T.height>>it);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Pt,ot,mt,T.depth,0,Dt,Et,null):e.texImage2D(lt,it,Pt,ot,mt,0,Dt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,lt,gt.__webglTexture,0,Ht(T)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,lt,gt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(R,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){const rt=T.depthTexture,lt=rt&&rt.isDepthTexture?rt.type:null,it=x(T.stencilBuffer,lt),Dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=Ht(T);Vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,it,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,it,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,it,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,R)}else{const rt=T.textures;for(let lt=0;lt<rt.length;lt++){const it=rt[lt],Dt=o.convert(it.format,it.colorSpace),Et=o.convert(it.type),Pt=b(it.internalFormat,Dt,Et,it.colorSpace),ee=Ht(T);K&&Vt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Pt,T.width,T.height):Vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=n.get(T.depthTexture);rt.__renderTarget=T,(!rt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const lt=rt.__webglTexture,it=Ht(T);if(T.depthTexture.format===As)Vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(T.depthTexture.format===zs)Vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function X(R){const T=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const rt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){const lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",lt)};rt.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=rt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ht(T.__webglFramebuffer,R)}else if(K){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=i.createRenderbuffer(),tt(T.__webglDepthbuffer[rt],R,!1);else{const lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),tt(T.__webglDepthbuffer,R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(R,T,K){const rt=n.get(R);T!==void 0&&Q(rt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&X(R)}function ut(R){const T=R.texture,K=n.get(R),rt=n.get(T);R.addEventListener("dispose",M);const lt=R.textures,it=R.isWebGLCubeRenderTarget===!0,Dt=lt.length>1;if(Dt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=T.version,r.memory.textures++),it){K.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[Et]=[];for(let Pt=0;Pt<T.mipmaps.length;Pt++)K.__webglFramebuffer[Et][Pt]=i.createFramebuffer()}else K.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Et=0;Et<T.mipmaps.length;Et++)K.__webglFramebuffer[Et]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let Et=0,Pt=lt.length;Et<Pt;Et++){const ee=n.get(lt[Et]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&Vt(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Et=0;Et<lt.length;Et++){const Pt=lt[Et];K.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Et]);const ee=o.convert(Pt.format,Pt.colorSpace),gt=o.convert(Pt.type),ot=b(Pt.internalFormat,ee,gt,Pt.colorSpace,R.isXRRenderTarget===!0),mt=Ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,ot,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,K.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(K.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),$(i.TEXTURE_CUBE_MAP,T);for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)Q(K.__webglFramebuffer[Et][Pt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pt);else Q(K.__webglFramebuffer[Et],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Et=0,Pt=lt.length;Et<Pt;Et++){const ee=lt[Et],gt=n.get(ee);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),$(i.TEXTURE_2D,ee),Q(K.__webglFramebuffer,R,ee,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),g(ee)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,rt.__webglTexture),$(Et,T),T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)Q(K.__webglFramebuffer[Pt],R,T,i.COLOR_ATTACHMENT0,Et,Pt);else Q(K.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,Et,0);g(T)&&p(Et),e.unbindTexture()}R.depthBuffer&&X(R)}function dt(R){const T=R.textures;for(let K=0,rt=T.length;K<rt;K++){const lt=T[K];if(g(lt)){const it=y(R),Dt=n.get(lt).__webglTexture;e.bindTexture(it,Dt),p(it),e.unbindTexture()}}}const Mt=[],W=[];function Ot(R){if(R.samples>0){if(Vt(R)===!1){const T=R.textures,K=R.width,rt=R.height;let lt=i.COLOR_BUFFER_BIT;const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(R),Et=T.length>1;if(Et)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);const ee=n.get(T[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,K,rt,0,0,K,rt,lt,i.NEAREST),l===!0&&(Mt.length=0,W.length=0,Mt.push(i.COLOR_ATTACHMENT0+Pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Mt.push(it),W.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);const ee=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ht(R){return Math.min(s.maxSamples,R.samples)}function Vt(R){const T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(R){const T=r.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Nt(R,T){const K=R.colorSpace,rt=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==Bs&&K!==Si&&(oe.getTransfer(K)===ge?(rt!==In||lt!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function pt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=H,this.setTexture2D=F,this.setTexture2DArray=P,this.setTexture3D=U,this.setTextureCube=z,this.rebindTextures=st,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Vt}function Ov(i,t){function e(n,s=Si){let o;const r=oe.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Td)return i.BYTE;if(n===Ad)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===bo)return i.HALF_FLOAT;if(n===Rd)return i.ALPHA;if(n===Ld)return i.RGB;if(n===In)return i.RGBA;if(n===Pd)return i.LUMINANCE;if(n===kd)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Id)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===yr||n===xr||n===br||n===_r)if(r===ge)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===yr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===yr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===rl||n===al||n===ll)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ol)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===dl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===cl||n===hl)return r===ge?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===dl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===pl||n===ml||n===gl||n===vl||n===yl||n===xl||n===bl||n===_l||n===wl||n===Ml||n===Sl||n===El)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ul)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===Tl||n===Al)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===wr)return r===ge?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dd||n===Cl||n===Rl||n===Ll)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===wr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Bv extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ne extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gv={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`;class Wv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new qe,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qn({vertexShader:Hv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $v extends Gs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const v=new Wv,g=e.getContextAttributes();let p=null,y=null;const b=[],x=[],E=new xt;let S=null;const M=new Oe;M.viewport=new ve;const A=new Oe;A.viewport=new ve;const _=[M,A],w=new Bv;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let V=b[I];return V===void 0&&(V=new Ca,b[I]=V),V.getTargetRaySpace()},this.getControllerGrip=function(I){let V=b[I];return V===void 0&&(V=new Ca,b[I]=V),V.getGripSpace()},this.getHand=function(I){let V=b[I];return V===void 0&&(V=new Ca,b[I]=V),V.getHandSpace()};function D(I){const V=x.indexOf(I.inputSource);if(V===-1)return;const Q=b[V];Q!==void 0&&(Q.update(I.inputSource,I.frame,c||r),Q.dispatchEvent({type:I.type,data:I.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",F);for(let I=0;I<b.length;I++){const V=x[I];V!==null&&(x[I]=null,b[I].disconnect(V))}C=null,H=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,y=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){o=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){const V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ki(f.framebufferWidth,f.framebufferHeight,{format:In,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let V=null,Q=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=g.stencil?zs:As,Q=g.stencil?Us:ji);const ht={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:o};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Ki(u.textureWidth,u.textureHeight,{format:In,type:ui,depthTexture:new jd(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(I){for(let V=0;V<I.removed.length;V++){const Q=I.removed[V],tt=x.indexOf(Q);tt>=0&&(x[tt]=null,b[tt].disconnect(Q))}for(let V=0;V<I.added.length;V++){const Q=I.added[V];let tt=x.indexOf(Q);if(tt===-1){for(let X=0;X<b.length;X++)if(X>=x.length){x.push(Q),tt=X;break}else if(x[X]===null){x[X]=Q,tt=X;break}if(tt===-1)break}const ht=b[tt];ht&&ht.connect(Q)}}const P=new O,U=new O;function z(I,V,Q){P.setFromMatrixPosition(V.matrixWorld),U.setFromMatrixPosition(Q.matrixWorld);const tt=P.distanceTo(U),ht=V.projectionMatrix.elements,X=Q.projectionMatrix.elements,st=ht[14]/(ht[10]-1),ut=ht[14]/(ht[10]+1),dt=(ht[9]+1)/ht[5],Mt=(ht[9]-1)/ht[5],W=(ht[8]-1)/ht[0],Ot=(X[8]+1)/X[0],Ht=st*W,Vt=st*Ot,ft=tt/(-W+Ot),Nt=ft*-W;if(V.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Nt),I.translateZ(ft),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),ht[10]===-1)I.projectionMatrix.copy(V.projectionMatrix),I.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const pt=st+ft,R=ut+ft,T=Ht-Nt,K=Vt+(tt-Nt),rt=dt*ut/R*pt,lt=Mt*ut/R*pt;I.projectionMatrix.makePerspective(T,K,rt,lt,pt,R),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function N(I,V){V===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(V.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let V=I.near,Q=I.far;v.texture!==null&&(v.depthNear>0&&(V=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),w.near=A.near=M.near=V,w.far=A.far=M.far=Q,(C!==w.near||H!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,H=w.far),M.layers.mask=I.layers.mask|2,A.layers.mask=I.layers.mask|4,w.layers.mask=M.layers.mask|A.layers.mask;const tt=I.parent,ht=w.cameras;N(w,tt);for(let X=0;X<ht.length;X++)N(ht[X],tt);ht.length===2?z(w,M,A):w.projectionMatrix.copy(M.projectionMatrix),B(I,w,tt)};function B(I,V,Q){Q===null?I.matrix.copy(V.matrixWorld):(I.matrix.copy(Q.matrixWorld),I.matrix.invert(),I.matrix.multiply(V.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(V.projectionMatrix),I.projectionMatrixInverse.copy(V.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Fs*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(I){l=I,u!==null&&(u.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let G=null;function $(I,V){if(h=V.getViewerPose(c||r),m=V,h!==null){const Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let tt=!1;Q.length!==w.cameras.length&&(w.cameras.length=0,tt=!0);for(let X=0;X<Q.length;X++){const st=Q[X];let ut=null;if(f!==null)ut=f.getViewport(st);else{const Mt=d.getViewSubImage(u,st);ut=Mt.viewport,X===0&&(t.setRenderTargetTextures(y,Mt.colorTexture,u.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(y))}let dt=_[X];dt===void 0&&(dt=new Oe,dt.layers.enable(X),dt.viewport=new ve,_[X]=dt),dt.matrix.fromArray(st.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(st.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(ut.x,ut.y,ut.width,ut.height),X===0&&(w.matrix.copy(dt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),tt===!0&&w.cameras.push(dt)}const ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")){const X=d.getDepthInformation(Q[0]);X&&X.isValid&&X.texture&&v.init(t,X,s.renderState)}}for(let Q=0;Q<b.length;Q++){const tt=x[Q],ht=b[Q];tt!==null&&ht!==void 0&&ht.update(tt,V,c||r)}G&&G(I,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),m=null}const J=new Xd;J.setAnimationLoop($),this.setAnimationLoop=function(I){G=I},this.dispose=function(){}}}const Fi=new $n,qv=new ue;function Xv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),d(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p)):p.isMeshStandardMaterial?(o(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),v(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ue&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ue&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),b=y.envMap,x=y.envMapRotation;b&&(g.envMap.value=b,Fi.copy(x),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),g.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(Fi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const x=b.program;n.uniformBlockBinding(y,x)}function c(y,b){let x=s[y.id];x===void 0&&(m(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));const E=b.program;n.updateUBOMapping(y,E);const S=t.render.frame;o[y.id]!==S&&(u(y),o[y.id]=S)}function h(y){const b=d();y.__bindingPointIndex=b;const x=i.createBuffer(),E=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=s[y.id],x=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,M=x.length;S<M;S++){const A=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,w=A.length;_<w;_++){const C=A[_];if(f(C,S,_,E)===!0){const H=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let F=0;F<D.length;F++){const P=D[F],U=v(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,H+k,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,k),k+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,x,E){const S=y.value,M=b+"_"+x;if(E[M]===void 0)return typeof S=="number"||typeof S=="boolean"?E[M]=S:E[M]=S.clone(),!0;{const A=E[M];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[M]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(y){const b=y.uniforms;let x=0;const E=16;for(let M=0,A=b.length;M<A;M++){const _=Array.isArray(b[M])?b[M]:[b[M]];for(let w=0,C=_.length;w<C;w++){const H=_[w],D=Array.isArray(H.value)?H.value:[H.value];for(let k=0,F=D.length;k<F;k++){const P=D[k],U=v(P),z=x%E,N=z%U.boundary,B=z+N;x+=N,B!==0&&E-B<U.storage&&(x+=E-B),H.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=U.storage}}}const S=x%E;return S>0&&(x+=E-S),y.__size=x,y.__cache={},this}function v(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){const b=y.target;b.removeEventListener("dispose",g);const x=r.indexOf(b.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete o[b.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class Vr{constructor(t={}){const{canvas:e=zf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this.toneMapping=Ri,this.toneMappingExposure=1;const x=this;let E=!1,S=0,M=0,A=null,_=-1,w=null;const C=new ve,H=new ve;let D=null;const k=new kt(0);let F=0,P=e.width,U=e.height,z=1,N=null,B=null;const G=new ve(0,0,P,U),$=new ve(0,0,P,U);let J=!1;const I=new oc;let V=!1,Q=!1;const tt=new ue,ht=new ue,X=new O,st=new ve,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function Mt(){return A===null?z:1}let W=n;function Ot(L,Y){return e.getContext(L,Y)}try{const L={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jl}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),W===null){const Y="webgl2";if(W=Ot(Y,L),W===null)throw Ot(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ht,Vt,ft,Nt,pt,R,T,K,rt,lt,it,Dt,Et,Pt,ee,gt,ot,mt,It,_t,Yt,Wt,ie,q;function Tt(){Ht=new tg(W),Ht.init(),Wt=new Ov(W,Ht),Vt=new Y0(W,Ht,t,Wt),ft=new Uv(W,Ht),Vt.reverseDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),Nt=new ig(W),pt=new _v,R=new Fv(W,Ht,ft,pt,Vt,Wt,Nt),T=new K0(x),K=new Q0(x),rt=new hp(W),ie=new q0(W,rt),lt=new eg(W,rt,Nt,ie),it=new og(W,lt,rt,Nt),It=new sg(W,Vt,R),gt=new j0(pt),Dt=new bv(x,T,K,Ht,Vt,ie,gt),Et=new Xv(x,pt),Pt=new Mv,ee=new Rv(Ht),mt=new $0(x,T,K,ft,it,f,l),ot=new Dv(x,it,Vt),q=new Yv(W,Nt,Vt,ft),_t=new X0(W,Ht,Nt),Yt=new ng(W,Ht,Nt),Nt.programs=Dt.programs,x.capabilities=Vt,x.extensions=Ht,x.properties=pt,x.renderLists=Pt,x.shadowMap=ot,x.state=ft,x.info=Nt}Tt();const at=new $v(x,W);this.xr=at,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const L=Ht.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ht.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(P,U,!1))},this.getSize=function(L){return L.set(P,U)},this.setSize=function(L,Y,et=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=L,U=Y,e.width=Math.floor(L*z),e.height=Math.floor(Y*z),et===!0&&(e.style.width=L+"px",e.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(P*z,U*z).floor()},this.setDrawingBufferSize=function(L,Y,et){P=L,U=Y,z=et,e.width=Math.floor(L*et),e.height=Math.floor(Y*et),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(G)},this.setViewport=function(L,Y,et,nt){L.isVector4?G.set(L.x,L.y,L.z,L.w):G.set(L,Y,et,nt),ft.viewport(C.copy(G).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy($)},this.setScissor=function(L,Y,et,nt){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,Y,et,nt),ft.scissor(H.copy($).multiplyScalar(z).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(L){ft.setScissorTest(J=L)},this.setOpaqueSort=function(L){N=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(L=!0,Y=!0,et=!0){let nt=0;if(L){let j=!1;if(A!==null){const yt=A.texture.format;j=yt===nc||yt===ec||yt===tc}if(j){const yt=A.texture.type,Rt=yt===ui||yt===ji||yt===xo||yt===Us||yt===Zl||yt===Jl,Ut=mt.getClearColor(),zt=mt.getClearAlpha(),$t=Ut.r,Kt=Ut.g,Ft=Ut.b;Rt?(m[0]=$t,m[1]=Kt,m[2]=Ft,m[3]=zt,W.clearBufferuiv(W.COLOR,0,m)):(v[0]=$t,v[1]=Kt,v[2]=Ft,v[3]=zt,W.clearBufferiv(W.COLOR,0,v))}else nt|=W.COLOR_BUFFER_BIT}Y&&(nt|=W.DEPTH_BUFFER_BIT),et&&(nt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Pt.dispose(),ee.dispose(),pt.dispose(),T.dispose(),K.dispose(),it.dispose(),ie.dispose(),q.dispose(),Dt.dispose(),at.dispose(),at.removeEventListener("sessionstart",xc),at.removeEventListener("sessionend",bc),ki.stop()};function ct(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const L=Nt.autoReset,Y=ot.enabled,et=ot.autoUpdate,nt=ot.needsUpdate,j=ot.type;Tt(),Nt.autoReset=L,ot.enabled=Y,ot.autoUpdate=et,ot.needsUpdate=nt,ot.type=j}function Ct(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function jt(L){const Y=L.target;Y.removeEventListener("dispose",jt),Ae(Y)}function Ae(L){Ge(L),pt.remove(L)}function Ge(L){const Y=pt.get(L).programs;Y!==void 0&&(Y.forEach(function(et){Dt.releaseProgram(et)}),L.isShaderMaterial&&Dt.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,et,nt,j,yt){Y===null&&(Y=ut);const Rt=j.isMesh&&j.matrixWorld.determinant()<0,Ut=Eu(L,Y,et,nt,j);ft.setMaterial(nt,Rt);let zt=et.index,$t=1;if(nt.wireframe===!0){if(zt=lt.getWireframeAttribute(et),zt===void 0)return;$t=2}const Kt=et.drawRange,Ft=et.attributes.position;let re=Kt.start*$t,we=(Kt.start+Kt.count)*$t;yt!==null&&(re=Math.max(re,yt.start*$t),we=Math.min(we,(yt.start+yt.count)*$t)),zt!==null?(re=Math.max(re,0),we=Math.min(we,zt.count)):Ft!=null&&(re=Math.max(re,0),we=Math.min(we,Ft.count));const Se=we-re;if(Se<0||Se===1/0)return;ie.setup(j,nt,Ut,et,zt);let Ze,ce=_t;if(zt!==null&&(Ze=rt.get(zt),ce=Yt,ce.setIndex(Ze)),j.isMesh)nt.wireframe===!0?(ft.setLineWidth(nt.wireframeLinewidth*Mt()),ce.setMode(W.LINES)):ce.setMode(W.TRIANGLES);else if(j.isLine){let Bt=nt.linewidth;Bt===void 0&&(Bt=1),ft.setLineWidth(Bt*Mt()),j.isLineSegments?ce.setMode(W.LINES):j.isLineLoop?ce.setMode(W.LINE_LOOP):ce.setMode(W.LINE_STRIP)}else j.isPoints?ce.setMode(W.POINTS):j.isSprite&&ce.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ce.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ce.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Bt=j._multiDrawStarts,Jn=j._multiDrawCounts,he=j._multiDrawCount,En=zt?rt.get(zt).bytesPerElement:1,is=pt.get(nt).currentProgram.getUniforms();for(let an=0;an<he;an++)is.setValue(W,"_gl_DrawID",an),ce.render(Bt[an]/En,Jn[an])}else if(j.isInstancedMesh)ce.renderInstances(re,Se,j.count);else if(et.isInstancedBufferGeometry){const Bt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Jn=Math.min(et.instanceCount,Bt);ce.renderInstances(re,Se,Jn)}else ce.render(re,Se)};function fe(L,Y,et){L.transparent===!0&&L.side===en&&L.forceSinglePass===!1?(L.side=Ue,L.needsUpdate=!0,ko(L,Y,et),L.side=Li,L.needsUpdate=!0,ko(L,Y,et),L.side=en):ko(L,Y,et)}this.compile=function(L,Y,et=null){et===null&&(et=L),p=ee.get(et),p.init(Y),b.push(p),et.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),L!==et&&L.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const nt=new Set;return L.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const yt=j.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){const Ut=yt[Rt];fe(Ut,et,j),nt.add(Ut)}else fe(yt,et,j),nt.add(yt)}),b.pop(),p=null,nt},this.compileAsync=function(L,Y,et=null){const nt=this.compile(L,Y,et);return new Promise(j=>{function yt(){if(nt.forEach(function(Rt){pt.get(Rt).currentProgram.isReady()&&nt.delete(Rt)}),nt.size===0){j(L);return}setTimeout(yt,10)}Ht.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Sn=null;function Zn(L){Sn&&Sn(L)}function xc(){ki.stop()}function bc(){ki.start()}const ki=new Xd;ki.setAnimationLoop(Zn),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(L){Sn=L,at.setAnimationLoop(L),L===null?ki.stop():ki.start()},at.addEventListener("sessionstart",xc),at.addEventListener("sessionend",bc),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(Y),Y=at.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,Y,A),p=ee.get(L,b.length),p.init(Y),b.push(p),ht.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),I.setFromProjectionMatrix(ht),Q=this.localClippingEnabled,V=gt.init(this.clippingPlanes,Q),g=Pt.get(L,y.length),g.init(),y.push(g),at.enabled===!0&&at.isPresenting===!0){const yt=x.xr.getDepthSensingMesh();yt!==null&&Jr(yt,Y,-1/0,x.sortObjects)}Jr(L,Y,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(N,B),dt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,dt&&mt.addToRenderList(g,L),this.info.render.frame++,V===!0&&gt.beginShadows();const et=p.state.shadowsArray;ot.render(et,L,Y),V===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=g.opaque,j=g.transmissive;if(p.setupLights(),Y.isArrayCamera){const yt=Y.cameras;if(j.length>0)for(let Rt=0,Ut=yt.length;Rt<Ut;Rt++){const zt=yt[Rt];wc(nt,j,L,zt)}dt&&mt.render(L);for(let Rt=0,Ut=yt.length;Rt<Ut;Rt++){const zt=yt[Rt];_c(g,L,zt,zt.viewport)}}else j.length>0&&wc(nt,j,L,Y),dt&&mt.render(L),_c(g,L,Y);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(x,L,Y),ie.resetDefaultState(),_=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],V===!0&&gt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Jr(L,Y,et,nt){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||I.intersectsSprite(L)){nt&&st.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ht);const Rt=it.update(L),Ut=L.material;Ut.visible&&g.push(L,Rt,Ut,et,st.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||I.intersectsObject(L))){const Rt=it.update(L),Ut=L.material;if(nt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),st.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),st.copy(Rt.boundingSphere.center)),st.applyMatrix4(L.matrixWorld).applyMatrix4(ht)),Array.isArray(Ut)){const zt=Rt.groups;for(let $t=0,Kt=zt.length;$t<Kt;$t++){const Ft=zt[$t],re=Ut[Ft.materialIndex];re&&re.visible&&g.push(L,Rt,re,et,st.z,Ft)}}else Ut.visible&&g.push(L,Rt,Ut,et,st.z,null)}}const yt=L.children;for(let Rt=0,Ut=yt.length;Rt<Ut;Rt++)Jr(yt[Rt],Y,et,nt)}function _c(L,Y,et,nt){const j=L.opaque,yt=L.transmissive,Rt=L.transparent;p.setupLightsView(et),V===!0&&gt.setGlobalState(x.clippingPlanes,et),nt&&ft.viewport(C.copy(nt)),j.length>0&&Po(j,Y,et),yt.length>0&&Po(yt,Y,et),Rt.length>0&&Po(Rt,Y,et),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function wc(L,Y,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Ki(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?bo:ui,minFilter:Ai,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const yt=p.state.transmissionRenderTarget[nt.id],Rt=nt.viewport||C;yt.setSize(Rt.z,Rt.w);const Ut=x.getRenderTarget();x.setRenderTarget(yt),x.getClearColor(k),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),dt&&mt.render(et);const zt=x.toneMapping;x.toneMapping=Ri;const $t=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),V===!0&&gt.setGlobalState(x.clippingPlanes,nt),Po(L,et,nt),R.updateMultisampleRenderTarget(yt),R.updateRenderTargetMipmap(yt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ft=0,re=Y.length;Ft<re;Ft++){const we=Y[Ft],Se=we.object,Ze=we.geometry,ce=we.material,Bt=we.group;if(ce.side===en&&Se.layers.test(nt.layers)){const Jn=ce.side;ce.side=Ue,ce.needsUpdate=!0,Mc(Se,et,nt,Ze,ce,Bt),ce.side=Jn,ce.needsUpdate=!0,Kt=!0}}Kt===!0&&(R.updateMultisampleRenderTarget(yt),R.updateRenderTargetMipmap(yt))}x.setRenderTarget(Ut),x.setClearColor(k,F),$t!==void 0&&(nt.viewport=$t),x.toneMapping=zt}function Po(L,Y,et){const nt=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,yt=L.length;j<yt;j++){const Rt=L[j],Ut=Rt.object,zt=Rt.geometry,$t=nt===null?Rt.material:nt,Kt=Rt.group;Ut.layers.test(et.layers)&&Mc(Ut,Y,et,zt,$t,Kt)}}function Mc(L,Y,et,nt,j,yt){L.onBeforeRender(x,Y,et,nt,j,yt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),j.onBeforeRender(x,Y,et,nt,L,yt),j.transparent===!0&&j.side===en&&j.forceSinglePass===!1?(j.side=Ue,j.needsUpdate=!0,x.renderBufferDirect(et,Y,nt,j,L,yt),j.side=Li,j.needsUpdate=!0,x.renderBufferDirect(et,Y,nt,j,L,yt),j.side=en):x.renderBufferDirect(et,Y,nt,j,L,yt),L.onAfterRender(x,Y,et,nt,j,yt)}function ko(L,Y,et){Y.isScene!==!0&&(Y=ut);const nt=pt.get(L),j=p.state.lights,yt=p.state.shadowsArray,Rt=j.state.version,Ut=Dt.getParameters(L,j.state,yt,Y,et),zt=Dt.getProgramCacheKey(Ut);let $t=nt.programs;nt.environment=L.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(L.isMeshStandardMaterial?K:T).get(L.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,$t===void 0&&(L.addEventListener("dispose",jt),$t=new Map,nt.programs=$t);let Kt=$t.get(zt);if(Kt!==void 0){if(nt.currentProgram===Kt&&nt.lightsStateVersion===Rt)return Ec(L,Ut),Kt}else Ut.uniforms=Dt.getUniforms(L),L.onBeforeCompile(Ut,x),Kt=Dt.acquireProgram(Ut,zt),$t.set(zt,Kt),nt.uniforms=Ut.uniforms;const Ft=nt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ft.clippingPlanes=gt.uniform),Ec(L,Ut),nt.needsLights=Au(L),nt.lightsStateVersion=Rt,nt.needsLights&&(Ft.ambientLightColor.value=j.state.ambient,Ft.lightProbe.value=j.state.probe,Ft.directionalLights.value=j.state.directional,Ft.directionalLightShadows.value=j.state.directionalShadow,Ft.spotLights.value=j.state.spot,Ft.spotLightShadows.value=j.state.spotShadow,Ft.rectAreaLights.value=j.state.rectArea,Ft.ltc_1.value=j.state.rectAreaLTC1,Ft.ltc_2.value=j.state.rectAreaLTC2,Ft.pointLights.value=j.state.point,Ft.pointLightShadows.value=j.state.pointShadow,Ft.hemisphereLights.value=j.state.hemi,Ft.directionalShadowMap.value=j.state.directionalShadowMap,Ft.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ft.spotShadowMap.value=j.state.spotShadowMap,Ft.spotLightMatrix.value=j.state.spotLightMatrix,Ft.spotLightMap.value=j.state.spotLightMap,Ft.pointShadowMap.value=j.state.pointShadowMap,Ft.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=Kt,nt.uniformsList=null,Kt}function Sc(L){if(L.uniformsList===null){const Y=L.currentProgram.getUniforms();L.uniformsList=Mr.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Ec(L,Y){const et=pt.get(L);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.batchingColor=Y.batchingColor,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function Eu(L,Y,et,nt,j){Y.isScene!==!0&&(Y=ut),R.resetTextureUnits();const yt=Y.fog,Rt=nt.isMeshStandardMaterial?Y.environment:null,Ut=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bs,zt=(nt.isMeshStandardMaterial?K:T).get(nt.envMap||Rt),$t=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Kt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ft=!!et.morphAttributes.position,re=!!et.morphAttributes.normal,we=!!et.morphAttributes.color;let Se=Ri;nt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=x.toneMapping);const Ze=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ce=Ze!==void 0?Ze.length:0,Bt=pt.get(nt),Jn=p.state.lights;if(V===!0&&(Q===!0||L!==w)){const mn=L===w&&nt.id===_;gt.setState(nt,L,mn)}let he=!1;nt.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Jn.state.version||Bt.outputColorSpace!==Ut||j.isBatchedMesh&&Bt.batching===!1||!j.isBatchedMesh&&Bt.batching===!0||j.isBatchedMesh&&Bt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Bt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Bt.instancing===!1||!j.isInstancedMesh&&Bt.instancing===!0||j.isSkinnedMesh&&Bt.skinning===!1||!j.isSkinnedMesh&&Bt.skinning===!0||j.isInstancedMesh&&Bt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Bt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Bt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Bt.instancingMorph===!1&&j.morphTexture!==null||Bt.envMap!==zt||nt.fog===!0&&Bt.fog!==yt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==gt.numPlanes||Bt.numIntersection!==gt.numIntersection)||Bt.vertexAlphas!==$t||Bt.vertexTangents!==Kt||Bt.morphTargets!==Ft||Bt.morphNormals!==re||Bt.morphColors!==we||Bt.toneMapping!==Se||Bt.morphTargetsCount!==ce)&&(he=!0):(he=!0,Bt.__version=nt.version);let En=Bt.currentProgram;he===!0&&(En=ko(nt,Y,j));let is=!1,an=!1,Ws=!1;const Ee=En.getUniforms(),Un=Bt.uniforms;if(ft.useProgram(En.program)&&(is=!0,an=!0,Ws=!0),nt.id!==_&&(_=nt.id,an=!0),is||w!==L){ft.buffers.depth.getReversed()?(tt.copy(L.projectionMatrix),Of(tt),Bf(tt),Ee.setValue(W,"projectionMatrix",tt)):Ee.setValue(W,"projectionMatrix",L.projectionMatrix),Ee.setValue(W,"viewMatrix",L.matrixWorldInverse);const fi=Ee.map.cameraPosition;fi!==void 0&&fi.setValue(W,X.setFromMatrixPosition(L.matrixWorld)),Vt.logarithmicDepthBuffer&&Ee.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ee.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,an=!0,Ws=!0)}if(j.isSkinnedMesh){Ee.setOptional(W,j,"bindMatrix"),Ee.setOptional(W,j,"bindMatrixInverse");const mn=j.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ee.setValue(W,"boneTexture",mn.boneTexture,R))}j.isBatchedMesh&&(Ee.setOptional(W,j,"batchingTexture"),Ee.setValue(W,"batchingTexture",j._matricesTexture,R),Ee.setOptional(W,j,"batchingIdTexture"),Ee.setValue(W,"batchingIdTexture",j._indirectTexture,R),Ee.setOptional(W,j,"batchingColorTexture"),j._colorsTexture!==null&&Ee.setValue(W,"batchingColorTexture",j._colorsTexture,R));const $s=et.morphAttributes;if(($s.position!==void 0||$s.normal!==void 0||$s.color!==void 0)&&It.update(j,et,En),(an||Bt.receiveShadow!==j.receiveShadow)&&(Bt.receiveShadow=j.receiveShadow,Ee.setValue(W,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Un.envMap.value=zt,Un.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Y.environment!==null&&(Un.envMapIntensity.value=Y.environmentIntensity),an&&(Ee.setValue(W,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&Tu(Un,Ws),yt&&nt.fog===!0&&Et.refreshFogUniforms(Un,yt),Et.refreshMaterialUniforms(Un,nt,z,U,p.state.transmissionRenderTarget[L.id]),Mr.upload(W,Sc(Bt),Un,R)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Mr.upload(W,Sc(Bt),Un,R),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ee.setValue(W,"center",j.center),Ee.setValue(W,"modelViewMatrix",j.modelViewMatrix),Ee.setValue(W,"normalMatrix",j.normalMatrix),Ee.setValue(W,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const mn=nt.uniformsGroups;for(let fi=0,pi=mn.length;fi<pi;fi++){const Tc=mn[fi];q.update(Tc,En),q.bind(Tc,En)}}return En}function Tu(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function Au(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,Y,et){pt.get(L.texture).__webglTexture=Y,pt.get(L.depthTexture).__webglTexture=et;const nt=pt.get(L);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Y){const et=pt.get(L);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(L,Y=0,et=0){A=L,S=Y,M=et;let nt=!0,j=null,yt=!1,Rt=!1;if(L){const zt=pt.get(L);if(zt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(W.FRAMEBUFFER,null),nt=!1;else if(zt.__webglFramebuffer===void 0)R.setupRenderTarget(L);else if(zt.__hasExternalTextures)R.rebindTextures(L,pt.get(L.texture).__webglTexture,pt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ft=L.depthTexture;if(zt.__boundDepthTexture!==Ft){if(Ft!==null&&pt.has(Ft)&&(L.width!==Ft.image.width||L.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(L)}}const $t=L.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);const Kt=pt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Kt[Y])?j=Kt[Y][et]:j=Kt[Y],yt=!0):L.samples>0&&R.useMultisampledRTT(L)===!1?j=pt.get(L).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[et]:j=Kt,C.copy(L.viewport),H.copy(L.scissor),D=L.scissorTest}else C.copy(G).multiplyScalar(z).floor(),H.copy($).multiplyScalar(z).floor(),D=J;if(ft.bindFramebuffer(W.FRAMEBUFFER,j)&&nt&&ft.drawBuffers(L,j),ft.viewport(C),ft.scissor(H),ft.setScissorTest(D),yt){const zt=pt.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,zt.__webglTexture,et)}else if(Rt){const zt=pt.get(L.texture),$t=Y||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,zt.__webglTexture,et||0,$t)}_=-1},this.readRenderTargetPixels=function(L,Y,et,nt,j,yt,Rt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=pt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut){ft.bindFramebuffer(W.FRAMEBUFFER,Ut);try{const zt=L.texture,$t=zt.format,Kt=zt.type;if(!Vt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-nt&&et>=0&&et<=L.height-j&&W.readPixels(Y,et,nt,j,Wt.convert($t),Wt.convert(Kt),yt)}finally{const zt=A!==null?pt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(W.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(L,Y,et,nt,j,yt,Rt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=pt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut){const zt=L.texture,$t=zt.format,Kt=zt.type;if(!Vt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=L.width-nt&&et>=0&&et<=L.height-j){ft.bindFramebuffer(W.FRAMEBUFFER,Ut);const Ft=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ft),W.bufferData(W.PIXEL_PACK_BUFFER,yt.byteLength,W.STREAM_READ),W.readPixels(Y,et,nt,j,Wt.convert($t),Wt.convert(Kt),0);const re=A!==null?pt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(W.FRAMEBUFFER,re);const we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Ff(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ft),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,yt),W.deleteBuffer(Ft),W.deleteSync(we),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Y=null,et=0){L.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,L=arguments[1]);const nt=Math.pow(2,-et),j=Math.floor(L.image.width*nt),yt=Math.floor(L.image.height*nt),Rt=Y!==null?Y.x:0,Ut=Y!==null?Y.y:0;R.setTexture2D(L,0),W.copyTexSubImage2D(W.TEXTURE_2D,et,0,0,Rt,Ut,j,yt),ft.unbindTexture()},this.copyTextureToTexture=function(L,Y,et=null,nt=null,j=0){L.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,L=arguments[1],Y=arguments[2],j=arguments[3]||0,et=null);let yt,Rt,Ut,zt,$t,Kt,Ft,re,we;const Se=L.isCompressedTexture?L.mipmaps[j]:L.image;et!==null?(yt=et.max.x-et.min.x,Rt=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,zt=et.min.x,$t=et.min.y,Kt=et.isBox3?et.min.z:0):(yt=Se.width,Rt=Se.height,Ut=Se.depth||1,zt=0,$t=0,Kt=0),nt!==null?(Ft=nt.x,re=nt.y,we=nt.z):(Ft=0,re=0,we=0);const Ze=Wt.convert(Y.format),ce=Wt.convert(Y.type);let Bt;Y.isData3DTexture?(R.setTexture3D(Y,0),Bt=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(R.setTexture2DArray(Y,0),Bt=W.TEXTURE_2D_ARRAY):(R.setTexture2D(Y,0),Bt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);const Jn=W.getParameter(W.UNPACK_ROW_LENGTH),he=W.getParameter(W.UNPACK_IMAGE_HEIGHT),En=W.getParameter(W.UNPACK_SKIP_PIXELS),is=W.getParameter(W.UNPACK_SKIP_ROWS),an=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Se.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Se.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,zt),W.pixelStorei(W.UNPACK_SKIP_ROWS,$t),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Kt);const Ws=L.isDataArrayTexture||L.isData3DTexture,Ee=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Un=pt.get(L),$s=pt.get(Y),mn=pt.get(Un.__renderTarget),fi=pt.get($s.__renderTarget);ft.bindFramebuffer(W.READ_FRAMEBUFFER,mn.__webglFramebuffer),ft.bindFramebuffer(W.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<Ut;pi++)Ws&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pt.get(L).__webglTexture,j,Kt+pi),L.isDepthTexture?(Ee&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pt.get(Y).__webglTexture,j,we+pi),W.blitFramebuffer(zt,$t,yt,Rt,Ft,re,yt,Rt,W.DEPTH_BUFFER_BIT,W.NEAREST)):Ee?W.copyTexSubImage3D(Bt,j,Ft,re,we+pi,zt,$t,yt,Rt):W.copyTexSubImage2D(Bt,j,Ft,re,we+pi,zt,$t,yt,Rt);ft.bindFramebuffer(W.READ_FRAMEBUFFER,null),ft.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ee?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(Bt,j,Ft,re,we,yt,Rt,Ut,Ze,ce,Se.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(Bt,j,Ft,re,we,yt,Rt,Ut,Ze,Se.data):W.texSubImage3D(Bt,j,Ft,re,we,yt,Rt,Ut,Ze,ce,Se):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,j,Ft,re,yt,Rt,Ze,ce,Se.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,j,Ft,re,Se.width,Se.height,Ze,Se.data):W.texSubImage2D(W.TEXTURE_2D,j,Ft,re,yt,Rt,Ze,ce,Se);W.pixelStorei(W.UNPACK_ROW_LENGTH,Jn),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,he),W.pixelStorei(W.UNPACK_SKIP_PIXELS,En),W.pixelStorei(W.UNPACK_SKIP_ROWS,is),W.pixelStorei(W.UNPACK_SKIP_IMAGES,an),j===0&&Y.generateMipmaps&&W.generateMipmap(Bt),ft.unbindTexture()},this.copyTextureToTexture3D=function(L,Y,et=null,nt=null,j=0){return L.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,L=arguments[2],Y=arguments[3],j=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Y,et,nt,j)},this.initRenderTarget=function(L){pt.get(L).__webglFramebuffer===void 0&&R.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?R.setTextureCube(L,0):L.isData3DTexture?R.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?R.setTexture2DArray(L,0):R.setTexture2D(L,0),ft.unbindTexture()},this.resetState=function(){S=0,M=0,A=null,ft.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class wo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new wo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new Wr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mo extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new O;class Rr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),o=pe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Rr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dl extends Pi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const Ks=new O,xs=new O,bs=new O,_s=new xt,Zs=new xt,tu=new ue,tr=new O,Js=new O,er=new O,Th=new xt,Ra=new xt,Ah=new xt;class Ch extends ye{constructor(t=new Dl){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jv(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Rr(n,3,0,!1)),ys.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-bs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;nr(tr.set(-.5,-.5,0),bs,r,xs,s,o),nr(Js.set(.5,-.5,0),bs,r,xs,s,o),nr(er.set(.5,.5,0),bs,r,xs,s,o),Th.set(0,0),Ra.set(1,0),Ah.set(1,1);let a=t.ray.intersectTriangle(tr,Js,er,!1,Ks);if(a===null&&(nr(Js.set(-.5,.5,0),bs,r,xs,s,o),Ra.set(0,1),a=t.ray.intersectTriangle(tr,er,Js,!1,Ks),a===null))return;const l=t.ray.origin.distanceTo(Ks);l<t.near||l>t.far||e.push({distance:l,point:Ks.clone(),uv:dn.getInterpolation(Ks,tr,Js,er,Th,Ra,Ah,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function nr(i,t,e,n,s,o){_s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zs.x=o*_s.x-s*_s.y,Zs.y=s*_s.x+o*_s.y):Zs.copy(_s),i.copy(t),i.x+=Zs.x,i.y+=Zs.y,i.applyMatrix4(tu)}class Kv extends qe{constructor(t=null,e=1,n=1,s,o,r,a,l,c=$e,h=$e,d,u){super(null,r,a,l,c,h,s,o,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rh extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ws=new ue,Lh=new ue,ir=[],Ph=new ts,Zv=new ue,Qs=new Z,to=new es;class nn extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Ph.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Ph)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),to.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(to)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),t.ray.intersectsSphere(to)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ws),Lh.multiplyMatrices(n,ws),Qs.matrixWorld=Lh,Qs.raycast(t,ir);for(let r=0,a=ir.length;r<a;r++){const l=ir[r];l.instanceId=o,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kv(new Float32Array(s*this.count),s,this.count,Ql,Gn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class eu extends Pi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lr=new O,Pr=new O,kh=new ue,eo=new sc,sr=new es,La=new O,Ih=new O;class Jv extends ye{constructor(t=new _e,e=new eu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Lr.fromBufferAttribute(e,s-1),Pr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lr.distanceTo(Pr);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),sr.radius+=o,t.ray.intersectsSphere(sr)===!1)return;kh.copy(s).invert(),eo.copy(t.ray).applyMatrix4(kh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=c){const p=h.getX(v),y=h.getX(v+1),b=or(this,t,eo,l,p,y);b&&e.push(b)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=or(this,t,eo,l,v,g);p&&e.push(p)}}else{const f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=c){const p=or(this,t,eo,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=or(this,t,eo,l,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function or(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(Lr.fromBufferAttribute(r,s),Pr.fromBufferAttribute(r,o),e.distanceSqToSegment(Lr,Pr,La,Ih)>n)return;La.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(La);if(!(l<t.near||l>t.far))return{distance:l,point:Ih.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Dh=new O,Nh=new O;class Qv extends Jv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)Dh.fromBufferAttribute(e,s),Nh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dh.distanceTo(Nh);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class So extends Pi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Uh=new ue,Nl=new sc,rr=new es,ar=new O;class $r extends ye{constructor(t=new _e,e=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=o,t.ray.intersectsSphere(rr)===!1)return;Uh.copy(s).invert(),Nl.copy(t.ray).applyMatrix4(Uh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=u,v=f;m<v;m++){const g=c.getX(m);ar.fromBufferAttribute(d,g),zh(ar,g,l,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=u,v=f;m<v;m++)ar.fromBufferAttribute(d,m),zh(ar,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function zh(i,t,e,n,s,o,r){const a=Nl.distanceSqToPoint(i);if(a<e){const l=new O;Nl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Xe extends qe{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,f=(r-h)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new xt:new O);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new O,s=[],o=[],r=[],a=new O,l=new ue;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new O)}o[0]=new O,r[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ke(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ke(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let m=1;m<=t;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ac extends Kn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ty extends ac{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function lc(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,f*=h,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const lr=new O,Pa=new lc,ka=new lc,Ia=new lc;class nu extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(lr.subVectors(s[0],s[1]).add(s[0]),c=lr);const d=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(lr.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=lr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Pa.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,g),ka.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,g),Ia.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ka.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ia.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Pa.calc(l),ka.calc(l),Ia.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function ey(i,t){const e=1-i;return e*e*t}function ny(i,t){return 2*(1-i)*i*t}function iy(i,t){return i*i*t}function po(i,t,e,n){return ey(i,t)+ny(i,e)+iy(i,n)}function sy(i,t){const e=1-i;return e*e*e*t}function oy(i,t){const e=1-i;return 3*e*e*i*t}function ry(i,t){return 3*(1-i)*i*i*t}function ay(i,t){return i*i*i*t}function mo(i,t,e,n,s){return sy(i,t)+oy(i,e)+ry(i,n)+ay(i,s)}class iu extends Kn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(mo(t,s.x,o.x,r.x,a.x),mo(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ly extends Kn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(mo(t,s.x,o.x,r.x,a.x),mo(t,s.y,o.y,r.y,a.y),mo(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class su extends Kn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cy extends Kn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ou extends Kn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(po(t,s.x,o.x,r.x),po(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends Kn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(po(t,s.x,o.x,r.x),po(t,s.y,o.y,r.y),po(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(Fh(a,l.x,c.x,h.x,d.x),Fh(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var Ul=Object.freeze({__proto__:null,ArcCurve:ty,CatmullRomCurve3:nu,CubicBezierCurve:iu,CubicBezierCurve3:ly,EllipseCurve:ac,LineCurve:su,LineCurve3:cy,QuadraticBezierCurve:ou,QuadraticBezierCurve3:ru,SplineCurve:au});class hy extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ul[s.type]().fromJSON(s))}return this}}class dy extends hy{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new su(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new ou(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new iu(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new au(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new ac(t,e,n,s,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qr extends _e{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,d=new O,u=new xt,f=new O,m=new O,v=new O;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){const b=n+y*h*s,x=Math.sin(b),E=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*x,d.y=t[S].y,d.z=t[S].x*E,r.push(d.x,d.y,d.z),u.x=y/e,u.y=S/(t.length-1),a.push(u.x,u.y);const M=l[3*S+0]*x,A=l[3*S+1],_=l[3*S+0]*E;c.push(M,A,_)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){const x=b+y*t.length,E=x,S=x+t.length,M=x+t.length+1,A=x+1;o.push(E,S,A),o.push(M,A,S)}this.setIndex(o),this.setAttribute("position",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.points,t.segments,t.phiStart,t.phiLength)}}class go extends qr{constructor(t=1,e=1,n=4,s=8){const o=new dy;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new go(t.radius,t.length,t.capSegments,t.radialSegments)}}class Zi extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new O,h=new xt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Me extends _e{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;y(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function y(){const x=new O,E=new O;let S=0;const M=(e-t)/n;for(let A=0;A<=o;A++){const _=[],w=A/o,C=w*(e-t)+t;for(let H=0;H<=s;H++){const D=H/s,k=D*l+a,F=Math.sin(k),P=Math.cos(k);E.x=C*F,E.y=-w*n+g,E.z=C*P,d.push(E.x,E.y,E.z),x.set(F,M,P).normalize(),u.push(x.x,x.y,x.z),f.push(D,1-w),_.push(m++)}v.push(_)}for(let A=0;A<s;A++)for(let _=0;_<o;_++){const w=v[_][A],C=v[_+1][A],H=v[_+1][A+1],D=v[_][A+1];(t>0||_!==0)&&(h.push(w,C,D),S+=3),(e>0||_!==o-1)&&(h.push(C,H,D),S+=3)}c.addGroup(p,S,0),p+=S}function b(x){const E=m,S=new xt,M=new O;let A=0;const _=x===!0?t:e,w=x===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,g*w,0),u.push(0,w,0),f.push(.5,.5),m++;const C=m;for(let H=0;H<=s;H++){const k=H/s*l+a,F=Math.cos(k),P=Math.sin(k);M.x=_*P,M.y=g*w,M.z=_*F,d.push(M.x,M.y,M.z),u.push(0,w,0),S.x=F*.5+.5,S.y=P*.5*w+.5,f.push(S.x,S.y),m++}for(let H=0;H<s;H++){const D=E+H,k=C+H;x===!0?h.push(k,k+1,D):h.push(k+1,k,D),A+=3}c.addGroup(p,A,x===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class un extends Me{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new un(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Eo extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(o.slice(),3)),this.setAttribute("uv",new Xt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new O,x=new O,E=new O;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],x),f(e[S+2],E),l(b,x,E,y)}function l(y,b,x,E){const S=E+1,M=[];for(let A=0;A<=S;A++){M[A]=[];const _=y.clone().lerp(x,A/S),w=b.clone().lerp(x,A/S),C=S-A;for(let H=0;H<=C;H++)H===0&&A===S?M[A][H]=_:M[A][H]=_.clone().lerp(w,H/C)}for(let A=0;A<S;A++)for(let _=0;_<2*(S-A)-1;_++){const w=Math.floor(_/2);_%2===0?(u(M[A][w+1]),u(M[A+1][w]),u(M[A][w])):(u(M[A][w+1]),u(M[A+1][w+1]),u(M[A+1][w]))}}function c(y){const b=new O;for(let x=0;x<o.length;x+=3)b.x=o[x+0],b.y=o[x+1],b.z=o[x+2],b.normalize().multiplyScalar(y),o[x+0]=b.x,o[x+1]=b.y,o[x+2]=b.z}function h(){const y=new O;for(let b=0;b<o.length;b+=3){y.x=o[b+0],y.y=o[b+1],y.z=o[b+2];const x=g(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;r.push(x,1-E)}m(),d()}function d(){for(let y=0;y<r.length;y+=6){const b=r[y+0],x=r[y+2],E=r[y+4],S=Math.max(b,x,E),M=Math.min(b,x,E);S>.9&&M<.1&&(b<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),E<.2&&(r[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function f(y,b){const x=y*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function m(){const y=new O,b=new O,x=new O,E=new O,S=new xt,M=new xt,A=new xt;for(let _=0,w=0;_<o.length;_+=9,w+=6){y.set(o[_+0],o[_+1],o[_+2]),b.set(o[_+3],o[_+4],o[_+5]),x.set(o[_+6],o[_+7],o[_+8]),S.set(r[w+0],r[w+1]),M.set(r[w+2],r[w+3]),A.set(r[w+4],r[w+5]),E.copy(y).add(b).add(x).divideScalar(3);const C=g(E);v(S,w+0,y,C),v(M,w+2,b,C),v(A,w+4,x,C)}}function v(y,b,x,E){E<0&&y.x===1&&(r[b]=y.x-1),x.x===0&&x.z===0&&(r[b]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.vertices,t.indices,t.radius,t.details)}}class cc extends Eo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cc(t.radius,t.detail)}}const cr=new O,hr=new O,Da=new O,dr=new dn;class uy extends _e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),o=Math.cos(Cs*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:g,c:p}=dr;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),dr.getNormal(Da),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){const b=(y+1)%3,x=d[y],E=d[b],S=dr[h[y]],M=dr[h[b]],A=`${x}_${E}`,_=`${E}_${x}`;_ in u&&u[_]?(Da.dot(u[_].normal)<=o&&(f.push(S.x,S.y,S.z),f.push(M.x,M.y,M.z)),u[_]=null):A in u||(u[A]={index0:c[y],index1:c[b],normal:Da.clone()})}}for(const m in u)if(u[m]){const{index0:v,index1:g}=u[m];cr.fromBufferAttribute(a,v),hr.fromBufferAttribute(a,g),f.push(cr.x,cr.y,cr.z),f.push(hr.x,hr.y,hr.z)}this.setAttribute("position",new Xt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class hc extends Eo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hc(t.radius,t.detail)}}class dc extends Eo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new dc(t.radius,t.detail)}}class sn extends _e{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new O,u=new O,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],b=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const S=E/e;d.x=-t*Math.cos(s+S*o)*Math.sin(r+b*a),d.y=t*Math.cos(r+b*a),d.z=t*Math.sin(s+S*o)*Math.sin(r+b*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(S+x,1-b),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const b=h[p][y+1],x=h[p][y],E=h[p+1][y],S=h[p+1][y+1];(p!==0||r>0)&&f.push(b,x,S),(p!==n-1||l<Math.PI)&&f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nn extends _e{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new O,d=new O,u=new O;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const v=m/s*o,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;r.push(v,g,y),r.push(g,p,y)}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class kr extends _e{constructor(t=new ru(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new O,l=new O,c=new xt;let h=new O;const d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function v(){for(let b=0;b<e;b++)g(b);g(o===!1?e:0),y(),p()}function g(b){h=t.getPointAt(b/e,h);const x=r.normals[b],E=r.binormals[b];for(let S=0;S<=s;S++){const M=S/s*Math.PI*2,A=Math.sin(M),_=-Math.cos(M);l.x=_*x.x+A*E.x,l.y=_*x.y+A*E.y,l.z=_*x.z+A*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let x=1;x<=s;x++){const E=(s+1)*(b-1)+(x-1),S=(s+1)*b+(x-1),M=(s+1)*b+x,A=(s+1)*(b-1)+x;m.push(E,S,A),m.push(S,M,A)}}function y(){for(let b=0;b<=e;b++)for(let x=0;x<=s;x++)c.x=b/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new kr(new Ul[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class bt extends Pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nd,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yn extends bt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class To extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ao extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Na=new ue,Oh=new O,Bh=new O;class uc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oc,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),Bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bh),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fy extends uc{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Fs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class py extends To{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new fy}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Gh=new ue,no=new O,Ua=new O;class my extends uc{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),no.setFromMatrixPosition(t.matrixWorld),n.position.copy(no),Ua.copy(n.position),Ua.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ua),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh)}}class Sr extends To{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new my}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gy extends uc{constructor(){super(new Yd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dn extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new gy}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class vy extends To{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class yy{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Hh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Hh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);const wt={AIR:0,GRASS:1,DIRT:2,STONE:3,SAND:4,SNOW:5,WATER:6,OAK_WOOD:7,OAK_LEAVES:8,PINE_WOOD:9,PINE_LEAVES:10,WOODEN_PLANKS:11,GLASS:12,BRICKS:13,COBBLESTONE:14,CLAY:15,FLOWER_RED:16,FLOWER_YELLOW:17,MUSHROOM:18,GLOW_BLOCK:19,STONE_BRICKS:20,CRAFT_BENCH:21,GARDEN_PLANTER:22,TIMBER_PILLAR:23,ROOF_TILE:24,STAR_CRYSTAL:25},Ir=[{id:0,key:"air",name:"Air",category:"none",solid:!1,transparent:!0,emissive:!1,shape:"none",placeable:!1,breakable:!1,dropId:0,colorSwatch:"#000000",tiles:{top:0,side:0,bottom:0}},{id:1,key:"grass",name:"Meadow Grass",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:1,colorSwatch:"#4cb944",tiles:{top:0,side:1,bottom:2}},{id:2,key:"dirt",name:"Rich Dirt",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:2,colorSwatch:"#8b5a33",tiles:{top:2,side:2,bottom:2}},{id:3,key:"stone",name:"Smooth Stone",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:14,colorSwatch:"#8d96a0",tiles:{top:3,side:3,bottom:3}},{id:4,key:"sand",name:"Warm Sand",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:4,colorSwatch:"#e8d28b",tiles:{top:4,side:4,bottom:4}},{id:5,key:"snow",name:"Fresh Snow",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:5,colorSwatch:"#f1f6fb",tiles:{top:5,side:5,bottom:5}},{id:6,key:"water",name:"Clear Water",category:"terrain",solid:!1,transparent:!0,emissive:!1,shape:"cube",placeable:!0,breakable:!1,dropId:6,colorSwatch:"#38bdf8",tiles:{top:6,side:6,bottom:6}},{id:7,key:"oak_wood",name:"Oak Wood",category:"nature",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:7,colorSwatch:"#7a5230",tiles:{top:8,side:7,bottom:8}},{id:8,key:"oak_leaves",name:"Oak Leaves",category:"nature",solid:!0,transparent:!0,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:8,colorSwatch:"#3da34d",tiles:{top:9,side:9,bottom:9}},{id:9,key:"pine_wood",name:"Pine Wood",category:"nature",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:9,colorSwatch:"#5c3d24",tiles:{top:11,side:10,bottom:11}},{id:10,key:"pine_leaves",name:"Pine Needles",category:"nature",solid:!0,transparent:!0,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:10,colorSwatch:"#266f45",tiles:{top:12,side:12,bottom:12}},{id:11,key:"wooden_planks",name:"Wooden Planks",category:"building",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:11,colorSwatch:"#c89654",tiles:{top:13,side:13,bottom:13}},{id:12,key:"glass",name:"Clear Glass",category:"building",solid:!0,transparent:!0,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:12,colorSwatch:"#bae6fd",tiles:{top:14,side:14,bottom:14}},{id:13,key:"bricks",name:"Red Bricks",category:"building",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:13,colorSwatch:"#c95b49",tiles:{top:15,side:15,bottom:15}},{id:14,key:"cobblestone",name:"Cobblestone",category:"building",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:14,colorSwatch:"#757e88",tiles:{top:16,side:16,bottom:16}},{id:15,key:"clay",name:"Soft Clay",category:"terrain",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:15,colorSwatch:"#9fa9b5",tiles:{top:17,side:17,bottom:17}},{id:16,key:"flower_red",name:"Ruby Blossom",category:"decor",solid:!1,transparent:!0,emissive:!1,shape:"cross",placeable:!0,breakable:!0,dropId:16,colorSwatch:"#f43f5e",tiles:{top:18,side:18,bottom:18}},{id:17,key:"flower_yellow",name:"Sun Daisy",category:"decor",solid:!1,transparent:!0,emissive:!1,shape:"cross",placeable:!0,breakable:!0,dropId:17,colorSwatch:"#facc15",tiles:{top:19,side:19,bottom:19}},{id:18,key:"mushroom",name:"Spotted Mushroom",category:"decor",solid:!1,transparent:!0,emissive:!1,shape:"cross",placeable:!0,breakable:!0,dropId:18,colorSwatch:"#ef4444",tiles:{top:20,side:20,bottom:20}},{id:19,key:"glow_block",name:"Amber Lantern",category:"decor",solid:!0,transparent:!1,emissive:!0,shape:"cube",placeable:!0,breakable:!0,dropId:19,colorSwatch:"#fbbf24",tiles:{top:21,side:21,bottom:21}},{id:20,key:"stone_bricks",name:"Stone Bricks",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:20,colorSwatch:"#94a3b8",tiles:{top:22,side:22,bottom:22}},{id:21,key:"craft_bench",name:"Craft Table",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:21,colorSwatch:"#b47b44",tiles:{top:23,side:24,bottom:13}},{id:22,key:"garden_planter",name:"Garden Planter",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:22,colorSwatch:"#57a75b",tiles:{top:25,side:26,bottom:13}},{id:23,key:"timber_pillar",name:"Timber Pillar",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:23,colorSwatch:"#9e6b3f",tiles:{top:8,side:27,bottom:8}},{id:24,key:"roof_tile",name:"Cozy Roof Tile",category:"crafted",solid:!0,transparent:!1,emissive:!1,shape:"cube",placeable:!0,breakable:!0,dropId:24,colorSwatch:"#d96b43",tiles:{top:28,side:28,bottom:28}},{id:25,key:"star_crystal",name:"Starlight Block",category:"crafted",solid:!0,transparent:!1,emissive:!0,shape:"cube",placeable:!0,breakable:!0,dropId:25,colorSwatch:"#38bdf8",tiles:{top:29,side:29,bottom:29}}],zl=new Map(Ir.map(i=>[i.id,i]));new Map(Ir.map(i=>[i.key,i]));function fn(i){return zl.get(i)||zl.get(0)}function lu(i=!1){return i?[...Ir]:Ir.filter(t=>t.id!==0)}function cu(i){return zl.has(i)}const Ln=16,ci=16,ur=Ln*ci;function Mi(i,t,e=17){let n=i*374761393+t*668265263+e*1442695041|0;return n=(n^n>>13)*1274126177,((n^n>>16)>>>0)/4294967296}function ae(i,t,e,n,s){const o=t%Ln*ci,r=Math.floor(t/Ln)*ci;i.fillStyle=s,i.fillRect(o+e,r+n,1,1)}function si(i,t,e,n){for(let s=0;s<ci;s++)for(let o=0;o<ci;o++){const r=Mi(o,s,n),a=Math.min(e.length-1,Math.floor(r*e.length));ae(i,t,o,s,e[a])}}function xy(){const i=document.createElement("canvas");i.width=ur,i.height=ur;const t=i.getContext("2d");t.clearRect(0,0,ur,ur),si(t,0,["#52c445","#47b53c","#62d452","#3ea135"],1),si(t,1,["#8f5c36","#7d4f2d","#9b673f","#704526"],2);for(let r=0;r<16;r++){const a=3+Math.floor(Mi(r,0,99)*3);for(let l=0;l<a;l++)ae(t,1,r,l,l===0?"#62d452":"#47b53c")}si(t,2,["#8f5c36","#7d4f2d","#9b673f","#6d4224"],3),si(t,3,["#939ca6","#848d97","#a2abb5","#767f89"],4),si(t,4,["#eed791","#e5cb80","#f4e1a6","#d8be73"],5),si(t,5,["#f8fbff","#edf4fc","#ffffff","#dfe9f5"],6);for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=(a+r)%5===0?"rgba(186,230,253,0.72)":"rgba(56,189,248,0.68)";ae(t,6,a,r,l)}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a%4===0||(a+Math.floor(r/3))%5===0;ae(t,7,a,r,l?"#634022":"#805530")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=Math.max(Math.abs(a-7.5),Math.abs(r-7.5)),c=l>6.5?"#6a4525":l>3.5?"#cfa46b":"#b88950";ae(t,8,a,r,c)}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=Mi(a,r,10);l<.14||ae(t,9,a,r,l<.45?"#2f8f3d":l<.78?"#45b04f":"#62c967")}for(let r=0;r<16;r++)for(let a=0;a<16;a++)ae(t,10,a,r,a%3===0?"#472f1b":"#5e3f25");si(t,11,["#b5864c","#c89b60","#5c3d24"],11);for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=Mi(a,r,12);l<.12||ae(t,12,a,r,l<.5?"#1f5f3c":"#2d7d4f")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=r%4===0||a===8&&Math.floor(r/4)%2===0||a===0&&Math.floor(r/4)%2===1;ae(t,13,a,r,l?"#8c6131":Mi(a,r,13)>.5?"#cf9d59":"#c18d49")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a===0||r===0||a===15||r===15,c=a+r===6||a+r===7||a===11&&r===4;l?ae(t,14,a,r,"rgba(186,230,253,0.95)"):c?ae(t,14,a,r,"rgba(255,255,255,0.85)"):ae(t,14,a,r,"rgba(224,242,254,0.22)")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=Math.floor(r/4),c=r%4===0||(a+l%2*4)%8===0;ae(t,15,a,r,c?"#e2dcd3":Mi(a,r,15)>.4?"#c95b49":"#b34b3b")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=(a%5===0||r%5===0)&&Mi(a,r,16)>.35;ae(t,16,a,r,l?"#525a63":Mi(a,r,160)>.5?"#8b949e":"#707982")}si(t,17,["#9ca7b3","#a8b3bf","#909aa6"],17),Vh(t,18,"#f43f5e","#fde047"),Vh(t,19,"#facc15","#f97316"),by(t,20);for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a<=1||r<=1||a>=14||r>=14,c=a>=4&&a<=11&&r>=4&&r<=11;ae(t,21,a,r,l?"#92400e":c?"#fef08a":"#f59e0b")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=Math.floor(r/8),c=r%8===0||(a+l%2*8)%16===0;ae(t,22,a,r,c?"#64748b":"#aeb8c4")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a%4===0||r%4===0;ae(t,23,a,r,a===0||r===0||a===15||r===15?"#6e4724":l?"#8c5c30":"#d8a866")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=r<4;ae(t,24,a,r,l?"#8c5c30":a%5===0?"#9c6d3b":"#c79452")}si(t,25,["#4f9d45","#654321","#61b854"],25);for(let r=0;r<16;r++)for(let a=0;a<16;a++)ae(t,26,a,r,r<3?"#52b788":a%4===0?"#855830":"#b8824c");for(let r=0;r<16;r++)for(let a=0;a<16;a++)ae(t,27,a,r,r===1||r===14?"#6b4423":a%3===0?"#916236":"#b57d47");for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=r%4===0||(a+r)%8===0;ae(t,28,a,r,l?"#b94f2d":"#de6d46")}for(let r=0;r<16;r++)for(let a=0;a<16;a++){const l=a===0||r===0||a===15||r===15,c=Math.abs(a-7.5)+Math.abs(r-7.5)<4.5;ae(t,29,a,r,l?"#0284c7":c?"#e0f2fe":"#38bdf8")}const e=new Xe(i);e.magFilter=$e,e.minFilter=$e,e.colorSpace=me,e.needsUpdate=!0;const n=new Map,s=document.createElement("canvas");s.width=32,s.height=32;const o=s.getContext("2d");o.imageSmoothingEnabled=!1;for(const r of lu(!1)){const a=r.tiles.side,l=a%Ln*ci,c=Math.floor(a/Ln)*ci;o.clearRect(0,0,32,32),o.drawImage(i,l,c,ci,ci,2,2,28,28),n.set(r.id,s.toDataURL("image/png"))}return{texture:e,icons:n}}function Vh(i,t,e,n){for(let s=7;s<16;s++)ae(i,t,7,s,"#34a853"),ae(i,t,8,s,"#2e9649");ae(i,t,6,12,"#46c266"),ae(i,t,9,11,"#46c266");for(let s=3;s<=7;s++)for(let o=5;o<=10;o++)(o===5||o===10)&&(s===3||s===7)||ae(i,t,o,s,e);ae(i,t,7,5,n),ae(i,t,8,5,n)}function by(i,t){for(let e=10;e<16;e++)ae(i,t,7,e,"#f5ebe0"),ae(i,t,8,e,"#e3d5ca");for(let e=5;e<=9;e++)for(let n=4;n<=11;n++){if(e===5&&(n<=5||n>=10))continue;ae(i,t,n,e,n===6&&e===7||n===9&&e===6||n===10&&e===8?"#ffffff":"#ef4444")}}function hu(i){const t=i%Ln,e=Math.floor(i/Ln),n=.0015,s=t/Ln+n,o=(t+1)/Ln-n,r=1-e/Ln-n,a=1-(e+1)/Ln+n;return{u0:s,u1:o,v0:a,v1:r}}function du(i,t){const e=fn(i);return t==="top"?e.tiles.top:t==="bottom"?e.tiles.bottom:e.tiles.side}function xn(i,t,e){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=n^n>>>13|0,n=Math.imul(n,1274126177),((n^n>>>16)>>>0)/4294967296}function _y(i,t,e,n){let s=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)+Math.imul(n|0,1442695041);return s=s^s>>>13|0,s=Math.imul(s,1274126177),((s^s>>>16)>>>0)/4294967296}function vo(i){return i*i*i*(i*(i*6-15)+10)}function zn(i,t,e){return i+(t-i)*e}function wy(i,t,e){const n=Math.floor(i),s=Math.floor(t),o=i-n,r=t-s,a=vo(o),l=vo(r),c=xn(n,s,e),h=xn(n+1,s,e),d=xn(n,s+1,e),u=xn(n+1,s+1,e);return zn(zn(c,h,a),zn(d,u,a),l)}function za(i,t,e,n){const s=Math.floor(i),o=Math.floor(t),r=Math.floor(e),a=vo(i-s),l=vo(t-o),c=vo(e-r),h=(v,g,p)=>_y(s+v,o+g,r+p,n),d=zn(h(0,0,0),h(1,0,0),a),u=zn(h(0,1,0),h(1,1,0),a),f=zn(h(0,0,1),h(1,0,1),a),m=zn(h(0,1,1),h(1,1,1),a);return zn(zn(d,u,l),zn(f,m,l),c)}function Fn(i,t,e,n=4,s=.5,o=2){let r=0,a=1,l=1,c=0;for(let h=0;h<n;h++)r+=wy(i*l,t*l,e+h*1013)*a,c+=a,a*=s,l*=o;return r/c}const le=16,on=80,be=16,ri=24,tn=32;function xe(i,t,e){return i+e*le+t*le*be}function Dr(i,t,e,n="balanced"){if(n==="desert")return Fn(i*.015,t*.015,e+17,3)>.72?"mountain":"desert";if(n==="snowy")return Fn(i*.018,t*.018,e+29,3)>.68?"mountain":"snowy";if(n==="forest")return Fn(i*.01,t*.01,e+41,2)>.55?"forest":"meadow";if(n==="meadow")return Fn(i*.012,t*.012,e+53,2)>.76?"forest":"meadow";const s=Fn(i*.0065,t*.0065,e+101,3),o=Fn(i*.0065,t*.0065,e+202,3);return Fn(i*.011,t*.011,e+303,3)>.71?"mountain":s>.63&&o<.48?"desert":s<.36?"snowy":o>.56?"forest":"meadow"}function Nr(i,t,e,n){const s=.088+Math.min(.045,Math.max(0,8-t)*45e-5),o=za(i*.078,t*.1,e*.078,n+9100),r=za(i*.078+37,t*.1,e*.078,n+4600);return Math.abs(o-.5)<s&&Math.abs(r-.5)<s?!0:za(i*.03,t*.038,e*.03,n+2200)>.66}function Fl(i,t,e,n="balanced"){const s=Fn(i*.014,t*.014,e+501,4,.5,2),o=Fn(i*.045,t*.045,e+601,2),r=Math.abs(Fn(i*.0085,t*.0085,e+701,3)-.5),a=Dr(i,t,e,n);let l=27+(s-.5)*16+(o-.5)*4;if(n==="islands"&&(l-=6.5),a==="meadow"?l=26+(s-.5)*7+(o-.5)*2:a==="desert"?l=26+(s-.45)*11:a==="mountain"?l+=12+Math.max(0,s-.5)*24:a==="snowy"&&(l+=5),r<.036&&a!=="mountain"){const c=(1-r/.036)*7;l-=c}return Math.max(6,Math.min(on-14,Math.round(l)))}function My(i,t,e,n){if(n!=="forest"&&n!=="meadow"&&n!=="snowy")return null;const s=n==="forest"?.962:n==="snowy"?.985:.992,o=xn(i,t,e+888);if(o<s)return null;for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++)if(!(r===0&&a===0)&&xn(i+r,t+a,e+888)>o)return null;return n==="snowy"||n==="forest"&&xn(i,t,e+999)>.68?"pine":"oak"}function Sy(i,t,e,n){for(let o=1;o<=4;o++)e+o<on&&(i[xe(t,e+o,n)]=wt.OAK_WOOD);for(let o=3;o<=5;o++){const r=o===5?1:2;for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){if(Math.abs(a)===2&&Math.abs(l)===2&&o===4)continue;const c=t+a,h=n+l,d=e+o;c>=0&&c<le&&h>=0&&h<be&&d<on&&i[xe(c,d,h)]===wt.AIR&&(i[xe(c,d,h)]=wt.OAK_LEAVES)}}}function Ey(i,t,e,n){for(let r=1;r<=5;r++)e+r<on&&(i[xe(t,e+r,n)]=wt.PINE_WOOD);const o=[{dy:2,r:2},{dy:3,r:2},{dy:4,r:1},{dy:5,r:1},{dy:6,r:0}];for(const r of o)for(let a=-r.r;a<=r.r;a++)for(let l=-r.r;l<=r.r;l++){if(r.r===2&&Math.abs(a)===2&&Math.abs(l)===2)continue;const c=t+a,h=n+l,d=e+r.dy;c>=0&&c<le&&h>=0&&h<be&&d<on&&i[xe(c,d,h)]===wt.AIR&&(i[xe(c,d,h)]=wt.PINE_LEAVES)}}function Ty(i,t,e,n="balanced"){const s=new Uint8Array(le*on*be),o=new Int16Array(le*be),r=new Array(le*be);for(let a=0;a<be;a++)for(let l=0;l<le;l++){const c=i*le+l,h=t*be+a,d=Dr(c,h,e,n),u=Fl(c,h,e,n);o[l+a*le]=u,r[l+a*le]=d;for(let m=0;m<=u;m++){let v=wt.STONE;m===u?u<=ri+1?v=d==="snowy"?wt.SNOW:wt.SAND:d==="desert"?v=wt.SAND:d==="snowy"||d==="mountain"&&u>42?v=wt.SNOW:d==="mountain"&&u>34?v=wt.STONE:v=wt.GRASS:m>=u-3&&(d==="desert"||u<=ri+1?v=m===u-3&&u<=ri?wt.CLAY:wt.SAND:d==="mountain"&&u>34?v=wt.STONE:v=wt.DIRT),s[xe(l,m,a)]=v}const f=u<=ri?Math.max(1,u-2):Math.max(1,u-4);for(let m=0;m<f;m++)if(Nr(c,m,h,e)&&(s[xe(l,m,a)]=wt.AIR,m>0&&s[xe(l,m-1,a)]===wt.STONE)){const v=xn(c,h+m*17,e+5150);v>.985?s[xe(l,m-1,a)]=wt.STAR_CRYSTAL:v>.955&&(s[xe(l,m-1,a)]=wt.COBBLESTONE)}if(u>ri+1&&xn(c,h,e+3331)>.993){for(let m=f-1;m>=Math.max(1,u-16);m--)if(Nr(c,m,h,e)){for(let v=m;v<=u;v++)s[xe(l,v,a)]=wt.AIR;break}}if(u<ri)for(let m=u+1;m<=ri;m++)s[xe(l,m,a)]=wt.WATER}for(let a=-2;a<be+2;a++)for(let l=-2;l<le+2;l++){const c=i*le+l,h=t*be+a,d=Dr(c,h,e,n),u=Fl(c,h,e,n);if(u<=ri+1||l>=0&&l<le&&a>=0&&a<be&&s[xe(l,u,a)]===wt.AIR)continue;const f=My(c,h,e,d);if(f==="oak")Sy(s,l,u,a);else if(f==="pine")Ey(s,l,u,a);else if(l>=0&&l<le&&a>=0&&a<be){const m=xn(c,h,e+1451);(d==="meadow"||d==="forest")&&m>.945&&u+1<on?m>.985&&d==="forest"?s[xe(l,u+1,a)]=wt.MUSHROOM:m>.965?s[xe(l,u+1,a)]=wt.FLOWER_YELLOW:s[xe(l,u+1,a)]=wt.FLOWER_RED:(d==="desert"||d==="mountain")&&m>.986&&u+1<on&&(s[xe(l,u+1,a)]=wt.COBBLESTONE)}}return s}function Ay(i,t,e,n){const s=new Uint8Array(le*tn*be),o=t*tn;for(let r=0;r<be;r++)for(let a=0;a<le;a++){const l=i*le+a,c=e*be+r;for(let h=0;h<tn;h++){const d=o+h;if(Nr(l,d,c,n)){if(h>0&&s[xe(a,h-1,r)]===wt.STONE){const v=xn(l+d,c,n+8088);v>.982?s[xe(a,h-1,r)]=wt.STAR_CRYSTAL:v>.95&&(s[xe(a,h-1,r)]=wt.CLAY)}continue}const u=xn(l,c+d*13,n+77),f=-d;let m=wt.STONE;f>20&&u>.988?m=wt.COBBLESTONE:f>40&&u>.974&&(m=wt.CLAY),s[xe(a,h,r)]=m}}return s}function Er(i,t="balanced"){for(let e=0;e<=48;e+=4)for(let n=-e;n<=e;n+=4)for(let s=-e;s<=e;s+=4){const o=8+n,r=8+s,a=Fl(o,r,i,t);if(a>ri+1&&a<on-10&&!Nr(o,a-1,r,i))return{x:o+.5,y:a+2.2,z:r+.5}}return{x:8.5,y:40,z:8.5}}const Cy=[{name:"top",dir:[0,1,0],shade:1,corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[1,0,0],[0,0,1]]},{name:"bottom",dir:[0,-1,0],shade:.62,corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[1,0,0],[0,0,1]]},{name:"north",dir:[0,0,-1],shade:.82,corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[1,0,0],[0,1,0]]},{name:"south",dir:[0,0,1],shade:.86,corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[1,0,0],[0,1,0]]},{name:"east",dir:[1,0,0],shade:.78,corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[0,0,1],[0,1,0]]},{name:"west",dir:[-1,0,0],shade:.75,corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],uvCorners:[[0,0],[1,0],[1,1],[0,1]],aoAxes:[[0,0,1],[0,1,0]]}];function Wh(){return{positions:[],normals:[],uvs:[],colors:[],indices:[]}}function $h(i){if(i.positions.length===0)return null;const t=new _e;return t.setAttribute("position",new Xt(i.positions,3)),t.setAttribute("normal",new Xt(i.normals,3)),t.setAttribute("uv",new Xt(i.uvs,2)),t.setAttribute("color",new Xt(i.colors,3)),t.setIndex(i.indices),t.computeBoundingSphere(),t}function fr(i){if(i===0)return!1;const t=fn(i);return t.solid&&!t.transparent}function Ry(i,t,e,n,s,o){const[r,a,l]=n.dir,c=i+r,h=t+a,d=e+l,[u,f]=n.aoAxes,m=s[0]*u[0]+s[1]*u[1]+s[2]*u[2]>.5?1:-1,v=s[0]*f[0]+s[1]*f[1]+s[2]*f[2]>.5?1:-1;fr(c+u[0]*m,h+u[1]*m,d+u[2]*m);const g=fr(o(c+u[0]*m,h+u[1]*m,d+u[2]*m))?1:0,p=fr(o(c+f[0]*v,h+f[1]*v,d+f[2]*v))?1:0,y=g&&p||fr(o(c+u[0]*m+f[0]*v,h+u[1]*m+f[1]*v,d+u[2]*m+f[2]*v))?1:0;return 1-(g+p+y)*.2}function Ly(i,t,e,n,s){const o=du(s,"side"),{u0:r,u1:a,v0:l,v1:c}=hu(o),h=[[[t+.15,e,n+.15],[t+.85,e,n+.85],[t+.85,e+.88,n+.85],[t+.15,e+.88,n+.15]],[[t+.85,e,n+.15],[t+.15,e,n+.85],[t+.15,e+.88,n+.85],[t+.85,e+.88,n+.15]]];for(const d of h)for(const u of[!1,!0]){const f=i.positions.length/3,m=u?[d[1],d[0],d[3],d[2]]:d;for(const v of m)i.positions.push(v[0],v[1],v[2]),i.normals.push(0,1,0),i.colors.push(.95,.95,.95);i.uvs.push(r,l,a,l,a,c,r,c),i.indices.push(f,f+1,f+2,f,f+2,f+3)}}function qh(i,t,e,n,s="medium",o=on){const r=Wh(),a=Wh(),l=s!=="low",c=i*le,h=t*be;for(let d=0;d<o;d++)for(let u=0;u<be;u++)for(let f=0;f<le;f++){const m=e[f+u*le+d*le*be];if(m===0)continue;const v=fn(m);if(v.shape==="cross"){Ly(a,f,d,u,m);continue}const g=c+f,p=h+u,y=v.transparent?a:r,b=m===6;for(const x of Cy){const[E,S,M]=x.dir,A=n(g+E,d+S,p+M),_=fn(A);if(A!==0&&(!_.transparent&&_.shape==="cube"||v.transparent&&A===m))continue;const w=du(m,x.name==="top"||x.name==="bottom"?x.name:"side"),{u0:C,u1:H,v0:D,v1:k}=hu(w),F=y.positions.length/3,P=[1,1,1,1];for(let U=0;U<4;U++){const z=x.corners[U],N=b&&z[1]===1&&n(g,d+1,p)===0?-.14:0;y.positions.push(f+z[0],d+z[1]+N,u+z[2]),y.normals.push(E,S,M);const B=x.uvCorners[U],G=B[0]===0?C:H,$=B[1]===0?D:k;y.uvs.push(G,$);const J=l&&!v.transparent&&!v.emissive?Ry(g,d,p,x,z,n):1;P[U]=J;const I=(v.emissive?1.15:x.shade)*J;y.colors.push(I,I,I)}P[0]+P[2]>P[1]+P[3]?y.indices.push(F,F+1,F+2,F,F+2,F+3):y.indices.push(F+1,F+2,F+3,F+1,F+3,F)}}return{opaqueGeometry:$h(r),transparentGeometry:$h(a)}}function Je(i,t,e){return`${i},${t},${e}`}function Fe(i,t){return`${i},${t}`}function io(i,t){const e=Math.floor(i/le),n=Math.floor(t/be),s=(i%le+le)%le,o=(t%be+be)%be;return{cx:e,cz:n,lx:s,lz:o}}class Py{constructor({worldData:t,scene:e,opaqueMaterial:n,transparentMaterial:s,onDirtyChange:o}){var r,a,l;this.worldId=t.world_id,this.seed=t.seed,this.biomePreference=((r=t.world_gen)==null?void 0:r.biome_preference)||"balanced",this.scene=e,this.opaqueMaterial=n,this.transparentMaterial=s,this.onDirtyChange=o||(()=>{}),this.graphicsQuality=((a=t.settings)==null?void 0:a.graphics_quality)||"medium",this.renderDistance=((l=t.settings)==null?void 0:l.render_distance)||4,this.chunks=new Map,this.persistedDeltas=new Map,this.dirtyChunks=new Map,this.deltasFetched=new Set,this.loadingSet=new Set,this.rebuildQueue=new Set,this.deepSections=new Map,this.dirtyDepth=new Map,this.depthEdits=new Map,this.disposed=!1}getBlock(t,e,n){const s=Math.floor(e);if(s>=on)return 0;const o=Math.floor(t),r=Math.floor(n),{cx:a,cz:l,lx:c,lz:h}=io(o,r);if(s<0){const u=Math.floor(s/tn),f=s-u*tn,m=this.deepSections.get(Je(a,u,l));return m?m.voxels[xe(c,f,h)]:wt.STONE}const d=this.chunks.get(Fe(a,l));return d?d.voxels[xe(c,s,h)]:0}setBlock(t,e,n,s){const o=Math.floor(e);if(o>=on)return!1;const r=Math.floor(t),a=Math.floor(n),{cx:l,cz:c,lx:h,lz:d}=io(r,a);if(o<0)return this._setDeepBlock(l,c,h,d,o,s);const u=Fe(l,c),f=this.chunks.get(u);if(!f)return!1;const m=xe(h,o,d);if(f.voxels[m]===s)return!1;f.voxels[m]=s;const g=`${h},${o},${d}`;return this.persistedDeltas.has(u)||this.persistedDeltas.set(u,new Map),this.persistedDeltas.get(u).set(g,s),this.dirtyChunks.has(u)||this.dirtyChunks.set(u,new Map),this.dirtyChunks.get(u).set(g,s),this.onDirtyChange(),this.rebuildQueue.add(u),h===0&&this.rebuildQueue.add(Fe(l-1,c)),h===le-1&&this.rebuildQueue.add(Fe(l+1,c)),d===0&&this.rebuildQueue.add(Fe(l,c-1)),d===be-1&&this.rebuildQueue.add(Fe(l,c+1)),o===0&&(this._spawnDeep(l,-1,c),this.rebuildQueue.add(Je(l,-1,c))),!0}_setDeepBlock(t,e,n,s,o,r){const a=Math.floor(o/tn),l=o-a*tn;this._spawnDeep(t,a,e);const c=Je(t,a,e),h=this.deepSections.get(c);if(!h)return!1;const d=xe(n,l,s);if(h.voxels[d]===r)return!1;h.voxels[d]=r;const u=`${n},${l},${s}`,f=Fe(t,e);this.depthEdits.has(f)||this.depthEdits.set(f,new Map);const m=this.depthEdits.get(f),v=String(a);return m.has(v)||m.set(v,new Map),m.get(v).set(u,r),this.dirtyDepth.has(c)||this.dirtyDepth.set(c,new Map),this.dirtyDepth.get(c).set(u,r),this.onDirtyChange(),this.rebuildQueue.add(c),n===0&&this.rebuildQueue.add(Je(t-1,a,e)),n===le-1&&this.rebuildQueue.add(Je(t+1,a,e)),s===0&&this.rebuildQueue.add(Je(t,a,e-1)),s===be-1&&this.rebuildQueue.add(Je(t,a,e+1)),l===0&&this.rebuildQueue.add(Je(t,a-1,e)),l===tn-1&&(a===-1?this.rebuildQueue.add(Fe(t,e)):this.rebuildQueue.add(Je(t,a+1,e))),!0}ensureTerrainAround(t,e,n=2,s=40){if(this.disposed)return;const{cx:o,cz:r}=io(Math.floor(t),Math.floor(e)),a=Math.max(1,n);for(let l=-a;l<=a;l++)for(let c=-a;c<=a;c++)this._spawnChunk(o+c,r+l);this.ensureDepthAround(t,s,e,a)}ensureDepthAround(t,e,n,s=2){if(this.disposed)return;this._focusDepthY=e;const{cx:o,cz:r}=io(Math.floor(t),Math.floor(n)),a=e>=0?-1:Math.floor(e/tn),l=e>16?-2:a-2,c=e>16?-1:Math.min(-1,a+1),h=Math.max(1,s);for(let d=l;d<=c;d++)for(let u=-h;u<=h;u++)for(let f=-h;f<=h;f++)this._spawnDeep(o+f,d,r+u)}async ensureChunksAround(t,e,n){const{cx:s,cz:o}=io(Math.floor(t),Math.floor(e)),r=this.renderDistance,a=r+2;for(const[f,m]of this.chunks.entries())(Math.abs(m.cx-s)>a||Math.abs(m.cz-o)>a)&&(this._disposeChunkMeshes(m),this.chunks.delete(f));const l=this._focusDepthY??40,c=Math.floor(l/tn);for(const[f,m]of this.deepSections.entries()){const v=Math.abs(m.cx-s)>a||Math.abs(m.cz-o)>a,g=Math.abs(m.sy-Math.min(-1,c))>4;(v||g)&&(this._disposeChunkMeshes(m),this.deepSections.delete(f))}const h=[];for(let f=-r;f<=r;f++)for(let m=-r;m<=r;m++){const v=s+m,g=o+f;this._spawnChunk(v,g);const p=Fe(v,g);!this.deltasFetched.has(p)&&!this.loadingSet.has(p)&&h.push({cx:v,cz:g,dist:m*m+f*f})}if(h.sort((f,m)=>f.dist-m.dist),this.flushRebuildQueue(n?999:6),h.length===0)return;let d=0;const u=4;for(let f=0;f<h.length;f+=u){if(this.disposed)return;const m=h.slice(f,f+u);await Promise.all(m.map(async({cx:v,cz:g})=>{await this._fetchChunkDeltas(v,g),d+=1,n&&n(d,h.length)})),this.flushRebuildQueue(n?999:6)}}_spawnChunk(t,e){const n=Fe(t,e);if(this.chunks.has(n))return this.chunks.get(n);const s=Ty(t,e,this.seed,this.biomePreference),o=this.persistedDeltas.get(n);if(o)for(const[a,l]of o.entries())this._writeVoxel(s,a,l);const r={cx:t,cz:e,voxels:s,opaqueMesh:null,transMesh:null};this.chunks.set(n,r),this.rebuildQueue.add(n);for(const[a,l]of[[t-1,e],[t+1,e],[t,e-1],[t,e+1]])this.chunks.has(Fe(a,l))&&this.rebuildQueue.add(Fe(a,l));return r}_spawnDeep(t,e,n){var c;if(e>=0)return null;const s=Je(t,e,n);if(this.deepSections.has(s))return this.deepSections.get(s);const o=Ay(t,e,n,this.seed),r=Fe(t,n),a=(c=this.depthEdits.get(r))==null?void 0:c.get(String(e));if(a)for(const[h,d]of a.entries())this._writeVoxel(o,h,d,tn);const l={cx:t,sy:e,cz:n,baseY:e*tn,voxels:o,opaqueMesh:null,transMesh:null};return this.deepSections.set(s,l),this.rebuildQueue.add(s),l}_mergeServerDepth(t,e,n){const s=Fe(t,e);this.depthEdits.has(s)||this.depthEdits.set(s,new Map);const o=this.depthEdits.get(s);for(const[r,a]of Object.entries(n)){o.has(r)||o.set(r,new Map);const l=o.get(r),c=Number(r),h=this.deepSections.get(Je(t,c,e));let d=!1;for(const[u,f]of Object.entries(a))l.has(u)||(l.set(u,Number(f)),h&&(this._writeVoxel(h.voxels,u,Number(f),tn),d=!0));d&&this.rebuildQueue.add(Je(t,c,e))}}_writeVoxel(t,e,n,s=on){const[o,r,a]=e.split(",").map(Number);o>=0&&o<le&&r>=0&&r<s&&a>=0&&a<be&&(t[xe(o,r,a)]=n)}async _fetchChunkDeltas(t,e){const n=Fe(t,e);if(this.deltasFetched.has(n)||this.loadingSet.has(n))return;this.loadingSet.add(n);const s=new Map;let o=null;try{const l=await se.getChunk(this.worldId,t,e);if(l!=null&&l.changes)for(const[c,h]of Object.entries(l.changes))s.set(c,h);l!=null&&l.depth_edits&&(o=l.depth_edits)}catch{}finally{this.loadingSet.delete(n)}if(this.disposed)return;this.deltasFetched.add(n),o&&this._mergeServerDepth(t,e,o);const r=this.persistedDeltas.get(n),a=this.chunks.get(n);if(r){let l=!1;for(const[c,h]of s.entries())r.has(c)||(r.set(c,h),a&&(this._writeVoxel(a.voxels,c,h),l=!0));l&&this.rebuildQueue.add(n);return}if(this.persistedDeltas.set(n,s),a&&s.size>0){for(const[l,c]of s.entries())this._writeVoxel(a.voxels,l,c);this.rebuildQueue.add(n)}}flushRebuildQueue(t=4){if(this.disposed||this.rebuildQueue.size===0)return;let e=0;for(const n of this.rebuildQueue){if(e>=t)break;this.rebuildQueue.delete(n);const s=this.chunks.get(n);if(s){this._buildChunkMeshes(s),e+=1;continue}const o=this.deepSections.get(n);o&&(this._buildDeepMeshes(o),e+=1)}}rebuildAllLoadedChunks(){for(const t of this.chunks.keys())this.rebuildQueue.add(t);this.flushRebuildQueue(999);for(const t of this.deepSections.keys())this.rebuildQueue.add(t);this.flushRebuildQueue(999)}_buildChunkMeshes(t){this._disposeChunkMeshes(t);const{opaqueGeometry:e,transparentGeometry:n}=qh(t.cx,t.cz,t.voxels,(r,a,l)=>this.getBlock(r,a,l),this.graphicsQuality),s=t.cx*le,o=t.cz*be;if(e){const r=new Z(e,this.opaqueMaterial);r.position.set(s,0,o),r.receiveShadow=!0,r.castShadow=this.graphicsQuality!=="low",this.scene.add(r),t.opaqueMesh=r}if(n){const r=new Z(n,this.transparentMaterial);r.position.set(s,0,o),this.scene.add(r),t.transMesh=r}}_buildDeepMeshes(t){this._disposeChunkMeshes(t);const e=t.baseY,{opaqueGeometry:n,transparentGeometry:s}=qh(t.cx,t.cz,t.voxels,(a,l,c)=>this.getBlock(a,l+e,c),this.graphicsQuality,tn),o=t.cx*le,r=t.cz*be;if(n){const a=new Z(n,this.opaqueMaterial);a.position.set(o,e,r),a.receiveShadow=!0,a.castShadow=this.graphicsQuality!=="low",this.scene.add(a),t.opaqueMesh=a}if(s){const a=new Z(s,this.transparentMaterial);a.position.set(o,e,r),this.scene.add(a),t.transMesh=a}}_disposeChunkMeshes(t){t.opaqueMesh&&(this.scene.remove(t.opaqueMesh),t.opaqueMesh.geometry.dispose(),t.opaqueMesh=null),t.transMesh&&(this.scene.remove(t.transMesh),t.transMesh.geometry.dispose(),t.transMesh=null)}collectDirtyChunksPayload(){const t=new Map,e=(n,s)=>{const o=Fe(n,s);return t.has(o)||t.set(o,{chunk_x:n,chunk_z:s,changes:{},depth_edits:{}}),t.get(o)};for(const[n,s]of this.dirtyChunks.entries()){if(s.size===0)continue;const[o,r]=n.split(",").map(Number),a=e(o,r);for(const[l,c]of s.entries())a.changes[l]=c}for(const[n,s]of this.dirtyDepth.entries()){if(s.size===0)continue;const[o,r,a]=n.split(",").map(Number),l=e(o,a),c={};for(const[h,d]of s.entries())c[h]=d;l.depth_edits[String(r)]=c}return[...t.values()].map(n=>Object.keys(n.depth_edits).length===0?{chunk_x:n.chunk_x,chunk_z:n.chunk_z,changes:n.changes}:n)}acknowledgeSavedChunks(t){for(const e of t){const n=Fe(e.chunk_x,e.chunk_z),s=this.dirtyChunks.get(n);if(s&&e.changes){for(const[o,r]of Object.entries(e.changes))s.get(o)===r&&s.delete(o);s.size===0&&this.dirtyChunks.delete(n)}if(e.depth_edits)for(const[o,r]of Object.entries(e.depth_edits)){const a=this.dirtyDepth.get(Je(e.chunk_x,Number(o),e.chunk_z));if(a){for(const[l,c]of Object.entries(r))a.get(l)===c&&a.delete(l);a.size===0&&this.dirtyDepth.delete(Je(e.chunk_x,Number(o),e.chunk_z))}}}}hasDirtyChunks(){return this.dirtyChunks.size>0||this.dirtyDepth.size>0}dispose(){this.disposed=!0;for(const t of this.chunks.values())this._disposeChunkMeshes(t);for(const t of this.deepSections.values())this._disposeChunkMeshes(t);this.chunks.clear(),this.deepSections.clear(),this.rebuildQueue.clear()}}const _i=.28,Xh=1.72,ky=1.54,Yh=24,Iy=8.4,Dy=5.4,Ny=8.3;class Uy{constructor({camera:t,domElement:e,worldManager:n,initialPlayer:s,sensitivity:o=1,onStep:r,onHazard:a}){var l,c,h,d,u;this.camera=t,this.domElement=e,this.world=n,this.sensitivity=o,this.onStep=r||(()=>{}),this.onHazard=a||(()=>{}),this.position=new O(((l=s==null?void 0:s.position)==null?void 0:l.x)??8.5,((c=s==null?void 0:s.position)==null?void 0:c.y)??40,((h=s==null?void 0:s.position)==null?void 0:h.z)??8.5),this.velocity=new O(0,0,0),this.yaw=((d=s==null?void 0:s.rotation)==null?void 0:d.yaw)??0,this.pitch=((u=s==null?void 0:s.rotation)==null?void 0:u.pitch)??-.1,this.airbornePeak=this.position.y,this.wasAirborne=!1,this.drownTime=0,this.hazardLock=0,this.onGround=!1,this.inWater=!1,this.stepAccum=0,this.keys=new Set,this.touchMove={forward:0,right:0,jump:!1,sprint:!1},this.pointerLocked=!1,this.enabled=!1,this.viewYaw=this.yaw,this.viewPitch=this.pitch,this.viewY=this.position.y,this.bobPhase=0,this.bobAmp=0,this._didStep=!1,this._forward=new O,this._right=new O,this._moveDir=new O,this._onKeyDown=f=>{this.keys.add(f.code)},this._onKeyUp=f=>{this.keys.delete(f.code)},this._onMouseMove=f=>{!this.pointerLocked||!this.enabled||this.applyLookDelta(f.movementX,f.movementY)},this._onPointerLockChange=()=>{this.pointerLocked=document.pointerLockElement===this.domElement},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),document.addEventListener("mousemove",this._onMouseMove),document.addEventListener("pointerlockchange",this._onPointerLockChange),this.syncCamera()}applyLookDelta(t,e){if(!this.enabled)return;const n=.0021*this.sensitivity;this.yaw-=t*n,this.pitch-=e*n;const s=Math.PI/2-.03;this.pitch=Math.max(-s,Math.min(s,this.pitch))}setTouchMove(t){this.touchMove={...this.touchMove,...t}}requestLock(){var t,e;if(document.pointerLockElement!==this.domElement)try{const n=(e=(t=this.domElement).requestPointerLock)==null?void 0:e.call(t);n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}}releaseLock(){var t;document.pointerLockElement===this.domElement&&((t=document.exitPointerLock)==null||t.call(document)),this.keys.clear(),this.touchMove={forward:0,right:0,jump:!1,sprint:!1}}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.touchMove={forward:0,right:0,jump:!1,sprint:!1})}isSolidAt(t,e,n){const s=this.world.getBlock(t,e,n);return s===0?!1:fn(s).solid}collidesAt(t,e,n){const s=Math.floor(t-_i),o=Math.floor(t+_i),r=Math.floor(e),a=Math.floor(e+Xh-.02),l=Math.floor(n-_i),c=Math.floor(n+_i);for(let h=r;h<=a;h++)for(let d=l;d<=c;d++)for(let u=s;u<=o;u++)if(this.isSolidAt(u,h,d))return!0;return!1}blockIntersectsPlayer(t,e,n){return t+1>this.position.x-_i&&t<this.position.x+_i&&e+1>this.position.y&&e<this.position.y+Xh&&n+1>this.position.z-_i&&n<this.position.z+_i}ensureNotStuck(){let t=0;for(;this.collidesAt(this.position.x,this.position.y,this.position.z)&&t<40;)this.position.y+=1,t+=1;this.syncCamera()}update(t){if(!this.enabled)return;const e=Math.min(t,.05),n=this.world.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.4),Math.floor(this.position.z));this.inWater=n===6;let s=this.touchMove.forward||0,o=this.touchMove.right||0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(o+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(o-=1),s=Math.max(-1,Math.min(1,s)),o=Math.max(-1,Math.min(1,o)),this._forward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize(),this._right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize(),this._moveDir.set(0,0,0).addScaledVector(this._forward,s).addScaledVector(this._right,o),this._moveDir.lengthSq()>1&&this._moveDir.normalize();const a=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchMove.sprint?Ny:Dy)*(this.inWater?.62:1),c=this._moveDir.lengthSq()>1e-4?this.onGround||this.inWater?7.2:3.2:6.5,h=1-Math.exp(-c*e);this.velocity.x+=(this._moveDir.x*a-this.velocity.x)*h,this.velocity.z+=(this._moveDir.z*a-this.velocity.z)*h;const d=this.keys.has("Space")||this.touchMove.jump;this.inWater?(this.velocity.y-=Yh*.28*e,d&&(this.velocity.y=4.6),this.velocity.y=Math.max(-5,Math.min(5,this.velocity.y))):(this.velocity.y-=Yh*e,d&&this.onGround&&(this.velocity.y=Iy,this.onGround=!1)),this._didStep=!1,this._tryAxis("x",this.velocity.x*e),this._tryAxis("z",this.velocity.z*e);const u=this.position.y+this.velocity.y*e;if(this.collidesAt(this.position.x,u,this.position.z)?(this.velocity.y<0&&(this.onGround=!0),this.velocity.y=0):(this.position.y=u,this.onGround=!1),this.position.y>on+40){const v=Er(this.world.seed,this.world.biomePreference);this.recoverAt(v.x,v.y,v.z)}if(!this.onGround)this.airbornePeak=Math.max(this.airbornePeak,this.position.y),this.wasAirborne=!0;else if(this.wasAirborne){const v=this.airbornePeak-this.position.y;this.wasAirborne=!1,this.airbornePeak=this.position.y,v>=7&&this.hazardLock<=0&&(this.hazardLock=1.5,this.onHazard("fall"))}else this.airbornePeak=this.position.y;this.hazardLock>0&&(this.hazardLock-=e),this.world.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+1.35),Math.floor(this.position.z))===6?(this.drownTime+=e,this.drownTime>=6&&this.hazardLock<=0&&(this.drownTime=0,this.hazardLock=1.5,this.onHazard("drown"))):this.drownTime=0;const m=Math.hypot(this.velocity.x,this.velocity.z)*e;if(this.onGround&&m>.002&&(this.stepAccum+=m,this.stepAccum>=1.85)){this.stepAccum=0;const v=this.world.getBlock(Math.floor(this.position.x),Math.floor(this.position.y-.2),Math.floor(this.position.z));this.onStep(v)}this.syncCamera(e)}_tryAxis(t,e){if(e===0)return;const n=this.position[t];if(this.position[t]=n+e,!this.collidesAt(this.position.x,this.position.y,this.position.z))return;if(!this._didStep&&!this.inWater&&(this.onGround||this.velocity.y<=0)){const o=this.position.y+1.02;if(!this.collidesAt(this.position.x,o,this.position.z)){this.position.y=o,this._didStep=!0,this.velocity.y=0,this.onGround=!0;return}}this.position[t]=n,this.velocity[t]=0}recoverAt(t,e,n){this.position.set(t,e,n),this.velocity.set(0,0,0),this.viewY=e,this.airbornePeak=e,this.wasAirborne=!1,this.drownTime=0,this.hazardLock=2,this.onGround=!1,this.syncCamera(0)}syncCamera(t=0){if(t>0){const r=1-Math.exp(-22*t);this.viewYaw+=(this.yaw-this.viewYaw)*r,this.viewPitch+=(this.pitch-this.viewPitch)*r;const a=1-Math.exp(-16*t);this.viewY+=(this.position.y-this.viewY)*a;const l=this.viewY-this.position.y,c=.14;l>c&&(this.viewY=this.position.y+c),l<-c&&(this.viewY=this.position.y-c);const h=Math.hypot(this.velocity.x,this.velocity.z),d=this.onGround&&h>.45?1:0;this.bobAmp+=(d-this.bobAmp)*(1-Math.exp(-6*t)),this.bobPhase+=h*t*1.45}else this.viewYaw=this.yaw,this.viewPitch=this.pitch,this.viewY=this.position.y;const e=Math.sin(this.bobPhase)*.03*this.bobAmp;this.camera.position.set(this.position.x,this.viewY+ky+e,this.position.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=this.viewYaw,this.camera.rotation.x=this.viewPitch,this.camera.rotation.z=Math.sin(this.bobPhase)*.005*this.bobAmp;const n=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchMove.sprint,s=Math.hypot(this.velocity.x,this.velocity.z),o=n&&s>2?76:70;t>0&&Math.abs(this.camera.fov-o)>.04&&(this.camera.fov+=(o-this.camera.fov)*(1-Math.exp(-5*t)),this.camera.updateProjectionMatrix())}getLookDirection(){const t=new O(0,0,-1);return t.applyEuler(this.camera.rotation),t.normalize()}serialize(){return{position:{x:Number(this.position.x.toFixed(3)),y:Number(this.position.y.toFixed(3)),z:Number(this.position.z.toFixed(3))},rotation:{yaw:Number(this.yaw.toFixed(4)),pitch:Number(this.pitch.toFixed(4))}}}dispose(){this.releaseLock(),window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),document.removeEventListener("mousemove",this._onMouseMove),document.removeEventListener("pointerlockchange",this._onPointerLockChange)}}function zy(i,t,e,n){let s=Math.floor(i.x),o=Math.floor(i.y),r=Math.floor(i.z);const a=t.x,l=t.y,c=t.z,h=a>0?1:a<0?-1:0,d=l>0?1:l<0?-1:0,u=c>0?1:c<0?-1:0,f=a!==0?Math.abs(1/a):1/0,m=l!==0?Math.abs(1/l):1/0,v=c!==0?Math.abs(1/c):1/0;let g=a>0?(s+1-i.x)*f:a<0?(i.x-s)*f:1/0,p=l>0?(o+1-i.y)*m:l<0?(i.y-o)*m:1/0,y=c>0?(r+1-i.z)*v:c<0?(i.z-r)*v:1/0,b=0,x=0,E=0,S=0;for(;S<=e;){const M=n(s,o,r);if(M!==0){const A=fn(M);if(M!==6&&A.shape!=="none")return{hit:!0,blockId:M,blockPos:{x:s,y:o,z:r},normal:{x:b,y:x,z:E},placePos:{x:s+b,y:o+x,z:r+E},distance:S}}g<p?g<y?(S=g,s+=h,g+=f,b=-h,x=0,E=0):(S=y,r+=u,y+=v,b=0,x=0,E=-u):p<y?(S=p,o+=d,p+=m,b=0,x=-d,E=0):(S=y,r+=u,y+=v,b=0,x=0,E=-u)}return{hit:!1}}const Fa=9,Fy=27,qi=99;function Ol(){return{block_id:0,count:0}}function Oa(i){return!i||!cu(i.block_id)||i.block_id===0||i.count<=0?Ol():{block_id:Number(i.block_id),count:Math.min(qi,Math.max(0,Math.floor(i.count)))}}class Oy{constructor({gameMode:t="creative",savedInventory:e=null}={}){this.gameMode=t,this.selectedSlot=Math.max(0,Math.min(Fa-1,(e==null?void 0:e.selected_slot)??0)),this.hotbar=Array.from({length:Fa},(n,s)=>{var o;return Oa((o=e==null?void 0:e.hotbar)==null?void 0:o[s])}),this.backpack=Array.from({length:Fy},(n,s)=>{var o;return Oa((o=e==null?void 0:e.backpack)==null?void 0:o[s])})}getSelectedSlotData(){return this.hotbar[this.selectedSlot]}getSelectedBlockId(){const t=this.hotbar[this.selectedSlot];return!t||t.block_id===0||t.count<=0?0:t.block_id}selectSlot(t){return t>=0&&t<Fa?(this.selectedSlot=t,!0):!1}setSlot(t,e,n,s=1){const o=t==="hotbar"?this.hotbar:this.backpack;return e<0||e>=o.length?!1:(o[e]=Oa({block_id:n,count:s}),!0)}swapSlots(t,e,n,s){const o=t==="hotbar"?this.hotbar:this.backpack,r=n==="hotbar"?this.hotbar:this.backpack;if(e<0||e>=o.length||s<0||s>=r.length)return!1;const a=o[e];return o[e]=r[s],r[s]=a,!0}addItem(t,e=1){if(!cu(t)||t===0||e<=0)return 0;if(this.gameMode==="creative"){const s=this.hotbar.find(r=>r.block_id===t);if(s)return s.count=qi,e;const o=this.hotbar.findIndex(r=>r.block_id===0);return o!==-1?(this.hotbar[o]={block_id:t,count:qi},e):(this.hotbar[this.selectedSlot]={block_id:t,count:qi},e)}let n=e;for(const s of[this.hotbar,this.backpack])for(const o of s)if(o.block_id===t&&o.count<qi){const r=Math.min(n,qi-o.count);if(o.count+=r,n-=r,n===0)return e}for(const s of[this.hotbar,this.backpack])for(let o=0;o<s.length;o++)if(s[o].block_id===0){const r=Math.min(n,qi);if(s[o]={block_id:t,count:r},n-=r,n===0)return e}return e-n}consumeSelected(t=1){const e=this.hotbar[this.selectedSlot];return!e||e.block_id===0||e.count<=0?!1:this.gameMode==="creative"?!0:e.count<t?!1:(e.count-=t,e.count<=0&&(this.hotbar[this.selectedSlot]=Ol()),!0)}countItem(t){if(this.gameMode==="creative")return 999;let e=0;for(const n of[...this.hotbar,...this.backpack])n.block_id===t&&(e+=n.count);return e}hasItems(t){return this.gameMode==="creative"?!0:t.every(e=>this.countItem(e.blockId)>=e.count)}consumeItems(t){if(this.gameMode==="creative")return!0;if(!this.hasItems(t))return!1;for(const e of t){let n=e.count;for(const s of[this.hotbar,this.backpack]){for(let o=0;o<s.length;o++)if(s[o].block_id===e.blockId){const r=Math.min(n,s[o].count);if(s[o].count-=r,n-=r,s[o].count<=0&&(s[o]=Ol()),n===0)break}if(n===0)break}}return!0}serialize(){return{selected_slot:this.selectedSlot,hotbar:this.hotbar.map(t=>({block_id:t.block_id,count:t.count})),backpack:this.backpack.map(t=>({block_id:t.block_id,count:t.count}))}}}const By=240,Ba=new kt(7255797),Ga=new kt(15202047),pr=new kt(16757370),jh=new kt(2768760),Kh=new kt(9350621),Zh=new kt(14020351),Jh=new kt(16765102),Qh=new kt(7177912),Gy=`
  varying vec3 vDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vDir = worldPos.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Hy=`
  uniform vec3 topColor;
  uniform vec3 horizonColor;
  uniform vec3 groundColor;
  uniform vec3 sunDirection;
  uniform vec3 sunColor;
  varying vec3 vDir;
  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    vec3 col = mix(groundColor, horizonColor, smoothstep(-0.28, 0.06, h));
    col = mix(col, topColor, smoothstep(0.0, 0.62, h));
    float haze = pow(clamp(1.0 - abs(h), 0.0, 1.0), 5.0);
    col = mix(col, horizonColor, haze * 0.55);
    float sunDot = max(dot(dir, normalize(sunDirection)), 0.0);
    col += sunColor * (pow(sunDot, 1400.0) * 1.6 + pow(sunDot, 18.0) * 0.42);
    gl_FragColor = vec4(col, 1.0);
  }
`;function td(i,t){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,i),s.addColorStop(.35,t),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);const o=new Xe(e);return o.colorSpace=me,o}class Vy{constructor({scene:t,initialTime:e=.28,cycleEnabled:n=!0,graphicsQuality:s="medium"}){this.scene=t,this.timeOfDay=e,this.cycleEnabled=n,this.graphicsQuality=s,this.hemiLight=new Ao(15201279,8227672,1.15),this.scene.add(this.hemiLight),this.fillLight=new Dn(12967167,.55),this.fillLight.position.set(-28,18,24),this.scene.add(this.fillLight),this.sunLight=new Dn(16774884,2.6),this._configureShadows(),this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.skyMaterial=new qn({side:Ue,depthWrite:!1,fog:!1,uniforms:{topColor:{value:Ba.clone()},horizonColor:{value:Ga.clone()},groundColor:{value:new kt(12043428)},sunDirection:{value:new O(0,1,.15)},sunColor:{value:new kt(16774084)}},vertexShader:Gy,fragmentShader:Hy}),this.skyMesh=new Z(new sn(420,32,20),this.skyMaterial),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-1,this.scene.add(this.skyMesh),this.sunMesh=new Z(new sn(6.5,20,16),new Te({color:16773560,fog:!1})),this.sunGlow=new Ch(new Dl({map:td("rgba(255,236,180,0.95)","rgba(255,196,120,0.22)"),transparent:!0,depthWrite:!1,fog:!1,blending:ks})),this.sunGlow.scale.set(48,48,1),this.scene.add(this.sunMesh),this.scene.add(this.sunGlow),this.moonMesh=new Z(new sn(4.2,20,16),new Te({color:15659775,fog:!1})),this.moonGlow=new Ch(new Dl({map:td("rgba(226,232,255,0.8)","rgba(180,198,255,0.12)"),transparent:!0,depthWrite:!1,fog:!1,blending:ks})),this.moonGlow.scale.set(28,28,1),this.scene.add(this.moonMesh),this.scene.add(this.moonGlow);const o=[];for(let a=0;a<420;a++){const l=Math.random()*Math.PI*2,c=Math.acos(Math.random()*.92+.08),h=200;o.push(h*Math.sin(c)*Math.cos(l),h*Math.cos(c),h*Math.sin(c)*Math.sin(l))}const r=new _e;r.setAttribute("position",new Xt(o,3)),this.starMaterial=new So({color:16777215,size:1.8,transparent:!0,opacity:0,fog:!1}),this.stars=new $r(r,this.starMaterial),this.scene.add(this.stars),this._skyColor=new kt,this._horizonColor=new kt,this._fogColor=new kt,this._sunDir=new O,this.update(0,new O(8,30,8))}_configureShadows(){const t=this.graphicsQuality!=="low";if(this.sunLight.castShadow=t,!t)return;const e=this.graphicsQuality==="high"?2048:1024;this.sunLight.shadow.mapSize.set(e,e),this.sunLight.shadow.camera.near=8,this.sunLight.shadow.camera.far=180;const n=this.graphicsQuality==="high"?62:46;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-25e-5,this.sunLight.shadow.normalBias=.02,this.sunLight.shadow.camera.updateProjectionMatrix(),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null)}setQuality(t){this.graphicsQuality=t||"medium",this._configureShadows()}setCycleEnabled(t){this.cycleEnabled=t,t||(this.timeOfDay=.42)}getPhaseLabel(){if(!this.cycleEnabled)return"Permanent Day";const t=this._elevation??0,e=(this.timeOfDay-.25)*Math.PI*2,n=Math.cos(e)>0;return t>.5?"Daytime":t>-.2?n?"Sunrise":"Sunset":"Starry Night"}getSunElevation(){return this._elevation??0}update(t,e){const n=(this.timeOfDay-.25)*Math.PI*2,s=Math.sin(n),o=Math.abs(s)<.52?.16:1;this.cycleEnabled&&(this.timeOfDay=(this.timeOfDay+t/By*o)%1);const r=(this.timeOfDay-.25)*Math.PI*2,a=150,l=Math.cos(r)*a,c=Math.sin(r)*a,h=-36,d=Math.sin(r);if(this._elevation=d,this.skyMesh.position.copy(e),this.sunMesh.position.set(e.x+l,e.y+c,e.z+h),this.sunGlow.position.copy(this.sunMesh.position),this.moonMesh.position.set(e.x-l,e.y-c,e.z-h),this.moonGlow.position.copy(this.moonMesh.position),this.stars.position.set(e.x,e.y*.4,e.z),d>=.55)this._skyColor.copy(Ba),this._horizonColor.copy(Ga),this._fogColor.copy(Zh);else if(d>-.55){const m=(d+.55)/1.1;if(m>.5){const v=(m-.5)*2;this._skyColor.copy(pr).lerp(Ba,v),this._horizonColor.copy(pr).lerp(Ga,v),this._fogColor.copy(Jh).lerp(Zh,v)}else{const v=m*2;this._skyColor.copy(jh).lerp(pr,v),this._horizonColor.copy(Kh).lerp(pr,v),this._fogColor.copy(Qh).lerp(Jh,v)}}else this._skyColor.copy(jh),this._horizonColor.copy(Kh),this._fogColor.copy(Qh);this.skyMaterial.uniforms.topColor.value.copy(this._skyColor),this.skyMaterial.uniforms.horizonColor.value.copy(this._horizonColor),this.skyMaterial.uniforms.groundColor.value.copy(this._fogColor),this._sunDir.set(l,c,h),d<0&&this._sunDir.multiplyScalar(-1),this.skyMaterial.uniforms.sunDirection.value.copy(this._sunDir),this.skyMaterial.uniforms.sunColor.value.set(d>0?16774084:14411007),this.scene.background=this._fogColor,this.scene.fog&&this.scene.fog.color.copy(this._fogColor);const u=.55+.45*Math.max(0,Math.min(1,d));this.hemiLight.intensity=.62+u*.28,this.hemiLight.color.set(d>.05?15201279:13228021),this.hemiLight.groundColor.set(d>.05?7570514:5595976),this.fillLight.intensity=.18+u*.16,this.sunLight.intensity=1.15+Math.max(0,d)*2.7,this.sunLight.color.set(d>.15?16774884:d>-.05?16763298:14017279),d>-.08?this.sunLight.position.set(e.x+l*.45,e.y+Math.max(24,c*.45),e.z+h*.45):this.sunLight.position.set(e.x-l*.35,e.y+48,e.z-h*.35),this.sunLight.target.position.copy(e),this.sunLight.target.updateMatrixWorld(),this.starMaterial.opacity=Math.max(0,Math.min(.95,(-d-.05)*2.2));const f=d>-.22;this.sunMesh.visible=f,this.sunGlow.visible=f,this.moonMesh.visible=d<.22,this.moonGlow.visible=d<.22}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose(),this.sunMesh.geometry.dispose(),this.sunMesh.material.dispose(),this.sunGlow.material.map.dispose(),this.sunGlow.material.dispose(),this.moonMesh.geometry.dispose(),this.moonMesh.material.dispose(),this.moonGlow.material.map.dispose(),this.moonGlow.material.dispose(),this.stars.geometry.dispose(),this.starMaterial.dispose()}}function We(i,t,e,n){const s=new Lt(i,t,e),o=new bt({color:n,roughness:.72,metalness:.02});return new Z(s,o)}function Wy(){const i=new ne,t=We(.46,.34,.56,15984850);t.position.set(0,.22,0);const e=We(.32,.28,.32,16314594);e.position.set(0,.44,.22);const n=We(.08,.22,.08,15259063);n.position.set(-.09,.68,.2);const s=n.clone();s.position.x=.09;const o=We(.14,.14,.14,16777215);o.position.set(0,.22,-.3);const r=We(.05,.05,.04,1976635);r.position.set(-.1,.48,.38);const a=r.clone();return a.position.x=.1,i.add(t,e,n,s,o,r,a),{group:i}}function $y(){const i=new ne,t=We(.56,.24,.62,3114330);t.position.set(0,.2,0);const e=We(.42,.08,.46,4766584);e.position.set(0,.34,0);const n=We(.2,.18,.22,6869905);n.position.set(0,.18,.38);const s=We(.04,.04,.04,1976635);s.position.set(-.07,.22,.49);const o=s.clone();return o.position.x=.07,i.add(t,e,n,s,o),{group:i}}function qy(){const i=new ne,t=We(.24,.22,.32,3718648);t.position.set(0,.2,0);const e=We(.18,.14,.22,16707722);e.position.set(0,.14,.04);const n=We(.08,.06,.1,16096779);n.position.set(0,.22,.2);const s=We(.18,.04,.22,165063);s.position.set(-.2,.24,0);const o=s.clone();return o.position.x=.2,i.add(t,e,n,s,o),{group:i,wingL:s,wingR:o}}function Xy(i){const t=new ne,e=We(.05,.05,.24,3359061),n=We(.22,.02,.24,i);n.position.set(-.13,0,0);const s=We(.22,.02,.24,i);return s.position.set(.13,0,0),t.add(e,n,s),{group:t,wingL:n,wingR:s}}class Yy{constructor({scene:t,worldManager:e}){this.scene=t,this.world=e,this.animals=[],this.maxAnimals=14,this.spawnTimer=0}_findGroundY(t,e){const n=Math.floor(t),s=Math.floor(e);for(let o=74;o>=10;o--){const r=this.world.getBlock(n,o,s);if(r!==0){const a=fn(r);if(r===6)return{y:o,blockId:r,water:!0};if(a.solid)return{y:o+1,blockId:r,water:!1}}}return null}spawnNearPlayer(t){if(this.animals.length>=this.maxAnimals)return;const e=Math.random()*Math.PI*2,n=10+Math.random()*20,s=t.x+Math.cos(e)*n,o=t.z+Math.sin(e)*n,r=this._findGroundY(s,o);if(!r||r.water)return;let a="rabbit";r.blockId===4?a="turtle":Math.random()<.3?a="butterfly":Math.random()<.45&&(a="bird");let l;if(a==="rabbit")l=Wy();else if(a==="turtle")l=$y();else if(a==="bird")l=qy();else{const h=[16020150,16436245,10980346,3718648];l=Xy(h[Math.floor(Math.random()*h.length)])}const c=a==="butterfly"?r.y+1.1:a==="bird"?r.y+.6:r.y;l.group.position.set(s,c,o),this.scene.add(l.group),this.animals.push({type:a,...l,x:s,y:c,z:o,yaw:Math.random()*Math.PI*2,phase:Math.random()*Math.PI*2,turnTimer:1+Math.random()*3})}update(t,e){const n=Math.min(t,.05);this.spawnTimer+=n,this.spawnTimer>1.2&&(this.spawnTimer=0,this.spawnNearPlayer(e));for(let s=this.animals.length-1;s>=0;s--){const o=this.animals[s];if((o.x-e.x)**2+(o.z-e.z)**2>2304){this._removeAnimal(s);continue}o.phase+=n*(o.type==="butterfly"?11:o.type==="bird"?7:4.5),o.turnTimer-=n,o.turnTimer<=0&&(o.yaw+=(Math.random()-.5)*1.8,o.turnTimer=1.5+Math.random()*3.5);const a=o.type==="turtle"?.65:o.type==="butterfly"?1.8:1.35,l=o.x+Math.sin(o.yaw)*a*n,c=o.z+Math.cos(o.yaw)*a*n,h=this._findGroundY(l,c);if(!h||h.water||Math.abs(h.y-o.y)>2.4)o.yaw+=Math.PI*.75;else if(o.x=l,o.z=c,o.type==="butterfly")o.y=h.y+1+Math.sin(o.phase*.5)*.35,o.wingL.rotation.z=Math.sin(o.phase)*.7,o.wingR.rotation.z=-Math.sin(o.phase)*.7;else if(o.type==="bird")o.y=h.y+.4+Math.abs(Math.sin(o.phase*.6))*.85,o.wingL.rotation.z=Math.sin(o.phase*1.5)*.6,o.wingR.rotation.z=-Math.sin(o.phase*1.5)*.6;else if(o.type==="rabbit"){const d=Math.max(0,Math.sin(o.phase))*.32;o.y=h.y+d}else o.y=h.y;o.group.position.set(o.x,o.y,o.z),o.group.rotation.y=o.yaw}}_removeAnimal(t){const e=this.animals[t];this.scene.remove(e.group),e.group.traverse(n=>{n.isMesh&&(n.geometry.dispose(),n.material.dispose())}),this.animals.splice(t,1)}dispose(){for(;this.animals.length>0;)this._removeAnimal(this.animals.length-1)}}class jy{constructor({volume:t=.7,ambientEnabled:e=!0,muted:n=!1}={}){this.ctx=null,this.masterGain=null,this.volume=t,this.ambientEnabled=e,this.muted=n,this._chirpTimer=null}_ensureContext(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;const t=window.AudioContext||window.webkitAudioContext;return t?(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:this.volume,this.masterGain.connect(this.ctx.destination),this._startAmbientLoop(),!0):!1}unlock(){this._ensureContext()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&(this.masterGain.gain.value=this.muted?0:this.volume)}setMuted(t){this.muted=!!t,this.masterGain&&(this.masterGain.gain.value=this.muted?0:this.volume)}setAmbientEnabled(t){this.ambientEnabled=!!t}playStep(t=1){if(this.muted||this.volume<=0||!this._ensureContext())return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain(),o=t===3||t===14?190:t===4?120:145;n.type="triangle",n.frequency.setValueAtTime(o+Math.random()*25,e),n.frequency.exponentialRampToValueAtTime(65,e+.06),s.gain.setValueAtTime(.08,e),s.gain.exponentialRampToValueAtTime(.001,e+.065),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.07)}playPlace(){if(this.muted||this.volume<=0||!this._ensureContext())return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(240,t),e.frequency.exponentialRampToValueAtTime(380,t+.07),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.095)}playBreak(){if(this.muted||this.volume<=0||!this._ensureContext())return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(180,t),e.frequency.exponentialRampToValueAtTime(75,t+.11),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.125)}playChime(){if(this.muted||this.volume<=0||!this._ensureContext())return;[523.25,659.25,783.99].forEach((e,n)=>{const s=this.ctx.currentTime+n*.08,o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e,s),r.gain.setValueAtTime(.12,s),r.gain.exponentialRampToValueAtTime(.001,s+.25),o.connect(r),r.connect(this.masterGain),o.start(s),o.stop(s+.26)})}_startAmbientLoop(){this._chirpTimer||(this._chirpTimer=setInterval(()=>{if(!this.ambientEnabled||this.muted||this.volume<=0||!this.ctx||this.ctx.state!=="running"||Math.random()>.55)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain(),s=1400+Math.random()*500;e.type="sine",e.frequency.setValueAtTime(s,t),e.frequency.exponentialRampToValueAtTime(s*1.25,t+.07),e.frequency.exponentialRampToValueAtTime(s*.95,t+.14),n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.035,t+.03),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.17)},4500))}dispose(){this._chirpTimer&&(clearInterval(this._chirpTimer),this._chirpTimer=null),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}const Ha=[{id:"build_home",title:"Build a Cozy Home",description:"Place 12 building blocks (planks, bricks, glass, stone, or roof tiles).",target:12,statKey:"buildingBlocksPlaced",badgeTitle:"Junior Architect"},{id:"plant_garden",title:"Plant a Happy Garden",description:"Place 4 flowers, mushrooms, or garden planters.",target:4,statKey:"gardenBlocksPlaced",badgeTitle:"Garden Friend"},{id:"sky_tower",title:"Create a Lookout Tower",description:"Place a block high up at altitude Y >= 44.",target:1,statKey:"highBlocksPlaced",badgeTitle:"Cloud Toucher"},{id:"bridge_builder",title:"Build a Bridge",description:"Place 5 blocks above water or across a valley.",target:5,statKey:"bridgeBlocksPlaced",badgeTitle:"Bridge Engineer"},{id:"biome_explorer",title:"Explore Different Biomes",description:"Visit at least 2 biomes (e.g. Meadow, Forest, Desert, Snowy, Mountain).",target:2,statKey:"biomesDiscoveredCount",badgeTitle:"World Explorer"},{id:"craft_master",title:"Workshop Crafter",description:"Craft 2 items in the Crafting Station.",target:2,statKey:"itemsCrafted",badgeTitle:"Master Crafter"}],Ky=new Set([wt.WOODEN_PLANKS,wt.BRICKS,wt.GLASS,wt.COBBLESTONE,wt.STONE_BRICKS,wt.TIMBER_PILLAR,wt.ROOF_TILE,wt.GLOW_BLOCK,wt.CRAFT_BENCH]),Zy=new Set([wt.FLOWER_RED,wt.FLOWER_YELLOW,wt.MUSHROOM,wt.GARDEN_PLANTER]);class Jy{constructor({savedAchievements:t,savedMissions:e,onUnlock:n}){this.unlocked=new Set((t==null?void 0:t.unlocked)||[]),this.stats={...(t==null?void 0:t.stats)||{}},this.completed=new Set((e==null?void 0:e.completed)||[]),this.discoveredBiomes=new Set,this.onUnlock=n||(()=>{})}recordBlockPlaced(t,e,n){this._inc("totalBlocksPlaced",1),Ky.has(t)&&this._inc("buildingBlocksPlaced",1),Zy.has(t)&&this._inc("gardenBlocksPlaced",1),e>=44&&this._inc("highBlocksPlaced",1),(n===wt.WATER||n===wt.AIR)&&this._inc("bridgeBlocksPlaced",1),this._evaluate()}recordBlockBroken(){this._inc("blocksBroken",1),this._evaluate()}recordCraft(){this._inc("itemsCrafted",1),this._evaluate()}recordBiome(t){!t||this.discoveredBiomes.has(t)||(this.discoveredBiomes.add(t),this.stats.biomesDiscoveredCount=Math.max(this.stats.biomesDiscoveredCount||0,this.discoveredBiomes.size),this._evaluate())}_inc(t,e){this.stats[t]=(this.stats[t]||0)+e}_evaluate(){for(const t of Ha)(this.stats[t.statKey]||0)>=t.target&&!this.completed.has(t.id)&&(this.completed.add(t.id),this.unlocked.add(t.id),this.onUnlock(t))}getMissionList(){return Ha.map(t=>{const e=Math.min(t.target,this.stats[t.statKey]||0);return{...t,current:e,done:this.completed.has(t.id)}})}serialize(){const t={};for(const e of Ha)t[e.id]=this.stats[e.statKey]||0;return{achievements:{unlocked:Array.from(this.unlocked),stats:{...this.stats}},missions:{completed:Array.from(this.completed),progress:t}}}}class Qy{constructor({worldId:t,initialRevision:e,buildSavePayload:n,worldManager:s,onStatusChange:o,onConflict:r}){this.worldId=t,this.revision=e,this.buildSavePayload=n,this.worldManager=s,this.onStatusChange=o||(()=>{}),this.onConflict=r||(()=>{}),this.hasUnsavedMeta=!1,this.isSaving=!1,this.status="saved",this.lastError="",this._timer=null,this._disposed=!1}startAutosave(t=25e3){this.stopAutosave(),this._timer=setInterval(()=>{this.hasPendingChanges()&&this.saveNow({isAutosave:!0})},t)}stopAutosave(){this._timer&&(clearInterval(this._timer),this._timer=null)}markDirty(){this.hasUnsavedMeta=!0,this.isSaving||this._setStatus("unsaved")}hasPendingChanges(){return this.hasUnsavedMeta||this.worldManager.hasDirtyChunks()}_setStatus(t,e=""){this.status=t,this.lastError=e,this.onStatusChange(t,e)}async saveNow({force:t=!1,isAutosave:e=!1}={}){if(this._disposed||this.isSaving)return!1;if(!t&&!this.hasPendingChanges())return this._setStatus("saved"),!0;this.isSaving=!0,this._setStatus("saving");const n=this.worldManager.collectDirtyChunksPayload(),s=this.buildSavePayload();try{const o=await se.saveWorld(this.worldId,{expected_revision:this.revision,...s,chunks:n});return this.revision=o.revision,this.worldManager.acknowledgeSavedChunks(n),this.hasUnsavedMeta=this.worldManager.hasDirtyChunks(),this._setStatus(this.hasUnsavedMeta?"unsaved":"saved"),!0}catch(o){if(o.status===409)return this._setStatus("error","Revision conflict"),this.onConflict(o.payload||{}),!1;const r=e?"Offline — will retry":o.message||"Save failed";return this._setStatus("error",r),!1}finally{this.isSaving=!1}}dispose(){this._disposed=!0,this.stopAutosave()}}const tx=[{id:"planks_from_oak",name:"Wooden Planks (from Oak)",category:"building",ingredients:[{blockId:wt.OAK_WOOD,count:1}],result:{blockId:wt.WOODEN_PLANKS,count:4}},{id:"planks_from_pine",name:"Wooden Planks (from Pine)",category:"building",ingredients:[{blockId:wt.PINE_WOOD,count:1}],result:{blockId:wt.WOODEN_PLANKS,count:4}},{id:"glass_from_sand",name:"Clear Glass",category:"building",ingredients:[{blockId:wt.SAND,count:2}],result:{blockId:wt.GLASS,count:2}},{id:"stone_bricks",name:"Carved Stone Bricks",category:"building",ingredients:[{blockId:wt.COBBLESTONE,count:2}],result:{blockId:wt.STONE_BRICKS,count:4}},{id:"red_bricks",name:"Red Bricks",category:"building",ingredients:[{blockId:wt.CLAY,count:2}],result:{blockId:wt.BRICKS,count:4}},{id:"craft_bench",name:"Craft Table",category:"furniture",ingredients:[{blockId:wt.WOODEN_PLANKS,count:4}],result:{blockId:wt.CRAFT_BENCH,count:1}},{id:"timber_pillar",name:"Timber Pillars",category:"building",ingredients:[{blockId:wt.OAK_WOOD,count:2}],result:{blockId:wt.TIMBER_PILLAR,count:4}},{id:"cozy_roof_tile",name:"Cozy Roof Tiles",category:"building",ingredients:[{blockId:wt.CLAY,count:2},{blockId:wt.BRICKS,count:2}],result:{blockId:wt.ROOF_TILE,count:4}},{id:"garden_planter",name:"Garden Planter",category:"garden",ingredients:[{blockId:wt.WOODEN_PLANKS,count:2},{blockId:wt.DIRT,count:1},{blockId:wt.FLOWER_RED,count:1}],result:{blockId:wt.GARDEN_PLANTER,count:2}},{id:"amber_lantern",name:"Amber Glow Lantern",category:"decor",ingredients:[{blockId:wt.WOODEN_PLANKS,count:2},{blockId:wt.SAND,count:1}],result:{blockId:wt.GLOW_BLOCK,count:2}},{id:"star_crystal",name:"Starlight Block",category:"decor",ingredients:[{blockId:wt.GLASS,count:2},{blockId:wt.GLOW_BLOCK,count:1}],result:{blockId:wt.STAR_CRYSTAL,count:2}}];function uu(i,t){return t.hasItems(i.ingredients)}function ex(i,t){return!uu(i,t)||!t.consumeItems(i.ingredients)?!1:(t.addItem(i.result.blockId,i.result.count),!0)}class nx{constructor({container:t,worldData:e,icons:n,inventory:s,missionManager:o,settings:r,callbacks:a}){this.container=t,this.worldData=e,this.icons=n,this.inventory=s,this.missionManager=o,this.settings=r,this.callbacks=a,this.activeModal="start",this.swapSelection=null,this.root=document.createElement("div"),this.root.innerHTML=`
      <div class="bw-crosshair" id="bw-crosshair" style="display:none;"></div>

      <div class="bw-top-hud">
        <div class="bw-hud-group">
          <div class="bw-hud-pill">
            <span>🌍 ${At(e.name)}</span>
            <span style="opacity:0.75;">(${e.game_mode==="creative"?"Creative":"Survival"})</span>
          </div>
          <div class="bw-hud-pill" id="bw-biome-pill">Biome: Meadow</div>
          <div class="bw-hud-pill" id="bw-time-pill">☀️ Daytime</div>
          <div class="bw-hud-pill" id="bw-lives-pill" style="display:none;">♥♥♥♥♥</div>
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
    `,this.container.appendChild(this.root),this.crosshairEl=this.root.querySelector("#bw-crosshair"),this.biomePill=this.root.querySelector("#bw-biome-pill"),this.timePill=this.root.querySelector("#bw-time-pill"),this.livesPill=this.root.querySelector("#bw-lives-pill"),this.saveDot=this.root.querySelector("#bw-save-dot"),this.saveText=this.root.querySelector("#bw-save-text"),this.hotbarEl=this.root.querySelector("#bw-hotbar"),this.selectedLabelEl=this.root.querySelector("#bw-selected-label"),this.overlayHost=this.root.querySelector("#bw-overlay-host"),this.toastHost=this.root.querySelector("#bw-toast-host"),this.muteBtn=this.root.querySelector("#hud-btn-mute"),this.touchBtn=this.root.querySelector("#hud-btn-touch"),this.root.querySelector("#hud-btn-inv").addEventListener("click",()=>this.openModal("inventory")),this.root.querySelector("#hud-btn-craft").addEventListener("click",()=>this.openModal("crafting")),this.root.querySelector("#hud-btn-missions").addEventListener("click",()=>this.openModal("missions")),this.root.querySelector("#hud-btn-menu").addEventListener("click",()=>this.openModal("pause")),this.touchBtn.addEventListener("click",()=>{var l,c;(c=(l=this.callbacks).onToggleTouchControls)==null||c.call(l)}),this.muteBtn.addEventListener("click",()=>{this.callbacks.onToggleMute()}),this.renderHotbar(),this.renderOverlay()}setTouchLabel(t){this.touchBtn.textContent=t?"📱 Touch: ON":"📱 Touch"}setMuteLabel(t){this.muteBtn.textContent=t?"🔇 Muted":"🔊 Sound"}updateHudInfo({biome:t,phaseLabel:e}){if(t){const n=t.charAt(0).toUpperCase()+t.slice(1);this.biomePill.textContent=`🌿 ${n}`}if(e){const n=e.includes("Night")?"🌙":e==="Sunset"?"🌅":"☀️";this.timePill.textContent=`${n} ${e}`}}updateSaveStatus(t,e=""){this.saveDot.className="bw-save-dot",t==="saved"?this.saveText.textContent="Saved":t==="unsaved"?(this.saveDot.classList.add("unsaved"),this.saveText.textContent="Unsaved changes"):t==="saving"?(this.saveDot.classList.add("saving"),this.saveText.textContent="Saving..."):(this.saveDot.classList.add("error"),this.saveText.textContent=e||"Save failed")}setLives(t,e=5){const n=Math.max(0,t),s=[];for(let o=0;o<e;o++)s.push(o<n?"♥":"♡");this.livesPill.textContent=s.join(""),this.livesPill.style.display="inline-flex",this.livesPill.style.color=n>0?"#fb7185":"#94a3b8",this.livesPill.title=`${n} ${n===1?"life":"lives"} left`}showLifeLost(t){const e=document.createElement("div");e.className="bw-achievement-toast",e.textContent=t>0?`You lost a life. ${t} remaining.`:"No lives left.",this.toastHost.appendChild(e),setTimeout(()=>e.remove(),3200)}showAchievementToast(t){const e=document.createElement("div");e.className="bw-achievement-toast",e.textContent=`🏆 Badge Unlocked: ${t.badgeTitle}! (${t.title})`,this.toastHost.appendChild(e),setTimeout(()=>e.remove(),4200)}renderHotbar(){this.hotbarEl.innerHTML="";const t=this.inventory.gameMode==="creative";this.inventory.hotbar.forEach((n,s)=>{const o=document.createElement("button");o.type="button",o.className=`bw-slot ${this.inventory.selectedSlot===s?"active":""}`;const r=n.block_id?this.icons.get(n.block_id):"";o.innerHTML=`
        <span class="bw-slot-key">${s+1}</span>
        ${r?`<img src="${r}" alt="" />`:""}
        ${n.block_id&&!t?`<span class="bw-slot-count">${n.count}</span>`:""}
      `,o.addEventListener("click",()=>{this.inventory.selectSlot(s),this.renderHotbar(),this.callbacks.onHotbarSelect(s)}),this.hotbarEl.appendChild(o)});const e=this.inventory.getSelectedBlockId();this.selectedLabelEl.textContent=e?fn(e).name:"Empty Hand"}openModal(t,e=null){this.activeModal=t,this.conflictData=e,this.swapSelection=null,t!=="none"&&this.callbacks.onModalOpen(),this.renderOverlay()}closeModalsAndResume(){this.activeModal="none",this.swapSelection=null,this.renderOverlay(),this.callbacks.onResumePlay()}renderOverlay(){var e;if(this.crosshairEl.style.display=this.activeModal==="none"?"block":"none",this.overlayHost.innerHTML="",this.activeModal==="none")return;const t=document.createElement("div");t.className="bw-overlay",this.activeModal==="start"?(t.innerHTML=`
        <div class="bw-panel bw-panel-narrow" style="text-align:center;">
          <h2 style="margin:0 0 8px;font-size:1.6rem;font-weight:900;">Ready to Explore?</h2>
          <p style="margin:0 0 18px;color:#475569;line-height:1.5;">
            Click below to lock your mouse and start building in <strong>${At(this.worldData.name)}</strong>.
            Press <strong>Esc</strong> anytime to pause or open the menu.
          </p>
          <div style="background:#f1f5f9;border-radius:16px;padding:12px 14px;text-align:left;font-size:0.86rem;line-height:1.6;margin-bottom:18px;">
            <strong>Desktop:</strong> WASD Move • Space Jump • Left/Right Click Break/Place • T Tutorial<br/>
            <strong>Touch / iPad:</strong> Left Thumbstick Move • Drag Screen Look • Break/Place Buttons
          </div>
          <button class="btn btn-primary" id="bw-start-play-btn" style="width:100%;">▶ Tap or Click to Start Playing</button>
        </div>
      `,t.querySelector("#bw-start-play-btn").addEventListener("click",()=>{this.closeModalsAndResume()})):this.activeModal==="gameover"?(t.innerHTML=`
        <div class="bw-panel bw-panel-narrow" style="text-align:center;">
          <h2 style="margin:0 0 8px;font-size:1.6rem;font-weight:900;">Out of Lives</h2>
          <p style="margin:0 0 18px;color:#475569;line-height:1.5;">
            A long fall or too long underwater used up your last life.
            Your builds are still here.
          </p>
          <button class="btn btn-primary" id="bw-lives-retry" style="width:100%;">▶ Try Again</button>
        </div>
      `,t.querySelector("#bw-lives-retry").addEventListener("click",()=>{var n,s;(s=(n=this.callbacks).onRestoreLives)==null||s.call(n),this.closeModalsAndResume()})):this.activeModal==="pause"?(t.innerHTML=`
        <div class="bw-panel bw-panel-narrow">
          <h2 style="margin:0 0 6px;font-size:1.5rem;font-weight:900;">Game Paused</h2>
          <p style="margin:0;color:#64748b;font-size:0.9rem;">World: ${At(this.worldData.name)} • Seed: ${this.worldData.seed}</p>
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
            (server revision #${At(((e=this.conflictData)==null?void 0:e.current_revision)??"?")}).
            To prevent losing that work, reload the latest world before continuing.
          </p>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
            <button class="btn btn-secondary btn-sm" id="cf-lobby">Exit to Worlds</button>
            <button class="btn btn-primary btn-sm" id="cf-reload">↻ Reload Latest World</button>
          </div>
        </div>
      `,t.querySelector("#cf-lobby").addEventListener("click",()=>this.callbacks.onExitLobby()),t.querySelector("#cf-reload").addEventListener("click",()=>window.location.reload())),this.overlayHost.appendChild(t)}_renderInventoryPanel(t){const e=this.inventory.gameMode==="creative",n=lu(!1);t.innerHTML=`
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
    `,t.querySelector("#inv-done").addEventListener("click",()=>this.closeModalsAndResume());const s=(r,a,l)=>{l.forEach((c,h)=>{const d=document.createElement("div");d.className="bw-inv-slot",d.draggable=c.block_id!==0,this.swapSelection&&this.swapSelection.area===a&&this.swapSelection.idx===h&&d.classList.add("selected-swap");const u=c.block_id?this.icons.get(c.block_id):"",f=c.block_id?fn(c.block_id):null;d.title=f?f.name:"Empty Slot",d.innerHTML=`
          ${u?`<img src="${u}" alt="" />`:""}
          ${c.block_id&&!e?`<span class="bw-slot-count">${c.count}</span>`:""}
        `,d.addEventListener("dragstart",m=>{m.dataTransfer.setData("text/plain",JSON.stringify({area:a,idx:h}))}),d.addEventListener("dragover",m=>m.preventDefault()),d.addEventListener("drop",m=>{m.preventDefault();try{const v=JSON.parse(m.dataTransfer.getData("text/plain"));this.inventory.swapSlots(v.area,v.idx,a,h),this.callbacks.onInventoryChange(),this.renderHotbar(),this.renderOverlay()}catch{}}),d.addEventListener("click",()=>{this.swapSelection?(this.inventory.swapSlots(this.swapSelection.area,this.swapSelection.idx,a,h),this.swapSelection=null,this.callbacks.onInventoryChange(),this.renderHotbar(),this.renderOverlay()):(this.swapSelection={area:a,idx:h},this.renderOverlay())}),r.appendChild(d)})};s(t.querySelector("#inv-hotbar-grid"),"hotbar",this.inventory.hotbar),s(t.querySelector("#inv-backpack-grid"),"backpack",this.inventory.backpack);const o=t.querySelector("#inv-creative-catalog");if(o)for(const r of n){const a=document.createElement("button");a.type="button",a.className="bw-catalog-item",a.innerHTML=`
          <img src="${this.icons.get(r.id)}" alt="" />
          <span>${At(r.name)}</span>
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
    `,t.querySelector("#craft-done").addEventListener("click",()=>this.closeModalsAndResume());const n=t.querySelector("#craft-list");for(const s of tx){const o=uu(s,this.inventory),r=fn(s.result.blockId),a=document.createElement("div");a.className="bw-craft-row";const l=s.ingredients.map(c=>{const h=fn(c.blockId),d=this.inventory.countItem(c.blockId);return`
            <span class="bw-ing-chip ${e||d>=c.count?"":"missing"}">
              <img src="${this.icons.get(c.blockId)}" alt="" />
              ${c.count}× ${At(h.name)} ${e?"":`(${d})`}
            </span>
          `}).join(" + ");a.innerHTML=`
        <div>
          <div style="font-weight:900;margin-bottom:6px;">${At(s.name)}</div>
          <div class="bw-craft-ingredients">${l}</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="bw-ing-chip" style="border-color:#86efac;background:#f0fdf4;">
            <img src="${this.icons.get(s.result.blockId)}" alt="" />
            → ${s.result.count}× ${At(r.name)}
          </span>
          <button class="btn ${o?"btn-primary":"btn-secondary"} btn-sm" ${o?"":"disabled style='opacity:0.5;cursor:not-allowed;'"} data-craft-btn>Craft</button>
        </div>
      `,a.querySelector("[data-craft-btn]").addEventListener("click",()=>{ex(s,this.inventory)&&(this.callbacks.onCraftSuccess(),this.renderHotbar(),this.renderOverlay())}),n.appendChild(a)}}_renderMissionsPanel(t){const e=this.missionManager.getMissionList();t.innerHTML=`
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
          <div style="font-weight:900;">${s.done?"🏆":"⭐"} ${At(s.title)}</div>
          <div style="font-size:0.86rem;color:#475569;margin-top:2px;">${At(s.description)}</div>
        </div>
        <div style="text-align:right;">
          <span class="pill ${s.done?"pill-green":"pill-sky"}">
            ${s.done?`Badge: ${At(s.badgeTitle)}`:`${s.current} / ${s.target}`}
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
              <option value="medium" ${e.graphics_quality==="medium"?"selected":""}>Medium (Soft light + shadows)</option>
              <option value="high" ${e.graphics_quality==="high"?"selected":""}>High (Cinematic shadows)</option>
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
          <strong>T</strong> — Show or hide the tutorial<br/>
          <strong>Ctrl + S</strong> — Quick Save • <strong>Esc</strong> — Pause Menu
        </div>
        <div style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;">
          <button class="btn btn-sky btn-sm" id="ctl-replay-tut">Replay Tutorial</button>
          <button class="btn btn-primary btn-sm" id="ctl-resume">Resume Playing</button>
        </div>
      </div>
    `,t.querySelector("#ctl-back").addEventListener("click",()=>this.openModal("pause")),t.querySelector("#ctl-resume").addEventListener("click",()=>this.closeModalsAndResume()),t.querySelector("#ctl-replay-tut").addEventListener("click",()=>{this.callbacks.onReplayTutorial(),this.closeModalsAndResume()})}dispose(){this.root.remove()}}const so=[{id:"move",title:"1. Move Around",text:"Use W, A, S, D keys to walk around. Hold Shift to walk faster and press Space to jump!"},{id:"look",title:"2. Look Around",text:"Click the game screen and move your mouse to look around the 3D world."},{id:"select",title:"3. Select a Block",text:"Press keys 1–9 or scroll your mouse wheel to pick a block in your bottom hotbar."},{id:"place",title:"4. Place a Block",text:"Aim at the ground or a wall and Right-Click to place your selected block!"},{id:"break",title:"5. Remove a Block",text:"Aim at any block nearby and Left-Click to remove it (and collect it in Survival Mode)."},{id:"inventory",title:"6. Open Inventory & Crafting",text:"Press E for Inventory or C for Crafting to organize blocks and craft new items!"},{id:"save",title:"7. Save Your World",text:"Blockwood autosaves every 25 seconds! You can also press Esc anytime to Save & Exit."}];class ix{constructor({completed:t=!1,onComplete:e,onSkip:n}){this.completed=t,this.stepIndex=0,this.shown=!1,this.onComplete=e||(()=>{}),this.onSkip=n||(()=>{}),this.el=document.createElement("div"),this.el.className="bw-tutorial-card",this.el.style.display="none",this.render()}toggle(){if(this.shown){this.hide();return}this.shown=!0,this.el.style.display="block",this.render()}hide(){this.shown=!1,this.el.style.display="none"}mount(t){t.appendChild(this.el)}replay(){this.completed=!1,this.stepIndex=0,this.shown=!0,this.el.style.display="block",this.render()}recordAction(t){if(this.completed)return;const e=so[this.stepIndex];e&&e.id===t&&this.nextStep()}nextStep(){this.stepIndex+1<so.length?(this.stepIndex+=1,this.render()):(this.completed=!0,this.hide(),this.onComplete())}skip(){this.completed=!0,this.hide(),this.onSkip()}render(){const t=so[this.stepIndex];this.el.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;">
        <span style="font-size:0.74rem;font-weight:900;color:#0284c7;text-transform:uppercase;">
          Tutorial • Step ${this.stepIndex+1} / ${so.length}
        </span>
        <span style="display:flex;gap:8px;">
          <button id="tut-collapse" style="border:none;background:transparent;color:#0369a1;font-weight:800;cursor:pointer;font-size:0.78rem;">
            Hide
          </button>
          <button id="tut-skip" style="border:none;background:transparent;color:#64748b;font-weight:800;cursor:pointer;font-size:0.78rem;">
            Skip
          </button>
        </span>
      </div>
      <h4 style="margin:0 0 6px;font-size:1.02rem;font-weight:900;">${t.title}</h4>
      <p style="margin:0 0 12px;font-size:0.86rem;line-height:1.45;color:#475569;">${t.text}</p>
      <div style="display:flex;justify-content:flex-end;">
        <button id="tut-next" class="btn btn-sky btn-sm">
          ${this.stepIndex+1===so.length?"Finish!":"Next →"}
        </button>
      </div>
    `,this.el.querySelector("#tut-collapse").addEventListener("click",()=>this.hide()),this.el.querySelector("#tut-skip").addEventListener("click",()=>this.skip()),this.el.querySelector("#tut-next").addEventListener("click",()=>this.nextStep())}dispose(){this.el.remove()}}class sx{constructor({root:t,canvas:e,player:n,onBreakBlock:s,onPlaceBlock:o,onFirstMove:r}){this.root=t,this.canvas=e,this.player=n,this.onBreakBlock=s||(()=>{}),this.onPlaceBlock=o||(()=>{}),this.onFirstMove=r||(()=>{}),this.visible=!1,this.stickPointerId=null,this.lookPointerId=null,this.lookLast={x:0,y:0},this.el=document.createElement("div"),this.el.className="bw-touch-layer",this.el.style.display="none",this.el.innerHTML=`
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
    `,this.root.appendChild(this.el),this.joyBase=this.el.querySelector("#bw-joy-base"),this.joyKnob=this.el.querySelector("#bw-joy-knob"),this.btnJump=this.el.querySelector("#bw-t-jump"),this.btnBreak=this.el.querySelector("#bw-t-break"),this.btnPlace=this.el.querySelector("#bw-t-place"),this._bindEvents()}setVisible(t){this.visible=!!t,this.el.style.display=this.visible?"block":"none",this.visible||this._resetStick()}_resetStick(){this.stickPointerId=null,this.joyKnob.style.transform="translate(0px, 0px)",this.player.setTouchMove({forward:0,right:0,sprint:!1})}_updateStickFromEvent(t){const e=this.joyBase.getBoundingClientRect(),n=e.left+e.width/2,s=e.top+e.height/2,o=e.width*.42;let r=t.clientX-n,a=t.clientY-s;const l=Math.hypot(r,a);l>o&&(r=r/l*o,a=a/l*o),this.joyKnob.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`;const c=r/o,h=-a/o;this.player.setTouchMove({forward:Math.abs(h)<.12?0:h,right:Math.abs(c)<.12?0:c,sprint:l>=o*.88}),l>o*.2&&this.onFirstMove()}_bindEvents(){this._onJoyDown=e=>{var n,s;e.preventDefault(),this.stickPointerId=e.pointerId,(s=(n=this.joyBase).setPointerCapture)==null||s.call(n,e.pointerId),this._updateStickFromEvent(e)},this._onJoyMove=e=>{e.pointerId===this.stickPointerId&&(e.preventDefault(),this._updateStickFromEvent(e))},this._onJoyUp=e=>{e.pointerId===this.stickPointerId&&this._resetStick()},this.joyBase.addEventListener("pointerdown",this._onJoyDown),this.joyBase.addEventListener("pointermove",this._onJoyMove),this.joyBase.addEventListener("pointerup",this._onJoyUp),this.joyBase.addEventListener("pointercancel",this._onJoyUp),this.btnJump.addEventListener("pointerdown",e=>{e.preventDefault(),this.player.setTouchMove({jump:!0})});const t=()=>this.player.setTouchMove({jump:!1});this.btnJump.addEventListener("pointerup",t),this.btnJump.addEventListener("pointercancel",t),this.btnBreak.addEventListener("pointerdown",e=>{e.preventDefault(),this.onBreakBlock()}),this.btnPlace.addEventListener("pointerdown",e=>{e.preventDefault(),this.onPlaceBlock()}),this._onCanvasPointerDown=e=>{e.pointerType!=="mouse"&&this.player.enabled&&(this.lookPointerId=e.pointerId,this.lookLast={x:e.clientX,y:e.clientY})},this._onCanvasPointerMove=e=>{if(e.pointerId!==this.lookPointerId||!this.player.enabled)return;const n=e.clientX-this.lookLast.x,s=e.clientY-this.lookLast.y;this.lookLast={x:e.clientX,y:e.clientY},this.player.applyLookDelta(n*1.65,s*1.65)},this._onCanvasPointerUp=e=>{e.pointerId===this.lookPointerId&&(this.lookPointerId=null)},this.canvas.addEventListener("pointerdown",this._onCanvasPointerDown),window.addEventListener("pointermove",this._onCanvasPointerMove),window.addEventListener("pointerup",this._onCanvasPointerUp),window.addEventListener("pointercancel",this._onCanvasPointerUp)}dispose(){this.canvas.removeEventListener("pointerdown",this._onCanvasPointerDown),window.removeEventListener("pointermove",this._onCanvasPointerMove),window.removeEventListener("pointerup",this._onCanvasPointerUp),window.removeEventListener("pointercancel",this._onCanvasPointerUp),this.el.remove()}}function ox(){var i,t;return typeof window>"u"?!1:"ontouchstart"in window||navigator&&navigator.maxTouchPoints>0||!!((t=(i=window.matchMedia)==null?void 0:i.call(window,"(pointer: coarse)"))!=null&&t.matches)}function fc(){var e,n;if(typeof window>"u")return!1;const i=!!((n=(e=window.matchMedia)==null?void 0:e.call(window,"(pointer: coarse)"))!=null&&n.matches),t=window.innerWidth<=1024;return i||ox()&&t}function ed(i,t){if(!i.fog)return;const e=Math.max(2,t||4);i.fog.near=16+e*6,i.fog.far=36+e*26}async function rx({container:i,worldId:t,onExitToLobby:e,onExitToHome:n}){var pt,R,T,K,rt,lt,it,Dt,Et,Pt,ee,gt;const s=document.createElement("div");s.className="bw-root",i.appendChild(s);const o=document.createElement("div");o.className="bw-loading",o.innerHTML=`
    <div>
      <h2 style="margin:0 0 6px;font-size:1.8rem;font-weight:900;">Building Your World...</h2>
      <p id="bw-load-status" style="margin:0;opacity:0.9;">Connecting to local server...</p>
      <div class="bw-progress-bar"><div class="bw-progress-fill" id="bw-load-fill"></div></div>
    </div>
  `,s.appendChild(o);let r;try{r=await se.getWorld(t)}catch(ot){return o.innerHTML=`
      <div>
        <h2>Could not load world</h2>
        <p>${ot.message||"World not found"}</p>
        <button class="btn btn-amber" id="bw-err-back">Back to Worlds</button>
      </div>
    `,o.querySelector("#bw-err-back").addEventListener("click",e),()=>s.remove()}const a=document.createElement("canvas");a.className="bw-canvas",s.appendChild(a);const l=new Vr({canvas:a,antialias:((pt=r.settings)==null?void 0:pt.graphics_quality)!=="low",powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,((R=r.settings)==null?void 0:R.graphics_quality)==="high"?2:1.5)),l.setSize(window.innerWidth,window.innerHeight),l.outputColorSpace=me,l.toneMapping=Or,l.toneMappingExposure=1.18,l.shadowMap.enabled=((T=r.settings)==null?void 0:T.graphics_quality)!=="low",l.shadowMap.type=Fr;const c=new Mo,h=((K=r.settings)==null?void 0:K.render_distance)||4;c.fog=new Wr(12969206,28,70),ed(c,h);const d=new Oe(70,window.innerWidth/window.innerHeight,.08,640),{texture:u,icons:f}=xy();u.anisotropy=Math.min(8,l.capabilities.getMaxAnisotropy()),u.magFilter=$e,u.minFilter=Ai,u.generateMipmaps=!0;const m=new bt({map:u,vertexColors:!0,roughness:.86,metalness:.02}),v=new bt({map:u,vertexColors:!0,transparent:!0,alphaTest:.12,depthWrite:!0,side:en,roughness:.38,metalness:0}),g=new Qv(new uy(new Lt(1.006,1.006,1.006)),new eu({color:16317180}));g.visible=!1,c.add(g);const p=[],y=new Lt(.14,.14,.14);function b(ot,mt,It,_t){const Yt=new Te({color:_t});for(let Wt=0;Wt<6;Wt++){const ie=new Z(y,Yt);ie.position.set(ot+.5,mt+.5,It+.5),c.add(ie),p.push({mesh:ie,mat:Yt,vx:(Math.random()-.5)*3.2,vy:1.5+Math.random()*2.5,vz:(Math.random()-.5)*3.2,life:.42})}}const x={graphics_quality:((rt=r.settings)==null?void 0:rt.graphics_quality)||"medium",render_distance:((lt=r.settings)==null?void 0:lt.render_distance)||4,mouse_sensitivity:((it=r.settings)==null?void 0:it.mouse_sensitivity)||1,sound_volume:((Dt=r.settings)==null?void 0:Dt.sound_volume)??.7,ambient_sound:((Et=r.settings)==null?void 0:Et.ambient_sound)??!0,day_night_enabled:((Pt=r.settings)==null?void 0:Pt.day_night_enabled)??!0};let E;const S=new Py({worldData:r,scene:c,opaqueMaterial:m,transparentMaterial:v,onDirtyChange:()=>E==null?void 0:E.markDirty()});if(r.revision===1){const ot=Er(r.seed,(ee=r.world_gen)==null?void 0:ee.biome_preference);r.player.position=ot}const M=new jy({volume:x.sound_volume,ambientEnabled:x.ambient_sound}),A=r.game_mode!=="creative",_=5;let w=Math.max(0,Math.min(_,r.lives??_));const C=new Uy({camera:d,domElement:a,worldManager:S,initialPlayer:r.player,sensitivity:x.mouse_sensitivity,onStep:ot=>M.playStep(ot),onHazard:ot=>ft()}),H=new Oy({gameMode:r.game_mode,savedInventory:r.inventory});let D;const k=new Jy({savedAchievements:r.achievements,savedMissions:r.missions,onUnlock:ot=>{M.playChime(),D==null||D.showAchievementToast(ot),E==null||E.markDirty()}}),F=new Vy({scene:c,initialTime:((gt=r.day_night)==null?void 0:gt.time_of_day)??.28,cycleEnabled:x.day_night_enabled,graphicsQuality:x.graphics_quality}),P=new Yy({scene:c,worldManager:S}),U=new ix({completed:!!r.tutorial_completed,onComplete:()=>{r.tutorial_completed=!0,E==null||E.markDirty()},onSkip:()=>{r.tutorial_completed=!0,E==null||E.markDirty()}});E=new Qy({worldId:r.world_id,initialRevision:r.revision,worldManager:S,buildSavePayload:()=>{const ot=k.serialize();return{player:C.serialize(),inventory:H.serialize(),settings:{...x},day_night:{time_of_day:Number(F.timeOfDay.toFixed(4)),cycle_enabled:F.cycleEnabled},achievements:ot.achievements,missions:ot.missions,tutorial_completed:!!U.completed,lives:w}},onStatusChange:(ot,mt)=>D==null?void 0:D.updateSaveStatus(ot,mt),onConflict:ot=>{C.releaseLock(),C.setEnabled(!1),D==null||D.openModal("conflict",ot)}});const z=o.querySelector("#bw-load-status"),N=o.querySelector("#bw-load-fill");await S.ensureChunksAround(C.position.x,C.position.z,(ot,mt)=>{const It=Math.min(100,Math.round(ot/Math.max(1,mt)*100));z.textContent=`Generating landscape (${ot}/${mt} chunks)...`,N.style.width=`${It}%`}),S.ensureTerrainAround(C.position.x,C.position.z,2,C.position.y),S.flushRebuildQueue(999),C.ensureNotStuck(),o.remove();let B=fc(),G;D=new nx({container:s,worldData:r,icons:f,inventory:H,missionManager:k,settings:x,callbacks:{onModalOpen:()=>{C.setEnabled(!1),C.releaseLock(),G==null||G.setVisible(!1)},onResumePlay:()=>{M.unlock(),C.setEnabled(!0),B||C.requestLock(),G==null||G.setVisible(B),U.recordAction("look")},onToggleTouchControls:()=>{B=!B,D.setTouchLabel(B),D.activeModal==="none"&&(G==null||G.setVisible(B),B&&C.releaseLock())},onHotbarSelect:()=>{U.recordAction("select"),E.markDirty()},onInventoryChange:()=>{E.markDirty()},onCraftSuccess:()=>{M.playChime(),k.recordCraft(),E.markDirty()},onToggleMute:()=>{M.setMuted(!M.muted),D.setMuteLabel(M.muted)},onSaveNow:async()=>{await E.saveNow({force:!0})&&(U.recordAction("save"),Pe("World saved to server!"))},onSaveAndExit:async()=>{await E.saveNow({force:!0}),e()},onExitLobby:()=>e(),onExitHome:async()=>{await E.saveNow({force:!0}),n()},onReplayTutorial:()=>{U.replay()},onRestoreLives:()=>{var mt;w=_,r.lives=w,D.setLives(w,_);const ot=Er(r.seed,(mt=r.world_gen)==null?void 0:mt.biome_preference);C.recoverAt(ot.x,ot.y,ot.z),E.markDirty()},onUpdateSettings:ot=>{const mt=ot.graphics_quality!==x.graphics_quality;Object.assign(x,ot),S.graphicsQuality=x.graphics_quality,S.renderDistance=x.render_distance,C.sensitivity=x.mouse_sensitivity,M.setVolume(x.sound_volume),M.setAmbientEnabled(x.ambient_sound),F.setCycleEnabled(x.day_night_enabled),F.setQuality(x.graphics_quality),l.shadowMap.enabled=x.graphics_quality!=="low",ed(c,x.render_distance),mt&&S.rebuildAllLoadedChunks(),E.markDirty()}}}),D.setTouchLabel(B),A&&D.setLives(w,_),U.mount(s),E.startAutosave(25e3);let $={hit:!1};function J(){if(!$.hit)return;const{x:ot,y:mt,z:It}=$.blockPos,_t=fn($.blockId);_t.breakable&&S.setBlock(ot,mt,It,0)&&(M.playBreak(),b(ot,mt,It,_t.colorSwatch),H.gameMode!=="creative"&&(H.addItem(_t.dropId||_t.id,1),D.renderHotbar()),k.recordBlockBroken(),U.recordAction("break"),E.markDirty())}function I(){if(!$.hit)return;const ot=H.getSelectedBlockId();if(!ot)return;const{x:mt,y:It,z:_t}=$.placePos,Yt=fn(ot);if(!Yt.placeable||Yt.solid&&C.blockIntersectsPlayer(mt,It,_t))return;const Wt=S.getBlock(mt,It,_t);if(!(Wt!==0&&Wt!==6)&&H.consumeSelected(1)&&S.setBlock(mt,It,_t,ot)){M.playPlace();const ie=S.getBlock(mt,It-1,_t);k.recordBlockPlaced(ot,It,ie),D.renderHotbar(),U.recordAction("place"),E.markDirty()}}G=new sx({root:s,canvas:a,player:C,onBreakBlock:J,onPlaceBlock:I,onFirstMove:()=>U.recordAction("move")});const V=ot=>{if(D.activeModal==="none"&&!B){if(!C.pointerLocked){C.requestLock();return}ot.button===0?J():ot.button===2&&I()}},Q=ot=>{ot.preventDefault()},tt=ot=>{if(D.activeModal!=="none")return;const mt=ot.deltaY>0?1:-1,It=(H.selectedSlot+mt+9)%9;H.selectSlot(It),D.renderHotbar(),U.recordAction("select")},ht=ot=>{if((ot.ctrlKey||ot.metaKey)&&ot.code==="KeyS"){ot.preventDefault(),E.saveNow({force:!0}).then(mt=>{mt&&(U.recordAction("save"),Pe("World saved!"))});return}if(ot.code==="KeyT"&&D.activeModal==="none"){U.toggle();return}if(ot.code==="Escape"){D.activeModal==="none"?D.openModal("pause"):D.activeModal!=="start"&&D.activeModal!=="conflict"&&D.closeModalsAndResume();return}if(ot.code==="KeyE"||ot.code==="KeyI"){U.recordAction("inventory"),D.activeModal==="inventory"?D.closeModalsAndResume():D.activeModal==="none"&&D.openModal("inventory");return}if(ot.code==="KeyC"){U.recordAction("inventory"),D.activeModal==="crafting"?D.closeModalsAndResume():D.activeModal==="none"&&D.openModal("crafting");return}if(ot.code==="KeyM"){D.activeModal==="missions"?D.closeModalsAndResume():D.activeModal==="none"&&D.openModal("missions");return}if(D.activeModal==="none"){if(ot.code.startsWith("Digit")){const mt=Number(ot.code.slice(5));mt>=1&&mt<=9&&(H.selectSlot(mt-1),D.renderHotbar(),U.recordAction("select"))}(ot.code==="KeyW"||ot.code==="KeyA"||ot.code==="KeyS"||ot.code==="KeyD")&&U.recordAction("move")}},X=()=>{document.pointerLockElement!==a&&D.activeModal==="none"&&D.openModal("pause")},st=()=>{d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),l.setSize(window.innerWidth,window.innerHeight)};a.addEventListener("mousedown",V),a.addEventListener("contextmenu",Q),window.addEventListener("wheel",tt,{passive:!0}),window.addEventListener("keydown",ht),document.addEventListener("pointerlockchange",X),window.addEventListener("resize",st),c.add(d);const ut=new py(16770232,0,26,.62,.48,1.35);ut.position.set(0,.02,.08);const dt=new ye;dt.position.set(0,-.08,-1),d.add(ut),d.add(dt),ut.target=dt;let Mt=0,W=performance.now(),Ot=0,Ht=0,Vt=C.position.clone();function ft(){var mt;if(!A||D.activeModal==="gameover")return;w=Math.max(0,w-1),r.lives=w,D.setLives(w,_);const ot=Er(r.seed,(mt=r.world_gen)==null?void 0:mt.biome_preference);if(C.recoverAt(ot.x,ot.y,ot.z),S.ensureTerrainAround(ot.x,ot.z,2,ot.y),E.markDirty(),w<=0){C.setEnabled(!1),C.releaseLock(),D.openModal("gameover");return}D.showLifeLost(w)}function Nt(ot){var at;Mt=requestAnimationFrame(Nt);const mt=(ot-W)/1e3;W=ot,S.ensureTerrainAround(C.position.x,C.position.z,2,C.position.y),C.update(mt),F.update(mt,C.position);const It=F.getSunElevation();l.toneMappingExposure=.98+Math.max(0,It)*.26;const _t=Math.max(0,Math.min(1,(8-C.position.y)/16)),Yt=Math.max(0,Math.min(1,-It));let Wt=!1;const ie=Math.floor(C.position.x),q=Math.floor(C.position.y+1),Tt=Math.floor(C.position.z);for(let ct=1;ct<=12;ct++){const vt=S.getBlock(ie,q+ct,Tt);if(vt!==0&&vt!==6){Wt=!0;break}}ut.intensity=(Wt?2.8:0)+_t*1.5+Yt*.55,P.update(mt,C.position),D.activeModal==="none"?($=zy(d.position,C.getLookDirection(),6,(ct,vt,Ct)=>S.getBlock(ct,vt,Ct)),$.hit?(g.visible=!0,g.position.set($.blockPos.x+.5,$.blockPos.y+.5,$.blockPos.z+.5)):g.visible=!1):g.visible=!1;for(let ct=p.length-1;ct>=0;ct--){const vt=p[ct];vt.life-=mt,vt.life<=0?(c.remove(vt.mesh),vt.mat.dispose(),p.splice(ct,1)):(vt.vy-=9.8*mt,vt.mesh.position.x+=vt.vx*mt,vt.mesh.position.y+=vt.vy*mt,vt.mesh.position.z+=vt.vz*mt,vt.mesh.scale.setScalar(Math.max(.2,vt.life*2)))}if(Ot+=mt,Ot>=.35&&(Ot=0,S.ensureChunksAround(C.position.x,C.position.z)),S.flushRebuildQueue(3),Ht+=mt,Ht>=.75){Ht=0;const ct=Dr(Math.floor(C.position.x),Math.floor(C.position.z),r.seed,(at=r.world_gen)==null?void 0:at.biome_preference);k.recordBiome(ct),D.updateHudInfo({biome:ct,phaseLabel:F.getPhaseLabel()}),C.position.distanceToSquared(Vt)>4&&(Vt.copy(C.position),E.markDirty())}l.render(c,d)}return Mt=requestAnimationFrame(Nt),()=>{cancelAnimationFrame(Mt),a.removeEventListener("mousedown",V),a.removeEventListener("contextmenu",Q),window.removeEventListener("wheel",tt),window.removeEventListener("keydown",ht),document.removeEventListener("pointerlockchange",X),window.removeEventListener("resize",st),E.dispose(),G==null||G.dispose(),U.dispose(),D.dispose(),C.dispose(),P.dispose(),F.dispose(),S.dispose(),M.dispose();for(const ot of p)c.remove(ot.mesh),ot.mat.dispose();y.dispose(),g.geometry.dispose(),g.material.dispose(),u.dispose(),m.dispose(),v.dispose(),l.dispose(),s.remove()}}class ax{constructor({canvas:t,graphicsQuality:e="medium"}){this.canvas=t,this.graphicsQuality=e,this.renderer=new Vr({canvas:t,antialias:e!=="low",powerPreference:"high-performance",alpha:!1}),this.setGraphicsQuality(e),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=me,this.renderer.toneMapping=Or,this.renderer.toneMappingExposure=1.16,this.scene=new Mo,this.camera=new Oe(58,window.innerWidth/window.innerHeight,.2,900),this._envTarget=null,this._onResize=()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)},window.addEventListener("resize",this._onResize),this._rafId=0,this._tickCallback=null,this._lastTime=performance.now(),this.fps=60,this._fpsFrames=0,this._fpsTimer=0}setGraphicsQuality(t){this.graphicsQuality=t;const e=t==="high"?Math.min(window.devicePixelRatio||1,2):t==="medium"?Math.min(window.devicePixelRatio||1,1.4):1;this.renderer.setPixelRatio(e),this.renderer.shadowMap.enabled=t==="high",t==="high"&&(this.renderer.shadowMap.type=Fr)}startLoop(t){this.stopLoop(),this._tickCallback=t,this._lastTime=performance.now();const e=n=>{this._rafId=requestAnimationFrame(e);const s=Math.min(.05,Math.max(.001,(n-this._lastTime)/1e3));this._lastTime=n,this._fpsFrames+=1,this._fpsTimer+=s,this._fpsTimer>=.5&&(this.fps=Math.round(this._fpsFrames/this._fpsTimer),this._fpsFrames=0,this._fpsTimer=0),this._tickCallback&&this._tickCallback(s,n/1e3),this.renderer.render(this.scene,this.camera)};this._rafId=requestAnimationFrame(e)}stopLoop(){this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=0),this._tickCallback=null}setEnvironmentMap(t){this._envTarget&&this._envTarget!==t&&this._envTarget.dispose(),this._envTarget=t,this.scene.environment=t?t.texture:null}clearScene(){for(;this.scene.children.length>0;)this.scene.remove(this.scene.children[0]);this.scene.fog=null,this.scene.background=null,this._envTarget&&(this._envTarget.dispose(),this._envTarget=null),this.scene.environment=null}dispose(){this.stopLoop(),this.clearScene(),window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}class lx{constructor(t,e){this.ctx=t,this.gainNode=t.createGain(),this.gainNode.gain.value=0,this.gainNode.connect(e),this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=320,this.filter.connect(this.gainNode),this.osc1=t.createOscillator(),this.osc1.type="sawtooth",this.osc1.frequency.value=55,this.osc2=t.createOscillator(),this.osc2.type="triangle",this.osc2.frequency.value=110,this.osc1.connect(this.filter),this.osc2.connect(this.filter),this.osc1.start(),this.osc2.start();const n=t.sampleRate,s=t.createBuffer(1,n,t.sampleRate),o=s.getChannelData(0);for(let r=0;r<n;r++)o[r]=Math.random()*2-1;this.screechSrc=t.createBufferSource(),this.screechSrc.buffer=s,this.screechSrc.loop=!0,this.screechFilter=t.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1250,this.screechFilter.Q.value=3.2,this.screechGain=t.createGain(),this.screechGain.gain.value=0,this.screechSrc.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(e),this.screechSrc.start()}update({rpmNormalized:t=.2,speed:e=0,isDrifting:n=!1,isBraking:s=!1,isElectric:o=!1,active:r=!1}){const a=this.ctx.currentTime;if(!r){this.gainNode.gain.setTargetAtTime(0,a,.08),this.screechGain.gain.setTargetAtTime(0,a,.05);return}const l=o?95+t*240:48+t*115;this.osc1.type=o?"sine":"sawtooth",this.osc1.frequency.setTargetAtTime(l,a,.05),this.osc2.frequency.setTargetAtTime(l*(o?1.5:2.02),a,.05),this.filter.frequency.setTargetAtTime(220+t*680,a,.06);const c=o?.14:.17;this.gainNode.gain.setTargetAtTime(c,a,.06);const h=n?.09:s&&Math.abs(e)>15?.035:0;this.screechGain.gain.setTargetAtTime(h,a,.04)}dispose(){try{this.osc1.stop(),this.osc2.stop(),this.screechSrc.stop()}catch{}}}class cx{constructor(t,e){this.ctx=t,this.gainNode=t.createGain(),this.gainNode.gain.value=0,this.gainNode.connect(e);const n=t.sampleRate*2,s=t.createBuffer(1,n,t.sampleRate),o=s.getChannelData(0);for(let r=0;r<n;r++)o[r]=Math.random()*2-1;this.src=t.createBufferSource(),this.src.buffer=s,this.src.loop=!0,this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=340,this.src.connect(this.filter),this.filter.connect(this.gainNode),this.src.start()}setEnvironment(t,e){const n=this.ctx.currentTime;if(!e){this.gainNode.gain.setTargetAtTime(0,n,.1);return}const s={"neon-city":210,"alpine-mountain":480,"crystal-lake":340,"golden-desert":520,"tropical-island":390,"snow-valley":440};this.filter.frequency.setTargetAtTime(s[t]||320,n,.25),this.gainNode.gain.setTargetAtTime(.06,n,.25)}dispose(){try{this.src.stop()}catch{}}}const hx=[261.63,329.63,392,523.25,392,329.63,293.66,392],dx=[293.66,349.23,440,523.25,440,587.33,523.25,392],ux=[130.81,130.81,146.83,146.83,174.61,174.61,196,196];class fx{constructor(t,e){this.ctx=t,this.destination=e,this.mode="off",this.step=0,this._timer=null}setMode(t){if(this.mode===t||(this.mode=t,this._timer&&(clearInterval(this._timer),this._timer=null),t==="off"))return;const e=t==="race"?210:340;this._timer=setInterval(()=>this._tick(),e)}_tick(){if(this.ctx.state!=="running"||this.mode==="off")return;const t=this.ctx.currentTime,e=this.mode==="race"?dx:hx,n=this.step%e.length,s=this.ctx.createOscillator(),o=this.ctx.createGain();if(s.type=this.mode==="race"?"triangle":"sine",s.frequency.setValueAtTime(e[n],t),o.gain.setValueAtTime(.06,t),o.gain.exponentialRampToValueAtTime(.001,t+.22),s.connect(o),o.connect(this.destination),s.start(t),s.stop(t+.24),this.step%2===0){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(ux[n],t),a.gain.setValueAtTime(.08,t),a.gain.exponentialRampToValueAtTime(.001,t+.34),r.connect(a),a.connect(this.destination),r.start(t),r.stop(t+.35)}this.step+=1}dispose(){this.setMode("off")}}class px{constructor(t,e){this.ctx=t,this.destination=e}_tone(t,e,n,s="sine",o=.16,r=0){if(this.ctx.state!=="running")return;const a=this.ctx.currentTime+r,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(t,a),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+n),c.gain.setValueAtTime(o,a),c.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c),c.connect(this.destination),l.start(a),l.stop(a+n+.02)}playMenuClick(){this._tone(540,680,.06,"triangle",.1)}playCountdown(t){t==="GO!"?this._tone(784,1046.5,.32,"triangle",.22):this._tone(440,440,.16,"sine",.18)}playCheckpoint(){this._tone(659.25,880,.12,"triangle",.13)}playLapComplete(){this._tone(523.25,523.25,.12,"triangle",.16,0),this._tone(659.25,659.25,.12,"triangle",.16,.1),this._tone(783.99,1046.5,.22,"triangle",.18,.2)}playCollision(){this._tone(130,55,.12,"sawtooth",.14)}playVictory(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>this._tone(e,e,.26,"triangle",.18,n*.11))}}class mx{constructor(t={}){this.settings={muted:!!t.muted,master_volume:t.master_volume??.75,engine_volume:t.engine_volume??.7,music_volume:t.music_volume??.55,ambient_volume:t.ambient_volume??.6,sfx_volume:t.sfx_volume??.8},this.ctx=null,this.masterGain=null,this.engineGain=null,this.musicGain=null,this.ambientGain=null,this.sfxGain=null,this.engine=null,this.environment=null,this.music=null,this.sfx=null}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.engineGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.ambientGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.engineGain.connect(this.masterGain),this.musicGain.connect(this.masterGain),this.ambientGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.engine=new lx(this.ctx,this.engineGain),this.environment=new cx(this.ctx,this.ambientGain),this.music=new fx(this.ctx,this.musicGain),this.sfx=new px(this.ctx,this.sfxGain),this.applySettings(this.settings)}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0}applySettings(t){if(this.settings={...this.settings,...t},!this.ctx)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.settings.muted?0:this.settings.master_volume,e,.04),this.engineGain.gain.setTargetAtTime(this.settings.engine_volume,e,.04),this.musicGain.gain.setTargetAtTime(this.settings.music_volume,e,.04),this.ambientGain.gain.setTargetAtTime(this.settings.ambient_volume,e,.04),this.sfxGain.gain.setTargetAtTime(this.settings.sfx_volume,e,.04)}dispose(){var t,e,n;(t=this.engine)==null||t.dispose(),(e=this.environment)==null||e.dispose(),(n=this.music)==null||n.dispose(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}class gx{constructor({onPause:t,onCameraToggle:e,onReset:n}={}){this.keys=new Set,this.touchState={left:!1,right:!1,gas:!1,brake:!1,drift:!1},this.smoothedSteer=0,this.onPause=t||(()=>{}),this.onCameraToggle=e||(()=>{}),this.onReset=n||(()=>{}),this._onKeyDown=s=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),this.keys.has(s.code)||(s.code==="Escape"?this.onPause():s.code==="KeyC"?this.onCameraToggle():s.code==="KeyR"&&this.onReset()),this.keys.add(s.code)},this._onKeyUp=s=>{this.keys.delete(s.code)},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}setTouchControl(t,e){t in this.touchState&&(this.touchState[t]=!!e)}getDrivingInput(t=1/60){const e=this.keys.has("KeyW")||this.keys.has("ArrowUp")||this.touchState.gas?1:0,n=this.keys.has("KeyS")||this.keys.has("ArrowDown")||this.touchState.brake?1:0;let s=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft")||this.touchState.left)&&(s+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight")||this.touchState.right)&&(s-=1),s=Math.max(-1,Math.min(1,s));const r=Math.abs(s)>.01&&Math.sign(s)===Math.sign(this.smoothedSteer||s)&&Math.abs(s)>=Math.abs(this.smoothedSteer)?7.2:12.5,a=1-Math.exp(-r*Math.max(.001,t));this.smoothedSteer+=(s-this.smoothedSteer)*a,Math.abs(this.smoothedSteer)<.008&&s===0&&(this.smoothedSteer=0);const l=this.keys.has("Space")||this.touchState.drift;return{throttle:e,brake:n,steer:Math.max(-1,Math.min(1,this.smoothedSteer)),handbrake:l}}clear(){this.keys.clear(),this.smoothedSteer=0,this.touchState={left:!1,right:!1,gas:!1,brake:!1,drift:!1}}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp)}}class vx{constructor({camera:t,distanceScale:e=1}){this.camera=t,this.distanceScale=e,this.modes=["chase","far","cockpit"],this.modeIdx=0,this._currentPos=new O(0,4,8),this._currentLook=new O(0,1,0),this._desiredPos=new O,this._desiredLook=new O,this.initialized=!1,this.shake=0,this._bank=0}cycleMode(){return this.modeIdx=(this.modeIdx+1)%this.modes.length,this.getModeLabel()}getMode(){return this.modes[this.modeIdx]}getModeLabel(){const t=this.getMode();return t==="far"?"Wide Chase":t==="cockpit"?"Hood / Cockpit":"Chase Cam"}addShake(t){this.shake=Math.min(1.8,Math.max(this.shake,t))}resetToPhysics(t){this.initialized=!1,this.shake=0,this.update(.016,t)}update(t,e){const n=this.getMode(),s=-Math.sin(e.yaw),o=-Math.cos(e.yaw),r=Math.cos(e.yaw),a=-Math.sin(e.yaw),l=Math.min(1,Math.abs(e.speed)/Math.max(1,e.topSpeed)),c=e.isFlipping?0:-e.steerAngle*.35-e.yawRate*.08;if(this._bank+=(c-this._bank)*Math.min(1,6*t),n==="cockpit"){this._desiredPos.set(e.x+s*.25,e.y+e.spec.blueprint.roofHeight+.08,e.z+o*.25),this._desiredLook.set(e.x+s*22,e.y+1,e.z+o*22),this.camera.fov=72+l*10,this.camera.updateProjectionMatrix(),this.camera.position.copy(this._desiredPos),this.shake>.01&&(this.camera.position.x+=(Math.random()-.5)*this.shake*.35,this.camera.position.y+=(Math.random()-.5)*this.shake*.25),this.camera.lookAt(this._desiredLook),this.shake=Math.max(0,this.shake-t*2.8);return}const h=e.isFlipping?2.8:0,d=(n==="far"?11.2:7.8)*this.distanceScale+l*1.4,u=(n==="far"?4.5:3.15)*this.distanceScale+h;if(this._desiredPos.set(e.x-s*d+r*this._bank*1.8,e.y+u,e.z-o*d+a*this._bank*1.8),this._desiredLook.set(e.x+s*9,e.y+1.35+(e.isFlipping?1.2:0),e.z+o*9),!this.initialized)this._currentPos.copy(this._desiredPos),this._currentLook.copy(this._desiredLook),this.initialized=!0;else{const m=Math.min(1,(e.isFlipping?5.5:8.2)*t),v=Math.min(1,12*t);this._currentPos.lerp(this._desiredPos,m),this._currentLook.lerp(this._desiredLook,v)}const f=62+l*14+(e.isFlipping?6:0);Math.abs(this.camera.fov-f)>.1&&(this.camera.fov+=(f-this.camera.fov)*Math.min(1,6*t),this.camera.updateProjectionMatrix()),this.camera.position.copy(this._currentPos),this.shake>.01?(this.camera.position.x+=(Math.random()-.5)*this.shake*.55,this.camera.position.y+=(Math.random()-.5)*this.shake*.35,this.camera.position.z+=(Math.random()-.5)*this.shake*.55,this.shake=Math.max(0,this.shake-t*2.6)):this.shake=0,this.camera.lookAt(this._currentLook)}}const nd={sports:{id:"sports",label:"Sports",description:"Agile, responsive coupes built for balanced speed and crisp cornering."},supercar:{id:"supercar",label:"Supercar",description:"Low-slung aerodynamic speed machines engineered for thrilling top velocity."},offroad:{id:"offroad",label:"Off-Road",description:"High-clearance rally beasts with deep suspension and all-terrain grip."},electric:{id:"electric",label:"Electric",description:"Instant-torque futuristic racers with rapid launch and smooth handling."}},Ur=[{id:"falcon-gt",name:"Falcon GT",vehicleClass:"sports",tagline:"Balanced twin-turbo coupe built for crisp corners.",description:"Agile, dependable, and sharp through chicane turns with balanced grip and speed.",defaultColor:"#ef4444",recommendedEnvironments:["neon-city","alpine-mountain","crystal-lake"],stats:{maxSpeed:7,acceleration:7,steering:8,braking:8,grip:8,drift:7,weight:6},blueprint:{length:4.35,width:1.92,height:1.24,clearance:.2,wheelRadius:.36,wheelWidth:.25,noseSlope:.38,cabinStart:-.1,cabinEnd:1.05,roofHeight:1.22,hoodLength:1.35,rearDeck:.72,spoilerDefault:"sport",exhaustType:"dual",headlightStyle:"twin-blade",roofFeature:"none",archFlare:.06}},{id:"thunder-x",name:"Thunder X",vehicleClass:"sports",tagline:"Muscular street racer with roaring straight-line punch.",description:"Wide-shouldered sports coupe tuned for long city straights and dramatic drifts.",defaultColor:"#f97316",recommendedEnvironments:["neon-city"],stats:{maxSpeed:8,acceleration:7,steering:7,braking:7,grip:7,drift:8,weight:7},blueprint:{length:4.5,width:2.02,height:1.28,clearance:.21,wheelRadius:.38,wheelWidth:.28,noseSlope:.24,cabinStart:.05,cabinEnd:1.12,roofHeight:1.27,hoodLength:1.5,rearDeck:.85,spoilerDefault:"ducktail",exhaustType:"quad",headlightStyle:"quad-halo",roofFeature:"hood-scoop",archFlare:.1}},{id:"velocity-r",name:"Velocity R",vehicleClass:"sports",tagline:"Featherweight coastal roadster with playful handling.",description:"Nimble open-air sports machine that dances effortlessly through island sweepers.",defaultColor:"#06b6d4",recommendedEnvironments:["tropical-island","crystal-lake"],stats:{maxSpeed:7,acceleration:8,steering:9,braking:8,grip:8,drift:8,weight:4},blueprint:{length:4.12,width:1.88,height:1.12,clearance:.19,wheelRadius:.35,wheelWidth:.24,noseSlope:.42,cabinStart:-.05,cabinEnd:.88,roofHeight:1.08,hoodLength:1.28,rearDeck:.78,spoilerDefault:"stock",exhaustType:"center-twin",headlightStyle:"swept-oval",roofFeature:"roadster-bars",archFlare:.05}},{id:"aero-sprint",name:"Aero Sprint",vehicleClass:"sports",tagline:"Streamlined wind-tunnel flyer with high cornering poise.",description:"Sleek sculpted bodywork gives smooth stability across bridges and waterfront bends.",defaultColor:"#3b82f6",recommendedEnvironments:["crystal-lake","tropical-island"],stats:{maxSpeed:8,acceleration:7,steering:8,braking:8,grip:9,drift:6,weight:5},blueprint:{length:4.4,width:1.94,height:1.19,clearance:.18,wheelRadius:.36,wheelWidth:.25,noseSlope:.48,cabinStart:-.22,cabinEnd:.96,roofHeight:1.18,hoodLength:1.38,rearDeck:.8,spoilerDefault:"sport",exhaustType:"dual",headlightStyle:"prism",roofFeature:"fin",archFlare:.07}},{id:"phantom-v12",name:"Phantom V12",vehicleClass:"supercar",tagline:"Mid-engine flagship built to shatter speed records.",description:"Low-slung wedge silhouette with massive rear wing and thrilling top-end velocity.",defaultColor:"#8b5cf6",recommendedEnvironments:["golden-desert","neon-city"],stats:{maxSpeed:10,acceleration:9,steering:7,braking:8,grip:7,drift:7,weight:6},blueprint:{length:4.58,width:2.08,height:1.09,clearance:.15,wheelRadius:.37,wheelWidth:.3,noseSlope:.62,cabinStart:-.42,cabinEnd:.65,roofHeight:1.08,hoodLength:1.25,rearDeck:1.28,spoilerDefault:"gt-wing",exhaustType:"quad-high",headlightStyle:"razor",roofFeature:"intake-scoop",archFlare:.11}},{id:"storm-racer",name:"Storm Racer",vehicleClass:"supercar",tagline:"All-weather hyper-coupe with tenacious road bite.",description:"Active aero fins and balanced all-wheel traction keep you planted on mountain & snow tracks.",defaultColor:"#14b8a6",recommendedEnvironments:["alpine-mountain","crystal-lake","snow-valley"],stats:{maxSpeed:9,acceleration:8,steering:8,braking:9,grip:9,drift:7,weight:6},blueprint:{length:4.46,width:2.04,height:1.15,clearance:.18,wheelRadius:.37,wheelWidth:.28,noseSlope:.52,cabinStart:-.3,cabinEnd:.8,roofHeight:1.14,hoodLength:1.28,rearDeck:1.05,spoilerDefault:"gt-wing",exhaustType:"dual",headlightStyle:"twin-blade",roofFeature:"fin",archFlare:.09}},{id:"lightning-zx",name:"Lightning ZX",vehicleClass:"supercar",tagline:"Razor-sharp track weapon with blistering launch.",description:"Twin-fin splitter and ultra-responsive steering make fast overtakes effortless.",defaultColor:"#eab308",recommendedEnvironments:["neon-city","tropical-island"],stats:{maxSpeed:9,acceleration:10,steering:8,braking:8,grip:8,drift:8,weight:5},blueprint:{length:4.42,width:2.02,height:1.11,clearance:.15,wheelRadius:.36,wheelWidth:.29,noseSlope:.58,cabinStart:-.35,cabinEnd:.7,roofHeight:1.1,hoodLength:1.32,rearDeck:1.12,spoilerDefault:"gt-wing",exhaustType:"center-hex",headlightStyle:"chevron",roofFeature:"intake-scoop",archFlare:.1}},{id:"eclipse-gt",name:"Eclipse GT",vehicleClass:"supercar",tagline:"Sculpted endurance racer with smooth high-speed drift.",description:"Long-tail aero silhouette engineered for sweeping bends and steady high-speed control.",defaultColor:"#ec4899",recommendedEnvironments:["neon-city","golden-desert"],stats:{maxSpeed:9,acceleration:8,steering:8,braking:9,grip:8,drift:9,weight:6},blueprint:{length:4.66,width:2.04,height:1.13,clearance:.16,wheelRadius:.37,wheelWidth:.29,noseSlope:.54,cabinStart:-.32,cabinEnd:.72,roofHeight:1.12,hoodLength:1.36,rearDeck:1.24,spoilerDefault:"sport",exhaustType:"quad",headlightStyle:"swept-oval",roofFeature:"fin",archFlare:.08}},{id:"mountain-beast",name:"Mountain Beast",vehicleClass:"offroad",tagline:"Rugged all-terrain climber that laughs at snow and gravel.",description:"Tall suspension, reinforced arches, and knobby tires deliver unmatched off-road grip.",defaultColor:"#16a34a",recommendedEnvironments:["alpine-mountain","golden-desert","snow-valley"],stats:{maxSpeed:7,acceleration:7,steering:7,braking:8,grip:10,drift:6,weight:9},blueprint:{length:4.52,width:2.12,height:1.62,clearance:.38,wheelRadius:.46,wheelWidth:.34,noseSlope:.16,cabinStart:-.15,cabinEnd:1.32,roofHeight:1.6,hoodLength:1.15,rearDeck:.72,spoilerDefault:"stock",exhaustType:"dual",headlightStyle:"round-rally",roofFeature:"light-bar",archFlare:.15}},{id:"desert-runner",name:"Desert Runner",vehicleClass:"offroad",tagline:"Dune-storming rally buggy with playful slide control.",description:"Built with a wide stance and roof light bar to power smoothly across sand and snow.",defaultColor:"#f59e0b",recommendedEnvironments:["golden-desert","snow-valley"],stats:{maxSpeed:8,acceleration:8,steering:8,braking:7,grip:9,drift:9,weight:8},blueprint:{length:4.32,width:2.1,height:1.5,clearance:.35,wheelRadius:.44,wheelWidth:.33,noseSlope:.32,cabinStart:-.1,cabinEnd:1.05,roofHeight:1.48,hoodLength:1.2,rearDeck:.85,spoilerDefault:"sport",exhaustType:"dual-high",headlightStyle:"round-rally",roofFeature:"spare-rack",archFlare:.14}},{id:"electro-pulse",name:"Electro Pulse",vehicleClass:"electric",tagline:"Instant-torque future racer with whisper-smooth glide.",description:"Dual-motor instant launch and low battery center of gravity hug every corner.",defaultColor:"#0ea5e9",recommendedEnvironments:["neon-city","crystal-lake","tropical-island"],stats:{maxSpeed:8,acceleration:10,steering:9,braking:9,grip:9,drift:7,weight:6},blueprint:{length:4.36,width:1.96,height:1.18,clearance:.18,wheelRadius:.36,wheelWidth:.25,noseSlope:.5,cabinStart:-.3,cabinEnd:.95,roofHeight:1.18,hoodLength:1.15,rearDeck:.88,spoilerDefault:"ducktail",exhaustType:"ev-diffuser",headlightStyle:"light-strip",roofFeature:"glass-canopy",archFlare:.06}},{id:"neon-bolt",name:"Neon Bolt",vehicleClass:"electric",tagline:"Futuristic hyper-EV with glowing aero trim and rapid boost.",description:"Sleek canopy design combining instant electric surge with effortless drift recovery.",defaultColor:"#22c55e",recommendedEnvironments:["neon-city","crystal-lake"],stats:{maxSpeed:9,acceleration:10,steering:8,braking:9,grip:8,drift:8,weight:5},blueprint:{length:4.48,width:2,height:1.13,clearance:.16,wheelRadius:.37,wheelWidth:.27,noseSlope:.56,cabinStart:-.38,cabinEnd:.82,roofHeight:1.12,hoodLength:1.24,rearDeck:1.02,spoilerDefault:"sport",exhaustType:"ev-diffuser",headlightStyle:"chevron",roofFeature:"glass-canopy",archFlare:.08}}],yx=new Map(Ur.map(i=>[i.id,i]));function rn(i){return yx.get(i)||Ur[0]}const xx=[{id:"red",name:"Velocity Red",hex:"#ef4444",rewardId:null},{id:"sky",name:"Sky Surge",hex:"#0ea5e9",rewardId:null},{id:"amber",name:"Solar Amber",hex:"#f59e0b",rewardId:null},{id:"green",name:"Emerald Volt",hex:"#22c55e",rewardId:null},{id:"violet",name:"Royal Violet",hex:"#8b5cf6",rewardId:null},{id:"coral",name:"Sunset Coral",hex:"#f97316",rewardId:null},{id:"pearl",name:"Arctic Pearl",hex:"#f8fafc",rewardId:null},{id:"slate",name:"Midnight Slate",hex:"#1e293b",rewardId:null},{id:"magenta",name:"Magenta Flash",hex:"#ec4899",rewardId:null},{id:"gold",name:"Solar Gold",hex:"#eab308",rewardId:"paint-gold"},{id:"aurora",name:"Aurora Teal",hex:"#14b8a6",rewardId:"paint-aurora"}],bx=[{id:"metallic",label:"Metallic"},{id:"gloss",label:"Gloss"},{id:"pearl",label:"Pearl"},{id:"matte",label:"Matte"}],_x=[{id:"none",label:"None"},{id:"twin",label:"Twin Racing"},{id:"center",label:"Center Bold"},{id:"side-flash",label:"Side Flash"},{id:"chevron",label:"Aero Chevron"}],wx=[{id:"5-spoke",label:"5-Spoke Alloy",rewardId:null},{id:"turbine",label:"Turbine Blades",rewardId:null},{id:"mesh",label:"Sport Mesh",rewardId:null},{id:"rally",label:"Rally Star",rewardId:null},{id:"aero-disc",label:"Aero Disc",rewardId:"rim-aero"}],Mx=[{id:"silver",name:"Silver",hex:"#cbd5e1"},{id:"graphite",name:"Graphite",hex:"#334155"},{id:"gold",name:"Champagne Gold",hex:"#eab308"},{id:"white",name:"Rally White",hex:"#f8fafc"},{id:"cyan",name:"Electric Cyan",hex:"#38bdf8"}],Sx=[{id:"none",label:"Clean Hood",rewardId:null},{id:"bolt",label:"Lightning Bolt",rewardId:null},{id:"wave",label:"Turbo Wave",rewardId:null},{id:"peak",label:"Alpine Peak",rewardId:null},{id:"star",label:"Champion Star",rewardId:"decal-star"},{id:"crest",label:"Velocity Crest",rewardId:"decal-crest"}],Ex=[{id:"stock",label:"Factory Trim",rewardId:null},{id:"sport",label:"Sport Wing",rewardId:null},{id:"ducktail",label:"Ducktail Lip",rewardId:null},{id:"gt-wing",label:"Aero GT Wing",rewardId:"spoiler-gt"}];function Tx(i){const t=rn(i);return{paint_color:t.defaultColor,finish:"metallic",stripe_style:"twin",stripe_color:"#ffffff",rim_style:t.vehicleClass==="offroad"?"rally":"5-spoke",rim_color:"#cbd5e1",decal:"none",spoiler:t.blueprint.spoilerDefault||"sport"}}function Ls(i,t){return{...Tx(i),...t||{}}}function mr(i,t=[]){return i?t.includes(i):!0}function Ax(i){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=i.paint_color||"#ef4444",s=i.stripe_color||"#ffffff",o=i.stripe_style||"none",r=i.decal||"none";if(e.fillStyle=n,e.fillRect(0,0,512,512),i.finish==="pearl"||i.finish==="metallic"){const l=e.createLinearGradient(0,0,512,512);l.addColorStop(0,"rgba(255,255,255,0.12)"),l.addColorStop(.5,"rgba(255,255,255,0.0)"),l.addColorStop(1,"rgba(0,0,0,0.14)"),e.fillStyle=l,e.fillRect(0,0,512,512)}if(e.strokeStyle="rgba(0, 0, 0, 0.14)",e.lineWidth=2,e.strokeRect(72,110,368,250),e.fillStyle=s,o==="twin"?(e.fillRect(216,0,26,512),e.fillRect(270,0,26,512)):o==="center"?(e.fillRect(218,0,76,512),e.fillStyle="rgba(15,23,42,0.35)",e.fillRect(210,0,8,512),e.fillRect(294,0,8,512)):o==="chevron"?(e.beginPath(),e.moveTo(155,130),e.lineTo(256,42),e.lineTo(357,130),e.lineTo(357,172),e.lineTo(256,86),e.lineTo(155,172),e.closePath(),e.fill()):o==="side-flash"&&(e.fillRect(48,0,30,512),e.fillRect(434,0,30,512)),r!=="none"){if(e.save(),e.translate(256,155),e.fillStyle=s,e.strokeStyle="rgba(15,23,42,0.55)",e.lineWidth=4,r==="bolt")e.beginPath(),e.moveTo(8,-42),e.lineTo(-22,6),e.lineTo(2,6),e.lineTo(-10,44),e.lineTo(24,-4),e.lineTo(0,-4),e.closePath(),e.fill(),e.stroke();else if(r==="star"){e.beginPath();for(let l=0;l<10;l++){const c=l%2===0?38:16,h=l*Math.PI/5-Math.PI/2;l===0?e.moveTo(Math.cos(h)*c,Math.sin(h)*c):e.lineTo(Math.cos(h)*c,Math.sin(h)*c)}e.closePath(),e.fill(),e.stroke()}else r==="crest"?(e.beginPath(),e.moveTo(0,-40),e.lineTo(32,-20),e.lineTo(24,24),e.lineTo(0,42),e.lineTo(-24,24),e.lineTo(-32,-20),e.closePath(),e.fill(),e.stroke()):r==="wave"?(e.beginPath(),e.arc(-18,0,22,Math.PI,0),e.arc(18,0,22,0,Math.PI),e.strokeStyle=s,e.lineWidth=10,e.stroke()):r==="peak"&&(e.beginPath(),e.moveTo(-40,26),e.lineTo(-10,-28),e.lineTo(8,2),e.lineTo(22,-18),e.lineTo(44,26),e.closePath(),e.fill(),e.stroke());e.restore()}const a=new Xe(t);return a.colorSpace=me,a.anisotropy=4,a.needsUpdate=!0,a}function Cx(){const i=document.createElement("canvas");i.width=64,i.height=128;const t=i.getContext("2d");t.fillStyle="#16181d",t.fillRect(0,0,64,128),t.fillStyle="#0b0c0f";for(let n=0;n<128;n+=16)t.fillRect(8,n,16,7),t.fillRect(40,n+6,16,7),t.fillRect(28,n,6,12);const e=new Xe(i);return e.wrapS=ze,e.wrapT=ze,e.repeat.set(1,6),e}function Rx(i){const t=Ax(i),e=Cx(),n=i.finish||"metallic",s=n==="metallic"?.68:n==="pearl"?.45:n==="gloss"?.18:.08,o=n==="gloss"?.18:n==="pearl"?.24:n==="metallic"?.26:.72,r=n==="matte"?0:1,a=n==="gloss"?.05:.09,l=new yn({map:t,metalness:s,roughness:o,clearcoat:r,clearcoatRoughness:a,envMapIntensity:1.35}),c=new yn({color:new kt(i.paint_color||"#ef4444"),metalness:s,roughness:o,clearcoat:r,clearcoatRoughness:a,envMapIntensity:1.35}),h=new yn({color:new kt(i.stripe_color||"#ffffff"),metalness:.35,roughness:.24,clearcoat:.8}),d=new bt({color:1448998,metalness:.35,roughness:.52}),u=new bt({color:724759,metalness:.65,roughness:.45}),f=new yn({color:858922,metalness:.15,roughness:.06,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,envMapIntensity:1.8,transparent:!0,opacity:.88}),m=new bt({color:new kt(i.rim_color||"#cbd5e1"),metalness:.9,roughness:.18,envMapIntensity:1.4}),v=new bt({map:e,color:2106412,metalness:.05,roughness:.88}),g=new bt({color:9741240,metalness:.85,roughness:.32}),p=new bt({color:15680580,metalness:.4,roughness:.35}),y=new bt({color:16777215,emissive:16710083,emissiveIntensity:1.8,roughness:.08}),b=new bt({color:14427686,emissive:16722474,emissiveIntensity:1.25,roughness:.15}),x=new bt({color:15857145,metalness:.95,roughness:.12,envMapIntensity:1.5});return{liveryTex:t,tireTex:e,paintMat:l,baseSolidMat:c,accentMat:h,trimMat:d,grilleMat:u,glassMat:f,rimMat:m,tireMat:v,brakeDiscMat:g,caliperMat:p,headlightMat:y,taillightMat:b,chromeMat:x,dispose(){t.dispose(),e.dispose(),l.dispose(),c.dispose(),h.dispose(),d.dispose(),u.dispose(),f.dispose(),m.dispose(),v.dispose(),g.dispose(),p.dispose(),y.dispose(),b.dispose(),x.dispose()}}}function Oi(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Bl(i,t,e,n,s,{capEnds:o=!0}={}){const r=[],a=[],l=[],c=t(i[0]).length;for(let u=0;u<i.length;u++){const f=i[u],m=t(f);for(let v=0;v<c;v++){const g=m[v];r.push(g[0],g[1],g[2]);const p=Math.max(0,Math.min(1,(g[0]+n)/(n*2))),y=Math.max(0,Math.min(1,1-(g[2]+e)/(e*2)));a.push(p,y)}}for(let u=0;u<i.length-1;u++){const f=u*c,m=(u+1)*c;for(let v=0;v<c;v++){const g=(v+1)%c,p=f+v,y=f+g,b=m+g,x=m+v;l.push(p,y,x),l.push(y,b,x)}}if(o){const u=t(i[0]);let f=0,m=0,v=0;for(const M of u)f+=M[0],m+=M[1],v+=M[2];const g=r.length/3;r.push(f/c,m/c,v/c-.04),a.push(.5,1);for(let M=0;M<c;M++){const A=(M+1)%c;l.push(g,A,M)}const p=(i.length-1)*c,y=t(i[i.length-1]);let b=0,x=0,E=0;for(const M of y)b+=M[0],x+=M[1],E+=M[2];const S=r.length/3;r.push(b/c,x/c,E/c+.03),a.push(.5,0);for(let M=0;M<c;M++){const A=(M+1)%c;l.push(S,p+M,p+A)}}const h=new _e;h.setAttribute("position",new Xt(r,3)),h.setAttribute("uv",new Xt(a,2)),h.setIndex(l),h.computeVertexNormals();const d=new Z(h,s);return d.castShadow=!0,d.receiveShadow=!0,d}function Lx(i,t){const e=i.blueprint,n=e.length/2,s=e.width/2,o=e.clearance,r=o+(i.vehicleClass==="offroad"?.56:.44),a=o+(i.vehicleClass==="offroad"?.44:.22+(1-e.noseSlope)*.16),l=-n+.78,c=n-.78,h=20,d=[];for(let u=0;u<=h;u++){const f=u/h,m=-n+f*e.length,v=.74+.26*Oi(0,.16,f),g=.86+.14*(1-Oi(.84,1,f)),p=Math.exp(-((m-l)**2)/.28)*(.04+e.archFlare*.4),y=Math.exp(-((m-c)**2)/.34)*(.06+e.archFlare*.55),b=i.vehicleClass==="supercar"?-Math.exp(-((m-.05)**2)/.45)*.055:0,x=s*Math.min(1.09,v*g+p+y+b),E=(Math.exp(-((m-l)**2)/.15)+Math.exp(-((m-c)**2)/.15))*.16,S=Oi(0,.32,f),M=Oi(.55,.96,f)*.06,A=a+(r-a)*S+M,_=(1-Oi(0,.08,f))*.04,w=Oi(.84,1,f)*.08,C=o+_+w,H=i.vehicleClass==="offroad"?.05:.085*Oi(.02,.25,f);d.push({z:m,w:x,wellTuck:E,botY:C,beltY:A,crown:H})}return Bl(d,u=>[[u.w*(.82-u.wellTuck),u.botY,u.z],[u.w*(.94-u.wellTuck*.9),u.botY+.1,u.z],[u.w*(.99-u.wellTuck*.5),u.botY+(u.beltY-u.botY)*.56,u.z],[u.w*.93,u.beltY-.03,u.z],[u.w*.72,u.beltY+u.crown*.65,u.z],[0,u.beltY+u.crown,u.z],[-u.w*.72,u.beltY+u.crown*.65,u.z],[-u.w*.93,u.beltY-.03,u.z],[-u.w*(.99-u.wellTuck*.5),u.botY+(u.beltY-u.botY)*.56,u.z],[-u.w*(.94-u.wellTuck*.9),u.botY+.1,u.z],[-u.w*(.82-u.wellTuck),u.botY,u.z]],n,s,t,{capEnds:!0})}function Px(i,t){const e=new ne,n=i.blueprint,s=n.length/2,o=n.width/2,a=n.clearance+(i.vehicleClass==="offroad"?.56:.44),l=n.cabinStart-.34,c=n.cabinStart+.28,h=n.cabinEnd-.38,d=n.cabinEnd+.12,u=o*.84,f=o*(i.vehicleClass==="offroad"?.74:.66),m=n.roofHeight,v=a+.02,g=[{z:l,w:u*.94,y:v,roofOffset:0},{z:c,w:f,y:m-.015,roofOffset:.03},{z:(c+h)*.5,w:f*.99,y:m,roofOffset:.04},{z:h,w:f*.95,y:m-.02,roofOffset:.03},{z:d,w:u*.88,y:v+.02,roofOffset:0}],p=Bl(g,b=>[[b.w,v-.03,b.z],[b.w*.96,b.y-.04,b.z],[b.w*.55,b.y+b.roofOffset,b.z],[0,b.y+b.roofOffset*1.2,b.z],[-b.w*.55,b.y+b.roofOffset,b.z],[-b.w*.96,b.y-.04,b.z],[-b.w,v-.03,b.z]],s,o,t.glassMat,{capEnds:!0});if(e.add(p),n.roofFeature!=="roadster-bars"&&n.roofFeature!=="glass-canopy"){const b=[{z:c-.02,w:f*.98,y:m-.01},{z:(c+h)*.5,w:f*.97,y:m+.015},{z:h+.02,w:f*.94,y:m-.01}],x=Bl(b,E=>[[E.w,E.y-.03,E.z],[E.w*.6,E.y+.035,E.z],[0,E.y+.05,E.z],[-E.w*.6,E.y+.035,E.z],[-E.w,E.y-.03,E.z]],s,o,t.paintMat,{capEnds:!0});e.add(x)}const y=new O(0,0,1);for(const b of[-1,1]){const x=new O(b*u*.94,v,l),E=new O(b*f*.96,m-.02,c),S=new O().subVectors(E,x),M=new Z(new Lt(.045,.045,S.length()),t.trimMat);M.position.addVectors(x,E).multiplyScalar(.5),M.quaternion.setFromUnitVectors(y,S.normalize()),e.add(M);const A=new O(b*u*.88,v+.01,d),_=new O(b*f*.94,m-.02,h),w=new O().subVectors(_,A),C=new Z(new Lt(.05,.05,w.length()),t.trimMat);C.position.addVectors(A,_).multiplyScalar(.5),C.quaternion.setFromUnitVectors(y,w.normalize()),e.add(C)}return e}function kx(i,t,e,n){const s=new ne,o=i*.62,r=t*.5,a=[new xt(o,-r*.88),new xt(i*.84,-r),new xt(i*.97,-r*.92),new xt(i,-r*.68),new xt(i,r*.68),new xt(i*.97,r*.92),new xt(i*.84,r),new xt(o,r*.88)],l=new qr(a,28);l.rotateZ(Math.PI/2);const c=new Z(l,n.tireMat);c.castShadow=!0,s.add(c);const h=new Me(o,o,t*.88,22,1,!0);h.rotateZ(Math.PI/2),s.add(new Z(h,n.trimMat));const d=new Me(o*.78,o*.78,.04,20);d.rotateZ(Math.PI/2),s.add(new Z(d,n.brakeDiscMat));const u=new Lt(.08,o*.52,o*.34),f=new Z(u,n.caliperMat);f.position.set(0,o*.32,o*.38),s.add(f);for(const m of[-1,1]){const v=m*(r*.82),g=new Nn(o*.96,.022,8,24);g.rotateY(Math.PI/2);const p=new Z(g,n.rimMat);p.position.x=v,s.add(p);const y=new Me(o*.28,o*.32,.045,14);y.rotateZ(Math.PI/2);const b=new Z(y,n.rimMat);if(b.position.x=v,s.add(b),e==="aero-disc"){const x=new Me(o*.93,o*.93,.02,22);x.rotateZ(Math.PI/2);const E=new Z(x,n.rimMat);E.position.x=v,s.add(E)}else{const x=e==="mesh"?10:e==="turbine"?7:e==="rally"?6:5,E=new Lt(.025,o*.94,e==="rally"?.065:.036);for(let S=0;S<x;S++){const M=new Z(E,n.rimMat),A=S/x*Math.PI*2;M.position.set(v,Math.cos(A)*o*.48,Math.sin(A)*o*.48),M.rotation.x=-A+(e==="turbine"?.28:0),s.add(M)}}}return s}function Ix(i,t,e){if(!i||i==="stock")return null;const n=new ne,s=t.length/2-.24,o=t.clearance+(t.roofHeight-t.clearance)*.56;if(i==="ducktail"){const r=new Z(new Lt(t.width*.74,.13,.2),e.baseSolidMat);r.position.set(0,o+.06,s+.08),r.rotation.x=-.35,n.add(r)}else if(i==="sport"){const r=new Lt(.055,.2,.18);for(const l of[-.42,.42]){const c=new Z(r,e.trimMat);c.position.set(l,o+.1,s),n.add(c)}const a=new Z(new Lt(t.width*.84,.048,.26),e.baseSolidMat);a.position.set(0,o+.21,s+.04),a.rotation.x=.08,n.add(a)}else if(i==="gt-wing"){const r=new Lt(.05,.32,.22);for(const c of[-.48,.48]){const h=new Z(r,e.trimMat);h.position.set(c,o+.16,s),h.rotation.x=.15,n.add(h)}const a=new Z(new Lt(t.width*.96,.05,.32),e.trimMat);a.position.set(0,o+.33,s+.06),a.rotation.x=.12,n.add(a);const l=new Lt(.035,.2,.38);for(const c of[-t.width*.48,t.width*.48]){const h=new Z(l,e.accentMat);h.position.set(c,o+.32,s+.06),n.add(h)}}return n}function Dx(i,t=null){const e=rn(i),n=Ls(e.id,t),s=Rx(n),o=e.blueprint,r=o.length/2,a=o.width/2,l=o.clearance+(e.vehicleClass==="offroad"?.56:.44),c=new ne,h=new ne;c.add(h),h.add(Lx(e,s.paintMat)),h.add(Px(e,s));const d=new Z(new Lt(o.width*.88,.055,.32),s.trimMat);d.position.set(0,o.clearance+.025,-r+.06),h.add(d);const u=new Lt(.08,.075,o.length*.48);for(const N of[-a*.92,a*.92]){const B=new Z(u,s.trimMat);B.position.set(N,o.clearance+.04,0),h.add(B)}const f=new Z(new Lt(o.width*.54,.14,.08),s.grilleMat);f.position.set(0,o.clearance+.15,-r-.02),h.add(f);const m=new Z(new Lt(o.width*.72,.14,.18),s.trimMat);m.position.set(0,o.clearance+.12,r-.04),h.add(m);const v=new Lt(.03,.12,.16);for(const N of[-.28,-.1,.1,.28]){const B=new Z(v,s.trimMat);B.position.set(N,o.clearance+.1,r+.01),h.add(B)}const g=new Lt(.16,.04,.06),p=new sn(.075,10,8);p.scale(1.1,.75,1.35);for(const N of[-1,1]){const B=new Z(g,s.trimMat);B.position.set(N*(a*.86),l+.04,o.cabinStart-.1),B.rotation.z=N*.25;const G=new Z(p,s.baseSolidMat);G.position.set(N*(a*.97),l+.07,o.cabinStart-.08),h.add(B,G)}const y=o.clearance+(e.vehicleClass==="offroad"?.39:.24),b=-r+.04;if(o.headlightStyle==="light-strip"){const N=new Z(new Lt(o.width*.76,.045,.08),s.headlightMat);N.position.set(0,y,b),h.add(N)}else{const N=new Lt(.32,.1,.12),B=new Lt(.28,.03,.13),G=new sn(.042,10,8);for(const $ of[-a*.56,a*.56]){const J=new Z(N,s.grilleMat);J.position.set($,y,b),J.rotation.y=$<0?.22:-.22;const I=new Z(B,s.headlightMat);I.position.set($,y-.025,b-.01),I.rotation.y=$<0?.22:-.22;const V=new Z(G,s.headlightMat);V.position.set($,y+.01,b-.02),h.add(J,I,V)}}const x=o.clearance+(e.vehicleClass==="offroad"?.44:.34),E=r+.01,S=new Z(new Lt(o.width*.76,.11,.06),s.grilleMat);S.position.set(0,x,E-.01),h.add(S);const M=new Lt(.36,.055,.06);for(const N of[-a*.52,a*.52]){const B=new Z(M,s.taillightMat);B.position.set(N,x,E+.005),h.add(B)}const A=new Z(new Lt(o.width*.58,.022,.055),s.taillightMat);A.position.set(0,x,E+.004),h.add(A);const _=(o.cabinStart+o.cabinEnd)/2;if(o.roofFeature==="light-bar"){const N=new Z(new Lt(o.width*.66,.06,.12),s.trimMat);N.position.set(0,o.roofHeight+.05,o.cabinStart+.26),h.add(N);for(let B=-1.5;B<=1.5;B+=1){const G=new Z(new Lt(.12,.075,.07),s.headlightMat);G.position.set(B*.26,o.roofHeight+.07,o.cabinStart+.2),h.add(G)}}else if(o.roofFeature==="intake-scoop"||o.roofFeature==="hood-scoop"){const N=new Z(new Lt(.42,.09,.52),s.trimMat),B=o.roofFeature==="intake-scoop"?_+.1:-r*.44,G=o.roofFeature==="intake-scoop"?o.roofHeight+.05:l+.04;N.position.set(0,G,B),h.add(N)}else if(o.roofFeature==="fin"){const N=new Z(new Lt(.05,.14,.55),s.accentMat);N.position.set(0,o.roofHeight+.06,o.cabinEnd-.18),h.add(N)}else if(o.roofFeature==="spare-rack"){const N=new Z(new Lt(o.width*.64,.06,.68),s.trimMat);N.position.set(0,o.roofHeight+.05,_+.05),h.add(N)}else if(o.roofFeature==="roadster-bars"){const N=new Nn(.15,.032,8,14,Math.PI);for(const B of[-.32,.32]){const G=new Z(N,s.chromeMat);G.position.set(B,o.roofHeight-.05,o.cabinEnd-.14),h.add(G)}}const w=Ix(n.spoiler,o,s);if(w&&h.add(w),o.exhaustType==="ev-diffuser"){const N=new Z(new Lt(o.width*.54,.045,.08),s.accentMat);N.position.set(0,o.clearance+.09,r+.02),h.add(N)}else{const N=new Me(.052,.052,.16,12,1,!0);N.rotateX(Math.PI/2);const B=o.exhaustType==="quad"||o.exhaustType==="quad-high"?[-.48,-.34,.34,.48]:o.exhaustType==="center-twin"||o.exhaustType==="center-hex"?[-.09,.09]:[-.42,.42];for(const G of B){const $=new Z(N,s.chromeMat);$.position.set(G,o.clearance+.09,r+.03),h.add($)}}const C=-r+.78,H=r-.78,D=a-o.wheelWidth*.14,k=o.wheelRadius,F=new Nn(o.wheelRadius+.055,.04+o.archFlare*.16,8,18,Math.PI);F.rotateY(Math.PI/2);const P=[],U=[],z=[{x:-D,z:C,front:!0},{x:D,z:C,front:!0},{x:-D,z:H,front:!1},{x:D,z:H,front:!1}];for(const N of z){const B=new Z(F,s.trimMat);B.position.set(N.x*1.03,k,N.z),h.add(B);const G=new ne;G.position.set(N.x,k,N.z);const $=kx(o.wheelRadius,o.wheelWidth,n.rim_style,s);G.add($),c.add(G),U.push($),N.front&&P.push(G)}return{root:c,bodyGroup:h,allWheels:U,frontWheelPivots:P,taillightMat:s.taillightMat,headlightMat:s.headlightMat,setSteeringAngle(N){for(const B of P)B.rotation.y=N},spinWheels(N){for(const B of U)B.rotation.x-=N},setSuspensionLean({pitch:N=0,roll:B=0}){h.rotation.x=N,h.rotation.z=B},setBraking(N){s.taillightMat.emissiveIntensity=N?3.2:1.15},dispose(){c.traverse(N=>{N.isMesh&&N.geometry&&N.geometry.dispose()}),s.dispose()}}}class pc{static create(t,e=null){return Dx(t,e)}}const id={showroom:{zenith:1981066,horizon:9684477,ground:988970,sunColor:16777215,accentStrip:3718648},morning:{zenith:3718648,horizon:16708551,ground:4674921,sunColor:16775149,accentStrip:16639626},afternoon:{zenith:165063,horizon:14742270,ground:4937059,sunColor:16777215,accentStrip:12248829},sunset:{zenith:3223169,horizon:16486972,ground:2565930,sunColor:16628340,accentStrip:16347926},night:{zenith:593183,horizon:1981066,ground:593174,sunColor:9684477,accentStrip:3718648}};function fu(i,t="afternoon"){const e=id[t]||id.afternoon,n=new kl(i);n.compileEquirectangularShader();const s=new Mo,o=document.createElement("canvas");o.width=64,o.height=128;const r=o.getContext("2d"),a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,"#"+new kt(e.zenith).getHexString()),a.addColorStop(.47,"#"+new kt(e.horizon).getHexString()),a.addColorStop(.52,"#"+new kt(e.ground).getHexString()),a.addColorStop(1,"#"+new kt(e.ground).getHexString()),r.fillStyle=a,r.fillRect(0,0,64,128);const l=new Xe(o);l.colorSpace=me;const c=new sn(30,24,16),h=new Te({map:l,side:Ue});s.add(new Z(c,h));const d=new pn(14,4),u=new Te({color:e.sunColor,side:en}),f=new Te({color:e.accentStrip,side:en}),m=new Z(d,u);m.position.set(0,14,-4),m.rotation.x=Math.PI/2,s.add(m);const v=new Z(d,f);v.position.set(-14,5,0),v.rotation.y=Math.PI/2,s.add(v);const g=new Z(d,u);g.position.set(14,6,4),g.rotation.y=-Math.PI/2,s.add(g);const p=n.fromScene(s,.035);return c.dispose(),h.dispose(),l.dispose(),d.dispose(),u.dispose(),f.dispose(),n.dispose(),p}function Nx(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,256,256),t.strokeStyle="rgba(56, 189, 248, 0.14)",t.lineWidth=2,t.strokeRect(1,1,254,254);const e=new Xe(i);return e.wrapS=ze,e.wrapT=ze,e.repeat.set(18,18),e.colorSpace=me,e}class Ux{constructor({engine:t,canvas:e}){this.engine=t,this.canvas=e,this.scene=t.scene,this.camera=t.camera,this.disposables=[],this.carModel=null,this.orbitYaw=Math.PI+.55,this.orbitPitch=.22,this.orbitDistance=5.8,this.autoRotate=!0,this.isDragging=!1,this.lastMouse={x:0,y:0},this._onPointerDown=n=>{n.target===this.canvas&&(this.isDragging=!0,this.autoRotate=!1,this.lastMouse={x:n.clientX,y:n.clientY})},this._onPointerMove=n=>{if(!this.isDragging)return;const s=n.clientX-this.lastMouse.x,o=n.clientY-this.lastMouse.y;this.lastMouse={x:n.clientX,y:n.clientY},this.orbitYaw-=s*.008,this.orbitPitch=Math.max(.08,Math.min(.95,this.orbitPitch+o*.006))},this._onPointerUp=()=>{this.isDragging=!1},this._onWheel=n=>{n.target===this.canvas&&(this.orbitDistance=Math.max(4,Math.min(9.5,this.orbitDistance+n.deltaY*.004)))},this._pinchDist=null,this._onTouchStart=n=>{if(n.target===this.canvas&&n.touches.length===2){const s=n.touches[0].clientX-n.touches[1].clientX,o=n.touches[0].clientY-n.touches[1].clientY;this._pinchDist=Math.hypot(s,o)}},this._onTouchMove=n=>{if(n.touches.length===2&&this._pinchDist!==null){const s=n.touches[0].clientX-n.touches[1].clientX,o=n.touches[0].clientY-n.touches[1].clientY,r=Math.hypot(s,o),a=this._pinchDist-r;this._pinchDist=r,this.orbitDistance=Math.max(4,Math.min(9.5,this.orbitDistance+a*.02))}},this._onTouchEnd=()=>{this._pinchDist=null},window.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("wheel",this._onWheel,{passive:!0}),window.addEventListener("touchstart",this._onTouchStart,{passive:!0}),window.addEventListener("touchmove",this._onTouchMove,{passive:!0}),window.addEventListener("touchend",this._onTouchEnd,{passive:!0})}mount(t,e,{autoRotate:n=!0,offsetX:s=0}={}){this.engine.clearScene(),this.autoRotate=n,this.offsetX=s,this.scene.background=new kt(726315),this.scene.fog=new wo(726315,.018),this.engine.setEnvironmentMap(fu(this.engine.renderer,"showroom"));const o=new Ao(14742270,1976635,1),r=new Dn(16777215,1.85);r.position.set(6,10,7),r.castShadow=this.engine.graphicsQuality==="high";const a=new Dn(8246268,.95);a.position.set(-7,5,-5);const l=new Dn(16708551,.85);l.position.set(0,6,-9),this.scene.add(o,r,a,l);const c=new pn(7,3.2);c.rotateX(Math.PI/2);const h=new Te({color:14742270,side:en}),d=new Z(c,h);d.position.set(0,4.8,0),this.scene.add(d);const u=new Me(3.4,3.85,.34,56),f=new bt({color:1450555,metalness:.78,roughness:.16}),m=new Z(u,f);m.position.y=-.17,m.receiveShadow=!0,this.scene.add(m);const v=new Nn(3.46,.048,10,64);v.rotateX(Math.PI/2);const g=new Te({color:3718648}),p=new Z(v,g);p.position.y=.01,this.scene.add(p);const y=Nx(),b=new Zi(42,48);b.rotateX(-Math.PI/2);const x=new bt({map:y,metalness:.55,roughness:.3}),E=new Z(b,x);E.position.y=-.34,E.receiveShadow=!0,this.scene.add(E),this.disposables.push(c,h,u,f,v,g,y,b,x),this.setCar(t,e),this.camera.fov=46,this.camera.updateProjectionMatrix(),this.engine.startLoop(S=>{this.autoRotate&&(this.orbitYaw+=S*.34);const M=Math.sin(this.orbitYaw)*Math.cos(this.orbitPitch)*this.orbitDistance,A=Math.sin(this.orbitPitch)*this.orbitDistance+.55,_=Math.cos(this.orbitYaw)*Math.cos(this.orbitPitch)*this.orbitDistance;this.camera.position.set(M+(this.offsetX||0),A,_),this.camera.lookAt(this.offsetX||0,.65,0)})}setCar(t,e){this.carModel&&(this.scene.remove(this.carModel.root),this.carModel.dispose(),this.carModel=null),this.carModel=pc.create(t,e),this.scene.add(this.carModel.root)}setOrbitView(t,e,n=5.8){this.autoRotate=!1,this.orbitYaw=t,this.orbitPitch=e,this.orbitDistance=n}dispose(){window.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("wheel",this._onWheel),window.removeEventListener("touchstart",this._onTouchStart),window.removeEventListener("touchmove",this._onTouchMove),window.removeEventListener("touchend",this._onTouchEnd),this.carModel&&(this.carModel.dispose(),this.carModel=null);for(const t of this.disposables)t.dispose();this.disposables=[]}}function zx({profile:i,garage:t,onAction:e}){const n=rn(i.selected_car_id),s=document.createElement("div");return s.className="vr-menu-screen",s.innerHTML=`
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
        <div style="font-size:1.1rem;font-weight:900;margin-top:2px;">${At(n.name)}</div>
        <div style="font-size:0.82rem;color:#7dd3fc;font-weight:700;">
          Wins: ${i.wins} • Races: ${i.races_completed}
        </div>
      </div>

      <nav class="vr-menu-nav">
        <button class="vr-btn vr-btn-primary vr-menu-btn" data-act="quick-race">🏁 Quick Race</button>
        <button class="vr-btn vr-btn-accent vr-menu-btn" data-act="championship">🏆 Velocity Cup Championship</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="garage">🚗 Car Garage (${At(n.name)})</button>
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
  `,s.querySelectorAll("[data-act]").forEach(o=>{o.addEventListener("click",()=>e(o.dataset.act))}),s}const mc=[{id:"neon-city",name:"Neon City Circuit",environment:"City",description:"Neon-lit megacity loop weaving past glass towers, elevated bridges, and glowing boulevard nights.",surface:"asphalt",difficulty:"Easy",trackWidth:16,checkpointsCount:8,recommendedCars:["falcon-gt","thunder-x","electro-pulse"],allowedWeather:["clear","cloudy","rain"],defaultTime:"sunset",controlPoints:[[0,.2,0],[0,.2,-135],[42,.2,-210],[140,2.5,-220],[215,7.5,-165],[230,8,-55],[195,2,50],[225,.2,155],[165,.2,235],[55,.2,225],[0,.2,145],[0,.2,70]]},{id:"crystal-lake",name:"Crystal Lake Circuit",environment:"Lakeside",description:"Mirror-calm lakeside circuit across wooden piers and stone bridges beside sparkling alpine water.",surface:"asphalt",difficulty:"Easy",trackWidth:16,checkpointsCount:8,recommendedCars:["electro-pulse","storm-racer","aero-sprint"],allowedWeather:["clear","cloudy","rain"],defaultTime:"morning",controlPoints:[[0,1.2,0],[0,1.2,-125],[80,2.2,-210],[210,4.5,-180],[255,5.2,-65],[215,2.5,35],[135,1.4,70],[175,1.8,175],[95,2.2,245],[-20,1.8,190],[-5,1.2,105],[0,1.2,55]]},{id:"alpine-mountain",name:"Alpine Mountain Run",environment:"Mountains",description:"Winding mountain pass with elevation climbs, pine forests, tunnel arches, and thrilling hairpins.",surface:"asphalt",difficulty:"Medium",trackWidth:15.5,checkpointsCount:9,recommendedCars:["mountain-beast","storm-racer","falcon-gt"],allowedWeather:["clear","cloudy","rain"],defaultTime:"afternoon",controlPoints:[[0,1,0],[0,2.5,-135],[75,8,-215],[185,15,-205],[245,18.5,-110],[140,14,-45],[255,10.5,45],[240,6,165],[130,3,235],[25,2,195],[-10,1.4,115],[0,1,55]]},{id:"golden-desert",name:"Golden Desert Rally",environment:"Desert",description:"Wide sweeping desert canyon highway framed by towering sandstone mesas and golden dunes.",surface:"sand",difficulty:"Medium",trackWidth:18,checkpointsCount:8,recommendedCars:["desert-runner","mountain-beast","phantom-v12"],allowedWeather:["clear","cloudy"],defaultTime:"sunset",controlPoints:[[0,.5,0],[0,.5,-145],[70,2,-245],[205,4.5,-225],[275,6,-110],[245,3.5,20],[145,1.5,115],[215,2.5,210],[120,1.5,265],[10,.8,220],[-20,.5,125],[0,.5,65]]},{id:"tropical-island",name:"Tropical Island Speedway",environment:"Tropical Island",description:"Oceanfront speedway lined with swaying palm trees, sandy coves, and turquoise lagoon bridges.",surface:"asphalt",difficulty:"Medium",trackWidth:16.5,checkpointsCount:8,recommendedCars:["aero-sprint","velocity-r","electro-pulse"],allowedWeather:["clear","cloudy","rain"],defaultTime:"sunset",controlPoints:[[0,1.2,0],[0,1.2,-135],[95,1.8,-225],[215,4.8,-195],[260,4.2,-75],[175,1.4,-10],[165,1.2,95],[225,2.5,190],[125,1.8,250],[15,1.2,210],[-15,1.2,120],[0,1.2,55]]},{id:"snow-valley",name:"Snow Valley Challenge",environment:"Snow",description:"Crisp winter circuit winding past snow-blanketed peaks, a frozen lake, and cozy lodges.",surface:"snow",difficulty:"Challenging",trackWidth:16,checkpointsCount:9,recommendedCars:["mountain-beast","storm-racer","desert-runner"],allowedWeather:["clear","cloudy","snow"],defaultTime:"morning",controlPoints:[[0,1,0],[0,2,-135],[65,5.5,-225],[185,9.5,-210],[255,8,-110],[165,3,-25],[245,1.5,85],[195,2.5,190],[95,4.5,240],[-25,2,185],[-15,1.2,110],[0,1,55]]}],Fx=new Map(mc.map(i=>[i.id,i]));function Ji(i){return Fx.get(i)||mc[0]}function Ox({profile:i,garage:t,showroom:e,onSaveAndSelect:n,onContinueToRace:s,onBack:o}){const r=document.createElement("div");r.className="vr-garage-layout";let a="all",l=i.selected_car_id,c=Ls(l,t.customizations[l]),h=!1;function d(){var g;const u=rn(l),f=i.unlocked_cosmetics||[],m=a==="all"?Ur:Ur.filter(p=>p.vehicleClass===a);r.innerHTML=`
      <!-- Left: Car Selector & Stats -->
      <aside class="vr-glass vr-garage-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" id="gar-back">← Menu</button>
          <span class="vr-pill vr-pill-gold">🏆 ${i.points} pts</span>
        </div>

        <h2 style="margin:2px 0 0;font-size:1.35rem;font-weight:900;">Car Garage</h2>

        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${["all","sports","supercar","offroad","electric"].map(p=>`
            <button class="vr-chip-btn ${a===p?"active":""}" data-cls="${p}" style="padding:5px 10px;font-size:0.78rem;">
              ${p==="all"?"All (12)":nd[p].label}
            </button>`).join("")}
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;max-height:230px;overflow-y:auto;padding-right:4px;">
          ${m.map(p=>`
            <button class="vr-chip-btn ${p.id===l?"active":""}" data-car="${p.id}"
              style="display:flex;justify-content:space-between;align-items:center;text-align:left;">
              <span>${At(p.name)}</span>
              <span style="font-size:0.72rem;opacity:0.85;">${nd[p.vehicleClass].label}</span>
            </button>`).join("")}
        </div>

        <div style="border-top:1px solid rgba(255,255,255,0.14);padding-top:10px;">
          <div style="font-size:1.15rem;font-weight:900;">${At(u.name)}</div>
          <p style="margin:4px 0 8px;font-size:0.82rem;color:#cbd5e1;line-height:1.4;">${At(u.description)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">
            ${u.recommendedEnvironments.map(p=>`<span class="vr-pill" style="font-size:0.7rem;">★ ${At(Ji(p).environment)}</span>`).join("")}
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${[["Top Speed",u.stats.maxSpeed],["Acceleration",u.stats.acceleration],["Steering",u.stats.steering],["Braking",u.stats.braking],["Grip",u.stats.grip],["Drift",u.stats.drift],["Weight",u.stats.weight]].map(([p,y])=>`
              <div class="vr-stat-row">
                <span>${p}</span>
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
            ${xx.map(p=>{const y=mr(p.rewardId,f);return`<button class="vr-swatch ${c.paint_color===p.hex?"active":""} ${y?"":"locked"}"
                style="background:${p.hex};" data-paint="${p.hex}" data-ok="${y}" title="${p.name}${y?"":" (Unlock in Rewards)"}"></button>`}).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">FINISH</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${bx.map(p=>`<button class="vr-chip-btn ${c.finish===p.id?"active":""}" data-finish="${p.id}" style="font-size:0.78rem;padding:6px 10px;">${p.label}</button>`).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">RACING STRIPES</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${_x.map(p=>`<button class="vr-chip-btn ${c.stripe_style===p.id?"active":""}" data-stripe="${p.id}" style="font-size:0.78rem;padding:6px 10px;">${p.label}</button>`).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">STRIPE & DECAL ACCENT</div>
          <div class="vr-swatch-row">
            ${["#ffffff","#0f172a","#facc15","#38bdf8","#ef4444","#22c55e"].map(p=>`<button class="vr-swatch ${c.stripe_color===p?"active":""}" style="background:${p};width:24px;height:24px;" data-scolor="${p}"></button>`).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">HOOD DECAL</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${Sx.map(p=>{const y=mr(p.rewardId,f);return`<button class="vr-chip-btn ${c.decal===p.id?"active":""}" ${y?"":"disabled style='opacity:0.45;'"} data-decal="${p.id}" style="font-size:0.76rem;padding:5px 9px;">${p.label}${y?"":" 🔒"}</button>`}).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">RIMS & RIM COLOR</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            ${wx.map(p=>{const y=mr(p.rewardId,f);return`<button class="vr-chip-btn ${c.rim_style===p.id?"active":""}" ${y?"":"disabled style='opacity:0.45;'"} data-rim="${p.id}" style="font-size:0.76rem;padding:5px 9px;">${p.label}${y?"":" 🔒"}</button>`}).join("")}
          </div>
          <div class="vr-swatch-row">
            ${Mx.map(p=>`<button class="vr-swatch ${c.rim_color===p.hex?"active":""}" style="background:${p.hex};width:24px;height:24px;" data-rcolor="${p.hex}" title="${p.name}"></button>`).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">REAR SPOILER</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${Ex.map(p=>{const y=mr(p.rewardId,f);return`<button class="vr-chip-btn ${c.spoiler===p.id?"active":""}" ${y?"":"disabled style='opacity:0.45;'"} data-spoiler="${p.id}" style="font-size:0.76rem;padding:5px 9px;">${p.label}${y?"":" 🔒"}</button>`}).join("")}
          </div>
        </div>
      </aside>
    `,r.querySelector("#gar-back").addEventListener("click",o),r.querySelectorAll("[data-cls]").forEach(p=>p.addEventListener("click",()=>{a=p.dataset.cls,d()})),r.querySelectorAll("[data-car]").forEach(p=>p.addEventListener("click",()=>{l=p.dataset.car,c=Ls(l,t.customizations[l]),h=l!==i.selected_car_id,e.setCar(l,c),d()})),r.querySelectorAll("[data-cam]").forEach(p=>p.addEventListener("click",()=>{const y=p.dataset.cam;y==="front"?e.setOrbitView(Math.PI+.35,.22,5.6):y==="side"?e.setOrbitView(Math.PI/2,.16,6.2):y==="rear"?e.setOrbitView(.35,.22,5.6):y==="zoom-in"?e.orbitDistance=Math.max(4,e.orbitDistance-.8):y==="zoom-out"?e.orbitDistance=Math.min(9.5,e.orbitDistance+.8):e.autoRotate=!0}));const v=p=>{c={...c,...p},h=!0,e.setCar(l,c),d()};r.querySelectorAll("[data-paint]").forEach(p=>p.addEventListener("click",()=>{p.dataset.ok==="true"&&v({paint_color:p.dataset.paint})})),r.querySelectorAll("[data-finish]").forEach(p=>p.addEventListener("click",()=>v({finish:p.dataset.finish}))),r.querySelectorAll("[data-stripe]").forEach(p=>p.addEventListener("click",()=>v({stripe_style:p.dataset.stripe}))),r.querySelectorAll("[data-scolor]").forEach(p=>p.addEventListener("click",()=>v({stripe_color:p.dataset.scolor}))),r.querySelectorAll("[data-decal]").forEach(p=>p.addEventListener("click",()=>v({decal:p.dataset.decal}))),r.querySelectorAll("[data-rim]").forEach(p=>p.addEventListener("click",()=>v({rim_style:p.dataset.rim}))),r.querySelectorAll("[data-rcolor]").forEach(p=>p.addEventListener("click",()=>v({rim_color:p.dataset.rcolor}))),r.querySelectorAll("[data-spoiler]").forEach(p=>p.addEventListener("click",()=>v({spoiler:p.dataset.spoiler}))),r.querySelector("#gar-save").addEventListener("click",async()=>{await n(l,c),h=!1,d()}),(g=r.querySelector("#gar-next"))==null||g.addEventListener("click",async()=>{h&&await n(l,c),s(l)})}return d(),r}class Xr{constructor(t,e=480){if(!Array.isArray(t)||t.length<4)throw new Error("TrackSpline requires at least 4 control points");this.controlPoints=t.map(n=>({x:n[0],y:n[1],z:n[2]})),this.sampleCount=e,this.samples=[],this.totalLength=0,this._buildSamples()}_catmull(t,e,n,s,o){const r=o*o,a=r*o;return .5*(2*e+(-t+n)*o+(2*t-5*e+4*n-s)*r+(-t+3*e-3*n+s)*a)}getPointAt(t){const e=this.controlPoints.length,s=(t%1+1)%1*e,o=Math.floor(s),r=s-o,a=this.controlPoints[(o-1+e)%e],l=this.controlPoints[o%e],c=this.controlPoints[(o+1)%e],h=this.controlPoints[(o+2)%e];return{x:this._catmull(a.x,l.x,c.x,h.x,r),y:this._catmull(a.y,l.y,c.y,h.y,r),z:this._catmull(a.z,l.z,c.z,h.z,r)}}getTangentAt(t){const n=this.getPointAt(t-.0012),s=this.getPointAt(t+.0012),o=s.x-n.x,r=s.y-n.y,a=s.z-n.z,l=Math.hypot(o,r,a)||1;return{x:o/l,y:r/l,z:a/l}}_buildSamples(){const t=[];for(let r=0;r<this.sampleCount;r++)t.push(this.getPointAt(r/this.sampleCount));let e=0;const n=[0];for(let r=1;r<this.sampleCount;r++){const a=t[r-1],l=t[r];e+=Math.hypot(l.x-a.x,l.y-a.y,l.z-a.z),n.push(e)}const s=t[this.sampleCount-1],o=t[0];this.totalLength=e+Math.hypot(o.x-s.x,o.y-s.y,o.z-s.z),this.samples=t.map((r,a)=>{const l=a/this.sampleCount,c=this.getTangentAt(l),h=-c.z,d=c.x,u=Math.hypot(h,d)||1;return{index:a,t:n[a]/this.totalLength,u:l,distance:n[a],position:r,tangent:c,right:{x:h/u,y:0,z:d/u}}})}getFrameAtT(t){const e=(t%1+1)%1,n=e*this.sampleCount,s=Math.floor(n)%this.sampleCount,o=(s+1)%this.sampleCount,r=n-Math.floor(n),a=this.samples[s],l=this.samples[o],c={x:a.position.x+(l.position.x-a.position.x)*r,y:a.position.y+(l.position.y-a.position.y)*r,z:a.position.z+(l.position.z-a.position.z)*r},h=a.tangent.x+(l.tangent.x-a.tangent.x)*r,d=a.tangent.y+(l.tangent.y-a.tangent.y)*r,u=a.tangent.z+(l.tangent.z-a.tangent.z)*r,f=Math.hypot(h,d,u)||1,m={x:h/f,y:d/f,z:u/f},v=Math.hypot(-m.z,m.x)||1,g={x:-m.z/v,y:0,z:m.x/v};return{t:e,position:c,tangent:m,right:g}}}function Bx(i){const e=new Xr(i.controlPoints,120).samples.map(f=>f.position);let n=1/0,s=-1/0,o=1/0,r=-1/0;for(const f of e)f.x<n&&(n=f.x),f.x>s&&(s=f.x),f.z<o&&(o=f.z),f.z>r&&(r=f.z);const a=18,l=Math.max(s-n,r-o,1),c=(140-a*2)/l,h=e.map((f,m)=>{const v=a+(f.x-n)*c,g=a+(f.z-o)*c;return`${m===0?"M":"L"}${v.toFixed(1)},${g.toFixed(1)}`}).join(" ")+" Z",d=a+(e[0].x-n)*c,u=a+(e[0].z-o)*c;return`
    <svg viewBox="0 0 140 140" width="110" height="110" style="background:rgba(255,255,255,0.05);border-radius:14px;">
      <path d="${h}" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="${d.toFixed(1)}" cy="${u.toFixed(1)}" r="5" fill="#fde047"/>
    </svg>
  `}function Gx({selectedTrackId:i,bestLaps:t={},onSelectTrack:e,onBack:n}){const s=document.createElement("div");s.className="vr-screen-wrap",s.innerHTML=`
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
  `,s.querySelector("#trk-back").addEventListener("click",n);const o=s.querySelector("#trk-grid");for(const r of mc){const a=new Xr(r.controlPoints,160),l=Math.round(a.totalLength),c=t[r.id],h=document.createElement("article");h.className=`vr-card ${r.id===i?"selected":""}`,h.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
        <div>
          <span class="vr-pill">${At(r.environment)}</span>
          <h3 style="margin:8px 0 4px;font-size:1.2rem;font-weight:900;">${At(r.name)}</h3>
          <div style="font-size:0.8rem;color:#94a3b8;font-weight:700;">
            ${l}m • ${r.checkpointsCount} Checkpoints • ${At(r.difficulty)}
          </div>
        </div>
        ${Bx(r)}
      </div>

      <p style="margin:0;color:#cbd5e1;font-size:0.88rem;line-height:1.45;">
        ${At(r.description)}
      </p>

      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${r.recommendedCars.map(d=>`<span class="vr-pill vr-pill-green" style="font-size:0.72rem;">★ ${At(rn(d).name)}</span>`).join("")}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;">
        <span style="font-size:0.82rem;color:#fde047;font-weight:800;">
          ${c?`Best Lap: ${c.toFixed(2)}s`:"No lap record yet"}
        </span>
        <button class="vr-btn vr-btn-primary vr-btn-sm" data-pick>Select Track →</button>
      </div>
    `,h.querySelector("[data-pick]").addEventListener("click",()=>e(r.id)),o.appendChild(h)}return s}function Hx({carId:i,trackId:t,settings:e,championshipContext:n=null,onChangeCar:s,onChangeTrack:o,onStartRace:r,onBack:a}){const l=rn(i),c=Ji(t),h=l.recommendedEnvironments.includes(c.id),d={laps:n?n.laps_per_race:3,competitors:n?n.competitors:6,difficulty:n?n.difficulty:"normal",startPosition:"back",timeOfDay:c.defaultTime||"afternoon",weather:"clear",musicEnabled:!0,steeringAssist:(e==null?void 0:e.steering_assist)??!0},u=document.createElement("div");u.className="vr-screen-wrap";function f(){var m,v;u.innerHTML=`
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
              ${[1,2,3,5,7,10].map(g=>`<button class="vr-chip-btn ${d.laps===g?"active":""}" ${n?"disabled":""} data-laps="${g}">${g} ${g===1?"Lap":"Laps"}</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">TOTAL COMPETITORS (Player + AI)</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[2,4,6,8,10].map(g=>`<button class="vr-chip-btn ${d.competitors===g?"active":""}" ${n?"disabled":""} data-comp="${g}">${g} Cars</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">AI DIFFICULTY</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[["easy","Easy (Friendly)"],["normal","Normal"],["hard","Hard (Pro)"]].map(([g,p])=>`<button class="vr-chip-btn ${d.difficulty===g?"active":""}" ${n?"disabled":""} data-diff="${g}">${p}</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">STARTING GRID POSITION</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[["front","Front"],["middle","Middle"],["back","Back"],["random","Random"]].map(([g,p])=>`<button class="vr-chip-btn ${d.startPosition===g?"active":""}" data-pos="${g}">${p}</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">TIME OF DAY</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${["morning","afternoon","sunset","night"].map(g=>`<button class="vr-chip-btn ${d.timeOfDay===g?"active":""}" data-time="${g}">${g.charAt(0).toUpperCase()+g.slice(1)}</button>`).join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">WEATHER</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${c.allowedWeather.map(g=>`<button class="vr-chip-btn ${d.weather===g?"active":""}" data-weather="${g}">${g.charAt(0).toUpperCase()+g.slice(1)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;gap:18px;flex-wrap:wrap;padding-top:4px;">
            <label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.9rem;">
              <input type="checkbox" id="rc-music" ${d.musicEnabled?"checked":""} /> Music On
            </label>
            <label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.9rem;">
              <input type="checkbox" id="rc-assist" ${d.steeringAssist?"checked":""} /> Steering Assist
            </label>
          </div>
        </section>

        <!-- Right Summary & Controls -->
        <section class="vr-glass" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <h3 style="margin:0;font-size:1.2rem;font-weight:900;">Race Summary</h3>
          <div style="background:rgba(255,255,255,0.06);border-radius:16px;padding:14px;line-height:1.8;font-size:0.95rem;">
            <div><strong>Location:</strong> ${At(c.environment)} — ${At(c.name)}</div>
            <div><strong>Vehicle:</strong> ${At(l.name)} ${h?'<span class="vr-pill vr-pill-green">★ Recommended</span>':""}</div>
            <div><strong>Competitors:</strong> ${d.competitors} Total Cars</div>
            <div><strong>Laps:</strong> ${d.laps}</div>
            <div><strong>Difficulty:</strong> ${d.difficulty.toUpperCase()}</div>
            <div><strong>Weather & Time:</strong> ${d.weather} • ${d.timeOfDay}</div>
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
    `,u.querySelector("#rc-back").addEventListener("click",a),(m=u.querySelector("#rc-change-car"))==null||m.addEventListener("click",s),(v=u.querySelector("#rc-change-track"))==null||v.addEventListener("click",o),u.querySelectorAll("[data-laps]").forEach(g=>g.addEventListener("click",()=>{d.laps=Number(g.dataset.laps),f()})),u.querySelectorAll("[data-comp]").forEach(g=>g.addEventListener("click",()=>{d.competitors=Number(g.dataset.comp),f()})),u.querySelectorAll("[data-diff]").forEach(g=>g.addEventListener("click",()=>{d.difficulty=g.dataset.diff,f()})),u.querySelectorAll("[data-pos]").forEach(g=>g.addEventListener("click",()=>{d.startPosition=g.dataset.pos,f()})),u.querySelectorAll("[data-time]").forEach(g=>g.addEventListener("click",()=>{d.timeOfDay=g.dataset.time,f()})),u.querySelectorAll("[data-weather]").forEach(g=>g.addEventListener("click",()=>{d.weather=g.dataset.weather,f()})),u.querySelector("#rc-music").addEventListener("change",g=>{d.musicEnabled=g.target.checked}),u.querySelector("#rc-assist").addEventListener("change",g=>{d.steeringAssist=g.target.checked}),u.querySelector("#rc-start-btn").addEventListener("click",()=>{r({...d,carId:i,trackId:t})})}return f(),u}function Vx({profile:i,championships:t=[],onStartNewCup:e,onContinueCup:n,onBack:s}){const o=document.createElement("div");o.className="vr-screen-wrap";const r=t.find(u=>!u.completed)||null,a=t.filter(u=>u.completed);let l="normal",c=6,h=3;function d(){var f;const u=rn(i.selected_car_id);o.innerHTML=`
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
              <h3 style="margin:6px 0 2px;font-size:1.35rem;font-weight:900;">${At(r.cup_name)}</h3>
              <div style="color:#cbd5e1;font-size:0.88rem;">
                Car: ${At(rn(r.car_id).name)} • Next Track: ${At(Ji(r.track_sequence[r.current_race_index]).name)}
              </div>
            </div>
            <button class="vr-btn vr-btn-accent" id="ch-resume">▶ Continue Race ${r.current_race_index+1}</button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:16px;">
            <div style="background:rgba(255,255,255,0.05);border-radius:14px;padding:12px;">
              <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:8px;">TOUR SCHEDULE</div>
              ${r.track_sequence.map((m,v)=>{const g=v<r.current_race_index,p=v===r.current_race_index;return`<div style="padding:4px 0;font-size:0.86rem;${p?"color:#fde047;font-weight:900;":g?"color:#86efac;":"color:#94a3b8;"}">
                    ${g?"✓":p?"▶":"•"} Race ${v+1}: ${At(Ji(m).name)}
                  </div>`}).join("")}
            </div>
            <div style="background:rgba(255,255,255,0.05);border-radius:14px;padding:12px;">
              <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:8px;">CHAMPIONSHIP STANDINGS</div>
              ${Object.entries(r.standings_points).sort((m,v)=>v[1]-m[1]).map(([m,v],g)=>`
                  <div style="display:flex;justify-content:space-between;padding:4px 0;font-size:0.86rem;${m==="Player"?"color:#38bdf8;font-weight:900;":""}">
                    <span>#${g+1} ${At(m)}</span>
                    <span>${v} pts</span>
                  </div>`).join("")}
            </div>
          </div>
        </section>`:""}

      <section class="vr-glass" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
        <h3 style="margin:0;font-size:1.25rem;font-weight:900;">Start a New Velocity Cup</h3>
        <div style="color:#cbd5e1;font-size:0.9rem;">
          Selected Vehicle: <strong>${At(u.name)}</strong> • 5 Races: Neon City → Crystal Lake → Alpine Mountain → Golden Desert → Tropical Island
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
          ${a.slice(0,5).map(m=>{const g=Object.entries(m.standings_points).sort((p,y)=>y[1]-p[1])[0];return`<div style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:0.9rem;">
                🏆 <strong>${At(m.cup_name)}</strong> — Winner: ${At((g==null?void 0:g[0])||"Player")} (${(g==null?void 0:g[1])||0} pts)
              </div>`}).join("")}
        </section>`:""}
    `,o.querySelector("#ch-back").addEventListener("click",s),(f=o.querySelector("#ch-resume"))==null||f.addEventListener("click",()=>n(r)),o.querySelectorAll("[data-cdiff]").forEach(m=>m.addEventListener("click",()=>{l=m.dataset.cdiff,d()})),o.querySelectorAll("[data-ccomp]").forEach(m=>m.addEventListener("click",()=>{c=Number(m.dataset.ccomp),d()})),o.querySelectorAll("[data-claps]").forEach(m=>m.addEventListener("click",()=>{h=Number(m.dataset.claps),d()})),o.querySelector("#ch-start").addEventListener("click",()=>{e({cup_id:"velocity-cup",car_id:i.selected_car_id,difficulty:l,competitors:c,laps_per_race:h})})}return d(),o}function Rn(i){if(i==null||Number.isNaN(i))return"--:--.--";const t=Math.max(0,Math.round(i)),e=Math.floor(t/6e4),n=Math.floor(t%6e4/1e3),s=Math.floor(t%1e3/10);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}.${String(s).padStart(2,"0")}`}class Wx{constructor(){this.elapsedMs=0,this.running=!1}start(){this.running=!0}pause(){this.running=!1}reset(){this.elapsedMs=0,this.running=!1}tick(t){return this.running&&(this.elapsedMs+=t*1e3),this.elapsedMs}}function $x({profile:i,achievements:t=[],cosmeticRewards:e=[],history:n=[],onClaimReward:s,onBack:o}){const r=document.createElement("div");r.className="vr-screen-wrap";const a=new Set(i.unlocked_cosmetics||[]);return r.innerHTML=`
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
                  <strong>${At(l.name)}</strong>
                  <span class="vr-pill ${c?"vr-pill-green":"vr-pill-gold"}">${c?"Unlocked":`${l.cost} pts`}</span>
                </div>
                <p style="margin:0;font-size:0.84rem;color:#cbd5e1;">${At(l.description)}</p>
                ${c?'<span style="font-size:0.82rem;color:#86efac;font-weight:800;">✓ Available in Car Garage</span>':`<button class="vr-btn ${h?"vr-btn-primary":"vr-btn-ghost"} vr-btn-sm" ${h?"":"disabled style='opacity:0.45;'"} data-claim="${At(l.id)}">Unlock Cosmetic</button>`}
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
              <strong>${l.unlocked?"🏆":"🔒"} ${At(l.title)}</strong>
              <span class="vr-pill ${l.unlocked?"vr-pill-green":""}">+${l.points_bonus} pts</span>
            </div>
            <p style="margin:0;font-size:0.84rem;color:#cbd5e1;">${At(l.description)}</p>
          </div>`).join("")}
      </div>
    </section>

    <section class="vr-glass" style="padding:18px;">
      <h3 style="margin:0 0 10px;font-weight:900;">Recent Race History</h3>
      ${n.length===0?'<p style="margin:0;color:#94a3b8;">Complete your first race to see records here!</p>':n.slice(0,10).map(l=>`
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:0.88rem;">
                <span><strong>#${l.player_position}</strong> • ${At(Ji(l.track_id).name)} • ${At(rn(l.car_id).name)}</span>
                <span style="color:#86efac;">Best Lap: ${Rn(l.best_lap_ms)} • Total: ${Rn(l.total_time_ms)}</span>
              </div>`).join("")}
    </section>
  `,r.querySelector("#ach-back").addEventListener("click",o),r.querySelectorAll("[data-claim]").forEach(l=>{l.addEventListener("click",()=>s(l.dataset.claim))}),r}function qx({settings:i,onSaveSettings:t,onBack:e}){const n=structuredClone(i),s=document.createElement("div");s.className="vr-screen-wrap",s.innerHTML=`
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
  `,s.querySelector("#set-back").addEventListener("click",e),s.querySelectorAll("[data-gfx]").forEach(r=>{r.addEventListener("click",()=>{n.graphics_quality=r.dataset.gfx,s.querySelectorAll("[data-gfx]").forEach(a=>a.classList.toggle("active",a===r))})});const o=s.querySelector("#vs-cam");return o.addEventListener("input",()=>{n.camera_distance=Number(o.value),s.querySelector("#vs-cam-val").textContent=`${n.camera_distance.toFixed(1)}x`}),s.querySelectorAll("[data-vol]").forEach(r=>{r.addEventListener("input",()=>{const a=r.dataset.vol;n.audio[a]=Number(r.value),s.querySelector(`#lbl-${a}`).textContent=`${Math.round(n.audio[a]*100)}%`})}),s.querySelector("#vs-save").addEventListener("click",async()=>{n.show_fps=s.querySelector("#vs-fps").checked,n.steering_assist=s.querySelector("#vs-assist").checked,n.audio.muted=s.querySelector("#vs-mute").checked,await t(n),e()}),s}function Xx(i){return i===1?"1st":i===2?"2nd":i===3?"3rd":`${i}th`}class Yx{constructor({container:t,spline:e,totalLaps:n,totalCompetitors:s,checkpointsCount:o,showFps:r=!1,touchEnabled:a=!1,onPauseClick:l,onCameraClick:c,onResetClick:h,onToggleTouch:d,onTouchControl:u}){this.container=t,this.spline=e,this.totalLaps=n,this.totalCompetitors=s,this.checkpointsCount=o,this.showFps=r,this.touchEnabled=a,this.onTouchControl=u||(()=>{}),this.root=document.createElement("div"),this.root.innerHTML=`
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
    `,this.container.appendChild(this.root),this.lapEl=this.root.querySelector("#hud-lap"),this.cpEl=this.root.querySelector("#hud-cp"),this.posEl=this.root.querySelector("#hud-pos"),this.timeEl=this.root.querySelector("#hud-time"),this.bestEl=this.root.querySelector("#hud-best"),this.fpsEl=this.root.querySelector("#hud-fps"),this.speedEl=this.root.querySelector("#hud-speed"),this.gearEl=this.root.querySelector("#hud-gear"),this.rpmEl=this.root.querySelector("#hud-rpm"),this.driftEl=this.root.querySelector("#hud-drift"),this.countdownEl=this.root.querySelector("#hud-countdown"),this.toastWrap=this.root.querySelector("#hud-toast-wrap"),this.touchControlsEl=this.root.querySelector("#vr-touch-controls"),this.touchToggleBtn=this.root.querySelector("#hud-touch-btn"),this.root.querySelector("#hud-pause-btn").addEventListener("click",l),this.root.querySelector("#hud-cam-btn").addEventListener("click",()=>c==null?void 0:c()),this.root.querySelector("#hud-reset-btn").addEventListener("click",()=>h==null?void 0:h()),this.touchToggleBtn.addEventListener("click",()=>{const f=d==null?void 0:d();typeof f=="boolean"&&this.setTouchEnabled(f)}),this.root.querySelectorAll("[data-tctl]").forEach(f=>{const m=f.dataset.tctl,v=p=>{p.preventDefault(),f.classList.add("active"),this.onTouchControl(m,!0)},g=p=>{p.preventDefault(),f.classList.remove("active"),this.onTouchControl(m,!1)};f.addEventListener("pointerdown",v),f.addEventListener("pointerup",g),f.addEventListener("pointercancel",g),f.addEventListener("pointerleave",g)}),this.mapCanvas=this.root.querySelector("#hud-minimap"),this.mapCtx=this.mapCanvas.getContext("2d"),this._prepareMinimapTransform()}setTouchEnabled(t){this.touchEnabled=!!t,this.touchControlsEl.style.display=this.touchEnabled?"flex":"none",this.touchToggleBtn.textContent=this.touchEnabled?"📱":"⌨️"}_prepareMinimapTransform(){const t=this.spline.samples.map(l=>l.position);let e=1/0,n=-1/0,s=1/0,o=-1/0;for(const l of t)l.x<e&&(e=l.x),l.x>n&&(n=l.x),l.z<s&&(s=l.z),l.z>o&&(o=l.z);const r=14,a=Math.max(n-e,o-s,1);this._mapMinX=e,this._mapMinZ=s,this._mapPad=r,this._mapScale=(150-r*2)/a}_toMap(t,e){return{mx:this._mapPad+(t-this._mapMinX)*this._mapScale,my:this._mapPad+(e-this._mapMinZ)*this._mapScale}}showCountdown(t){this.countdownEl.textContent=t,this.countdownEl.style.display="block",t==="GO!"&&setTimeout(()=>{this.countdownEl&&(this.countdownEl.style.display="none")},850)}showEventToast(t,e=1500){this.toastWrap.innerHTML=`<div class="vr-event-toast">${t}</div>`,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this.toastWrap&&(this.toastWrap.innerHTML="")},e)}update({playerPhysics:t,lapState:e,position:n,elapsedMs:s,allRacers:o,fps:r}){e&&(this.lapEl.textContent=`Lap ${Math.min(this.totalLaps,e.currentLap)} / ${this.totalLaps}`,this.cpEl.textContent=e.wrongWay?"⚠️ WRONG WAY!":`Checkpoint ${e.checkpointsPassedInLap} / ${this.checkpointsCount}`,this.cpEl.style.color=e.wrongWay?"#f87171":"#7dd3fc",e.bestLapMs&&(this.bestEl.textContent=`Best: ${Rn(e.bestLapMs)}`)),this.posEl.textContent=`${Xx(n)} / ${this.totalCompetitors}`,this.timeEl.textContent=Rn(s),this.speedEl.textContent=String(t.getDisplayKmh()),this.gearEl.textContent=t.getGear(),this.rpmEl.style.width=`${Math.round(t.rpmNormalized*100)}%`,this.driftEl.style.display=t.isDrifting?"inline-flex":"none",this.fpsEl&&(this.fpsEl.textContent=`${r} FPS`),this._drawMinimap(o)}_drawMinimap(t){const e=this.mapCtx;e.clearRect(0,0,150,150),e.beginPath();const n=this.spline.samples;for(let r=0;r<n.length;r+=4){const{mx:a,my:l}=this._toMap(n[r].position.x,n[r].position.z);r===0?e.moveTo(a,l):e.lineTo(a,l)}e.closePath(),e.strokeStyle="rgba(148, 163, 184, 0.7)",e.lineWidth=4.5,e.stroke();const s=this._toMap(n[0].position.x,n[0].position.z);e.fillStyle="#ffffff",e.fillRect(s.mx-3,s.my-3,6,6);for(const r of t){if(r.isPlayer)continue;const{mx:a,my:l}=this._toMap(r.physics.x,r.physics.z);e.beginPath(),e.arc(a,l,3.5,0,Math.PI*2),e.fillStyle="#fb923c",e.fill()}const o=t.find(r=>r.isPlayer);if(o){const{mx:r,my:a}=this._toMap(o.physics.x,o.physics.z);e.beginPath(),e.arc(r,a,5,0,Math.PI*2),e.fillStyle="#38bdf8",e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.5,e.stroke()}}dispose(){clearTimeout(this._toastTimer),this.root.remove()}}function jx({cameraLabel:i,onResume:t,onRestart:e,onToggleCamera:n,onOpenSettings:s,onQuitToMenu:o}){const r=document.createElement("div");r.className="vr-modal-backdrop";let a="menu";function l(){if(a==="controls"){r.innerHTML=`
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
    `,r.querySelector("#pm-resume").addEventListener("click",t),r.querySelector("#pm-restart").addEventListener("click",e),r.querySelector("#pm-cam").addEventListener("click",()=>{i=n(),l()}),r.querySelector("#pm-controls").addEventListener("click",()=>{a="controls",l()}),r.querySelector("#pm-settings").addEventListener("click",s),r.querySelector("#pm-quit").addEventListener("click",()=>{a="confirm-quit",l()})}return l(),r}function Kx({results:i,savedRecord:t,raceConfig:e,championshipState:n=null,onRaceAgain:s,onNextChampionshipRace:o,onChangeCar:r,onChangeTrack:a,onMainMenu:l,onExitHub:c}){var b,x;const h=rn(e.carId),d=Ji(e.trackId),u=i.standings||[],f=u[0],m=u[1],v=u[2],g=(t==null?void 0:t.points_earned)??0,p=(t==null?void 0:t.newly_unlocked_achievements)||[],y=document.createElement("div");return y.className="vr-modal-backdrop",y.innerHTML=`
    <div class="vr-glass vr-modal-card">
      <div style="text-align:center;">
        <span class="vr-pill ${i.playerPosition===1?"vr-pill-gold":"vr-pill-green"}">
          ${i.playerPosition===1?"🏆 VICTORY!":`Finished #${i.playerPosition}`}
        </span>
        <h2 style="margin:8px 0 4px;font-size:1.8rem;font-weight:900;">
          ${i.playerPosition===1?"1st Place Champion!":`You Placed #${i.playerPosition} of ${u.length}!`}
        </h2>
        <p style="margin:0;color:#94a3b8;font-size:0.9rem;">
          ${At(d.name)} • ${At(h.name)} • ${e.difficulty.toUpperCase()}
        </p>
      </div>

      <!-- Podium -->
      <div class="vr-podium">
        <div class="vr-podium-step second">
          <div style="font-size:1.2rem;font-weight:900;">🥈 2nd</div>
          <div style="font-weight:800;margin-top:4px;">${m?At(m.name):"—"}</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">${m?Rn(m.total_time_ms):""}</div>
        </div>
        <div class="vr-podium-step first">
          <div style="font-size:1.5rem;font-weight:900;">🥇 1st</div>
          <div style="font-weight:900;font-size:1.05rem;margin-top:4px;">${f?At(f.name):"—"}</div>
          <div style="font-size:0.78rem;color:#fef08a;">${f?Rn(f.total_time_ms):""}</div>
        </div>
        <div class="vr-podium-step third">
          <div style="font-size:1.1rem;font-weight:900;">🥉 3rd</div>
          <div style="font-weight:800;margin-top:4px;">${v?At(v.name):"—"}</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">${v?Rn(v.total_time_ms):""}</div>
        </div>
      </div>

      <!-- Player Timing & Rewards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:14px;">
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">TOTAL TIME</div>
          <div style="font-weight:900;font-size:1.05rem;">${Rn(i.totalTimeMs)}</div>
        </div>
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">BEST LAP</div>
          <div style="font-weight:900;font-size:1.05rem;color:#86efac;">${Rn(i.bestLapMs)}</div>
        </div>
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">AVG LAP</div>
          <div style="font-weight:900;font-size:1.05rem;">${Rn(i.averageLapMs)}</div>
        </div>
        <div style="background:rgba(250,204,21,0.12);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#fde047;font-weight:800;">POINTS EARNED</div>
          <div style="font-weight:900;font-size:1.05rem;color:#fde047;">+${g} pts</div>
        </div>
      </div>

      ${p.length>0?`<div style="background:rgba(34,197,94,0.16);border:1px solid rgba(34,197,94,0.4);border-radius:12px;padding:10px 14px;margin-bottom:14px;font-weight:800;">
               ⭐ Achievement Unlocked: ${p.map(E=>At(E.replaceAll("_"," "))).join(", ")}!
             </div>`:""}

      <!-- Full Race Standings -->
      <div style="max-height:170px;overflow-y:auto;margin-bottom:16px;border-radius:12px;background:rgba(255,255,255,0.04);padding:8px 12px;">
        ${u.map(E=>`
          <div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:0.88rem;${E.is_player?"color:#38bdf8;font-weight:900;":""}">
            <span>#${E.position} ${At(E.name)} (${At(rn(E.car_id).name)})</span>
            <span>${Rn(E.total_time_ms)}</span>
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
  `,(b=y.querySelector("#res-again"))==null||b.addEventListener("click",s),(x=y.querySelector("#res-next-cup"))==null||x.addEventListener("click",o),y.querySelector("#res-car").addEventListener("click",r),y.querySelector("#res-track").addEventListener("click",a),y.querySelector("#res-menu").addEventListener("click",l),y.querySelector("#res-hub").addEventListener("click",c),y}const sd={asphalt:{grip:1,maxSpeedMult:1,accelMult:1,brakeMult:1},wet:{grip:.78,maxSpeedMult:.94,accelMult:.92,brakeMult:.82},sand:{grip:.74,maxSpeedMult:.86,accelMult:.85,brakeMult:.86},snow:{grip:.68,maxSpeedMult:.84,accelMult:.82,brakeMult:.78},offroad:{grip:.62,maxSpeedMult:.68,accelMult:.66,brakeMult:.75}},od=11.5,Zx=16.5;class gc{constructor({vehicleSpec:t,x:e=0,y:n=0,z:s=0,yaw:o=0}){this.spec=t,this.x=e,this.y=n,this.z=s,this.yaw=o,this.vx=0,this.vz=0,this.vy=0,this.speed=0,this.steerAngle=0,this.yawRate=0,this.isDrifting=!1,this.isBraking=!1,this.driftIntensity=0,this.pitchLean=0,this.rollLean=0,this.rpmNormalized=.18,this.surfaceType="asphalt",this.sampleIndex=null,this.trackT=0,this.hitBarrier=!1,this.isFlipping=!1,this.flipTimer=0,this.flipCooldown=0,this.flipPitch=0,this.flipRoll=0,this.flipYaw=0,this.flipPitchVel=0,this.flipRollVel=0,this.flipYawVel=0,this.justFlipped=!1,this.justCollided=!1,this.collisionIntensity=0;const r=t.stats;this.topSpeed=34+r.maxSpeed*2.4,this.accelRate=14+r.acceleration*1.9,this.brakeRate=24+r.braking*2.2,this.reverseMax=15,this.turnRate=1.85+r.steering*.14,this.baseGrip=.78+r.grip*.032,this.driftBonus=.65+r.drift*.05,this.mass=.85+r.weight*.06}beginFlip(t,e,n){if(this.isFlipping||this.flipCooldown>0)return!1;this.isFlipping=!0,this.justFlipped=!0,this.flipTimer=1.65+Math.min(1.35,n*.045),this.flipCooldown=3.2,this.vy=7.5+n*.42;const s=12+n*.6;this.vx=this.vx*.3+t*s,this.vz=this.vz*.3+e*s,this.speed=0,this.yawRate=0,this.steerAngle=0,this.isDrifting=!1,this.driftIntensity=0;const o=Math.random()>.5?1:-1;return this.flipPitch=0,this.flipRoll=0,this.flipYaw=0,this.flipPitchVel=o*(5.5+n*.28),this.flipRollVel=-o*(7.2+n*.34),this.flipYawVel=(Math.random()-.5)*(3.5+n*.12),!0}endFlip(t){this.isFlipping=!1,this.flipTimer=0,this.flipPitch=0,this.flipRoll=0,this.flipYaw=0,this.flipPitchVel=0,this.flipRollVel=0,this.flipYawVel=0,this.vy=0,this.yawRate=0,t&&this.resetToTrack(t)}stepFlip(t,e){this.justFlipped=!1,this.justCollided=!1,this.collisionIntensity=0;const n=e?e.queryPoint(this.x,this.z,this.sampleIndex).surfaceY:0;if(this.vy-=24*t,this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.vx*=Math.max(0,1-.55*t),this.vz*=Math.max(0,1-.55*t),this.flipPitch+=this.flipPitchVel*t,this.flipRoll+=this.flipRollVel*t,this.flipYaw+=this.flipYawVel*t,this.yaw+=this.flipYawVel*.35*t,e){const o=e.queryPoint(this.x,this.z,this.sampleIndex);this.sampleIndex=o.sampleIndex,this.trackT=o.t}this.y<n+.35&&this.vy<0&&(this.y=n+.35,this.vy*=-.42,this.vx*=.62,this.vz*=.62,this.flipPitchVel*=.55,this.flipRollVel*=.55,this.flipYawVel*=.7,this.justCollided=!0,this.collisionIntensity=Math.min(28,8+Math.abs(this.vy)*2)),this.flipTimer-=t,this.speed=Math.hypot(this.vx,this.vz)*.35,this.rpmNormalized=.12;const s=this.y<=n+.45&&Math.abs(this.vy)<1.8&&Math.hypot(this.vx,this.vz)<4.5;(this.flipTimer<=0||s&&this.flipTimer<1.05)&&this.endFlip(e)}step(t,e,n,s="clear",o=!0){if(this.justFlipped=!1,this.justCollided=!1,this.collisionIntensity=0,this.flipCooldown>0&&(this.flipCooldown-=t),this.isFlipping){this.stepFlip(t,n);return}const r=Math.max(0,Math.min(1,e.throttle||0)),a=Math.max(0,Math.min(1,e.brake||0)),l=Math.max(-1,Math.min(1,e.steer||0)),c=!!e.handbrake,h=n?n.queryPoint(this.x,this.z,this.sampleIndex):{sampleIndex:0,t:0,centerPos:{x:this.x,z:this.z},tangent:{x:0,z:-1},onRoad:!0,surfaceType:"asphalt"};this.sampleIndex=h.sampleIndex,this.trackT=h.t;let d=h.surfaceType;h.onRoad&&d==="asphalt"&&s==="rain"&&(d="wet"),this.surfaceType=d;const u=sd[d]||sd.asphalt,f=-Math.sin(this.yaw),m=-Math.cos(this.yaw),v=Math.cos(this.yaw),g=-Math.sin(this.yaw),p=this.vx*f+this.vz*m,y=this.vx*v+this.vz*g,b=this.topSpeed*u.maxSpeedMult,x=this.accelRate*u.accelMult,E=this.brakeRate*u.brakeMult;let S=p;if(this.isBraking=!1,r>.01){const V=1.15-Math.max(0,Math.min(1,Math.abs(p)/b))*.65;S+=r*x*V*t}else if(a>.01)p>1.2?(this.isBraking=!0,S=Math.max(0,p-a*E*t)):(this.isBraking=!0,S=Math.max(-this.reverseMax,p-a*(x*.65)*t));else{const I=6.5*t;Math.abs(S)<=I?S=0:S-=Math.sign(S)*I}S>b&&(S-=(S-b)*Math.min(1,5*t));const M=Math.min(1,Math.abs(S)/7.2),A=1-Math.min(.22,Math.abs(S)/this.topSpeed*.2),_=S>=-.1?1:-1;this.isDrifting=c&&Math.abs(S)>12&&Math.abs(l)>.15;const w=this.isDrifting?1.28*(this.driftBonus*.85):1,C=l*this.turnRate*M*A*w*_,H=1-Math.exp(-(this.isDrifting?16:11.5)*t);if(this.yawRate+=(C-this.yawRate)*H,this.yaw+=this.yawRate*t,o&&!this.isDrifting&&Math.abs(l)<.05&&h.onRoad&&S>8){let V=(Math.atan2(-h.tangent.x,-h.tangent.z)-this.yaw+Math.PI)%(Math.PI*2)-Math.PI;V<-Math.PI&&(V+=Math.PI*2),Math.abs(V)<.35&&(this.yaw+=V*.65*t)}const D=l*.48;this.steerAngle+=(D-this.steerAngle)*(1-Math.exp(-16*t));const k=-Math.sin(this.yaw),F=-Math.cos(this.yaw),P=Math.cos(this.yaw),U=-Math.sin(this.yaw),z=this.isDrifting?2.8*u.grip:10.5*this.baseGrip*u.grip,N=y*Math.max(0,1-Math.min(1,z*t));if(this.isDrifting?(S*=1-.18*t,this.driftIntensity=Math.min(1,this.driftIntensity+5*t)):this.driftIntensity=Math.max(0,this.driftIntensity-6*t),this.vx=k*S+P*N,this.vz=F*S+U*N,this.speed=S,this.vy=0,this.x+=this.vx*t,this.z+=this.vz*t,this.hitBarrier=!1,n){const I=n.queryPoint(this.x,this.z,this.sampleIndex);if(this.sampleIndex=I.sampleIndex,this.trackT=I.t,this.y+=(I.surfaceY-this.y)*Math.min(1,18*t),I.hitBarrier){this.hitBarrier=!0;const V=Math.sign(I.lateralOffset)*(n.barrierLimit-.3);this.x=I.centerPos.x+I.right.x*V,this.z=I.centerPos.z+I.right.z*V;const Q=this.vx*I.right.x+this.vz*I.right.z;Math.sign(Q)===Math.sign(I.lateralOffset)&&(this.vx-=I.right.x*Q*1.25,this.vz-=I.right.z*Q*1.25),this.vx*=.78,this.vz*=.78,this.speed*=.78}}const B=r>0?.032:this.isBraking?-.045:0,G=-l*Math.min(1,Math.abs(S)/25)*.075;this.pitchLean+=(B-this.pitchLean)*Math.min(1,10*t),this.rollLean+=(G-this.rollLean)*Math.min(1,10*t);const $=Math.min(1,Math.abs(this.speed)/b),J=$*3.6%1;this.rpmNormalized=.2+J*.65+$*.15}getDisplayKmh(){return Math.round(Math.abs(this.speed)*3.6)}getGear(){if(this.speed<-.5)return"R";const t=this.getDisplayKmh();return t<5?"N":t<45?"1":t<85?"2":t<130?"3":t<170?"4":"5"}resetToTrack(t){const e=t.queryPoint(this.x,this.z,this.sampleIndex);this.x=e.centerPos.x,this.y=e.centerPos.y+.15,this.z=e.centerPos.z,this.yaw=Math.atan2(-e.tangent.x,-e.tangent.z),this.vx=0,this.vz=0,this.vy=0,this.speed=0,this.yawRate=0,this.isFlipping=!1,this.flipPitch=0,this.flipRoll=0,this.flipYaw=0,this.flipPitchVel=0,this.flipRollVel=0,this.flipYawVel=0,this.flipTimer=0}static resolveCarCollision(t,e,{aIsPlayer:n=!1,bIsPlayer:s=!1}={}){const o={hit:!1,flipped:!1,intensity:0,flipX:0,flipY:0,flipZ:0};if(t.isFlipping||e.isFlipping)return o;const r=e.x-t.x,a=e.z-t.z,l=Math.hypot(r,a),c=2.45;if(l<=.001||l>=c)return o;const h=r/l,d=a/l,u=c-l,f=t.mass+e.mass;t.x-=h*u*(e.mass/f),t.z-=d*u*(e.mass/f),e.x+=h*u*(t.mass/f),e.z+=d*u*(e.mass/f);const m=e.vx-t.vx,v=e.vz-t.vz,g=m*h+v*d,p=g<0?-g:0;t.justCollided=!0,e.justCollided=!0,t.collisionIntensity=p,e.collisionIntensity=p;const y=t.vx*h+t.vz*d,b=e.vx*h+e.vz*d,x=y-b>0;if(g<0){const _=-1.38*g/(1/t.mass+1/e.mass);t.vx-=_/t.mass*h,t.vz-=_/t.mass*d,e.vx+=_/e.mass*h,e.vz+=_/e.mass*d}let E=!1,S=0,M=0,A=0;if(p>=od){const _=x?e:t;if(p>=((_===t?n:s)?Zx:od)){const H=_===e?h:-h,D=_===e?d:-d,k=H*Math.cos(_.yaw)+D*-Math.sin(_.yaw),F=Math.sign(k)||1,P=H*.75+Math.cos(_.yaw)*F*.55,U=D*.75+-Math.sin(_.yaw)*F*.55,z=Math.hypot(P,U)||1;E=_.beginFlip(P/z,U/z,p),E&&(S=_.x,M=_.y+.6,A=_.z)}}return{hit:!0,flipped:E,intensity:p,flipX:S,flipY:M,flipZ:A}}}class pu{constructor({physics:t,model:e}){this.physics=t,this.model=e,this.syncVisual(0)}syncVisual(t){const e=this.physics;if(this.model.root.position.set(e.x,e.y,e.z),e.isFlipping){this.model.root.rotation.set(e.flipPitch,e.yaw+e.flipYaw,e.flipRoll),this.model.setSteeringAngle(0),this.model.setSuspensionLean({pitch:0,roll:0}),this.model.setBraking(!1),this.model.spinWheels((18+Math.abs(e.flipPitchVel)*2)*t);return}this.model.root.rotation.set(0,e.yaw,0),this.model.setSteeringAngle(e.steerAngle),this.model.spinWheels(e.speed*t/Math.max(.25,e.spec.blueprint.wheelRadius)),this.model.setSuspensionLean({pitch:e.pitchLean,roll:e.rollLean}),this.model.setBraking(e.isBraking)}dispose(){this.model.dispose()}}function mu(i,t){const e=i.checkpointsCount||8,n=[];for(let r=0;r<e;r++){const a=(r+1)/(e+1),l=t.getFrameAtT(a);n.push({index:r,t:a,position:l.position,tangent:l.tangent,right:l.right,radius:i.trackWidth*.95})}const s=t.getFrameAtT(0),o={t:0,position:s.position,tangent:s.tangent,right:s.right,width:i.trackWidth};return{checkpoints:n,finishLine:o}}function Jx(i){const t=[];if(!i||!i.id)return{valid:!1,errors:["Missing track specification"]};if(!Array.isArray(i.controlPoints)||i.controlPoints.length<6)return t.push("Track needs at least 6 spline control points"),{valid:!1,errors:t};const e=new Xr(i.controlPoints,360),n=e.getPointAt(0),s=e.getPointAt(1),o=Math.hypot(n.x-s.x,n.y-s.y,n.z-s.z);o>.1&&t.push(`Track loop is not closed (gap=${o.toFixed(2)}m)`),e.totalLength<400&&t.push(`Track length too short (${e.totalLength.toFixed(1)}m)`),i.trackWidth<10&&t.push("Track width too narrow for racing");const{checkpoints:r,finishLine:a}=mu(i,e);r.length<4&&t.push("Track must have at least 4 checkpoints");for(let l=1;l<r.length;l++)r[l].t<=r[l-1].t&&t.push("Checkpoints are not strictly ordered");return(!a||!a.tangent)&&t.push("Missing finish line frame"),{valid:t.length===0,errors:t,totalLength:e.totalLength,checkpointsCount:r.length}}class Qx{constructor(t,e){this.trackSpec=t,this.spline=e,this.halfRoad=t.trackWidth/2,this.shoulderWidth=3.2,this.barrierLimit=this.halfRoad+this.shoulderWidth}queryPoint(t,e,n=null){const s=this.spline.samples,o=s.length;let r=0,a=1/0;if(n!==null&&n>=0&&n<o){for(let p=-28;p<=28;p++){const y=(n+p+o)%o,b=s[y].position,x=t-b.x,E=e-b.z,S=x*x+E*E;S<a&&(a=S,r=y)}a>1600&&(n=null)}if(n===null)for(let g=0;g<o;g++){const p=s[g].position,y=t-p.x,b=e-p.z,x=y*y+b*b;x<a&&(a=x,r=g)}const l=s[r],c=t-l.position.x,h=e-l.position.z,d=c*l.right.x+h*l.right.z,u=Math.abs(d),f=u<=this.halfRoad,m=!f&&u<=this.barrierLimit,v=u>this.barrierLimit;return{sampleIndex:r,t:l.t,surfaceY:l.position.y,centerPos:l.position,tangent:l.tangent,right:l.right,lateralOffset:d,absLateral:u,onRoad:f,onShoulder:m,hitBarrier:v,surfaceType:f?this.trackSpec.surface:"offroad"}}}function tb(i){const t=document.createElement("canvas");t.width=512,t.height=1024;const e=t.getContext("2d"),n=i==="sand"?"#c49654":i==="snow"?"#d8e6f4":"#2a303a";if(e.fillStyle=n,e.fillRect(0,0,512,1024),i==="asphalt"){const o=e.createLinearGradient(90,0,210,0);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.5,"rgba(0,0,0,0.2)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(90,0,120,1024);const r=e.createLinearGradient(302,0,422,0);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.5,"rgba(0,0,0,0.2)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(302,0,120,1024)}for(let o=0;o<6500;o++){const r=o*197%512,a=o*577%1024;e.fillStyle=i==="snow"?o%2===0?"rgba(255,255,255,0.4)":"rgba(148,163,184,0.16)":i==="sand"?o%2===0?"rgba(130,82,30,0.2)":"rgba(255,244,214,0.12)":o%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.16)",e.fillRect(r,a,2,2)}e.fillStyle=i==="snow"?"#38bdf8":"#f8fafc",e.fillRect(16,0,12,1024),e.fillRect(484,0,12,1024),e.fillStyle=i==="snow"?"#0ea5e9":"#facc15";for(let o=24;o<1024;o+=128)e.fillRect(250,o,12,68);const s=new Xe(t);return s.wrapS=Ti,s.wrapT=ze,s.colorSpace=me,s.anisotropy=8,s}function eb(){const i=document.createElement("canvas");i.width=256,i.height=64;const t=i.getContext("2d"),e=16;for(let s=0;s<64;s+=e)for(let o=0;o<256;o+=e){const r=(o/e+s/e)%2===0;t.fillStyle=r?"#0f172a":"#ffffff",t.fillRect(o,s,e,e)}const n=new Xe(i);return n.wrapS=ze,n.wrapT=ze,n.colorSpace=me,n}function nb(){const i=document.createElement("canvas");i.width=512,i.height=128;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,512,0);e.addColorStop(0,"#0f172a"),e.addColorStop(.5,"#1e3a8a"),e.addColorStop(1,"#0f172a"),t.fillStyle=e,t.fillRect(0,0,512,128),t.fillStyle="#38bdf8",t.fillRect(0,6,512,6),t.fillStyle="#facc15",t.fillRect(0,116,512,6),t.fillStyle="#ffffff",t.font="900 42px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("VELOCITY RUSH",256,66);const n=new Xe(i);return n.colorSpace=me,n}function ib(i,t,e,n){const s=new ne,o=[],r=t.samples,a=r.length,l=i.trackWidth/2,c=l+3.2,h=c+.15,d=[],u=[],f=[],m=[],v=[],g=[],p=[],y=[];for(let ft=0;ft<=a;ft++){const Nt=r[ft%a],pt=Nt.position,R=Nt.right,T=ft/a*(t.totalLength/16);d.push(pt.x-R.x*l,pt.y+.04,pt.z-R.z*l),d.push(pt.x+R.x*l,pt.y+.04,pt.z+R.z*l),u.push(0,T,1,T),m.push(pt.x-R.x*c,pt.y-.02,pt.z-R.z*c),m.push(pt.x+R.x*c,pt.y-.02,pt.z+R.z*c);const rt=Math.floor(ft/4)%2===0?[.86,.22,.22]:[.94,.95,.97];if(v.push(rt[0],rt[1],rt[2],rt[0],rt[1],rt[2]),p.push(pt.x-R.x*h,pt.y+.42,pt.z-R.z*h),p.push(pt.x-R.x*h,pt.y+.88,pt.z-R.z*h),p.push(pt.x+R.x*h,pt.y+.42,pt.z+R.z*h),p.push(pt.x+R.x*h,pt.y+.88,pt.z+R.z*h),ft<a){const lt=ft*2;f.push(lt,lt+1,lt+2,lt+1,lt+3,lt+2),g.push(lt,lt+1,lt+2,lt+1,lt+3,lt+2);const it=ft*4;y.push(it,it+1,it+4,it+1,it+5,it+4),y.push(it+2,it+6,it+3,it+3,it+6,it+7)}}const b=new _e;b.setAttribute("position",new Xt(d,3)),b.setAttribute("uv",new Xt(u,2)),b.setIndex(f),b.computeVertexNormals();const x=tb(i.surface),E=new yn({map:x,roughness:i.surface==="snow"?.38:i.surface==="sand"?.82:.55,metalness:i.surface==="asphalt"?.18:.06,clearcoat:i.surface==="asphalt"?.35:.08,clearcoatRoughness:.28,envMapIntensity:.85}),S=new Z(b,E);S.receiveShadow=!0,s.add(S),o.push(b,x,E);const M=new _e;M.setAttribute("position",new Xt(m,3)),M.setAttribute("color",new Xt(v,3)),M.setIndex(g),M.computeVertexNormals();const A=new bt({vertexColors:!0,roughness:.78}),_=new Z(M,A);_.receiveShadow=!0,s.add(_),o.push(M,A);const w=new _e;w.setAttribute("position",new Xt(p,3)),w.setIndex(y),w.computeVertexNormals();const C=new yn({color:14081768,metalness:.88,roughness:.22,clearcoat:.55,clearcoatRoughness:.2,envMapIntensity:1.1,side:en});s.add(new Z(w,C)),o.push(w,C);const H=6,D=Math.floor(a/H)*2,k=new Lt(.2,.95,.2),F=new bt({color:6583435,metalness:.6,roughness:.35}),P=new nn(k,F,D),U=new ye;let z=0;for(let ft=0;ft<a;ft+=H){const Nt=r[ft];for(const pt of[-1,1]){if(z>=D)break;U.position.set(Nt.position.x+Nt.right.x*pt*(h+.12),Nt.position.y+.45,Nt.position.z+Nt.right.z*pt*(h+.12)),U.rotation.y=Math.atan2(Nt.tangent.x,Nt.tangent.z),U.updateMatrix(),P.setMatrixAt(z++,U.matrix)}}P.instanceMatrix.needsUpdate=!0,s.add(P),o.push(k,F);const N=new pn(2.5,.22);N.rotateX(-Math.PI/2);const B=new Te({color:16317180,transparent:!0,opacity:.75});for(let ft=0;ft<10;ft++){const Nt=Math.floor(ft/2),pt=ft%2===0?-1:1,T=(-(6+Nt*7.5)/t.totalLength%1+1)%1,K=t.getFrameAtT(T),rt=new Z(N,B);rt.position.set(K.position.x+K.right.x*pt*3,K.position.y+.06,K.position.z+K.right.z*pt*3),rt.rotation.y=Math.atan2(-K.tangent.x,-K.tangent.z),s.add(rt)}o.push(N,B);const G=new ne;G.position.set(n.position.x,n.position.y+.065,n.position.z),G.rotation.y=Math.atan2(-n.tangent.x,-n.tangent.z);const $=eb();$.repeat.set(3,1);const J=new pn(i.trackWidth,3);J.rotateX(-Math.PI/2);const I=new Te({map:$});G.add(new Z(J,I));const V=new bt({color:3359061,metalness:.78,roughness:.28}),Q=new Lt(.7,7.6,.7);for(const ft of[-l-.9,l+.9]){const Nt=new Z(Q,V);Nt.position.set(ft,3.8,0),Nt.castShadow=!0,G.add(Nt)}const tt=nb(),ht=new Lt(i.trackWidth+2.4,1.65,.85),X=new bt({color:1976635,metalness:.7,roughness:.3}),st=new Te({map:tt}),ut=new Z(ht,[X,X,X,X,st,st]);ut.position.set(0,6.9,0),G.add(ut);const dt=new Lt(2.8,.52,.2),Mt=new Z(dt,V);Mt.position.set(0,5.75,.45),G.add(Mt);const W=new Zi(.14,12),Ot=new Te({color:2278750});for(const ft of[-.9,-.3,.3,.9]){const Nt=new Z(W,Ot);Nt.position.set(ft,5.75,.56),G.add(Nt)}s.add(G),o.push($,J,I,V,Q,tt,ht,X,st,dt,W,Ot);const Ht=new Me(.2,.26,3,12),Vt=new bt({color:3718648,emissive:959977,emissiveIntensity:.7,metalness:.5});for(const ft of e)for(const Nt of[-1,1]){const pt=new Z(Ht,Vt);pt.position.set(ft.position.x+ft.right.x*Nt*(l+.65),ft.position.y+1.5,ft.position.z+ft.right.z*Nt*(l+.65)),s.add(pt)}return o.push(Ht,Vt),{group:s,dispose(){for(const ft of o)ft.dispose()}}}function Qt(i,t,e=1337){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=n^n>>>13|0,n=Math.imul(n,1274126177),((n^n>>>16)>>>0)/4294967296}function rd(i){return i*i*i*(i*(i*6-15)+10)}function sb(i,t,e=101){const n=Math.floor(i),s=Math.floor(t),o=i-n,r=t-s,a=rd(o),l=rd(r),c=Qt(n,s,e),h=Qt(n+1,s,e),d=Qt(n,s+1,e),u=Qt(n+1,s+1,e);return c+(h-c)*a+(d-c)*l+(c-h-d+u)*a*l}function Vn(i,t,e=101,n=4){let s=0,o=.5,r=1,a=0;for(let l=0;l<n;l++)s+=sb(i*r,t*r,e+l*977)*o,a+=o,o*=.5,r*=2.05;return s/a}function ob(i="grass"){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(e.fillStyle="#e6e6e6",e.fillRect(0,0,256,256),i==="sand")for(let s=0;s<256;s+=6)e.fillStyle=s%12===0?"rgba(255,255,255,0.22)":"rgba(120,75,20,0.14)",e.fillRect(0,s,256,3);else if(i==="snow")for(let s=0;s<2200;s++){const o=s*173%256,r=s*389%256;e.fillStyle=s%2===0?"rgba(255,255,255,0.35)":"rgba(148,185,225,0.18)",e.fillRect(o,r,3,2)}else for(let s=0;s<4200;s++){const o=s*199%256,r=s*467%256;e.fillStyle=s%2===0?"rgba(255,255,255,0.16)":"rgba(0,0,0,0.14)",e.fillRect(o,r,2,2)}const n=new Xe(t);return n.wrapS=ze,n.wrapT=ze,n.repeat.set(36,36),n.colorSpace=me,n}function gu(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="rgb(128,128,255)",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)for(let s=0;s<256;s+=8){const o=Math.sin(s*.08+n*.05)*28;t.fillStyle=`rgb(${Math.round(128+o)},${Math.round(128-o*.6)},245)`,t.fillRect(s,n,8,4)}const e=new Xe(i);return e.wrapS=ze,e.wrapT=ze,e.repeat.set(22,22),e}function Vs({spline:i,trackWidth:t,size:e=940,segments:n=96,detailKind:s="grass",heightFn:o,colorFn:r,roughness:a=.88,metalness:l=.02}){const c=new pn(e,e,n,n);c.rotateX(-Math.PI/2),c.translate(95,0,15);const h=c.attributes.position,d=new Float32Array(h.count*3),u=i.samples,f=3,m=t*.5+4.4;for(let y=0;y<h.count;y++){const b=h.getX(y),x=h.getZ(y);let E=1/0,S=0;for(let D=0;D<u.length;D+=f){const k=u[D].position,F=b-k.x,P=x-k.z,U=F*F+P*P;U<E&&(E=U,S=k.y)}const M=Math.sqrt(E),A=o(b,x,M);let _=A;if(M<m+24){const D=S-.45,k=Math.max(0,Math.min(1,(M-m)/24)),F=k*k*(3-2*k);_=D+(A-D)*F,M<m&&(_=Math.min(_,D))}h.setY(y,_);const[w,C,H]=r(b,_,x,M);d[y*3]=w,d[y*3+1]=C,d[y*3+2]=H}c.setAttribute("color",new Be(d,3)),c.computeVertexNormals();const v=ob(s),g=new bt({map:v,vertexColors:!0,roughness:a,metalness:l,envMapIntensity:.55}),p=new Z(c,g);return p.receiveShadow=!0,{mesh:p,dispose(){c.dispose(),v.dispose(),g.dispose()}}}function wn(i,t,e,n){const s=n*n,o=e.samples;for(let r=0;r<o.length;r+=3){const a=o[r].position,l=i-a.x,c=t-a.z;if(l*l+c*c<s)return!1}return!0}function rb(){const i=document.createElement("canvas");i.width=256,i.height=512;const t=i.getContext("2d");t.fillStyle="#1e293b",t.fillRect(0,0,256,512);for(let n=10;n<500;n+=22){t.fillStyle="#334155",t.fillRect(0,n-4,256,4);for(let s=10;s<244;s+=22){const o=Qt(s,n,77);o>.72?t.fillStyle="#fef08a":o>.45?t.fillStyle="#7dd3fc":o>.2?t.fillStyle="#3b82f6":t.fillStyle="#0f172a",t.fillRect(s,n,16,14)}}const e=new Xe(i);return e.wrapS=ze,e.wrapT=ze,e.colorSpace=me,e.anisotropy=4,e}function vu({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ne,s=[],o=[],r=Vs({spline:i,trackWidth:t.trackWidth,segments:e==="low"?56:84,detailKind:"concrete",heightFn:()=>-.35,colorFn:(M,A,_,w)=>w<28?[.28,.31,.36]:[.2,.26,.24],roughness:.9});n.add(r.mesh),s.push(r);const a=rb(),l=new bt({map:a,emissive:1981023,emissiveMap:a,emissiveIntensity:.48,roughness:.25,metalness:.55}),c=new yn({color:165063,emissive:223649,emissiveIntensity:.22,roughness:.1,metalness:.8,clearcoat:.9}),h=new bt({color:4674921,roughness:.72,metalness:.2});s.push(a,l,c,h);const d=new Lt(1,1,1),u=new Me(.12,.3,1,8);s.push(d,u);const f=e==="low"?60:e==="medium"?105:145;let m=0;for(let M=-125;M<=315&&m<f;M+=40)for(let A=-280;A<=290&&m<f;A+=40){const _=M+(Qt(M,A,11)-.5)*14,w=A+(Qt(M,A,22)-.5)*14;if(!wn(_,w,i,22))continue;const C=13+Qt(M,A,33)*12,H=13+Qt(M,A,44)*12,D=26+Qt(M,A,55)*70,k=Qt(M,A,66)>.65,F=6,P=new Z(d,h);P.scale.set(C*1.12,F,H*1.12),P.position.set(_,F/2-.4,w),n.add(P);const U=new Z(d,k?c:l);if(U.scale.set(C,D,H),U.position.set(_,D/2-.4,w),U.castShadow=e==="high",n.add(U),D>44){const $=new Z(d,k?c:l);$.scale.set(C*.68,11,H*.68),$.position.set(_,D+11/2-.4,w),n.add($);const J=new Z(u,h);J.scale.set(1,10,1),J.position.set(_,D+11+4.5,w),n.add(J)}const z=new Lt(C*.72,.55,H*.72),N=new Te({color:k?3718648:Qt(M,A,77)>.5?16020150:16436245}),B=new Z(z,N);B.position.set(_,(D>44?D+11:D)-.3,w),n.add(B),s.push(z,N),D>65&&o.push({mesh:B,phase:m*.6}),m+=1}const v=new Lt(2.4,1,2.4);for(let M=0;M<i.samples.length;M+=14){const A=i.samples[M];if(A.position.y>2){const _=A.position.y+.6,w=new Z(v,h);w.scale.y=_,w.position.set(A.position.x,_/2-.5,A.position.z),n.add(w)}}s.push(v);const g=new Me(.11,.16,6.4,8),p=new Lt(1.6,.1,.12),y=new Lt(.7,.14,.32),b=new bt({color:4674921,metalness:.75,roughness:.3}),x=new Te({color:16707722});s.push(g,p,y,b,x);const E=e==="low"?28:16;let S=e==="high"?18:e==="medium"?10:0;for(let M=0;M<i.samples.length;M+=E){const A=i.samples[M],_=M/E%2===0?1:-1,w=A.position.x+A.right.x*_*(t.trackWidth*.5+4.1),C=A.position.z+A.right.z*_*(t.trackWidth*.5+4.1),H=new ne;H.position.set(w,A.position.y,C),H.rotation.y=Math.atan2(A.right.x*-_,A.right.z*-_);const D=new Z(g,b);D.position.y=3.2;const k=new Z(p,b);k.position.set(0,6.3,.75),k.rotation.y=Math.PI/2;const F=new Z(y,x);if(F.position.set(0,6.2,1.35),H.add(D,k,F),S>0&&M%(E*3)===0){const P=new Sr(16769162,1.35,28,2);P.position.set(0,6.1,1.35),H.add(P),S-=1}n.add(H)}return{group:n,update(M){for(const A of o)A.mesh.scale.y=.7+Math.sin(M*2.5+A.phase)*.3},dispose(){for(const M of s)M.dispose()}}}function ab({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ne,s=[],o=Vs({spline:i,trackWidth:t.trackWidth,segments:e==="low"?68:104,detailKind:"grass",heightFn:(w,C,H)=>{const D=Vn(w*.009,C*.009,211,4),k=1-Math.abs(Vn(w*.006,C*.006,313,3)*2-1),F=Math.max(0,(H-36)*.38);return(D-.35)*26+k*24+Math.min(68,F)},colorFn:(w,C)=>C>28?[.94,.96,.99]:C>19?[.48,.52,.56]:C>10?[.24,.48,.25]:[.19,.45,.21]});n.add(o.mesh),s.push(o);const r=e==="low"?95:e==="medium"?175:240,a=new Me(.24,.38,3,7),l=new bt({color:6044193,roughness:.95}),c=new un(2.3,3.6,8),h=new un(1.8,3.2,8),d=new un(1.2,2.8,8),u=new bt({color:1532728,roughness:.82,envMapIntensity:.35}),f=new nn(a,l,r),m=new nn(c,u,r),v=new nn(h,u,r),g=new nn(d,u,r);s.push(a,l,c,h,d,u);const p=new ye;let y=0;for(let w=0;w<r*3&&y<r;w++){const C=-180+Qt(w,1,101)*560,H=-280+Qt(w,2,102)*580;if(!wn(C,H,i,18))continue;const k=(Vn(C*.009,H*.009,211,4)-.35)*26+6;if(k>22)continue;const F=.85+Qt(w,3,103)*.85;p.scale.setScalar(F),p.position.set(C,k+1.5*F,H),p.updateMatrix(),f.setMatrixAt(y,p.matrix),p.position.set(C,k+4*F,H),p.updateMatrix(),m.setMatrixAt(y,p.matrix),p.position.set(C,k+6*F,H),p.updateMatrix(),v.setMatrixAt(y,p.matrix),p.position.set(C,k+7.9*F,H),p.updateMatrix(),g.setMatrixAt(y,p.matrix),y+=1}f.count=m.count=v.count=g.count=y,f.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,n.add(f,m,v,g);const b=new cc(2.2,1),x=new bt({color:6583435,roughness:.92}),E=new nn(b,x,48);let S=0;for(let w=0;w<160&&S<48;w++){const C=-160+Qt(w,4,151)*520,H=-260+Qt(w,5,152)*540;wn(C,H,i,15)&&(wn(C,H,i,34)||(p.position.set(C,4+Qt(w,6,153)*6,H),p.rotation.set(Qt(w,7,154)*3,Qt(w,8,155)*3,0),p.scale.set(.7+Qt(w,9,156),.55+Qt(w,10,157)*.6,.8),p.updateMatrix(),E.setMatrixAt(S++,p.matrix)))}E.count=S,E.instanceMatrix.needsUpdate=!0,n.add(E),s.push(b,x);const M=new Nn(t.trackWidth*.68,2.5,10,20,Math.PI),A=new Lt(.8,.35,1.8),_=new Te({color:16707722});s.push(M,A,_);for(const w of[.33,.365,.4]){const C=i.getFrameAtT(w),H=new Z(M,x);H.position.set(C.position.x,C.position.y-.5,C.position.z),H.rotation.y=Math.atan2(C.tangent.x,C.tangent.z),n.add(H);const D=new Z(A,_);D.position.set(C.position.x,C.position.y+t.trackWidth*.52,C.position.z),D.rotation.y=Math.atan2(C.tangent.x,C.tangent.z),n.add(D)}return{group:n,update(){},dispose(){for(const w of s)w.dispose()}}}function lb({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ne,s=[],o=Vs({spline:i,trackWidth:t.trackWidth,segments:e==="low"?64:96,detailKind:"grass",heightFn:(N,B,G)=>Math.hypot(N-105,B-10)<98&&G>16?-3.8:(Vn(N*.011,B*.011,401,4)-.4)*16+Math.max(0,(G-50)*.16),colorFn:(N,B)=>B<.35?[.78,.71,.52]:B>9?[.22,.52,.25]:[.25,.62,.28]});n.add(o.mesh),s.push(o);const r=gu(),a=new pn(940,940);a.rotateX(-Math.PI/2),a.translate(95,.12,15);const l=new yn({color:165063,normalMap:r,normalScale:new xt(.55,.55),roughness:.05,metalness:.28,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,envMapIntensity:1.35,transparent:!0,opacity:.92}),c=new Z(a,l);n.add(c),s.push(r,a,l);const h=e==="low"?75:145,d=new Me(.24,.36,3.2,7),u=new bt({color:7029795,roughness:.92}),f=new hc(2.3,1),m=new bt({color:2525507,roughness:.86}),v=new nn(d,u,h),g=new nn(f,m,h);s.push(d,u,f,m);const p=new ye;let y=0;for(let N=0;N<h*3&&y<h;N++){const B=-170+Qt(N,4,201)*540,G=-260+Qt(N,5,202)*560;if(Math.hypot(B-105,G-10)<102||!wn(B,G,i,17))continue;const $=.8+Qt(N,6,203)*.75,J=(Vn(B*.011,G*.011,401,4)-.4)*14;p.scale.setScalar($),p.position.set(B,Math.max(.5,J)+1.5*$,G),p.updateMatrix(),v.setMatrixAt(y,p.matrix),p.position.set(B,Math.max(.5,J)+4.1*$,G),p.updateMatrix(),g.setMatrixAt(y,p.matrix),y+=1}v.count=g.count=y,v.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,n.add(v,g);const b=new Lt(6.4,3.6,5.2),x=new bt({color:16116952,roughness:.85}),E=new un(5.1,2.9,4);E.rotateY(Math.PI/4);const S=new bt({color:11817737,roughness:.8}),M=new Lt(1.3,1.1,5.3),A=new Te({color:16707722}),_=new Lt(.9,2.2,.9);s.push(b,x,E,S,M,A,_);for(const[N,B]of[[-40,-60],[-46,-38],[258,35],[130,265]]){if(!wn(N,B,i,16))continue;const G=new ne,$=new Z(b,x);$.position.y=1.8;const J=new Z(M,A);J.position.y=2;const I=new Z(E,S);I.position.y=4.9;const V=new Z(_,S);V.position.set(1.6,5.2,0),G.add($,J,I,V),G.position.set(N,.6,B),n.add(G)}const w=new Lt(4.2,.4,14),C=new Z(w,u);C.position.set(22,.65,10),n.add(C),s.push(w);const H=[],D=new Lt(2.8,.85,6.2),k=new bt({color:16317180,roughness:.35}),F=new Me(.08,.1,6.2,8),P=new un(2.3,5.4,3),U=new bt({color:16096779,roughness:.6}),z=new bt({color:15680580,roughness:.6});return s.push(D,k,F,P,U,z),[0,Math.PI].forEach((N,B)=>{const G=new ne,$=new Z(D,k),J=new Z(F,u);J.position.y=3.1;const I=new Z(P,B===0?U:z);I.position.y=3.3,G.add($,J,I),n.add(G),H.push({mesh:G,phase:N,radiusX:34+B*14,radiusZ:24+B*10})}),{group:n,update(N){r.offset.x=N*.02,r.offset.y=N*.015;for(const B of H){const G=N*.18+B.phase;B.mesh.position.set(105+Math.cos(G)*B.radiusX,.4,10+Math.sin(G)*B.radiusZ),B.mesh.rotation.y=-G}},dispose(){for(const N of s)N.dispose()}}}function cb({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ne,s=[],o=Vs({spline:i,trackWidth:t.trackWidth,segments:e==="low"?64:96,detailKind:"sand",heightFn:(M,A,_)=>{const w=(Vn(M*.011,A*.011,601,4)-.42)*16,C=Math.sin(M*.045+A*.025)*1.4;return w+C+Math.max(0,(_-55)*.16)},colorFn:(M,A)=>A>10?[.76,.42,.25]:[.91,.76,.46],roughness:.94});n.add(o.mesh),s.push(o);const r=new Me(10,14,14,8),a=new Me(6.5,9,8,8),l=new bt({color:12144172,roughness:.88,metalness:.08,envMapIntensity:.45}),c=new bt({color:14250818,roughness:.84,metalness:.06,envMapIntensity:.5});s.push(r,a,l,c);const h=e==="low"?18:30;let d=0;for(let M=0;M<110&&d<h;M++){const A=-210+Qt(M,7,301)*610,_=-300+Qt(M,8,302)*620;if(!wn(A,_,i,30))continue;const w=.8+Qt(M,9,303)*1.4,C=new ne,H=new Z(r,l);H.position.y=6;const D=new Z(a,c);D.position.y=16,C.add(H,D),C.scale.set(w,.8+Qt(M,10,304)*.8,w),C.position.set(A,0,_),C.rotation.y=Qt(M,11,305)*Math.PI,n.add(C),d+=1}const u=i.getFrameAtT(.45),f=new Nn(t.trackWidth*.85,2.8,8,18,Math.PI),m=new Z(f,l);m.position.set(u.position.x,u.position.y-1.2,u.position.z),m.rotation.y=Math.atan2(u.tangent.x,u.tangent.z),n.add(m),s.push(f);const v=e==="low"?55:115,g=new Me(.3,.36,3.8,8),p=new Me(.2,.24,1.5,7),y=new bt({color:2980423,roughness:.85}),b=new nn(g,y,v),x=new nn(p,y,v);s.push(g,p,y);const E=new ye;let S=0;for(let M=0;M<v*3&&S<v;M++){const A=-180+Qt(M,12,310)*560,_=-270+Qt(M,13,311)*580;if(!wn(A,_,i,17))continue;const w=.75+Qt(M,14,312)*.75,C=(Vn(A*.011,_*.011,601,4)-.42)*16;E.scale.setScalar(w),E.rotation.set(0,Qt(M,15,313)*Math.PI,0),E.position.set(A,C+1.8*w,_),E.updateMatrix(),b.setMatrixAt(S,E.matrix),E.position.set(A+.65*w,C+2.3*w,_),E.rotation.z=-.35,E.updateMatrix(),x.setMatrixAt(S,E.matrix),S+=1}return b.count=x.count=S,b.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,n.add(b,x),{group:n,update(){},dispose(){for(const M of s)M.dispose()}}}function hb({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ne,s=[],o=[],r=Vs({spline:i,trackWidth:t.trackWidth,segments:e==="low"?64:96,detailKind:"sand",heightFn:(g,p,y)=>{if(y>46)return-4.2;const b=(Vn(g*.015,p*.015,701,3)-.35)*6;return Math.max(-.2,b+.5)},colorFn:(g,p)=>p<.75?[.95,.87,.63]:[.2,.66,.32]});n.add(r.mesh),s.push(r);const a=gu(),l=new pn(1150,1150);l.rotateX(-Math.PI/2),l.translate(95,-.22,15);const c=new yn({color:1357990,normalMap:a,normalScale:new xt(.62,.62),roughness:.06,metalness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.4,transparent:!0,opacity:.93});n.add(new Z(l,c)),s.push(a,l,c);const h=new Me(.2,.3,2.2,7),d=new bt({color:9132596,roughness:.92}),u=new Lt(.55,.08,3.2),f=new bt({color:1483594,roughness:.75});s.push(h,d,u,f);const m=e==="low"?36:68;let v=0;for(let g=0;g<280&&v<m;g++){const p=-120+Qt(g,15,401)*440,y=-260+Qt(g,16,402)*540;if(!wn(p,y,i,16)||wn(p,y,i,40))continue;const b=new ne,x=(Qt(g,17,403)-.5)*.25,E=new Z(h,d);E.position.y=1.1,E.rotation.z=x*.6;const S=new Z(h,d);S.position.set(-x*.9,3.1,0),S.rotation.z=x*1.2;const M=new Z(h,d);M.position.set(-x*2.2,5,0),M.rotation.z=x*1.8;const A=new ne;A.position.set(-x*2.8,6,0);for(let _=0;_<6;_++){const w=new Z(u,f),C=_/6*Math.PI*2;w.rotation.y=C,w.rotation.x=.28,w.position.set(Math.sin(C)*1.4,-.2,Math.cos(C)*1.4),A.add(w)}b.add(E,S,M,A),b.position.set(p,.2,y),n.add(b),o.push({mesh:A,phase:g*.5}),v+=1}return{group:n,update(g){a.offset.x=g*.025,a.offset.y=-g*.015;for(const p of o)p.mesh.rotation.z=Math.sin(g*1.5+p.phase)*.07},dispose(){for(const g of s)g.dispose()}}}function db({spline:i,trackSpec:t,graphicsQuality:e="medium"}){const n=new ne,s=[],o=Vs({spline:i,trackWidth:t.trackWidth,segments:e==="low"?64:96,detailKind:"snow",heightFn:(H,D,k)=>Math.hypot(H-105,D-10)<88&&k>16?-1.8:(Vn(H*.01,D*.01,801,4)-.38)*20+Math.max(0,(k-38)*.28),colorFn:(H,D)=>D<.2?[.72,.87,.98]:D>22?[.78,.84,.9]:[.94,.97,1],roughness:.6});n.add(o.mesh),s.push(o);const r=new Zi(92,40);r.rotateX(-Math.PI/2);const a=new yn({color:13628671,roughness:.05,metalness:.32,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.45}),l=new Z(r,a);l.position.set(105,.1,10),n.add(l),s.push(r,a);const c=e==="low"?85:160,h=new Me(.24,.38,3,7),d=new bt({color:6044964,roughness:.92}),u=new un(2.3,3.5,8),f=new un(1.75,3.1,8),m=new un(1.15,2.7,8),v=new bt({color:14412542,roughness:.72}),g=new nn(h,d,c),p=new nn(u,v,c),y=new nn(f,v,c),b=new nn(m,v,c);s.push(h,d,u,f,m,v);const x=new ye;let E=0;for(let H=0;H<c*3&&E<c;H++){const D=-180+Qt(H,18,501)*560,k=-280+Qt(H,19,502)*580;if(Math.hypot(D-105,k-10)<94||!wn(D,k,i,18))continue;const F=.8+Qt(H,20,503)*.85,P=Math.max(.5,(Vn(D*.01,k*.01,801,4)-.38)*18);x.scale.setScalar(F),x.position.set(D,P+1.4*F,k),x.updateMatrix(),g.setMatrixAt(E,x.matrix),x.position.set(D,P+3.8*F,k),x.updateMatrix(),p.setMatrixAt(E,x.matrix),x.position.set(D,P+5.7*F,k),x.updateMatrix(),y.setMatrixAt(E,x.matrix),x.position.set(D,P+7.5*F,k),x.updateMatrix(),b.setMatrixAt(E,x.matrix),E+=1}g.count=p.count=y.count=b.count=E,g.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,n.add(g,p,y,b);const S=new Lt(6.8,3.8,5.4),M=new bt({color:8146219,roughness:.88}),A=new Lt(1.6,1.2,5.5),_=new Te({color:16707722}),w=new un(5.4,2.9,4);w.rotateY(Math.PI/4);const C=new bt({color:16317180,roughness:.6});s.push(S,M,A,_,w,C);for(const[H,D]of[[-42,-55],[255,25],[135,265]]){if(!wn(H,D,i,16))continue;const k=new Z(S,M);k.position.set(H,2,D);const F=new Z(A,_);F.position.set(H,2.2,D);const P=new Z(w,C);P.position.set(H,5.2,D),n.add(k,F,P)}return{group:n,update(){},dispose(){for(const H of s)H.dispose()}}}const ub={"neon-city":vu,"alpine-mountain":ab,"crystal-lake":lb,"golden-desert":cb,"tropical-island":hb,"snow-valley":db};function fb({trackId:i,scene:t,graphicsQuality:e="medium"}){const n=Ji(i),s=Jx(n);if(!s.valid)throw new Error(`Track validation failed: ${s.errors.join(", ")}`);const o=new Xr(n.controlPoints,480),{checkpoints:r,finishLine:a}=mu(n,o),l=new Qx(n,o),c=ib(n,o,r,a);t.add(c.group);const d=(ub[n.id]||vu)({spline:o,trackSpec:n,graphicsQuality:e});return t.add(d.group),{trackSpec:n,spline:o,checkpoints:r,finishLine:a,collision:l,update(u){d.update(u)},dispose(){t.remove(c.group),t.remove(d.group),c.dispose(),d.dispose()}}}const ad={balanced:{id:"balanced",label:"Balanced Racer",speedFactor:1,cornerBrakeBias:1,overtakeAggression:.7,lineNoise:.4},speed_specialist:{id:"speed_specialist",label:"Speed Specialist",speedFactor:1.04,cornerBrakeBias:.9,overtakeAggression:.8,lineNoise:.5},careful:{id:"careful",label:"Careful Driver",speedFactor:.94,cornerBrakeBias:1.18,overtakeAggression:.45,lineNoise:.25},overtaker:{id:"overtaker",label:"Aggressive Overtaker",speedFactor:1.01,cornerBrakeBias:.96,overtakeAggression:1,lineNoise:.55},corner_expert:{id:"corner_expert",label:"Smooth Cornering Expert",speedFactor:.99,cornerBrakeBias:1.06,overtakeAggression:.72,lineNoise:.15}},ld=[{name:"Turbo Tiger",carId:"thunder-x",color:"#f97316",personality:"speed_specialist"},{name:"Speedy Fox",carId:"velocity-r",color:"#06b6d4",personality:"corner_expert"},{name:"Rocket Racer",carId:"phantom-v12",color:"#8b5cf6",personality:"overtaker"},{name:"Blue Falcon",carId:"falcon-gt",color:"#3b82f6",personality:"balanced"},{name:"Lightning Leo",carId:"lightning-zx",color:"#eab308",personality:"speed_specialist"},{name:"Nitro Nova",carId:"neon-bolt",color:"#22c55e",personality:"overtaker"},{name:"Captain Drift",carId:"eclipse-gt",color:"#ec4899",personality:"corner_expert"},{name:"Flash Rider",carId:"aero-sprint",color:"#14b8a6",personality:"balanced"},{name:"Storm Dash",carId:"storm-racer",color:"#ef4444",personality:"careful"}],cd={easy:{id:"easy",throttleCap:.78,corneringScale:.82,overtakeRate:.4,lookAheadBonus:0},normal:{id:"normal",throttleCap:.9,corneringScale:.95,overtakeRate:.75,lookAheadBonus:2},hard:{id:"hard",throttleCap:.99,corneringScale:1.06,overtakeRate:1,lookAheadBonus:4}};function pb(i="normal"){return cd[i]||cd.normal}function mb({physics:i,spline:t,laneOffset:e=0,lookAheadSamples:n=12}){const s=t.samples.length,o=i.sampleIndex??0,r=Math.round(Math.max(7,Math.min(24,n+Math.abs(i.speed)*.2))),a=(o+r)%s,l=(o+r+12)%s,c=t.samples[o],h=t.samples[a],d=t.samples[l],u=h.position.x+h.right.x*e,f=h.position.z+h.right.z*e,m=u-i.x,v=f-i.z;let p=(Math.atan2(-m,-v)-i.yaw+Math.PI)%(Math.PI*2)-Math.PI;p<-Math.PI&&(p+=Math.PI*2);const y=c.tangent.x*d.tangent.x+c.tangent.z*d.tangent.z,b=Math.max(0,1-Math.max(-1,Math.min(1,y)));return{targetPos:{x:u,z:f},angleError:p,curvature:b}}function gb({selfRacer:i,allRacers:t,trackWidth:e,preferredLane:n=0,aggression:s=.7}){const o=e*.34;let r=n;const a=-Math.sin(i.physics.yaw),l=-Math.cos(i.physics.yaw),c=Math.cos(i.physics.yaw),h=-Math.sin(i.physics.yaw);let d=null,u=18;for(const f of t){if(f===i)continue;const m=f.physics.x-i.physics.x,v=f.physics.z-i.physics.z,g=m*a+v*l,p=m*c+v*h;g>1.5&&g<u&&Math.abs(p)<2.8&&(u=g,d={lateralDist:p,forwardDist:g})}if(d&&s>.25){const f=d.lateralDist>=0?-1:1;r=Math.max(-o,Math.min(o,n+f*3.8*s))}return r}class vb{constructor({id:t,name:e,physics:n,personalityId:s="balanced",difficulty:o="normal",preferredLane:r=0}){this.id=t,this.name=e,this.physics=n,this.personality=ad[s]||ad.balanced,this.difficulty=pb(o),this.preferredLane=r,this.currentLane=r,this.stuckTimer=0,this.recoverTimer=0}computeInput(t,e,n,s){if(this.physics.speed<2.5?this.stuckTimer+=t:this.stuckTimer=0,this.stuckTimer>2.8)return this.stuckTimer=0,this.physics.resetToTrack(n),{throttle:.7,brake:0,steer:0,handbrake:!1};const o=gb({selfRacer:this,allRacers:s,trackWidth:n.trackSpec.trackWidth,preferredLane:this.preferredLane,aggression:this.personality.overtakeAggression*this.difficulty.overtakeRate});this.currentLane+=(o-this.currentLane)*Math.min(1,3.5*t);const r=mb({physics:this.physics,spline:e,laneOffset:this.currentLane,lookAheadSamples:10+this.difficulty.lookAheadBonus}),a=Math.max(-1,Math.min(1,r.angleError*1.9)),l=Math.max(17,this.physics.topSpeed*this.difficulty.throttleCap*this.personality.speedFactor*(1-r.curvature*.55*this.personality.cornerBrakeBias/this.difficulty.corneringScale));let c=this.difficulty.throttleCap*this.personality.speedFactor,h=0;return this.physics.speed>l+3?(c=0,h=Math.min(.85,(this.physics.speed-l)*.08)):Math.abs(r.angleError)>.7&&this.physics.speed>20&&(c=.25,h=.35),{throttle:Math.max(0,Math.min(1,c)),brake:h,steer:a,handbrake:Math.abs(r.angleError)>.85&&this.physics.speed>24}}}class yb{constructor({scene:t,count:e,difficulty:n,trackSpec:s,startingSlots:o,spline:r}){this.scene=t,this.drivers=[],this.controllers=[];for(let a=0;a<e;a++){const l=ld[a%ld.length],c=o[a],h=rn(l.carId),d=new gc({vehicleSpec:h,x:c.x,y:c.y,z:c.z,yaw:c.yaw});d.sampleIndex=c.sampleIndex,d.trackT=c.t;const u=pc.create(l.carId,{paint_color:l.color,finish:"metallic",stripe_style:a%2===0?"twin":"side-flash",stripe_color:"#ffffff"});this.scene.add(u.root);const f=new pu({physics:d,model:u}),m=new vb({id:`ai_${a}`,name:l.name,physics:d,personalityId:l.personality,difficulty:n,preferredLane:(a%3-1)*2.4});this.drivers.push(m),this.controllers.push(f)}}updatePhysics(t,e,n,s,o){for(const r of this.drivers){if(r.physics.isFlipping){r.physics.step(t,{throttle:0,brake:0,steer:0,handbrake:!1},n,s,!1);continue}const a=r.computeInput(t,e,n,o);r.physics.step(t,a,n,s,!1)}}syncVisuals(t){for(const e of this.controllers)e.syncVisual(t)}dispose(){for(const t of this.controllers)this.scene.remove(t.model.root),t.dispose();this.controllers=[],this.drivers=[]}}function xb({spline:i,totalCompetitors:t,playerStartMode:e="back"}){const n=[],s=i.totalLength;for(let l=0;l<t;l++){const c=Math.floor(l/2),h=l%2===0?-1:1,u=(-(8+c*7.5)/s%1+1)%1,f=i.getFrameAtT(u),m=h*3,v=Math.floor(u*i.sampleCount)%i.sampleCount;n.push({gridIndex:l,t:u,sampleIndex:v,x:f.position.x+f.right.x*m,y:f.position.y+.08,z:f.position.z+f.right.z*m,yaw:Math.atan2(-f.tangent.x,-f.tangent.z)})}let o=t-1;e==="front"?o=0:e==="middle"?o=Math.floor((t-1)/2):e==="random"&&(o=Math.floor(Math.random()*t));const r=n[o],a=n.filter((l,c)=>c!==o);return{playerSlot:r,aiSlots:a,allSlots:n}}class bb{constructor({checkpoints:t,finishLine:e,totalLaps:n=3}){this.checkpoints=t,this.finishLine=e,this.totalLaps=n,this.states=new Map}registerRacer(t,e=.98){this.states.set(t,{racerId:t,currentLap:1,completedLaps:0,nextCheckpointIdx:0,checkpointsPassedInLap:0,finished:!1,lapStartMs:0,finishTimeMs:null,lapTimesMs:[],bestLapMs:null,lastT:e,wrongWay:!1})}getState(t){return this.states.get(t)}updateRacer(t,e,n){const s=this.states.get(t);if(!s||s.finished)return{event:null,state:s};const o=this.checkpoints.length;let r=null;if(e.sampleIndex!==null&&e.speed>4&&(-Math.sin(e.yaw),-Math.cos(e.yaw)),s.nextCheckpointIdx<o){const d=this.checkpoints[s.nextCheckpointIdx],u=e.x-d.position.x,f=e.z-d.position.z;if(Math.hypot(u,f)<=d.radius){const v=-Math.sin(e.yaw),g=-Math.cos(e.yaw);v*d.tangent.x+g*d.tangent.z>.15&&(s.nextCheckpointIdx+=1,s.checkpointsPassedInLap+=1,r={type:"checkpoint",checkpointIndex:s.nextCheckpointIdx,total:o})}}const a=s.lastT,l=e.trackT;s.lastT=l;const c=a>.82&&l<.18;if(a<.18&&l>.82?s.wrongWay=!0:l>a&&l-a<.3&&(s.wrongWay=!1),c){const d=-Math.sin(e.yaw),u=-Math.cos(e.yaw);if(d*this.finishLine.tangent.x+u*this.finishLine.tangent.z>.2&&s.checkpointsPassedInLap>=o){const m=Math.max(1e3,Math.round(n-s.lapStartMs));s.lapTimesMs.push(m),(s.bestLapMs===null||m<s.bestLapMs)&&(s.bestLapMs=m),s.completedLaps+=1,s.lapStartMs=n,s.nextCheckpointIdx=0,s.checkpointsPassedInLap=0,s.completedLaps>=this.totalLaps?(s.finished=!0,s.finishTimeMs=Math.round(n),r={type:"race_finish",lapDuration:m,bestLapMs:s.bestLapMs}):(s.currentLap=s.completedLaps+1,r={type:"lap_complete",completedLap:s.completedLaps,nextLap:s.currentLap,isFinalLap:s.currentLap===this.totalLaps,lapDuration:m})}}return{event:r,state:s}}getNormalizedProgress(t,e){const n=this.states.get(t);if(!n)return 0;if(n.finished)return this.totalLaps+10-(n.finishTimeMs||0)*1e-7;let s=e.trackT;return n.checkpointsPassedInLap===0&&s>.78&&(s-=1),n.completedLaps+s}}class _b{constructor(t){this.lapManager=t,this.positions=new Map,this.orderedRacers=[]}update(t){const e=t.map(n=>({racer:n,progress:this.lapManager.getNormalizedProgress(n.id,n.physics)}));return e.sort((n,s)=>s.progress-n.progress),this.orderedRacers=e.map(n=>n.racer),e.forEach((n,s)=>{this.positions.set(n.racer.id,s+1)}),this.orderedRacers}getPosition(t){return this.positions.get(t)||1}}const Le={COUNTDOWN:"countdown",RACING:"racing",PAUSED:"paused",FINISHED:"finished"};function wb({orderedRacers:i,lapManager:t,raceElapsedMs:e}){return i.map((n,s)=>{const o=t.getState(n.id);let r=o==null?void 0:o.finishTimeMs;if(!r){const l=Math.max(.1,t.getNormalizedProgress(n.id,n.physics)),c=Math.round(e/l*t.totalLaps);r=Math.max(Math.round(e)+(s+1)*450,c)}const a=(o==null?void 0:o.bestLapMs)||Math.max(1e3,Math.round(r/Math.max(1,t.totalLaps)));return{name:n.name,car_id:n.carId,is_player:!!n.isPlayer,position:s+1,total_time_ms:r,best_lap_ms:a}})}class hd{constructor({config:t,trackData:e,playerPhysics:n,playerName:s="Player",playerCarId:o,aiDrivers:r,onCountdownTick:a,onRaceEvent:l,onFinish:c}){this.config=t,this.trackData=e,this.playerPhysics=n,this.aiDrivers=r,this.onCountdownTick=a||(()=>{}),this.onRaceEvent=l||(()=>{}),this.onFinish=c||(()=>{}),this.phase=Le.COUNTDOWN,this.countdownSeconds=3.5,this.lastCountdownNum=4,this.lapManager=new bb({checkpoints:e.checkpoints,finishLine:e.finishLine,totalLaps:t.laps}),this.positionManager=new _b(this.lapManager),this.timer=new Wx,this.playerRacer={id:"player",name:s,carId:o,isPlayer:!0,physics:n},this.allRacers=[this.playerRacer,...r.map(h=>({id:h.id,name:h.name,carId:h.physics.spec.id,isPlayer:!1,physics:h.physics}))];for(const h of this.allRacers)this.lapManager.registerRacer(h.id,h.physics.trackT);this.lastPlayerPos=this.allRacers.length,this.lastBestLapMs=null,this._collisionEventCool=0}static createGrid(t,e,n){return xb({spline:t.spline,totalCompetitors:e,playerStartMode:n})}setPaused(t){this.phase!==Le.FINISHED&&(t?(this._prePausePhase=this.phase,this.phase=Le.PAUSED,this.timer.pause()):this.phase===Le.PAUSED&&(this.phase=this._prePausePhase||Le.RACING,this.phase===Le.RACING&&this.timer.start()))}step(t,e,n){if(this.phase===Le.PAUSED||this.phase===Le.FINISHED)return;if(this.phase===Le.COUNTDOWN){this.countdownSeconds-=t;const c=Math.ceil(this.countdownSeconds);c!==this.lastCountdownNum&&c>=1&&c<=3&&(this.lastCountdownNum=c,this.onCountdownTick(String(c))),this.countdownSeconds<=.4&&(this.phase=Le.RACING,this.timer.start(),this.onCountdownTick("GO!"));return}const s=this.timer.tick(t);this.playerPhysics.step(t,e,this.trackData.collision,this.config.weather,this.config.steeringAssist),n.updatePhysics(t,this.trackData.spline,this.trackData.collision,this.config.weather,this.allRacers);let o=null;for(let c=0;c<this.allRacers.length;c++)for(let h=c+1;h<this.allRacers.length;h++){const d=this.allRacers[c],u=this.allRacers[h],f=gc.resolveCarCollision(d.physics,u.physics,{aIsPlayer:d.isPlayer,bIsPlayer:u.isPlayer});f.hit&&(!o||f.intensity>o.intensity)&&(o={...f,involvesPlayer:d.isPlayer||u.isPlayer})}this._collisionEventCool>0&&(this._collisionEventCool-=t),o&&(o.flipped||this._collisionEventCool<=0)&&(this._collisionEventCool=o.flipped?.9:.32,this.onRaceEvent({type:"collision",intensity:o.intensity,flipped:o.flipped,involvesPlayer:o.involvesPlayer,x:o.flipX,y:o.flipY,z:o.flipZ}));for(const c of this.allRacers){const{event:h}=this.lapManager.updateRacer(c.id,c.physics,s);c.isPlayer&&h&&(h.type==="lap_complete"&&(this.lastBestLapMs===null||h.lapDuration<this.lastBestLapMs)&&(this.lastBestLapMs=h.lapDuration,h.newBestLap=!0),this.onRaceEvent(h))}const r=this.positionManager.update(this.allRacers),a=this.positionManager.getPosition("player");a!==this.lastPlayerPos&&(a<this.lastPlayerPos&&s>2500&&this.onRaceEvent({type:"position_up",position:a}),this.lastPlayerPos=a);const l=this.lapManager.getState("player");if(l!=null&&l.finished){this.phase=Le.FINISHED,this.timer.pause();const c=wb({orderedRacers:r,lapManager:this.lapManager,raceElapsedMs:s}),h=Math.round(l.lapTimesMs.reduce((d,u)=>d+u,0)/Math.max(1,l.lapTimesMs.length));this.onFinish({playerPosition:a,totalTimeMs:l.finishTimeMs,bestLapMs:l.bestLapMs,averageLapMs:h,standings:c})}}}const dd={morning:{skyTop:"#1a6fc4",skyMid:"#7ec8f8",skyHorizon:"#ffe8b8",fog:15266559,sunPos:[140,72,-110],sunColor:16773577,sunIntensity:1.75,hemiSky:15267071,hemiGround:7041664,hemiIntensity:1.05,fillColor:16766629,fillIntensity:.35,rimColor:9684477,rimIntensity:.28,stars:!1,exposure:1.12},afternoon:{skyTop:"#0274b8",skyMid:"#45c4f7",skyHorizon:"#e8f6ff",fog:13954047,sunPos:[85,140,65],sunColor:16775920,sunIntensity:1.9,hemiSky:15267583,hemiGround:5595248,hemiIntensity:1.1,fillColor:12442101,fillIntensity:.32,rimColor:16777215,rimIntensity:.22,stars:!1,exposure:1.18},sunset:{skyTop:"#1a1548",skyMid:"#c4455e",skyHorizon:"#ffb070",fog:16557426,sunPos:[-150,36,-120],sunColor:16752220,sunIntensity:1.65,hemiSky:16769192,hemiGround:3878251,hemiIntensity:.95,fillColor:16742981,fillIntensity:.42,rimColor:16760952,rimIntensity:.38,stars:!1,exposure:1.08},night:{skyTop:"#04070f",skyMid:"#0c1528",skyHorizon:"#1a3358",fog:923440,sunPos:[95,110,-80],sunColor:11061488,sunIntensity:.85,hemiSky:3900100,hemiGround:461590,hemiIntensity:.72,fillColor:3718648,fillIntensity:.28,rimColor:8490232,rimIntensity:.35,stars:!0,exposure:.95}};function Mb(i,t){const e=document.createElement("canvas");e.width=1024,e.height=512;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,512);s.addColorStop(0,i.skyTop),s.addColorStop(.42,i.skyMid),s.addColorStop(.66,i.skyHorizon),s.addColorStop(1,i.skyHorizon),n.fillStyle=s,n.fillRect(0,0,1024,512);const o=n.createRadialGradient(512,380,20,512,380,420);if(o.addColorStop(0,"rgba(255,255,255,0.18)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,200,1024,312),i.stars)for(let c=0;c<420;c++){const h=c*7919%1024,d=c*3571%250,u=.25+c*17%75/100;n.fillStyle=`rgba(255,255,255,${u})`,n.fillRect(h,d,c%7===0?2:1,c%7===0?2:1)}const r=t==="cloudy"||t==="rain"?58:26,a=t==="cloudy"||t==="rain"?.4:.24;for(let c=0;c<r;c++){const h=c*137%1024,d=90+c*53%160,u=40+c*29%70,f=10+c*11%16,m=n.createRadialGradient(h,d,2,h,d,u);m.addColorStop(0,`rgba(255,255,255,${a})`),m.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=m,n.beginPath(),n.ellipse(h,d,u,f,0,0,Math.PI*2),n.fill()}const l=new Xe(e);return l.colorSpace=me,l}class Sb{constructor({scene:t,renderer:e,timeOfDay:n="afternoon",weather:s="clear",graphicsQuality:o="medium"}){this.scene=t,this.renderer=e;const r=dd[n]||dd.afternoon,a=s==="cloudy"||s==="rain"?.78:1;e?(this.envTarget=fu(e,n),this.scene.environment=this.envTarget.texture,e.toneMappingExposure=r.exposure*(s==="rain"?.92:1)):this.envTarget=null,this.skyTex=Mb(r,s),this.skyGeo=new sn(620,48,28),this.skyMat=new Te({map:this.skyTex,side:Ue,fog:!1}),this.skyDome=new Z(this.skyGeo,this.skyMat),this.skyDome.position.set(95,0,15),this.scene.add(this.skyDome);const l=new Zi(r.stars?28:48,32),c=new Te({color:r.stars?13358561:r.sunColor,transparent:!0,opacity:r.stars?.22:.35,fog:!1,depthWrite:!1});this.halo=new Z(l,c),this.celestialGeo=new Zi(r.stars?14:22,28),this.celestialMat=new Te({color:r.stars?14870768:r.sunColor,fog:!1}),this.celestial=new Z(this.celestialGeo,this.celestialMat);const h=95+r.sunPos[0]*2.5,d=r.sunPos[1]*2.35,u=15+r.sunPos[2]*2.5;this.halo.position.set(h,d,u),this.celestial.position.set(h,d,u),this.halo.lookAt(95,0,15),this.celestial.lookAt(95,0,15),this.scene.add(this.halo),this.scene.add(this.celestial),this.haloGeo=l,this.haloMat=c;const f=s==="rain"||s==="snow"?.0022:s==="cloudy"?.0016:95e-5;if(this.scene.fog=new wo(r.fog,f),this.hemiLight=new Ao(r.hemiSky,r.hemiGround,r.hemiIntensity*a),this.scene.add(this.hemiLight),this.sunLight=new Dn(r.sunColor,r.sunIntensity*a),this.sunLight.position.set(...r.sunPos),this.sunLight.castShadow=o==="high",this.sunLight.castShadow){this.sunLight.shadow.mapSize.set(2048,2048);const m=80;this.sunLight.shadow.camera.left=-m,this.sunLight.shadow.camera.right=m,this.sunLight.shadow.camera.top=m,this.sunLight.shadow.camera.bottom=-m,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=320,this.sunLight.shadow.bias=-25e-5}this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.fillLight=new Dn(r.fillColor,r.fillIntensity*a),this.fillLight.position.set(-r.sunPos[0]*.6,40,-r.sunPos[2]*.4),this.scene.add(this.fillLight),this.rimLight=new Dn(r.rimColor,r.rimIntensity*a),this.rimLight.position.set(r.sunPos[2]*.3,55,-r.sunPos[0]*.5),this.scene.add(this.rimLight),this.ambientBoost=new vy(r.hemiSky,.12*a),this.scene.add(this.ambientBoost)}update(t){this.sunLight.castShadow&&t&&this.sunLight.target.position.set(t.x,t.y,t.z)}dispose(){this.scene.remove(this.skyDome,this.celestial,this.halo,this.hemiLight,this.sunLight,this.sunLight.target,this.fillLight,this.rimLight,this.ambientBoost),this.skyGeo.dispose(),this.skyMat.dispose(),this.skyTex.dispose(),this.celestialGeo.dispose(),this.celestialMat.dispose(),this.haloGeo.dispose(),this.haloMat.dispose(),this.envTarget&&(this.envTarget.dispose(),this.scene.environment=null)}}class Eb{constructor({scene:t,weather:e="clear",graphicsQuality:n="medium"}){if(this.scene=t,this.weather=e,this.points=null,e!=="rain"&&e!=="snow")return;const s=n==="low"?260:n==="medium"?520:850,o=new Float32Array(s*3);for(let r=0;r<s;r++)o[r*3]=(Math.random()-.5)*90,o[r*3+1]=Math.random()*36,o[r*3+2]=(Math.random()-.5)*90;this.geo=new _e,this.geo.setAttribute("position",new Be(o,3)),this.mat=new So({color:e==="snow"?16777215:12248829,size:e==="snow"?.42:.24,transparent:!0,opacity:e==="snow"?.88:.62}),this.points=new $r(this.geo,this.mat),this.scene.add(this.points)}update(t,e){if(!this.points||!e)return;this.points.position.set(e.x,e.y,e.z);const n=this.geo.attributes.position,s=this.weather==="snow"?7.5:32,o=this.weather==="snow"?2.2:.8;for(let r=0;r<n.count;r++){let a=n.getY(r)-s*t,l=n.getX(r)+Math.sin(a*.3+r)*o*t;a<-2&&(a=34),n.setXY(r,l,a)}n.needsUpdate=!0}dispose(){this.points&&(this.scene.remove(this.points),this.geo.dispose(),this.mat.dispose(),this.points=null)}}class Tb{constructor({scene:t,maxParticles:e=220}){this.scene=t,this.maxParticles=e,this.particles=[],this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3);for(let n=0;n<e;n++)this.particles.push({active:!1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.6,sizeBoost:1}),this.positions[n*3+1]=-999;this.geo=new _e,this.geo.setAttribute("position",new Be(this.positions,3)),this.geo.setAttribute("color",new Be(this.colors,3)),this.mat=new So({size:.78,vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,blending:ks}),this.points=new $r(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.cursor=0}_spawn(t,e,n,s,o,r,a,l){const c=this.particles[this.cursor],h=this.cursor*3;this.cursor=(this.cursor+1)%this.maxParticles,c.active=!0,c.x=t,c.y=e,c.z=n,c.vx=s,c.vy=o,c.vz=r,c.life=a,c.maxLife=a,this.colors[h]=l[0],this.colors[h+1]=l[1],this.colors[h+2]=l[2]}emitTireEffect(t){if(Math.abs(t.speed)<6)return;const e=t.surfaceType==="sand"||t.surfaceType==="offroad",n=t.surfaceType==="snow",s=t.surfaceType==="wet";if(!(t.isDrifting||e||n||s&&Math.abs(t.speed)>16))return;const r=-Math.sin(t.yaw),a=-Math.cos(t.yaw),l=Math.cos(t.yaw),c=-Math.sin(t.yaw),h=e?[.85,.72,.45]:n?[.92,.96,1]:s?[.75,.9,1]:[.88,.88,.9];for(const d of[-.72,.72])this._spawn(t.x-r*1.45+l*d+(Math.random()-.5)*.25,t.y+.18,t.z-a*1.45+c*d+(Math.random()-.5)*.25,(Math.random()-.5)*1.6-r*1.2,.8+Math.random()*1.1,(Math.random()-.5)*1.6-a*1.2,.48,h)}emitCollisionBurst(t,e,n,s=12,o=!1){const r=o?42:18,a=.55+Math.min(1.6,s/18);for(let l=0;l<r;l++){const c=l%3!==0,h=(c?8:4)*a*(.5+Math.random()),d=Math.random()*Math.PI*2,u=Math.random()*Math.PI*.55,f=c?[1,.55+Math.random()*.35,.12+Math.random()*.2]:[.55,.58,.62];this._spawn(t+(Math.random()-.5)*.8,e+Math.random()*.6,n+(Math.random()-.5)*.8,Math.cos(d)*Math.sin(u)*h,Math.cos(u)*h*.85+2,Math.sin(d)*Math.sin(u)*h,c?.35+Math.random()*.35:.55+Math.random()*.4,f)}if(o)for(let l=0;l<10;l++)this._spawn(t,e+.4,n,(Math.random()-.5)*3,4+Math.random()*6,(Math.random()-.5)*3,.28,[1,.92,.55])}emitFlipTrail(t){t.isFlipping&&(Math.random()>.55||this._spawn(t.x+(Math.random()-.5)*1.2,t.y+.4+Math.random()*.8,t.z+(Math.random()-.5)*1.2,(Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2,.4,[1,.45+Math.random()*.3,.1]))}update(t){for(let e=0;e<this.maxParticles;e++){const n=this.particles[e];n.active&&(n.life-=t,n.life<=0?(n.active=!1,this.positions[e*3+1]=-999):(n.vy-=9*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,this.positions[e*3]=n.x,this.positions[e*3+1]=n.y,this.positions[e*3+2]=n.z))}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}dispose(){this.scene.remove(this.points),this.geo.dispose(),this.mat.dispose()}}async function Ab({container:i,onExitToHome:t}){var H,D;const e=document.createElement("div");e.className="vr-root",i.appendChild(e);const n=document.createElement("canvas");n.className="vr-canvas",e.appendChild(n);const s=document.createElement("div");s.className="vr-layer",e.appendChild(s);let o,r;try{[o,r]=await Promise.all([se.vrGetProfile(),se.vrGetConfig()])}catch(k){return s.innerHTML=`
      <div class="vr-modal-backdrop">
        <div class="vr-glass vr-modal-card" style="text-align:center;">
          <h2>Could Not Connect to Velocity Rush Server</h2>
          <p>${k.message||"Server unavailable"}</p>
          <button class="vr-btn vr-btn-primary" id="vr-err-home">Return to Game Center</button>
        </div>
      </div>
    `,s.querySelector("#vr-err-home").addEventListener("click",t),()=>e.remove()}let a=o.profile,l=o.garage,c="neon-city",h=!1,d=null,u=null;const f=new ax({canvas:n,graphicsQuality:((H=a.settings)==null?void 0:H.graphics_quality)||"medium"}),m=new mx((D=a.settings)==null?void 0:D.audio),v=new Ux({engine:f,canvas:n}),g=()=>{var k;m.unlock(),u||(k=m.music)==null||k.setMode("menu")};e.addEventListener("pointerdown",g,{once:!0});async function p(k){try{const F=await se.vrPatchProfile({expected_revision:a.revision,...k});return a=F.profile,l=F.garage,!0}catch(F){if(F.status===409){Pe("Profile updated on another device — reloading latest!");const P=await se.vrGetProfile();return a=P.profile,l=P.garage,!1}return Pe(F.message||"Save failed"),!1}}function y(){typeof u=="function"&&(u(),u=null)}function b(k){s.innerHTML="",k&&s.appendChild(k)}function x(){var F,P,U;y(),h=!1,d=null;const k=Ls(a.selected_car_id,l.customizations[a.selected_car_id]);v.mount(a.selected_car_id,k,{autoRotate:!0,offsetX:-1.1}),(F=m.engine)==null||F.update({active:!1}),(P=m.environment)==null||P.setEnvironment("neon-city",!1),m.ctx&&((U=m.music)==null||U.setMode("menu")),b(zx({profile:a,garage:l,onAction:z=>{var N;m.unlock(),(N=m.sfx)==null||N.playMenuClick(),z==="quick-race"?(h=!0,E({forQuickRace:!0})):z==="championship"?A():z==="garage"?(h=!1,E({forQuickRace:!1})):z==="tracks"?(h=!1,S()):z==="achievements"?_():z==="settings"?w(()=>x()):z==="exit-hub"&&t()}}))}function E({forQuickRace:k=!1}={}){y();const F=Ls(a.selected_car_id,l.customizations[a.selected_car_id]);v.mount(a.selected_car_id,F,{autoRotate:!0,offsetX:0}),b(Ox({profile:a,garage:l,showroom:v,onSaveAndSelect:async(P,U)=>{var N;(N=m.sfx)==null||N.playMenuClick(),await p({selected_car_id:P,customizations:{[P]:U}})&&Pe(`Saved & equipped ${rn(P).name}!`)},onContinueToRace:k?P=>{a.selected_car_id=P,S()}:null,onBack:()=>{var P;(P=m.sfx)==null||P.playMenuClick(),x()}}))}function S(){y(),b(Gx({selectedTrackId:c,bestLaps:a.best_laps||{},onSelectTrack:k=>{var F;(F=m.sfx)==null||F.playMenuClick(),c=k,M()},onBack:()=>{var k;(k=m.sfx)==null||k.playMenuClick(),h?E({forQuickRace:!0}):x()}}))}function M(){y(),b(Hx({carId:a.selected_car_id,trackId:c,settings:a.settings,championshipContext:d,onChangeCar:()=>E({forQuickRace:!0}),onChangeTrack:()=>S(),onStartRace:k=>{var F;(F=m.sfx)==null||F.playMenuClick(),C(k)},onBack:()=>{var k;(k=m.sfx)==null||k.playMenuClick(),d?A():S()}}))}async function A(){y();const k=await se.vrListChampionships().catch(()=>[]);b(Vx({profile:a,championships:k,onStartNewCup:async F=>{try{const P=await se.vrCreateChampionship(F);d=P,c=P.track_sequence[0],a.selected_car_id=P.car_id,M()}catch(P){Pe(P.message||"Could not start championship")}},onContinueCup:F=>{d=F,c=F.track_sequence[F.current_race_index],a.selected_car_id=F.car_id,M()},onBack:()=>x()}))}async function _(){y();const[k,F,P]=await Promise.all([se.vrGetAchievements().catch(()=>[]),se.vrGetHistory().catch(()=>[]),se.vrGetProfile().catch(()=>({profile:a,garage:l}))]);a=P.profile,l=P.garage,b($x({profile:a,achievements:k,cosmeticRewards:r.cosmetic_rewards||[],history:F,onClaimReward:async U=>{var z;try{const N=await se.vrClaimReward({reward_id:U,expected_revision:a.revision});a=N.profile,l=N.garage,(z=m.sfx)==null||z.playLapComplete(),Pe("Cosmetic unlocked! Try it in the Car Garage!"),_()}catch(N){Pe(N.message||"Could not unlock reward")}},onBack:()=>x()}))}function w(k){b(qx({settings:a.settings,onSaveSettings:async F=>{f.setGraphicsQuality(F.graphics_quality),m.applySettings(F.audio),await p({settings:F}),Pe("Settings saved!")},onBack:k}))}function C(k){var Ht,Vt,ft,Nt,pt;y(),f.stopLoop(),f.clearScene(),s.innerHTML="";const F=((Ht=a.settings)==null?void 0:Ht.graphics_quality)||"medium",P=fb({trackId:k.trackId,scene:f.scene,graphicsQuality:F}),U=new Sb({scene:f.scene,renderer:f.renderer,timeOfDay:k.timeOfDay,weather:k.weather,graphicsQuality:F}),z=new Eb({scene:f.scene,weather:k.weather,graphicsQuality:F}),N=new Tb({scene:f.scene,maxParticles:F==="low"?100:F==="high"?280:200}),B=hd.createGrid(P,k.competitors,k.startPosition),G=rn(k.carId),$=Ls(k.carId,l.customizations[k.carId]),J=new gc({vehicleSpec:G,x:B.playerSlot.x,y:B.playerSlot.y,z:B.playerSlot.z,yaw:B.playerSlot.yaw});J.sampleIndex=B.playerSlot.sampleIndex,J.trackT=B.playerSlot.t;const I=pc.create(k.carId,$);f.scene.add(I.root);const V=new pu({physics:J,model:I}),Q=new yb({scene:f.scene,count:k.competitors-1,difficulty:k.difficulty,trackSpec:P.trackSpec,startingSlots:B.aiSlots,spline:P.spline}),tt=new vx({camera:f.camera,distanceScale:((Vt=a.settings)==null?void 0:Vt.camera_distance)||1});tt.resetToPhysics(J);let ht=fc(),X=null,st;const ut=new Yx({container:s,spline:P.spline,totalLaps:k.laps,totalCompetitors:k.competitors,checkpointsCount:P.checkpoints.length,showFps:!!((ft=a.settings)!=null&&ft.show_fps),touchEnabled:ht,onPauseClick:()=>Mt(),onCameraClick:()=>{if(dt.phase!==Le.PAUSED){const R=tt.cycleMode();ut.showEventToast(`📷 ${R}`,1e3)}},onResetClick:()=>{dt.phase===Le.RACING&&(J.resetToTrack(P.collision),ut.showEventToast("↺ Car Reset to Track",1e3))},onToggleTouch:()=>(ht=!ht,ht||st==null||st.clear(),ht),onTouchControl:(R,T)=>{st==null||st.setTouchControl(R,T)}});m.unlock(),(Nt=m.environment)==null||Nt.setEnvironment(k.trackId,!0),(pt=m.music)==null||pt.setMode(k.musicEnabled?"race":"off");const dt=new hd({config:k,trackData:P,playerPhysics:J,playerCarId:k.carId,aiDrivers:Q.drivers,onCountdownTick:R=>{var T;ut.showCountdown(R),(T=m.sfx)==null||T.playCountdown(R)},onRaceEvent:R=>{var T,K,rt;if(R.type==="checkpoint")(T=m.sfx)==null||T.playCheckpoint();else if(R.type==="lap_complete")(K=m.sfx)==null||K.playLapComplete(),R.isFinalLap?ut.showEventToast("🔥 FINAL LAP!",2e3):R.newBestLap?ut.showEventToast("⚡ NEW PERSONAL BEST LAP!",1800):ut.showEventToast(`✓ Lap ${R.completedLap} Complete!`,1400);else if(R.type==="collision"){(rt=m.sfx)==null||rt.playCollision();const lt=R.intensity||10;N.emitCollisionBurst(R.x||J.x,R.y||J.y+.5,R.z||J.z,lt,!!R.flipped),R.involvesPlayer&&tt.addShake(R.flipped?.95:Math.min(.7,.22+lt*.028)),R.flipped&&ut.showEventToast("💥 FLIP-OUT!",1200)}else R.type==="position_up"&&ut.showEventToast(`🚀 Moved into #${R.position}!`,1200)},onFinish:async R=>{var rt,lt,it;(rt=m.engine)==null||rt.update({active:!1}),R.playerPosition===1?(lt=m.sfx)==null||lt.playVictory():(it=m.sfx)==null||it.playLapComplete();let T=null;try{T=await se.vrRecordRace({track_id:k.trackId,car_id:k.carId,laps:k.laps,competitors:k.competitors,difficulty:k.difficulty,time_of_day:k.timeOfDay,weather:k.weather,player_position:R.playerPosition,total_time_ms:R.totalTimeMs,best_lap_ms:R.bestLapMs,average_lap_ms:R.averageLapMs,standings:R.standings,championship_id:(d==null?void 0:d.championship_id)||null});const Dt=await se.vrGetProfile();a=Dt.profile,l=Dt.garage}catch{Pe("Race finished (offline — server record unavailable)")}if(d)try{d=await se.vrAdvanceChampionship(d.championship_id,{expected_revision:d.revision,race_entry:{race_index:d.current_race_index,track_id:k.trackId,player_position:R.playerPosition,points_awarded:0,total_time_ms:R.totalTimeMs,standings:R.standings}})}catch{}const K=Kx({results:R,savedRecord:T,raceConfig:k,championshipState:d,onRaceAgain:()=>C(k),onNextChampionshipRace:()=>{c=d.track_sequence[d.current_race_index],M()},onChangeCar:()=>E({forQuickRace:!0}),onChangeTrack:()=>S(),onMainMenu:()=>x(),onExitHub:()=>t()});s.appendChild(K)}});st=new gx({onPause:()=>Mt(),onCameraToggle:()=>{if(dt.phase!==Le.PAUSED){const R=tt.cycleMode();ut.showEventToast(`📷 ${R}`,1e3)}},onReset:()=>{dt.phase===Le.RACING&&(J.resetToTrack(P.collision),ut.showEventToast("↺ Car Reset to Track",1e3))}});function Mt(){var R;if(dt.phase!==Le.FINISHED){if(X){X.remove(),X=null,dt.setPaused(!1);return}dt.setPaused(!0),st.clear(),(R=m.engine)==null||R.update({active:!1}),X=jx({cameraLabel:tt.getModeLabel(),onResume:()=>Mt(),onRestart:()=>C(k),onToggleCamera:()=>tt.cycleMode(),onOpenSettings:()=>{X==null||X.remove(),X=null,w(()=>{s.innerHTML="",s.appendChild(ut.root),Mt()})},onQuitToMenu:()=>x()}),s.appendChild(X)}}const W=1/60;let Ot=0;f.startLoop((R,T)=>{var rt;if(dt.phase!==Le.PAUSED){Ot+=R;const lt=st.getDrivingInput(R);for(;Ot>=W;)dt.step(W,lt,Q),Ot-=W;if(V.syncVisual(R),Q.syncVisuals(R),P.update(T),z.update(R,J),U.update(J),dt.phase===Le.RACING){N.emitTireEffect(J),N.emitFlipTrail(J);for(const it of Q.drivers)N.emitFlipTrail(it.physics),it.physics.justCollided&&it.physics.isFlipping&&N.emitCollisionBurst(it.physics.x,it.physics.y+.4,it.physics.z,it.physics.collisionIntensity||12,!0);J.justCollided&&J.isFlipping&&N.emitCollisionBurst(J.x,J.y+.4,J.z,J.collisionIntensity||12,!0)}N.update(R)}tt.update(R,J);const K=dt.phase===Le.RACING||dt.phase===Le.COUNTDOWN;(rt=m.engine)==null||rt.update({rpmNormalized:J.rpmNormalized,speed:J.speed,isDrifting:J.isDrifting,isBraking:J.isBraking,isElectric:G.vehicleClass==="electric",active:K}),ut.update({playerPhysics:J,lapState:dt.lapManager.getState("player"),position:dt.positionManager.getPosition("player"),elapsedMs:dt.timer.elapsedMs,allRacers:dt.allRacers,fps:f.fps})}),u=()=>{var R,T;f.stopLoop(),st.dispose(),ut.dispose(),X==null||X.remove(),V.dispose(),f.scene.remove(I.root),Q.dispose(),N.dispose(),z.dispose(),U.dispose(),P.dispose(),(R=m.engine)==null||R.update({active:!1}),(T=m.environment)==null||T.setEnvironment(k.trackId,!1)}}return x(),()=>{y(),v.dispose(),m.dispose(),f.dispose(),e.remove()}}function Co(i,t=""){const e=document.createElement("div");return e.className=`skg-root ${t}`.trim(),i.appendChild(e),e}function Ro(i){const t=document.createElement("div");return t.className="skg-hud",i.appendChild(t),t}function Lo(i,{title:t,scoreText:e,onMenu:n,onHome:s}){let o=i.querySelector(".skg-topbar");return o||(o=document.createElement("div"),o.className="skg-topbar",i.appendChild(o)),o.innerHTML=`
    <div class="skg-row" style="gap:8px;">
      <button class="skg-btn skg-btn-ghost" data-act="home">← Home</button>
      <button class="skg-btn skg-btn-ghost" data-act="menu">☰ Menu</button>
    </div>
    <div class="skg-pill" data-title>${t||""}</div>
    <div class="skg-pill" data-score>${e||""}</div>
  `,o.querySelector('[data-act="home"]').onclick=s,o.querySelector('[data-act="menu"]').onclick=n,o}function Yr(i,t){const e=i.querySelector("[data-score]");e&&(e.textContent=t)}function bn(i,{title:t,bodyHtml:e,buttons:n}){Qi(i);const s=document.createElement("div");s.className="skg-overlay",s.innerHTML=`
    <div class="skg-panel">
      <h2>${t}</h2>
      <div class="skg-body">${e||""}</div>
      <div class="skg-stack" style="margin-top:16px;" data-actions></div>
    </div>
  `;const o=s.querySelector("[data-actions]");for(const r of n||[]){const a=document.createElement("button");a.className=`skg-btn ${r.className||"skg-btn-primary"}`,a.textContent=r.label,a.onclick=()=>{var l;r.close!==!1&&s.remove(),(l=r.onClick)==null||l.call(r)},o.appendChild(a)}return i.appendChild(s),s}function Qi(i){i.querySelectorAll(".skg-overlay").forEach(t=>t.remove())}function _n(i,t,e=1800){let n=i.querySelector(".skg-toast");n||(n=document.createElement("div"),n.className="skg-toast",i.appendChild(n)),n.textContent=t,n.style.display="block",clearTimeout(n._timer),n._timer=setTimeout(()=>{n.style.display="none"},e)}async function ns(i){try{const t=await se.getMyGameScores(i);return(t==null?void 0:t.scores)||{}}catch{return{}}}async function Wn(i,t){try{const e=await se.patchMyGameScores(i,t);return(e==null?void 0:e.scores)||t}catch{return t}}const oo=[{id:1,name:"Workshop Starter",type:"slide",size:3,goal:[1,2,3,4,5,6,7,8,0],start:[1,2,3,4,0,6,7,5,8]},{id:2,name:"Gear Shuffle",type:"slide",size:3,goal:[1,2,3,4,5,6,7,8,0],start:[2,8,3,1,0,4,7,6,5]},{id:3,name:"Bridge Bits",type:"bridge",cols:6,rows:4,map:["S.....",".##.#.","....#.","..P..G"],plankBudget:6},{id:4,name:"Big Bench",type:"slide",size:4,goal:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0],start:[1,2,3,4,5,6,7,8,9,10,0,11,13,14,15,12]},{id:5,name:"Canyon Crossing",type:"bridge",cols:7,rows:5,map:["S......",".###.#.","...#...",".#...#.","..P...G"],plankBudget:8},{id:6,name:"Master Inventor",type:"slide",size:4,goal:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0],start:[5,1,2,4,9,6,3,8,13,10,7,11,14,15,12,0]}],ud=["#f59e0b","#fbbf24","#f97316","#ea580c","#d97706","#b45309","#fcd34d","#fb923c","#fdba74","#fde68a","#c2410c","#92400e","#78350f","#a16207","#ca8a04"];async function Cb({container:i,onExitToHome:t}){const e=Co(i,"pw-root");e.style.background="linear-gradient(160deg, #fff7ed 0%, #fed7aa 40%, #fdba74 100%)";const n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=n.getContext("2d"),o=Ro(e);let r=0,a=[],l=new Set,c=0,h=0,d=0,u=!0,f=!1;const m=()=>oo[r];function v(){Lo(o,{title:`🧩 ${m().name}`,scoreText:`Moves ${h} · Stars ${d}`,onHome:()=>{k(),t()},onMenu:p}),Yr(o,`Moves ${h} · Stars ${d}`)}function g(P){r=Math.max(0,Math.min(oo.length-1,P));const U=m();if(h=0,f=!1,l=new Set,U.type==="slide")a=[...U.start];else{c=U.plankBudget;for(let z=0;z<U.rows;z++)for(let N=0;N<U.cols;N++)U.map[z][N]==="P"&&l.add(`${N},${z}`)}Qi(e),v()}function p(){const P=oo.map((U,z)=>`<button class="skg-level-card ${z===r?"active":""}" data-lv="${z}">
          ${U.id}. ${U.name}
        </button>`).join("");bn(e,{title:"Puzzle Workshop",bodyHtml:`
        <p>Slide wooden tiles into place, or lay bright planks to bridge the workshop floor. Ages 8–12 friendly!</p>
        <div class="skg-level-grid">${P}</div>
      `,buttons:[{label:"Continue",className:"skg-btn-amber",onClick:()=>{}},{label:"Reset Level",className:"skg-btn-ghost",onClick:()=>g(r)},{label:"Back to Game Center",className:"skg-btn-ghost",onClick:()=>{k(),t()}}]}),e.querySelectorAll("[data-lv]").forEach(U=>{U.addEventListener("click",()=>g(Number(U.dataset.lv)))})}function y(){return a.indexOf(0)}function b(P){const U=m();if(U.type!=="slide"||f)return;const z=y(),N=U.size,B=Math.floor(P/N),G=P%N,$=Math.floor(z/N),J=z%N;Math.abs(B-$)+Math.abs(G-J)===1&&(a[z]=a[P],a[P]=0,h++,v(),a.every((I,V)=>I===U.goal[V])&&M())}function x(P,U){const z=m(),N=24,B=n.clientWidth,G=n.clientHeight;if(z.type==="slide"){const tt=z.size,ht=Math.min(B,G)*.72,X=(B-ht)/2,st=(G-ht)/2+20,ut=ht/tt,dt=Math.floor((P-X)/ut),Mt=Math.floor((U-st)/ut);return dt<0||Mt<0||dt>=tt||Mt>=tt?null:Mt*tt+dt}const $=Math.min((B-N*2)/z.cols,(G-120)/z.rows),J=(B-$*z.cols)/2,I=(G-$*z.rows)/2+10,V=Math.floor((P-J)/$),Q=Math.floor((U-I)/$);return V<0||Q<0||V>=z.cols||Q>=z.rows?null:{c:V,r:Q}}function E(P,U){const z=m();if(z.type!=="bridge"||f)return;const N=z.map[U][P];if(N==="#"||N==="S"||N==="G"||N==="P")return;const B=`${P},${U}`;if(l.has(B))l.delete(B),c++,h++;else if(c>0)l.add(B),c--,h++;else{_n(e,"No planks left — remove one first!");return}v(),S()&&M()}function S(){const P=m();let U=null;const z=(G,$)=>{if(G<0||$<0||G>=P.cols||$>=P.rows)return!1;const J=P.map[$][G];return J==="#"?!1:J==="S"||J==="G"||J==="P"?!0:l.has(`${G},${$}`)};for(let G=0;G<P.rows;G++)for(let $=0;$<P.cols;$++)P.map[G][$]==="S"&&(U=[$,G]);const N=[U],B=new Set([`${U[0]},${U[1]}`]);for(;N.length;){const[G,$]=N.shift();if(P.map[$][G]==="G")return!0;for(const[J,I]of[[1,0],[-1,0],[0,1],[0,-1]]){const V=G+J,Q=$+I,tt=`${V},${Q}`;!B.has(tt)&&z(V,Q)&&(B.add(tt),N.push([V,Q]))}}return!1}function M(){f=!0;const P=Math.max(1,3-Math.floor(h/12));d+=P,Wn("puzzle-workshop",{stars:d}),v(),bn(e,{title:"Puzzle Solved!",bodyHtml:`<p>You fixed the contraption in <strong>${h}</strong> moves and earned <strong>${P}</strong> star${P>1?"s":""}.</p>`,buttons:[{label:r<oo.length-1?"Next Puzzle":"Play Again",className:"skg-btn-amber",onClick:()=>g(r<oo.length-1?r+1:0)},{label:"Level Select",className:"skg-btn-ghost",onClick:p}]})}function A(P,U,z,N,B){s.fillStyle=B,s.strokeStyle="rgba(120,53,15,0.35)",s.lineWidth=3,_(P,U,z,N,10),s.fill(),s.stroke(),s.strokeStyle="rgba(255,255,255,0.25)",s.beginPath(),s.moveTo(P+8,U+N*.3),s.lineTo(P+z-8,U+N*.3),s.stroke()}function _(P,U,z,N,B){s.beginPath(),s.moveTo(P+B,U),s.arcTo(P+z,U,P+z,U+N,B),s.arcTo(P+z,U+N,P,U+N,B),s.arcTo(P,U+N,P,U,B),s.arcTo(P,U,P+z,U,B),s.closePath()}function w(){const P=Math.min(window.devicePixelRatio||1,2),U=window.innerWidth,z=window.innerHeight;(n.width!==U*P||n.height!==z*P)&&(n.width=U*P,n.height=z*P,n.style.width=`${U}px`,n.style.height=`${z}px`),s.setTransform(P,0,0,P,0,0),s.clearRect(0,0,U,z),s.fillStyle="rgba(180,83,9,0.08)";for(let B=0;B<20;B++)s.fillRect(B*97%U,B*63%z,40,8);const N=m();if(N.type==="slide"){const B=N.size,G=Math.min(U,z)*.72,$=(U-G)/2,J=(z-G)/2+20,I=G/B;s.fillStyle="rgba(120,53,15,0.25)",_($-8,J-8,G+16,G+16,16),s.fill();for(let V=0;V<a.length;V++){const Q=a[V];if(!Q)continue;const tt=Math.floor(V/B),ht=V%B,X=$+ht*I+4,st=J+tt*I+4;A(X,st,I-8,I-8,ud[(Q-1)%ud.length]),s.fillStyle="#fff",s.font=`900 ${Math.floor(I*.35)}px Nunito,Segoe UI,sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(String(Q),X+(I-8)/2,st+(I-8)/2)}s.fillStyle="#78350f",s.font="800 16px Nunito,sans-serif",s.textAlign="center",s.fillText("Tap a tile next to the empty slot",U/2,J+G+36)}else{const B=Math.min((U-48)/N.cols,(z-140)/N.rows),G=(U-B*N.cols)/2,$=(z-B*N.rows)/2+10;s.fillStyle="#78350f",s.font="800 16px Nunito,sans-serif",s.textAlign="center",s.fillText(`Planks left: ${c}`,U/2,$-18);for(let J=0;J<N.rows;J++)for(let I=0;I<N.cols;I++){const V=G+I*B,Q=$+J*B,tt=N.map[J][I],ht=`${I},${J}`;tt==="#"?(s.fillStyle="#44403c",_(V+2,Q+2,B-4,B-4,8),s.fill()):(s.fillStyle="rgba(255,255,255,0.35)",_(V+2,Q+2,B-4,B-4,8),s.fill()),(l.has(ht)||tt==="P")&&A(V+6,Q+6,B-12,B-12,"#d97706"),tt==="S"&&(s.fillStyle="#16a34a",s.beginPath(),s.arc(V+B/2,Q+B/2,B*.22,0,Math.PI*2),s.fill()),tt==="G"&&(s.fillStyle="#2563eb",s.beginPath(),s.arc(V+B/2,Q+B/2,B*.22,0,Math.PI*2),s.fill())}}u&&requestAnimationFrame(w)}function C(P){return P.touches&&P.touches[0]?{x:P.touches[0].clientX,y:P.touches[0].clientY}:{x:P.clientX,y:P.clientY}}function H(P){if(e.querySelector(".skg-overlay"))return;P.preventDefault();const{x:U,y:z}=C(P),N=x(U,z);N!=null&&(m().type==="slide"?b(N):E(N.c,N.r))}n.addEventListener("pointerdown",H),window.addEventListener("keydown",D);function D(P){if(m().type!=="slide"||f)return;const U=m().size,z=y(),N=Math.floor(z/U),B=z%U;let G=null;P.key==="ArrowUp"&&N<U-1&&(G=z+U),P.key==="ArrowDown"&&N>0&&(G=z-U),P.key==="ArrowLeft"&&B<U-1&&(G=z+1),P.key==="ArrowRight"&&B>0&&(G=z-1),G!=null&&b(G)}function k(){u=!1,n.removeEventListener("pointerdown",H),window.removeEventListener("keydown",D),e.remove()}const F=await ns("puzzle-workshop");return d=Number(F.stars||0),g(0),p(),requestAnimationFrame(w),k}function Rb(i=3){const t=[];for(let e=0;e<80;e++){const n=e/80*Math.PI*2,s=18+Math.sin(n*2)*3.5;t.push(new O(Math.cos(n)*s,2+Math.sin(n*3)*1.2,Math.sin(n)*s))}return{curve:new nu(t,!0,"catmullrom",.35),laps:i}}function gr(i){const t=new ne,e=new Z(new un(.35,1.4,6),new bt({color:i,roughness:.35,metalness:.25}));e.rotation.x=Math.PI/2;const n=new Z(new Lt(2.2,.08,.55),new bt({color:16317180,roughness:.2}));n.position.z=.1;const s=new Z(new Lt(.7,.06,.3),new bt({color:i}));return s.position.z=.7,t.add(e,n,s),t}async function Lb({container:i,onExitToHome:t}){const e=Co(i,"sr-root"),n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=Ro(e),o=new Vr({canvas:n,antialias:!0});o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setSize(window.innerWidth,window.innerHeight),o.outputColorSpace=me;const r=new Mo;r.background=new kt("#7dd3fc"),r.fog=new Wr("#bae6fd",40,110);const a=new Oe(60,window.innerWidth/window.innerHeight,.1,200);r.add(new Ao(16777215,8956620,1));const l=new Dn(16774358,1.15);l.position.set(20,30,10),r.add(l);for(let V=0;V<14;V++){const Q=new Z(new sn(2+Math.random()*2.5,10,8),new bt({color:16777215,flatShading:!0}));if(Q.scale.y=.35,Q.position.set((Math.random()-.5)*70,-2+Math.random()*4,(Math.random()-.5)*70),r.add(Q),Math.random()>.4){const tt=new Z(new un(.5,1.4,6),new bt({color:2278750}));tt.position.copy(Q.position),tt.position.y+=1.2,r.add(tt)}}const c=Rb(3),h=new kr(c.curve,200,1.1,8,!0),d=new Z(h,new bt({color:16020150,roughness:.3,metalness:.1}));r.add(d);const u=new Z(new kr(c.curve,200,1.25,8,!0),new bt({color:16498468,wireframe:!0,transparent:!0,opacity:.35}));r.add(u);const f=[];for(let V=0;V<8;V++){const Q=V/8,tt=c.curve.getPointAt(Q),ht=c.curve.getTangentAt(Q),X=new Z(new Nn(1.6,.08,8,24),new bt({color:3718648,emissive:165063,emissiveIntensity:.4}));X.position.copy(tt),X.lookAt(tt.clone().add(ht)),r.add(X),f.push({t:Q,hit:!1})}const m=gr(959977);r.add(m);const v=[{mesh:gr(15680580),t:.08,speed:.045},{mesh:gr(2278750),t:.15,speed:.042},{mesh:gr(11032055),t:.22,speed:.04}];for(const V of v)r.add(V.mesh);let g=0,p=0,y=1,b=!0,x=!1,E=!1,S=4,M=Object.create(null),A=0,_=0,w=0,C=0;const H=document.createElement("div");H.style.cssText="position:fixed;bottom:20px;left:0;right:0;display:flex;justify-content:space-between;padding:0 18px;z-index:30;pointer-events:none;",H.innerHTML=`
    <div style="display:flex;gap:10px;pointer-events:auto;">
      <button class="skg-btn skg-btn-ghost" data-k="left">◀</button>
      <button class="skg-btn skg-btn-ghost" data-k="right">▶</button>
    </div>
    <button class="skg-btn skg-btn-primary" data-k="accel" style="pointer-events:auto;min-width:110px;">🚀 Boost</button>
  `,e.appendChild(H);const D={left:!1,right:!1,accel:!1};H.querySelectorAll("[data-k]").forEach(V=>{const Q=V.dataset.k,tt=X=>{X.preventDefault(),D[Q]=!0},ht=X=>{X.preventDefault(),D[Q]=!1};V.addEventListener("pointerdown",tt),V.addEventListener("pointerup",ht),V.addEventListener("pointerleave",ht)});function k(){Lo(s,{title:`☁️ Sky Rally · Lap ${y}/${c.laps}`,scoreText:x?`P${S} · ${w.toFixed(1)}s · Best ${_?_.toFixed(1)+"s":"—"}`:`Best ${_?_.toFixed(1)+"s":"—"}`,onHome:()=>{J(),t()},onMenu:F})}function F(){x=!1,bn(e,{title:"Sky Rally",bodyHtml:"<p>Soar the pink cloud track in your glider! Boost with Shift / Boost button, steer with arrows or on-screen pads. Beat the friendly AI around 3 laps.</p>",buttons:[{label:"Start Race",className:"skg-btn-sky",onClick:()=>P()},{label:"Game Center",className:"skg-btn-ghost",onClick:()=>{J(),t()}}]})}function P(){g=0,p=0,y=1,w=0,E=!1,C=0;for(const V of f)V.hit=!1;v[0].t=.08,v[1].t=.15,v[2].t=.22,x=!0,Qi(e),_n(e,"Go!"),k()}function U(V,Q,tt=0){const ht=(Q%1+1)%1,X=c.curve.getPointAt(ht),st=c.curve.getTangentAt(ht).normalize();V.position.copy(X),V.position.y+=.6;const ut=X.clone().add(st);V.lookAt(ut),V.rotateY(tt)}function z(){a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),o.setSize(window.innerWidth,window.innerHeight)}function N(V){M[V.key]=!0}function B(V){M[V.key]=!1}window.addEventListener("resize",z),window.addEventListener("keydown",N),window.addEventListener("keyup",B);let G=performance.now();function $(V){if(!b)return;const Q=Math.min(.05,(V-G)/1e3);if(G=V,x&&!E){w+=Q;let st=0;(M.ArrowUp||M.w||M.W||M.Shift||D.accel)&&(st=1),(M.ArrowDown||M.s||M.S)&&(st=-.4),p+=(st*.09-p*.35)*Q*60*.016,p=Math.max(.01,Math.min(.085,p));let ut=0;(M.ArrowLeft||M.a||M.A||D.left)&&(ut-=1),(M.ArrowRight||M.d||M.D||D.right)&&(ut+=1),A+=(ut-A)*.15,g+=p*Q*(1-Math.abs(A)*.15);const dt=f[C].t,Mt=g%1;(g-p*Q)%1<=dt&&Mt>=dt&&(C=(C+1)%f.length,C===0&&(y++,_n(e,`Lap ${Math.min(y,c.laps)}!`),y>c.laps&&(E=!0,x=!1,S=1+v.filter(Ot=>Ot.t>g).length,(!_||w<_)&&(_=w,Wn("sky-rally",{best:_})),bn(e,{title:S===1?"You Win the Sky!":`Finished P${S}`,bodyHtml:`<p>Time ${w.toFixed(2)}s · Best ${_.toFixed(2)}s</p>`,buttons:[{label:"Race Again",className:"skg-btn-sky",onClick:P},{label:"Menu",className:"skg-btn-ghost",onClick:F}]}))),k());for(const Ot of v)Ot.t+=Ot.speed*Q*(.9+Math.sin(V*.001+Ot.t)*.08),U(Ot.mesh,Ot.t,0);S=1+v.filter(Ot=>Ot.t%c.laps>g).length,S=1+v.filter(Ot=>Ot.t>g).length,k()}U(m,g,-A*.45);const tt=(g%1+1)%1,ht=c.curve.getPointAt(tt),X=c.curve.getTangentAt(tt);a.position.lerp(ht.clone().add(new O(0,3.2,0)).add(X.clone().multiplyScalar(-6)),.12),a.lookAt(m.position),o.render(r,a),requestAnimationFrame($)}function J(){b=!1,window.removeEventListener("resize",z),window.removeEventListener("keydown",N),window.removeEventListener("keyup",B),o.dispose(),e.remove()}const I=await ns("sky-rally");return _=Number(I.best||0),k(),F(),requestAnimationFrame($),J}const fd=["↑","→","↓","←"],pd=[[0,-1],[1,0],[0,1],[-1,0]],ro=[{id:1,name:"Straight Shot",cols:5,rows:5,map:["S....",".....",".....",".....","....G"],maxCmds:8},{id:2,name:"Corner Turn",cols:5,rows:5,map:["S....",".###.",".....",".###.","....G"],maxCmds:10},{id:3,name:"Star Collect",cols:6,rows:5,map:["S.*...",".#.#.#","..*...",".#.#.#","....*G"],maxCmds:16,needStars:3},{id:4,name:"Zigzag Bot",cols:6,rows:6,map:["S.....",".####.","....#.",".#....",".####.","....*G"],maxCmds:18,needStars:1},{id:5,name:"Circuit Maze",cols:7,rows:6,map:["S..#..*","##.#.#.","...#.#.",".###.#.",".*.....","#####.G"],maxCmds:22,needStars:2}];async function Pb({container:i,onExitToHome:t}){const e=Co(i,"ll-root");e.style.background="linear-gradient(165deg,#fdf2f8,#fce7f3 50%,#fbcfe8)";const n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=n.getContext("2d"),o=document.createElement("div");o.style.cssText="position:fixed;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:25;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:96vw;pointer-events:auto;",e.appendChild(o);const r=Ro(e);let a=0,l=[],c=!0,h=!1,d={c:0,r:0,dir:1},u=0,f=0,m=new Set;const v=()=>ro[a];function g(k){const F=v();for(let P=0;P<F.rows;P++)for(let U=0;U<F.cols;U++)if(F.map[P][U]===k)return{c:U,r:P};return{c:0,r:0}}function p(){const k=g("S");d={c:k.c,r:k.r,dir:1},u=0,m=new Set;const F=v();for(let P=0;P<F.rows;P++)for(let U=0;U<F.cols;U++)F.map[P][U]==="*"&&m.add(`${U},${P}`);m.size}function y(){Lo(r,{title:`🧪 ${v().name}`,scoreText:`Stars ${u}/${v().needStars||0} · Score ${f}`,onHome:()=>{H(),t()},onMenu:E}),Yr(r,`Cmds ${l.length}/${v().maxCmds} · Score ${f}`)}function b(){o.innerHTML="";for(let U=0;U<4;U++){const z=document.createElement("button");z.className="skg-btn skg-btn-primary",z.textContent=fd[U],z.style.minWidth="52px",z.onclick=()=>{if(!h){if(l.length>=v().maxCmds){_n(e,"Command tray full!");return}l.push(U),y()}},o.appendChild(z)}const k=document.createElement("button");k.className="skg-btn skg-btn-ghost",k.textContent="Undo",k.onclick=()=>{h||(l.pop(),p(),y())};const F=document.createElement("button");F.className="skg-btn skg-btn-ghost",F.textContent="Clear",F.onclick=()=>{h||(l=[],p(),y())};const P=document.createElement("button");P.className="skg-btn skg-btn-amber",P.textContent="▶ Run",P.onclick=()=>M(),o.append(k,F,P)}function x(k){a=Math.max(0,Math.min(ro.length-1,k)),l=[],h=!1,p(),Qi(e),b(),y()}function E(){const k=ro.map((F,P)=>`<button class="skg-level-card ${P===a?"active":""}" data-lv="${P}">${F.id}. ${F.name}</button>`).join("");bn(e,{title:"Logic Lab",bodyHtml:`<p>Build a command path for your lab robot. Collect stars and reach the blue goal!</p><div class="skg-level-grid">${k}</div>`,buttons:[{label:"Continue",className:"skg-btn-primary",onClick:()=>{}},{label:"Game Center",className:"skg-btn-ghost",onClick:()=>{H(),t()}}]}),e.querySelectorAll("[data-lv]").forEach(F=>{F.addEventListener("click",()=>x(Number(F.dataset.lv)))})}function S(k,F){const P=v();return k<0||F<0||k>=P.cols||F>=P.rows?!0:P.map[F][k]==="#"}async function M(){if(h||!l.length)return;h=!0,p();for(const U of l){d.dir=U;const[z,N]=pd[U],B=d.c+z,G=d.r+N;if(!S(B,G)){d.c=B,d.r=G;const $=`${B},${G}`;m.has($)&&(m.delete($),u++)}if(y(),await A(280),!c)return}h=!1;const F=v().needStars||0,P=g("G");if(d.c===P.c&&d.r===P.r&&u>=F){const U=Math.max(5,20-l.length);f+=U,Wn("logic-lab",{score:f}),bn(e,{title:"Circuit Complete!",bodyHtml:`<p>Robot arrived with ${u} star(s). +${U} points!</p>`,buttons:[{label:a<ro.length-1?"Next Lab":"Replay",className:"skg-btn-primary",onClick:()=>x(a<ro.length-1?a+1:0)},{label:"Levels",className:"skg-btn-ghost",onClick:E}]})}else _n(e,"Not quite — tweak the program and try again!"),p(),y()}function A(k){return new Promise(F=>setTimeout(F,k))}function _(){const k=Math.min(window.devicePixelRatio||1,2),F=window.innerWidth,P=window.innerHeight;(n.width!==F*k||n.height!==P*k)&&(n.width=F*k,n.height=P*k,n.style.width=`${F}px`,n.style.height=`${P}px`),s.setTransform(k,0,0,k,0,0),s.clearRect(0,0,F,P);const U=v(),z=Math.min((F-40)/U.cols,(P-180)/U.rows),N=(F-z*U.cols)/2,B=(P-z*U.rows)/2-30;for(let V=0;V<U.rows;V++)for(let Q=0;Q<U.cols;Q++){const tt=N+Q*z,ht=B+V*z,X=U.map[V][Q];s.fillStyle=X==="#"?"#831843":"rgba(255,255,255,0.7)",w(tt+3,ht+3,z-6,z-6,10),s.fill(),X==="S"&&(s.fillStyle="#16a34a",s.fillRect(tt+z*.3,ht+z*.3,z*.4,z*.4)),X==="G"&&(s.fillStyle="#2563eb",s.beginPath(),s.arc(tt+z/2,ht+z/2,z*.22,0,Math.PI*2),s.fill()),m.has(`${Q},${V}`)&&(s.fillStyle="#fbbf24",C(tt+z/2,ht+z/2,z*.18))}const G=N+d.c*z+z/2,$=B+d.r*z+z/2;s.fillStyle="#ec4899",s.beginPath(),s.arc(G,$,z*.28,0,Math.PI*2),s.fill(),s.fillStyle="#fff";const[J,I]=pd[d.dir];s.beginPath(),s.arc(G+J*z*.12,$+I*z*.12,z*.08,0,Math.PI*2),s.fill(),s.fillStyle="#9d174d",s.font="800 15px Nunito,sans-serif",s.textAlign="center",s.fillText(l.length?l.map(V=>fd[V]).join("  "):"Add commands below",F/2,B+U.rows*z+28),c&&requestAnimationFrame(_)}function w(k,F,P,U,z){s.beginPath(),s.moveTo(k+z,F),s.arcTo(k+P,F,k+P,F+U,z),s.arcTo(k+P,F+U,k,F+U,z),s.arcTo(k,F+U,k,F,z),s.arcTo(k,F,k+P,F,z),s.closePath()}function C(k,F,P){s.beginPath();for(let U=0;U<5;U++){const z=-Math.PI/2+U*2*Math.PI/5,N=z+Math.PI/5;s.lineTo(k+Math.cos(z)*P,F+Math.sin(z)*P),s.lineTo(k+Math.cos(N)*P*.45,F+Math.sin(N)*P*.45)}s.closePath(),s.fill()}function H(){c=!1,e.remove()}const D=await ns("logic-lab");return f=Number(D.score||0),x(0),E(),requestAnimationFrame(_),H}const Ce={WATER:0,SAND:1,GRASS:2,TREE:3,ROCK:4,DOCK:5};function md(i=1){const n=[],s=yu(i);for(let o=0;o<20;o++){const r=[];for(let a=0;a<28;a++){const l=a-14,c=o-20/2,h=Math.sqrt(l*l*.7+c*c)+(s()-.5)*1.8;h>9.5?r.push(Ce.WATER):h>8?r.push(Ce.SAND):s()>.88?r.push(Ce.TREE):s()>.95?r.push(Ce.ROCK):r.push(Ce.GRASS)}n.push(r)}return n[16][Math.floor(28/2)]=Ce.DOCK,n[17][Math.floor(28/2)]=Ce.DOCK,n[18][Math.floor(28/2)]=Ce.SAND,{w:28,h:20,map:n}}function yu(i){return function(){let t=i+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}async function kb({container:i,onExitToHome:t}){const e=Co(i,"ia-root");e.style.background="#0e7490";const n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=n.getContext("2d"),o=Ro(e);let r=md(7),a={x:r.w/2,y:r.h-3.5,facing:0},l=[],c=[],h={shells:0,maps:0},d=0,u=Object.create(null),f=!0,m=!1,v={x:0,y:0},g="Explore the island! Collect 8 shells & 3 map pieces.";function p(){l=[],c=[];const N=yu(42);for(;l.length<10;){const B=2+Math.floor(N()*(r.w-4)),G=2+Math.floor(N()*(r.h-5)),$=r.map[G][B];($===Ce.SAND||$===Ce.GRASS)&&l.push({x:B+.5,y:G+.5,got:!1})}for(;c.length<3;){const B=3+Math.floor(N()*(r.w-6)),G=2+Math.floor(N()*(r.h-6));r.map[G][B]===Ce.GRASS&&c.push({x:B+.5,y:G+.5,got:!1})}}function y(){Lo(o,{title:"🏝️ Island Adventure",scoreText:`🐚 ${h.shells}/8 · 🗺️ ${h.maps}/3 · ${d}`,onHome:()=>{U(),t()},onMenu:b}),Yr(o,`🐚 ${h.shells} · 🗺️ ${h.maps} · Score ${d}`)}function b(){bn(e,{title:"Island Adventure",bodyHtml:`<p>${g}</p><p>Move with WASD / arrows or on-screen stick. Gather seashells and map pieces, then build a raft at the dock.</p>`,buttons:[{label:"Sail On",className:"skg-btn-primary",onClick:()=>{}},{label:"Restart Island",className:"skg-btn-ghost",onClick:()=>x()},{label:"Game Center",className:"skg-btn-ghost",onClick:()=>{U(),t()}}]})}function x(){r=md(7+Math.floor(Math.random()*20)),a={x:r.w/2,y:r.h-3.5,facing:0},h={shells:0,maps:0},m=!1,g="Explore the island! Collect 8 shells & 3 map pieces.",p(),Qi(e),y()}function E(N,B){const G=Math.floor(N),$=Math.floor(B);if(G<0||$<0||G>=r.w||$>=r.h)return!1;const J=r.map[$][G];return J===Ce.WATER?m:J!==Ce.TREE&&J!==Ce.ROCK}function S(){var G;const N=Math.floor(a.x),B=Math.floor(a.y);if(((G=r.map[B])==null?void 0:G[N])!==Ce.DOCK){_n(e,"Visit the wooden dock to build your raft.");return}if(h.shells<8||h.maps<3){_n(e,"Need 8 shells and 3 map pieces first!");return}m=!0,d+=100,Wn("island-adventure",{score:d}),g="Raft ready! Sail the shallow waters around the cove.",bn(e,{title:"Raft Built!",bodyHtml:"<p>You crafted a driftwood raft. Explore the shoreline waters and enjoy your island!</p>",buttons:[{label:"Keep Exploring",className:"skg-btn-primary",onClick:()=>{}},{label:"New Island",className:"skg-btn-ghost",onClick:()=>x()}]}),y()}const M=document.createElement("div");M.style.cssText="position:fixed;left:24px;bottom:24px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,0.2);border:2px solid rgba(255,255,255,0.35);z-index:30;touch-action:none;";const A=document.createElement("div");A.style.cssText="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.7);",M.appendChild(A),e.appendChild(M);let _={x:0,y:0};const w=document.createElement("button");w.className="skg-btn skg-btn-amber",w.textContent="Build Raft",w.style.cssText="position:fixed;right:18px;bottom:24px;z-index:30;",w.onclick=S,e.appendChild(w);function C(N){const B=M.getBoundingClientRect(),G=B.left+B.width/2,$=B.top+B.height/2,J=(N.touches?N.touches[0].clientX:N.clientX)-G,I=(N.touches?N.touches[0].clientY:N.clientY)-$,V=Math.hypot(J,I)||1,Q=32,tt=J/V*Math.min(V,Q),ht=I/V*Math.min(V,Q);_={x:tt/Q,y:ht/Q},A.style.left=`${35+tt}px`,A.style.top=`${35+ht}px`}M.addEventListener("pointerdown",N=>{M.setPointerCapture(N.pointerId),C(N)}),M.addEventListener("pointermove",N=>{(N.buttons||N.pressure)&&C(N)}),M.addEventListener("pointerup",()=>{_={x:0,y:0},A.style.left="35px",A.style.top="35px"});function H(N){let B=0,G=0;(u.ArrowLeft||u.a||u.A)&&(B-=1),(u.ArrowRight||u.d||u.D)&&(B+=1),(u.ArrowUp||u.w||u.W)&&(G-=1),(u.ArrowDown||u.s||u.S)&&(G+=1),B+=_.x,G+=_.y;const $=Math.hypot(B,G);$>1&&(B/=$,G/=$);const J=3.2*N,I=a.x+B*J,V=a.y+G*J;E(I,a.y)&&(a.x=I),E(a.x,V)&&(a.y=V),(B||G)&&(a.facing=Math.atan2(G,B));for(const Q of l)!Q.got&&Math.hypot(a.x-Q.x,a.y-Q.y)<.55&&(Q.got=!0,h.shells++,d+=10,Wn("island-adventure",{score:d}),_n(e,"Seashell!"),y());for(const Q of c)!Q.got&&Math.hypot(a.x-Q.x,a.y-Q.y)<.55&&(Q.got=!0,h.maps++,d+=30,Wn("island-adventure",{score:d}),_n(e,"Map piece found!"),y());v.x+=(a.x-v.x)*.12,v.y+=(a.y-v.y)*.12}let D=performance.now();function k(N){const B=Math.min(.05,(N-D)/1e3);D=N,e.querySelector(".skg-overlay")||H(B);const G=Math.min(window.devicePixelRatio||1,2),$=window.innerWidth,J=window.innerHeight;(n.width!==$*G||n.height!==J*G)&&(n.width=$*G,n.height=J*G,n.style.width=`${$}px`,n.style.height=`${J}px`),s.setTransform(G,0,0,G,0,0),s.fillStyle="#0284c7",s.fillRect(0,0,$,J);const I=Math.min($,J)/12,V=$/2-v.x*I,Q=J/2-v.y*I;for(let X=0;X<r.h;X++)for(let st=0;st<r.w;st++){const ut=r.map[X][st],dt=V+st*I,Mt=Q+X*I;ut===Ce.WATER?s.fillStyle=m?"#38bdf8":"#0369a1":ut===Ce.SAND?s.fillStyle="#fde68a":ut===Ce.GRASS?s.fillStyle="#4ade80":ut===Ce.TREE?s.fillStyle="#15803d":ut===Ce.ROCK?s.fillStyle="#78716c":ut===Ce.DOCK&&(s.fillStyle="#a16207"),s.fillRect(dt,Mt,I+1,I+1),ut===Ce.TREE&&(s.fillStyle="#166534",s.beginPath(),s.arc(dt+I/2,Mt+I/2,I*.28,0,Math.PI*2),s.fill())}for(const X of l)X.got||(s.fillStyle="#fb7185",s.beginPath(),s.arc(V+X.x*I,Q+X.y*I,I*.18,0,Math.PI*2),s.fill());for(const X of c)X.got||(s.fillStyle="#fef3c7",s.fillRect(V+X.x*I-I*.15,Q+X.y*I-I*.2,I*.3,I*.4),s.strokeStyle="#b45309",s.strokeRect(V+X.x*I-I*.15,Q+X.y*I-I*.2,I*.3,I*.4));const tt=V+a.x*I,ht=Q+a.y*I;s.fillStyle="#0f766e",s.beginPath(),s.arc(tt,ht,I*.28,0,Math.PI*2),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(tt+Math.cos(a.facing)*I*.12,ht+Math.sin(a.facing)*I*.12,I*.08,0,Math.PI*2),s.fill(),s.fillStyle="rgba(15,23,42,0.65)",s.fillRect($/2-180,64,360,36),s.fillStyle="#fff",s.font="700 13px Nunito,sans-serif",s.textAlign="center",s.fillText(g,$/2,88),f&&requestAnimationFrame(k)}function F(N){u[N.key]=!0,(N.key==="e"||N.key==="E")&&S()}function P(N){u[N.key]=!1}window.addEventListener("keydown",F),window.addEventListener("keyup",P);function U(){f=!1,window.removeEventListener("keydown",F),window.removeEventListener("keyup",P),e.remove()}const z=await ns("island-adventure");return d=Number(z.score||0),p(),y(),b(),requestAnimationFrame(k),U}async function Ib({container:i,onExitToHome:t}){const e=Co(i,"msa-root");e.style.background="linear-gradient(160deg,#fef2f2,#fecaca 45%,#86efac)";const n=document.createElement("canvas");n.className="skg-canvas",e.appendChild(n);const s=n.getContext("2d"),o=Ro(e);let r="soccer",a=!0,l=0,c=0,h={x:.5,y:.7,vx:0,vy:0},d={x:.5,y:.82},u={x:.5,y:.18},f={you:0,ai:0},m=0,v=.5,g=0,p=!1,y=null,b=[],x=8;function E(){const X=r==="soccer"?`⚽ ${f.you}–${f.ai} · Score ${l}`:`🏹 Arrows ${x} · Score ${l}`;Lo(o,{title:r==="soccer"?"⚽ Tabletop Soccer":"🏹 Target Archery",scoreText:X,onHome:()=>{tt(),t()},onMenu:S}),Yr(o,X)}function S(){bn(e,{title:"Mini Sports Arena",bodyHtml:"<p>Cheerful backyard sports! Drag/aim with touch or mouse. First to 3 goals wins soccer; hit the bullseyes in archery.</p>",buttons:[{label:"Play Soccer",className:"skg-btn-primary",onClick:()=>M()},{label:"Play Archery",className:"skg-btn-amber",onClick:()=>A()},{label:"Game Center",className:"skg-btn-ghost",onClick:()=>{tt(),t()}}]})}function M(){r="soccer",f={you:0,ai:0},_(!0),Qi(e),E()}function A(){r="archery",x=8,y=null,p=!1,g=0,b=[{x:.25,y:.28,r:.06,hit:!1},{x:.5,y:.22,r:.07,hit:!1},{x:.75,y:.3,r:.055,hit:!1},{x:.4,y:.42,r:.045,hit:!1},{x:.65,y:.4,r:.05,hit:!1}],Qi(e),E()}function _(X){h={x:.5,y:X?.55:.45,vx:0,vy:0},d.x=.5,u.x=.5,m=40}function w(X){l+=X,l>c&&(c=l),Wn("mini-sports-arena",{score:l,best:c})}function C(){if(m>0&&m--,u.x+=(h.x-u.x)*.04,u.x=Math.max(.12,Math.min(.88,u.x)),h.x+=h.vx,h.y+=h.vy,h.vx*=.985,h.vy*=.985,(h.x<.04||h.x>.96)&&(h.vx*=-1),h.x=Math.max(.04,Math.min(.96,h.x)),h.y<.08){if(h.x>.38&&h.x<.62&&m<=0){f.you++,w(25),_n(e,"Goal!"),E(),f.you>=3?D(!0):_(!1);return}h.vy*=-1,h.y=.08}if(h.y>.92){if(h.x>.38&&h.x<.62&&m<=0){f.ai++,_n(e,"AI scores!"),E(),f.ai>=3?D(!1):_(!0);return}h.vy*=-1,h.y=.92}H(d,.9),H(u,-.7)}function H(X,st){const ut=h.x-X.x,dt=h.y-X.y,Mt=Math.hypot(ut,dt);Mt<.07&&Mt>0&&(h.vx+=ut/Mt*.025*Math.abs(st),h.vy+=dt/Mt*.03*st)}function D(X){bn(e,{title:X?"You Win!":"Nice Try!",bodyHtml:`<p>Final score ${f.you}–${f.ai}. Total points: ${l}</p>`,buttons:[{label:"Rematch",className:"skg-btn-primary",onClick:M},{label:"Sports Menu",className:"skg-btn-ghost",onClick:S}]})}function k(){if(p&&(g=Math.min(1,g+.018)),!!y){y.x+=y.vx,y.y+=y.vy,y.vy+=35e-5;for(const X of b)if(!X.hit&&Math.hypot(y.x-X.x,y.y-X.y)<X.r){X.hit=!0;const st=Math.round(40/(X.r*40));w(st),_n(e,`Hit! +${st}`),y=null,E(),F();return}(y.y>1.05||y.x<-.1||y.x>1.1)&&(y=null,F())}}function F(){if(b.every(X=>X.hit)){w(50),bn(e,{title:"Bullseye Master!",bodyHtml:`<p>All targets cleared. Score ${l}</p>`,buttons:[{label:"Again",className:"skg-btn-amber",onClick:A},{label:"Menu",className:"skg-btn-ghost",onClick:S}]});return}x<=0&&!y&&bn(e,{title:"Round Over",bodyHtml:`<p>Hits: ${b.filter(X=>X.hit).length}/${b.length}</p>`,buttons:[{label:"Retry",className:"skg-btn-amber",onClick:A},{label:"Menu",className:"skg-btn-ghost",onClick:S}]})}function P(){if(r!=="archery"||y||x<=0||e.querySelector(".skg-overlay"))return;x--;const X=-1.1+v*.9,st=.012+g*.028;y={x:.5,y:.88,vx:Math.cos(X)*st*(v<.5?-1:1)*Math.abs(v-.5)*2.2,vy:-st},y.vx=(v-.5)*st*2.4,y.vy=-st,p=!1,g=0,E()}function U(){r==="soccer"&&!e.querySelector(".skg-overlay")&&C(),r==="archery"&&!e.querySelector(".skg-overlay")&&k();const X=Math.min(window.devicePixelRatio||1,2),st=window.innerWidth,ut=window.innerHeight;(n.width!==st*X||n.height!==ut*X)&&(n.width=st*X,n.height=ut*X,n.style.width=`${st}px`,n.style.height=`${ut}px`),s.setTransform(X,0,0,X,0,0),s.clearRect(0,0,st,ut),r==="soccer"?z(st,ut):N(st,ut),a&&requestAnimationFrame(U)}function z(X,st){const dt=X-48,Mt=st-48-40,W=24,Ot=54;s.fillStyle="#15803d",G(W,Ot,dt,Mt,18),s.fill(),s.strokeStyle="rgba(255,255,255,0.7)",s.lineWidth=3,s.stroke(),s.beginPath(),s.moveTo(W,Ot+Mt/2),s.lineTo(W+dt,Ot+Mt/2),s.stroke(),s.beginPath(),s.arc(W+dt/2,Ot+Mt/2,Math.min(dt,Mt)*.12,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(255,255,255,0.35)",s.fillRect(W+dt*.38,Ot-4,dt*.24,10),s.fillRect(W+dt*.38,Ot+Mt-6,dt*.24,10),B(W+d.x*dt,Ot+d.y*Mt,16,"#2563eb"),B(W+u.x*dt,Ot+u.y*Mt,16,"#dc2626"),B(W+h.x*dt,Ot+h.y*Mt,11,"#f8fafc"),s.fillStyle="#fff",s.font="900 18px Nunito,sans-serif",s.textAlign="center",s.fillText(`${f.you}  –  ${f.ai}`,X/2,Ot-10)}function N(X,st){s.fillStyle="#86efac",s.fillRect(0,st*.75,X,st*.25);for(const Mt of b){if(Mt.hit)continue;const W=Mt.x*X,Ot=Mt.y*st,Ht=Mt.r*Math.min(X,st),Vt=["#ef4444","#fff","#ef4444","#fbbf24"];for(let ft=0;ft<4;ft++)s.fillStyle=Vt[ft],s.beginPath(),s.arc(W,Ot,Ht*(1-ft*.22),0,Math.PI*2),s.fill()}const ut=X*.5,dt=st*.88;s.strokeStyle="#78350f",s.lineWidth=4,s.beginPath(),s.arc(ut,dt,40,-2.2,-.9),s.stroke(),p&&(s.strokeStyle="#dc2626",s.beginPath(),s.moveTo(ut,dt),s.lineTo(ut+(v-.5)*120,dt-40-g*80),s.stroke()),y&&(s.strokeStyle="#1e293b",s.lineWidth=3,s.beginPath(),s.moveTo(y.x*X,y.y*st),s.lineTo(y.x*X-y.vx*400,y.y*st-y.vy*400),s.stroke()),s.fillStyle="#7f1d1d",s.font="800 14px Nunito,sans-serif",s.textAlign="center",s.fillText("Hold to charge, release to fire · move left/right to aim",X/2,st-18)}function B(X,st,ut,dt){s.fillStyle=dt,s.beginPath(),s.arc(X,st,ut,0,Math.PI*2),s.fill()}function G(X,st,ut,dt,Mt){s.beginPath(),s.moveTo(X+Mt,st),s.arcTo(X+ut,st,X+ut,st+dt,Mt),s.arcTo(X+ut,st+dt,X,st+dt,Mt),s.arcTo(X,st+dt,X,st,Mt),s.arcTo(X,st,X+ut,st,Mt),s.closePath()}function $(X){return(X.touches?X.touches[0].clientX:X.clientX)/window.innerWidth}function J(X){const st=$(X);r==="soccer"?d.x=Math.max(.1,Math.min(.9,st)):v=Math.max(.05,Math.min(.95,st))}function I(X){if(J(X),r==="soccer"){const st=h.x-d.x,ut=h.y-d.y;Math.hypot(st,ut)<.12?(h.vx+=st*.15,h.vy-=.04):(h.vy-=.01,h.vx+=(V(X)-.5)*.02)}else p=!0,g=.15}function V(X){return $(X)}function Q(){r==="archery"&&p&&P(),p=!1}window.addEventListener("pointermove",J),n.addEventListener("pointerdown",I),window.addEventListener("pointerup",Q);function tt(){a=!1,window.removeEventListener("pointermove",J),n.removeEventListener("pointerdown",I),window.removeEventListener("pointerup",Q),e.remove()}const ht=await ns("mini-sports-arena");return l=Number(ht.score||0),c=Number(ht.best||0),S(),requestAnimationFrame(U),tt}const Gt=48,Bi=16,Gi=10;function xu(i,t){return i.x<t.x+t.w&&i.x+i.w>t.x&&i.y<t.y+t.h&&i.y+i.h>t.y}function Ms(i,t,e,n){if(e<0||e>=i.length||t<0||t>=i[0].length)return!0;const s=i[e][t];return s==="#"||s==="="||s==="L"||s==="G"&&!n.has(`${t},${e}`)}function Gl(i,t,e,n=1/60){const s=i.w,o=i.h;i.x+=i.vx*n;{const l=Math.floor((i.y-o+1)/Gt),c=Math.floor((i.y-1)/Gt),h=Math.floor(i.x/Gt),d=Math.floor((i.x+s-1)/Gt);for(let u=l;u<=c;u++)for(let f=h;f<=d;f++){if(!Ms(t,f,u,e))continue;const m=f*Gt,v=m+Gt;i.vx>0?i.x=m-s:i.vx<0&&(i.x=v),i.vx=0}}i.y+=i.vy*n,i.onGround=!1,i.canHang=!1;const r=Math.floor(i.x/Gt),a=Math.floor((i.x+s-1)/Gt);if(i.vy<0){const l=Math.floor((i.y-o)/Gt);for(let c=r;c<=a;c++)if(Ms(t,c,l,e)){i.y=(l+1)*Gt+o,i.vy=0;break}}else{const l=Math.floor(i.y/Gt);for(let c=r;c<=a;c++)if(Ms(t,c,l,e)){i.y=l*Gt,i.vy=0,i.onGround=!0;break}}if(!i.onGround&&i.vy>=0){const l=Math.floor((i.y+2)/Gt);for(let c=r;c<=a;c++)if(Ms(t,c,l,e)){i.y=l*Gt,i.vy=0,i.onGround=!0;break}}if(!i.onGround&&i.vy>=0){const c=(i.facing>=0?1:-1)>0?i.x+s+2:i.x-2,h=i.y-o+10,d=Math.floor(c/Gt),u=Math.floor(h/Gt),f=!Ms(t,d,u-1,e);Ms(t,d,u,e)&&f&&(i.canHang=!0,i.hangTile={x:d,y:u})}}let Db=class{constructor(){this.keys=Object.create(null),this.touch={left:!1,right:!1,up:!1,down:!1,jump:!1,sword:!1},this._prevJump=!1,this._jumpPressed=!1,this._onKeyDown=t=>{this.keys[t.code]=!0,this.keys[t.key]=!0,(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)||["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key))&&t.preventDefault()},this._onKeyUp=t=>{this.keys[t.code]=!1,this.keys[t.key]=!1},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}endFrame(){this._prevJump=this.jumpHeld}bindTouch(t){const e=(n,s)=>{this.touch[n]=s};t.querySelectorAll("[data-dir]").forEach(n=>{const s=n.dataset.dir,o=a=>{a.preventDefault(),e(s,!0)},r=a=>{a.preventDefault(),e(s,!1)};n.addEventListener("pointerdown",o),n.addEventListener("pointerup",r),n.addEventListener("pointerleave",r),n.addEventListener("pointercancel",r)}),t.querySelectorAll("[data-act]").forEach(n=>{const s=n.dataset.act,o=a=>{a.preventDefault(),e(s,!0)},r=a=>{a.preventDefault(),e(s,!1)};n.addEventListener("pointerdown",o),n.addEventListener("pointerup",r),n.addEventListener("pointerleave",r),n.addEventListener("pointercancel",r)})}get left(){return!!(this.keys.ArrowLeft||this.keys.KeyA||this.keys.a||this.keys.A||this.touch.left)}get right(){return!!(this.keys.ArrowRight||this.keys.KeyD||this.keys.d||this.keys.D||this.touch.right)}get up(){return!!(this.keys.ArrowUp||this.keys.KeyW||this.keys.w||this.keys.W||this.touch.up)}get down(){return!!(this.keys.ArrowDown||this.keys.KeyS||this.keys.s||this.keys.S||this.touch.down)}get jumpHeld(){return!!(this.keys.Space||this.keys[" "]||this.keys.KeyZ||this.keys.z||this.keys.Z||this.touch.jump||this.up)}get jump(){return this.jumpHeld}get jumpPressed(){return this.jumpHeld&&!this._prevJump}get sword(){return!!(this.keys.KeyX||this.keys.ControlLeft||this.keys.ControlRight||this.touch.sword)}get careful(){return!!(this.keys.ShiftLeft||this.keys.ShiftRight)}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp)}};class Nb{constructor(t,e){this.spawnX=t,this.spawnY=e,this.x=t,this.y=e,this.w=18,this.h=42,this.vx=0,this.vy=0,this.facing=1,this.onGround=!1,this.canHang=!1,this.hanging=!1,this.hangTile=null,this.anim="idle",this.frame=0,this.hp=5,this.maxHp=5,this.invuln=0,this.fighting=!1,this.strikeTimer=0,this.dead=!1,this.fallStartY=e,this.coyote=0,this.jumpBuffer=0}respawn(){this.x=this.spawnX,this.y=this.spawnY,this.vx=0,this.vy=0,this.hanging=!1,this.fighting=!1,this.dead=!1,this.anim="idle",this.invuln=1.4,this.coyote=0,this.jumpBuffer=0}setSpawn(t,e){this.spawnX=t,this.spawnY=e,this.x=t,this.y=e}hurt(t,e){this.invuln>0||this.dead||(this.hp-=t,this.invuln=1.6,e==null||e.hurt(),this.hp<=0&&(this.hp=0,this.dead=!0))}heal(t){this.hp=Math.min(this.maxHp,this.hp+t)}update(t,e,n,s,o){if(this.dead)return null;if(this.frame+=t*12,this.invuln>0&&(this.invuln-=t),this.strikeTimer>0&&(this.strikeTimer-=t),this.coyote>0&&(this.coyote-=t),this.jumpBuffer>0&&(this.jumpBuffer-=t),e.jumpPressed&&(this.jumpBuffer=.14),o&&(e.sword||e.down)?this.fighting=!0:o||(this.fighting=!1),this.hanging)return this.vx=0,this.vy=0,this.anim="hang",e.jumpPressed||e.up?(this.hanging=!1,this.y=this.hangTile.y*Gt,this.x=this.hangTile.x*Gt+(this.facing>0?-this.w:Gt),this.onGround=!0,this.anim="climb"):e.down&&(this.hanging=!1,this.vy=60),null;let r=null;const a=1400,l=e.careful?90:195,c=this.onGround?1600:400;if(this.fighting)return this.anim=this.strikeTimer>0?"strike":"fight",e.left?(this.facing=-1,this.vx=-70):e.right?(this.facing=1,this.vx=70):this.vx*=Math.max(0,1-8*t),(e.sword||e.jumpPressed)&&this.strikeTimer<=0&&(this.strikeTimer=.28,this.anim="strike"),this.vy+=700*t,this.vy>560&&(this.vy=560),Gl(this,n,s,t),this.onGround&&(this.coyote=.12),null;let h=0;if(e.left&&(h=-1,this.facing=-1),e.right&&(h=1,this.facing=1),h!==0)this.vx+=h*a*t,Math.abs(this.vx)>l&&(this.vx=Math.sign(this.vx)*l);else if(this.onGround){const m=Math.sign(this.vx);this.vx-=m*c*t,Math.sign(this.vx)!==m&&(this.vx=0)}else this.vx*=Math.max(0,1-1.2*t);e.down&&this.onGround?(this.anim="crouch",this.vx*=.55):this.onGround?Math.abs(this.vx)>120?this.anim="run":Math.abs(this.vx)>18?this.anim="walk":this.anim="idle":this.anim=this.vy<0?"jump":"fall";const d=(this.onGround||this.coyote>0)&&!e.down;this.jumpBuffer>0&&d?(this.vy=-560,this.onGround=!1,this.coyote=0,this.jumpBuffer=0,this.fallStartY=this.y,this.anim="jump",r={jumped:!0}):this.vy+=700*t,this.vy>560&&(this.vy=560);const u=this.onGround,f=this.y;if(Gl(this,n,s,t),this.onGround?this.coyote=.14:u&&(this.coyote=.14),!u&&this.onGround){const m=this.y-this.fallStartY;m>Gt*7?r={hardLanding:!0,fallDist:m}:r||(r={landed:!0})}return this.onGround?this.fallStartY=this.y:(this.vy>0&&this.y<this.fallStartY&&(this.fallStartY=f),this.canHang&&(e.up||e.jumpHeld)&&(this.hanging=!0,this.x=this.hangTile.x*Gt+(this.facing>0?-4:Gt-this.w+4),this.y=this.hangTile.y*Gt+4,this.vx=0,this.vy=0,this.anim="hang")),r}bodyBox(){return{x:this.x,y:this.y-this.h,w:this.w,h:this.h}}swordBox(){if(this.strikeTimer<=0&&this.anim!=="strike")return null;const t=30;return{x:this.facing>0?this.x+this.w:this.x-t,y:this.y-36,w:t,h:16}}}class Ub{constructor({x:t,y:e,hp:n=1,skill:s=.22}){this.x=t,this.y=e,this.w=18,this.h=42,this.vx=0,this.vy=0,this.facing=-1,this.onGround=!1,this.hp=n,this.maxHp=n,this.skill=s,this.anim="idle",this.frame=0,this.fighting=!1,this.strikeTimer=0,this.cooldown=0,this.alive=!0,this.patrolDir=-1}update(t,e,n,s){if(!this.alive)return null;this.frame+=t*8,this.strikeTimer>0&&(this.strikeTimer-=t),this.cooldown>0&&(this.cooldown-=t);const o=e.x-this.x,r=Math.abs(o);Math.abs(e.y-this.y)<30&&r<120?(this.fighting=!0,this.facing=o>=0?1:-1,r>42?(this.vx=this.facing*48,this.anim="walk"):(this.vx=0,this.anim="fight",this.cooldown<=0&&Math.random()<this.skill*t*1.6&&(this.strikeTimer=.38,this.cooldown=1.15+Math.random()*.5,this.anim="strike"))):(this.fighting=!1,this.vx=this.patrolDir*36,this.anim="walk",this.facing=this.patrolDir),this.vy+=860*t,this.vy>500&&(this.vy=500);const l=this.x;if(Gl(this,n,s,t),Math.abs(this.x-l)<.5&&!this.fighting&&(this.patrolDir*=-1),this.strikeTimer>.18&&this.strikeTimer<.3){const c=this.swordBox();if(!c)return null;if(xu(c,e.bodyBox()))return e.fighting&&(e.strikeTimer>0||Math.random()<.65)?{clash:!0}:{hitPrince:!0}}return null}takeHit(){return this.hp-=1,this.hp<=0?(this.alive=!1,!0):(this.cooldown=.65,!1)}bodyBox(){return{x:this.x,y:this.y-this.h,w:this.w,h:this.h}}swordBox(){if(this.strikeTimer<=0)return null;const t=24;return{x:this.facing>0?this.x+this.w:this.x-t,y:this.y-36,w:t,h:16}}}function Hl(i){const t=i.map(e=>e.split(""));for(let e=0;e<t.length;e++)if(t[e].length!==16)throw new Error(`Bad row length ${t[e].length}: ${i[e]}`);return t}function gd(i){let t=i>>>0;return()=>{t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function Hi(i,t){return t[Math.floor(i()*t.length)%t.length]}function Va(i,t=16){return i.repeat(t)}function Ke(i){return i.split("")}function Mn(i,t,e,n){for(let s=0;s<e;s++){const o=t+s;o>0&&o<15&&(i[o]=n)}}const Wa=["Moonlit","Sandstone","Torchlit","Silent","Golden","Hidden","Crimson","Jade","Ivory","Echoing","Windy","Starlit","Ancient","Copper","Velvet","Sapphire","Amber","Obsidian","Pearl","Ruby"],$a=["Halls","Galleries","Crypts","Balconies","Corridors","Chambers","Bastions","Courtyards","Vaults","Passages","Terraces","Archives","Gates","Spirals","Sanctums","Bridges","Catacombs","Atriums","Keep","Wing"];function Xn({walk:i,floor:t=Va("#"),r2:e="#..............#",r3:n="#..............#",r4:s="#..............#",r5:o="#..............#",r8:r="#..............#"}){return Hl([Va("#"),"#T............T#",e,n,s,o,i,t,r,Va("#")])}function Yn(i,t,e="."){const n=Array(16).fill(e);return n[0]=i?".":"#",n[15]=t?".":"#",n}function jn(i,t,e,n){return{x:i,y:t,hp:e>=20&&n()>.55?2:1,skill:Math.min(.36,.1+e*.004+n()*.05)}}function jr(i,t,{left:e,right:n,start:s,exit:o}){const r=Yn(e,n);s&&(r[1]="S"),o&&(r[14]="X"),i()>.5&&(r[2+Math.floor(i()*3)]="+");const a=[];!s&&t>=2&&i()>.35&&a.push(jn(7+Math.floor(i()*5),6,t,i));const l=Ke("#..............#");return i()>.4&&Mn(l,3+Math.floor(i()*6),3+Math.floor(i()*3),"="),{map:Xn({walk:r.join(""),r3:l.join("")}),enemies:a,objective:o?"exit":"right"}}function yo(i,t,{left:e,right:n,start:s,exit:o}){const r=Yn(e,n);s&&(r[1]="S");const a=3+Math.floor(i()*5),l=Math.min(13,a+2+Math.floor(i()*2));r[a]="o",r[l]="G",o?r[14]="X":i()>.4&&(r[Math.min(14,l+2+Math.floor(i()*2))]="+");const c=[];return t>=6&&i()>.45&&c.push(jn(Math.min(13,l+3),6,t,i)),{map:Xn({walk:r.join("")}),gates:[{plate:[a,6],gate:[l,6]}],enemies:c,objective:o?"exit":"gate"}}function Kr(i,t,{left:e,right:n,start:s,exit:o}){const r=Yn(e,n);s&&(r[1]="S"),o&&(r[14]="X");const a=Ke("#..............#"),l=Ke("#..............#"),c=Ke("#..............#");Mn(a,2,3,"="),Mn(l,6,3,"="),Mn(c,10,3,"="),i()>.5&&(r[12]="+");const h=[];return!s&&i()>.4&&h.push(jn(8,6,t,i)),{map:Xn({walk:r.join(""),r3:c.join(""),r4:l.join(""),r5:a.join("")}),enemies:h,objective:o?"exit":"right"}}function bu(i,t,{left:e,right:n,start:s,exit:o}){const r=Yn(e,n);s&&(r[1]="S"),o&&(r[14]="X");const a=Ke("#..............#");Mn(a,4,3,"^"),Mn(a,9,3,"^");const l=Ke("#..............#");i()>.3&&Mn(l,5,4,"=");const c=[];return!s&&t>=4&&c.push(jn(10,6,t,i)),i()>.5&&(r[3]="+"),{map:Xn({walk:r.join(""),r3:l.join(""),r8:a.join("")}),enemies:c,objective:o?"exit":"right"}}function vc(i,t,{left:e,right:n,start:s,exit:o}){const r=Yn(e,n);s&&(r[1]="S"),o&&(r[14]="X");const a=Ke("#..............#"),l=Ke("#..............#"),c=Ke("#..............#"),h=Ke("#..............#"),d=[4,8,12].filter(()=>i()>.25);for(const f of d)a[f]="#",l[f]="#",c[f]="#",i()>.5&&(h[f]="#");const u=[];return!s&&i()>.35&&u.push(jn(6+Math.floor(i()*5),6,t,i)),{map:Xn({walk:r.join(""),r2:a.join(""),r3:l.join(""),r4:c.join(""),r5:h.join("")}),enemies:u,objective:o?"exit":"right"}}function yc(i,t,{left:e,right:n,start:s,exit:o}){const r=Yn(e,n);s&&(r[1]="S"),o&&(r[14]="X");const a=Ke("#..............#");Mn(a,4,6,"="),a[6]="+";const l=Ke("#..............#");Mn(l,3,2,"=");const c=[];return!s&&i()>.3&&c.push(jn(11,6,t,i)),{map:Xn({walk:r.join(""),r3:a.join(""),r4:l.join("")}),enemies:c,objective:o?"exit":"right"}}function _u(i,t,{left:e,right:n,start:s,exit:o}){const r=Yn(e,n);s&&(r[1]="S"),o&&(r[14]="X"),r[5]="+";const a=[jn(7,6,t,i),jn(11,6,t,i)],l=Ke("#..............#");return Mn(l,8,4,"="),{map:Xn({walk:r.join(""),r3:l.join("")}),enemies:a,objective:o?"exit":"right"}}function Vl(i,t,{left:e,right:n,start:s,exit:o}){const r=Yn(e,n);s&&(r[1]="S");const a=4,l=7;r[a]="o",r[l]="G",o?r[14]="X":r[12]="+";const c=Ke("#..............#"),h=Ke("#..............#");return Mn(c,9,3,"="),Mn(h,11,2,"="),{map:Xn({walk:r.join(""),r4:h.join(""),r5:c.join("")}),gates:[{plate:[a,6],gate:[l,6]}],enemies:t>=5?[jn(10,6,t,i)]:[],objective:o?"exit":"gate"}}const zb=[jr,yo,Kr,bu,vc,yc,_u,Vl],Fb=[jr,Kr,vc,yc],Ob=zb,Bb=[jr,Kr,bu,vc,yc,_u,yo];function ao(i,t,e,n){return n.objective==="gate"?n.hint=`Level ${i} · Room ${t}/${e} — Stand on the PLATE, then go RIGHT →`:n.objective==="exit"?n.hint=`Level ${i} · Room ${t}/${e} — Enter the glowing EXIT!`:n.hint=`Level ${i} · Room ${t}/${e} — Walk RIGHT →`,n}function wu(i){return i.roomOrder.map(t=>i.rooms[t].map.map(n=>n.join("")).join("/")).join("||")}function Gb(i,t){var r,a,l;let e=0;for(;e<40;){const c=gd(i*104729+e*7919+17),h=i;let d=2;i>=3&&(d=3),i>=8&&(d=3+i%2),i>=18&&(d=4),i>=30&&(d=4+i%2),i>=42&&(d=5),e>0&&(d=2+(i+e)%4),d=Math.max(2,Math.min(5,d));const u=Array.from({length:d},(y,b)=>`${b},0`),f={};for(let y=0;y<d;y++){const b=u[y],x=y===0,E=y===d-1,S={left:!x,right:!E,start:x,exit:E};let M;x?M=Hi(c,Fb):E?M=Hi(c,Bb):y===1&&d>=3?M=Hi(c,[yo,Vl,jr,Kr]):M=Hi(c,Ob),!x&&!E&&y===Math.floor(d/2)&&i>=2&&e===0&&(M=Hi(c,[yo,Vl]));const A=M(c,h,S);A.links={},x||(A.links.left=u[y-1]),E||(A.links.right=u[y+1]),(r=A.enemies)!=null&&r.length||delete A.enemies,(a=A.gates)!=null&&a.length||delete A.gates,ao(i,y+1,d,A),f[b]=A}const m=f[u[d-1]];if(m.map.some(y=>y.includes("X"))||(m.map[6][14]="X",m.objective="exit",ao(i,d,d,m)),d>=3&&i>=2&&!u.some(b=>{var x;return(x=f[b].gates)==null?void 0:x.length})){const b=u[1],x=f[b].links,E=yo(c,h,{left:!0,right:!0,start:!1,exit:!1});E.links=x,ao(i,2,d,E),(l=E.enemies)!=null&&l.length||delete E.enemies,f[b]=E}const g={id:i,name:`${Wa[(i*3+e)%Wa.length]} ${$a[(i*5+e*2)%$a.length]}`,startRoom:u[0],roomOrder:u,rooms:f},p=wu(g);if(!t.has(p))return t.add(p),g;e++}const n=gd(i*13),s=Yn(!1,!0);s[1]="S",s[2+i%10]="+";const o=Yn(!0,!1);return o[14]="X",o[4+i%8]="+",{id:i,name:`${Hi(n,Wa)} ${Hi(n,$a)}`,startRoom:"0,0",roomOrder:["0,0","1,0"],rooms:{"0,0":ao(i,1,2,{map:Xn({walk:s.join("")}),links:{right:"1,0"},objective:"right"}),"1,0":ao(i,2,2,{map:Xn({walk:o.join("")}),links:{left:"0,0"},objective:"exit",enemies:[jn(9,6,i,n)]})}}}const Mu={id:1,name:"Dungeon Gate",startRoom:"0,0",roomOrder:["0,0","1,0"],rooms:{"0,0":{hint:"Level 1 · Room 1/2 — Stand on the gray PLATE → gate opens → walk RIGHT →",objective:"gate",map:Hl(["################","#T............T#","#..............#","#..............#","#..............#","#..............#","#S...o.G....+...","################","#..............#","################"]),links:{right:"1,0"},gates:[{plate:[5,6],gate:[7,6]}]},"1,0":{hint:"Level 1 · Room 2/2 — Walk RIGHT into the glowing EXIT door!",objective:"exit",map:Hl(["################","#T............T#","#..............#","#..............#","#..............#","#..............#",".........E....X#","################","#..............#","################"]),links:{left:"0,0"},enemies:[{x:9,y:6,hp:1,skill:.1}]}}},Hb=50,Vb=new Set([wu(Mu)]),hn=[Mu,...Array.from({length:Hb-1},(i,t)=>Gb(t+2,Vb))];function Wb(i,t="S"){for(let e=0;e<i.length;e++)for(let n=0;n<i[0].length;n++)if(i[e][n]===t)return{x:n*48+16,y:e*48+48};return{x:96,y:288}}function $b(i,t){const e=i.roomOrder||Object.keys(i.rooms),n=e.indexOf(t);return{roomNum:n>=0?n+1:1,roomTotal:e.length}}const qt={skyTop:"#0f2744",skyMid:"#1e3a5f",skyBot:"#3b1d12",wall:"#b45309",wallDark:"#78350f",wallDeep:"#451a03",wallLight:"#fdba74",spike:"#e2e8f0",spikeDark:"#64748b",gate:"#1e293b",gateBar:"#94a3b8",gateShine:"#cbd5e1",plate:"#78716c",plateOn:"#a8a29e",potion:"#4ade80",exit:"#fbbf24",exitDark:"#b45309",torch:"#fde68a",torchCore:"#fb923c",prince:"#f8fafc",princeShade:"#cbd5e1",princeSash:"#dc2626",princeHair:"#1c1917",guard:"#64748b",guardShade:"#475569",guardHelm:"#0f172a",sword:"#f1f5f9"},wi=10;function kn(i,t,e,n,s,o){const r=Math.min(o,n/2,s/2);i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function lo(i,t,e,n,s,o,r,a){i.fillStyle=a,i.beginPath(),i.moveTo(t+n,e),i.lineTo(t+n+wi,e-wi*.55),i.lineTo(t+n+wi,e+s-wi*.55),i.lineTo(t+n,e+s),i.closePath(),i.fill(),i.fillStyle=o,i.beginPath(),i.moveTo(t,e),i.lineTo(t+wi,e-wi*.55),i.lineTo(t+n+wi,e-wi*.55),i.lineTo(t+n,e),i.closePath(),i.fill(),i.fillStyle=r,i.fillRect(t,e,n,s),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(t,e,n,3),i.fillStyle="rgba(0,0,0,0.18)",i.fillRect(t,e+s-4,n,4)}function qb(i,t,e,n,s,o,r){i.save(),i.translate(t,e),i.scale(n<0?-1:1,1);const a=s==="run"||s==="walk"?Math.sin(o*.9)*2:0,l=s==="crouch"||s==="fight"?7:0,c=s==="run"||s==="walk"?Math.sin(o*1.1):0;i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.ellipse(0,2,12,4,0,0,Math.PI*2),i.fill(),i.strokeStyle=qt.princeShade,i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(-1,-10-l+a),i.lineTo(-5-c*6,1),i.moveTo(1,-10-l+a),i.lineTo(5+c*6,1),i.stroke(),i.strokeStyle=qt.prince,i.lineWidth=3,i.stroke();const h=i.createLinearGradient(-8,-36,8,-10);h.addColorStop(0,qt.prince),h.addColorStop(1,qt.princeShade),i.fillStyle=h,kn(i,-7,-36-l+a,14,26,5),i.fill(),i.fillStyle=qt.princeSash,kn(i,-7,-22-l+a,14,5,2),i.fill();const d=i.createRadialGradient(-2,-42-l+a,1,0,-40-l+a,8);if(d.addColorStop(0,"#ffffff"),d.addColorStop(1,qt.princeShade),i.fillStyle=d,i.beginPath(),i.arc(0,-41-l+a,8,0,Math.PI*2),i.fill(),i.fillStyle=qt.princeHair,i.beginPath(),i.ellipse(-1,-44-l+a,7,5,-.3,Math.PI*1.05,Math.PI*1.95),i.fill(),i.lineCap="round",r||s==="strike"){i.strokeStyle=qt.prince,i.lineWidth=3.5,i.beginPath(),i.moveTo(3,-28-l+a),i.lineTo(15,-30-l+a),i.stroke();const u=s==="strike"?20+Math.sin(o*2.4)*5:17;i.strokeStyle=qt.sword,i.lineWidth=3,i.shadowColor="rgba(253,230,138,0.55)",i.shadowBlur=8,i.beginPath(),i.moveTo(15,-30-l+a),i.lineTo(15+u,-38-l+a),i.stroke(),i.shadowBlur=0}else s==="hang"||s==="climb"?(i.strokeStyle=qt.prince,i.lineWidth=3.5,i.beginPath(),i.moveTo(-3,-30+a),i.lineTo(-11,-46+a),i.moveTo(3,-30+a),i.lineTo(9,-44+a),i.stroke()):(i.strokeStyle=qt.prince,i.lineWidth=3.5,i.beginPath(),i.moveTo(-4,-28+a),i.lineTo(-9-c*2,-12+a),i.moveTo(4,-28+a),i.lineTo(9+c*2,-12+a),i.stroke());i.restore()}function Xb(i,t,e,n,s,o,r){i.save(),i.translate(t,e),i.scale(n<0?-1:1,1);const a=s==="walk"?Math.sin(o*.7)*1.5:0,l=Math.sin(o*.7)*5;i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.ellipse(0,2,13,4,0,0,Math.PI*2),i.fill(),i.strokeStyle=qt.guardShade,i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(0,-10+a),i.lineTo(-5-l,1),i.moveTo(0,-10+a),i.lineTo(5+l,1),i.stroke(),i.strokeStyle=qt.guard,i.lineWidth=3,i.stroke();const c=i.createLinearGradient(-8,-36,8,-8);c.addColorStop(0,qt.guard),c.addColorStop(1,qt.guardShade),i.fillStyle=c,kn(i,-8,-36+a,16,26,4),i.fill(),i.fillStyle=qt.guardHelm,kn(i,-9,-48+a,18,15,4),i.fill(),i.fillStyle="#38bdf8",i.globalAlpha=.35,i.fillRect(-6,-44+a,12,5),i.globalAlpha=1,i.strokeStyle=qt.guard,i.lineWidth=3.5,i.beginPath(),i.moveTo(3,-28+a),i.lineTo(13,-26+a),i.stroke(),i.strokeStyle=qt.sword,i.lineWidth=3,i.beginPath(),i.moveTo(13,-26+a),i.lineTo(13+(r?22:15),-33+a),i.stroke(),i.restore()}function vr(i,t,e,n,s,o,r=0){const a=Math.sin(o*3+r)*4;i.save(),i.font="bold 11px Nunito,sans-serif",i.textAlign="center",i.textBaseline="bottom";const l=i.measureText(n).width,c=t,h=e+a;i.fillStyle="rgba(15,23,42,0.72)",kn(i,c-l/2-8,h-18,l+16,18,8),i.fill(),i.fillStyle=s,i.fillText(n,c,h-4),i.beginPath(),i.moveTo(c-5,h),i.lineTo(c+5,h),i.lineTo(c,h+7),i.closePath(),i.fillStyle="rgba(15,23,42,0.72)",i.fill(),i.restore()}function Yb(i,t,e,n,s,o=[]){const r=t.length,a=t[0].length;i.fillStyle="rgba(28, 15, 8, 0.55)",i.fillRect(-6,-6,a*48+12,r*48+12);for(let l=0;l<r;l++)for(let c=0;c<a;c++){const h=t[l][c],d=c*48,u=l*48;if(!(h==="."||h===" "||h==="P"||h==="E"||h==="S")){if(h==="#"||h==="=")lo(i,d,u,48,48,qt.wallLight,qt.wall,qt.wallDark),i.fillStyle="rgba(255,237,213,0.14)",i.fillRect(d+10,u+14,28,4),i.fillRect(d+14,u+26,20,4),(c+l)%2===0&&(i.strokeStyle="rgba(69,26,3,0.35)",i.strokeRect(d+8,u+8,32,32));else if(h==="L")lo(i,d,u+Math.sin(n*6+c)*1.5,48,48,"#a16207",qt.wallDark,qt.wallDeep),i.strokeStyle="rgba(254,243,199,0.25)",i.setLineDash([4,4]),i.strokeRect(d+6,u+6,36,36),i.setLineDash([]);else if(h==="^")for(let f=0;f<4;f++){const m=d+6+f*11;i.fillStyle=qt.spikeDark,i.beginPath(),i.moveTo(m,u+48),i.lineTo(m+5,u+18),i.lineTo(m+10,u+48),i.fill(),i.fillStyle=qt.spike,i.beginPath(),i.moveTo(m+1,u+48),i.lineTo(m+5,u+22),i.lineTo(m+8,u+48),i.fill()}else if(h==="G")if(e.has(`${c},${l}`))lo(i,d+16,u,16,14,qt.gateShine,qt.gate,"#020617"),vr(i,d+24,u-6,"OPEN →","#86efac",n,c);else{const m=.25+Math.sin(n*4)*.15;i.fillStyle=`rgba(148,163,184,${m})`,i.fillRect(d+4,u-4,40,56),lo(i,d+12,u,24,48,qt.gateShine,qt.gate,"#020617"),i.fillStyle=qt.gateBar;for(let v=0;v<4;v++)i.fillRect(d+17,u+8+v*10,14,3);vr(i,d+24,u-6,"GATE","#e2e8f0",n,c)}else if(h==="o"){const f=.35+Math.sin(n*5)*.25;i.fillStyle=`rgba(253,224,71,${f})`,i.beginPath(),i.arc(d+24,u+34,22,0,Math.PI*2),i.fill(),i.fillStyle="rgba(0,0,0,0.25)",i.fillRect(d+4,u+42,44,6),i.fillStyle=qt.plate,kn(i,d+6,u+38,36,10,3),i.fill(),i.fillStyle=qt.plateOn,kn(i,d+10,u+40,28,5,2),i.fill(),i.strokeStyle="#fde68a",i.lineWidth=2,i.strokeRect(d+4,u+36,40,12),vr(i,d+24,u+8,"STAND HERE","#fde68a",n,c)}else if(h==="+"){const f=.55+Math.sin(n*4)*.35;i.fillStyle=`rgba(134,239,172,${f})`,i.beginPath(),i.arc(d+24,u+26,16,0,Math.PI*2),i.fill();const m=i.createLinearGradient(d+18,u+16,d+30,u+40);m.addColorStop(0,"#bbf7d0"),m.addColorStop(1,qt.potion),i.fillStyle=m,kn(i,d+18,u+18,12,20,4),i.fill(),i.fillStyle="#fff",i.fillRect(d+20,u+14,8,6)}else if(h==="X"){const f=.45+Math.sin(n*5)*.35;i.fillStyle=`rgba(251,191,36,${f})`,i.beginPath(),i.arc(d+24,u+24,30,0,Math.PI*2),i.fill(),lo(i,d+6,u+4,36,44,"#fde68a",qt.exit,qt.exitDark),i.fillStyle=qt.exitDark,kn(i,d+12,u+12,24,30,3),i.fill(),i.fillStyle="#fde68a",i.beginPath(),i.arc(d+30,u+28,3,0,Math.PI*2),i.fill(),vr(i,d+24,u-4,"EXIT →","#fbbf24",n,c)}else if(h==="T"){i.fillStyle=qt.wallDeep,kn(i,d+20,u+18,8,30,2),i.fill();const f=14+Math.sin(n*10+c)*4;i.fillStyle="rgba(251,146,60,0.22)",i.beginPath(),i.arc(d+24,u+14,f+6,0,Math.PI*2),i.fill(),i.fillStyle=qt.torch,i.beginPath(),i.arc(d+24,u+14,6,0,Math.PI*2),i.fill(),i.fillStyle=qt.torchCore,i.beginPath(),i.arc(d+24,u+13,3,0,Math.PI*2),i.fill()}}}for(const l of s)i.globalAlpha=Math.max(0,l.life),i.fillStyle=l.color,i.beginPath(),i.arc(l.x,l.y,l.s||2.5,0,Math.PI*2),i.fill(),i.globalAlpha=1}function Vi(i){return i==="."||i===" "||i==="+"||i==="o"||i==="X"||i==="T"||i==="S"||i==="E"}function jb(i,t){var s,o;const e=i.length,n=i[0].length;if(t==="right"){for(let r=e-2;r>=1;r--)if(Vi(i[r][n-1])&&!Vi(((s=i[r+1])==null?void 0:s[n-1])||"#"))return{x:n*48-20,y:r*48+10,label:"→"};for(let r=1;r<e-1;r++)if(Vi(i[r][n-1]))return{x:n*48-20,y:r*48+10,label:"→"}}if(t==="left"){for(let r=e-2;r>=1;r--)if(Vi(i[r][0])&&!Vi(((o=i[r+1])==null?void 0:o[0])||"#"))return{x:20,y:r*48+10,label:"←"}}if(t==="up"){for(let r=1;r<n-1;r++)if(Vi(i[0][r]))return{x:r*48+24,y:28,label:"↑"}}if(t==="down"){for(let r=1;r<n-1;r++)if(Vi(i[e-1][r]))return{x:r*48+24,y:e*48-28,label:"↓"}}return null}function Kb(i,{map:t,gatesOpen:e,gateDefs:n,objective:s,links:o,time:r,princeX:a}){if(!(t!=null&&t.length))return;let l=null,c=null,h="",d="right";const u=v=>{for(let g=0;g<t.length;g++)for(let p=0;p<t[0].length;p++)if(t[g][p]===v)return{tx:p,ty:g};return null},f=(n||[]).find(v=>{const[g,p]=v.gate;return!e.has(`${g},${p}`)});if((s==="gate"||s==="plate")&&f){const[v,g]=f.plate;a<v*48+20?(l=v*48+24,c=g*48+10,h="→ plate"):(l=v*48+24,c=g*48+10,h="STAND on plate")}else if(s==="exit"){const v=u("X");v&&(l=v.tx*48+24,c=v.ty*48-4,h="→ EXIT")}if(l==null){const v=s==="up"?["up","right","left","down"]:s==="left"?["left","up","right","down"]:s==="down"?["down","right","left","up"]:["right","up","left","down"];for(const g of v){if(!(o!=null&&o[g]))continue;const p=jb(t,g);if(p){l=p.x,c=p.y,h=p.label==="→"?"→ next room":p.label==="↑"?"↑ climb up":p.label==="↓"?"↓ go down":"← next room",d=g;break}}}if(l==null)return;const m=Math.sin(r*4)*6;if(i.save(),i.translate(l,c+m),i.save(),d==="left"?i.scale(-1,1):d==="up"?i.rotate(-Math.PI/2):d==="down"&&i.rotate(Math.PI/2),i.fillStyle="rgba(251,191,36,0.95)",i.strokeStyle="rgba(15,23,42,0.85)",i.lineWidth=3,i.beginPath(),i.moveTo(-10,-18),i.lineTo(10,0),i.lineTo(-10,18),i.lineTo(-4,0),i.closePath(),i.fill(),i.stroke(),i.restore(),h){i.font="bold 12px Nunito,sans-serif",i.textAlign="center",i.fillStyle="rgba(15,23,42,0.75)";const v=i.measureText(h).width;kn(i,-v/2-6,-40,v+12,16,6),i.fill(),i.fillStyle="#fde68a",i.fillText(h,0,-28)}i.restore()}function Zb(i,t,e,n,s){const o=i.createLinearGradient(0,0,0,e);o.addColorStop(0,qt.skyTop),o.addColorStop(.45,qt.skyMid),o.addColorStop(1,qt.skyBot),i.fillStyle=o,i.fillRect(0,0,t,e),i.fillStyle="rgba(255,255,255,0.55)";for(let h=0;h<40;h++){const d=((h*97+s*.02)%t+t)%t,u=h*53%(e*.45),f=.35+Math.sin(n*2+h)*.25;i.globalAlpha=f,i.fillRect(d,u,2,2)}i.globalAlpha=1;const r=t*.78,a=e*.14,l=i.createRadialGradient(r,a,4,r,a,70);l.addColorStop(0,"rgba(254,243,199,0.9)"),l.addColorStop(.35,"rgba(253,224,71,0.35)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.beginPath(),i.arc(r,a,70,0,Math.PI*2),i.fill(),i.fillStyle="#fef9c3",i.beginPath(),i.arc(r,a,26,0,Math.PI*2),i.fill(),i.fillStyle=qt.skyMid,i.beginPath(),i.arc(r+10,a-4,22,0,Math.PI*2),i.fill(),i.fillStyle="rgba(15,23,42,0.55)";for(let h=0;h<6;h++){const d=((h*210-s*.08)%(t+210)+t+210)%(t+210)-60;i.fillRect(d,e*.38,70,e*.62),i.fillRect(d+12,e*.3,46,e*.1),i.fillRect(d+22,e*.22,26,e*.1)}for(let h=0;h<7;h++){const d=((h*170-s*.2)%(t+170)+t+170)%(t+170)-50,u=42,f=e*.28;i.fillStyle="rgba(69,26,3,0.55)",i.fillRect(d+u,f,12,e-f),i.fillStyle="rgba(146,64,14,0.65)",i.fillRect(d,f,u,e-f),i.fillStyle="rgba(253,186,116,0.35)",i.fillRect(d,f,6,e-f),i.fillStyle="rgba(120,53,15,0.8)",i.fillRect(d-10,f-14,u+32,18)}const c=i.createLinearGradient(0,e*.7,0,e);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(67,20,7,0.45)"),i.fillStyle=c,i.fillRect(0,e*.7,t,e*.3)}function Jb(i,t,e,n){const s=i.swordBox();if(s)for(const o of t){if(!o.alive||!xu(s,o.bodyBox()))continue;if(o.fighting&&o.strikeTimer>0){e.clash(),vd(n,(s.x+o.x)/2,s.y);continue}const r=o.takeHit();if(e.clash(),vd(n,o.x+8,o.y-28),r)for(let a=0;a<8;a++)n.push({x:o.x+8,y:o.y-20,vx:(Math.random()-.5)*80,vy:-40-Math.random()*60,life:.6,color:"#94a3b8",s:3});i.strikeTimer=Math.min(i.strikeTimer,.1);break}}function vd(i,t,e){for(let n=0;n<6;n++)i.push({x:t,y:e,vx:(Math.random()-.5)*120,vy:(Math.random()-.5)*120,life:.35,color:"#fde68a",s:2})}class Qb{constructor(){this.ctx=null}unlock(){this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext)),this.ctx.state==="suspended"&&this.ctx.resume()}_beep(t,e,n="square",s=.04){if(!this.ctx)return;const o=this.ctx.currentTime,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type=n,r.frequency.setValueAtTime(t,o),a.gain.setValueAtTime(s,o),a.gain.exponentialRampToValueAtTime(.001,o+e),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+e)}jump(){this._beep(220,.08,"triangle",.05),this._beep(330,.1,"triangle",.04)}land(){this._beep(90,.06,"sine",.05)}step(){this._beep(120+Math.random()*40,.03,"triangle",.02)}clash(){this._beep(600,.05,"sawtooth",.04),this._beep(180,.08,"square",.03)}hurt(){this._beep(160,.12,"sawtooth",.05)}potion(){this._beep(440,.08,"sine",.04),this._beep(660,.12,"sine",.04)}gate(){this._beep(80,.2,"sawtooth",.035)}win(){[523,659,784,1046].forEach((t,e)=>{setTimeout(()=>this._beep(t,.15,"triangle",.05),e*120)})}}const qa=10800;let t1=class{constructor({canvas:t,onEvent:e}){this.canvas=t,this.ctx=t.getContext("2d"),this.onEvent=e||(()=>{}),this.input=new Db,this.sfx=new Qb,this.running=!1,this.mode="menu",this.levelIndex=0,this.roomKey="0,0",this.map=[],this.gatesOpen=new Set,this.gateDefs=[],this.links={},this.roomHint="",this.roomObjective="",this.roomNum=1,this.roomTotal=1,this.prince=new Nb(96,288),this.guards=[],this.particles=[],this.looseTimers=new Map,this.timeLeft=qa,this.elapsed=0,this.levelsCleared=0,this.camX=0,this.camY=0,this.best=0,this._last=0,this._boundFrame=n=>this.frame(n)}start(){this.running=!0,this._last=performance.now(),requestAnimationFrame(this._boundFrame)}stop(){this.running=!1,this.input.dispose()}loadLevel(t){this.levelIndex=t;const e=hn[t];this.roomKey=e.startRoom,this.timeLeft=qa-this.elapsed,this.loadRoom(this.roomKey,!0),this.mode="play",this.onEvent({type:"hud"})}loadRoom(t,e=!1){const n=hn[this.levelIndex],s=n.rooms[t];if(!s)return;this.roomKey=t;const o=s.map;this.map=o.map(l=>l.map(c=>c==="S"||c==="E"?".":c)),this.links=s.links||{},this.gateDefs=s.gates||[],this.roomHint=s.hint||n.hint||"",this.roomObjective=s.objective||"";const r=$b(n,t);this.roomNum=r.roomNum,this.roomTotal=r.roomTotal,this.gatesOpen=new Set,this.looseTimers=new Map,this.particles=[],this.onEvent({type:"hud"});const a=Wb(o,"S");if(!e&&this._enterFrom){const l=this._enterY!=null?this._enterY:a.y;this._enterFrom==="left"?this.prince.setSpawn(Gt*1.1,l):this._enterFrom==="right"?this.prince.setSpawn(Gt*(Bi-2.2),l):this._enterFrom==="up"?this.prince.setSpawn(this._enterX??a.x,Gt*1.5):this._enterFrom==="down"?this.prince.setSpawn(this._enterX??a.x,Gt*(Gi-2.2)):this.prince.setSpawn(a.x,a.y),this.prince.respawn()}else this.prince.setSpawn(a.x,a.y),this.prince.respawn(),e&&(this.prince.hp=this.prince.maxHp);this._enterFrom=null,this._enterX=null,this._enterY=null,this.guards=(s.enemies||[]).map(l=>new Ub({x:l.x*Gt+16,y:l.y*Gt+48,hp:l.hp,skill:l.skill}))}tryRoomTransition(){const t=this.prince;let e=null;if(t.x<Gt*.35&&this.links.left?e="left":t.x+t.w>Bi*Gt-Gt*.35&&this.links.right?e="right":t.y-t.h<Gt*.35&&this.links.up?e="up":t.y>Gi*Gt-Gt*.35&&this.links.down&&(e="down"),!e||!this.links[e]){t.y>Gi*Gt+80&&this.killPrince("fall");return}const n={left:"right",right:"left",up:"down",down:"up"};this._enterFrom=n[e],this._enterX=this.prince.x,this._enterY=this.prince.y,this.loadRoom(this.links[e],!1)}updateHazards(t){var a,l,c,h,d,u,f,m,v;const e=this.prince;e.bodyBox();const n=Math.floor((e.x+e.w/2)/Gt),s=Math.floor((e.y-4)/Gt),o=Math.floor(e.y/Gt);for(const g of this.gateDefs){const[p,y]=g.plate,[b,x]=g.gate,E=n===p&&(o===y||s===y||Math.floor((e.y-20)/Gt)===y),S=`${b},${x}`;E&&(this.gatesOpen.has(S)||(this.gatesOpen.add(S),this.sfx.gate(),(a=this.links)!=null&&a.right&&(this.roomHint="Gate open! Walk RIGHT into the next room →",this.onEvent({type:"hud"}))))}if((((l=this.map[o])==null?void 0:l[n])==="^"||((c=this.map[s])==null?void 0:c[n])==="^")&&(e.onGround||e.vy>50)&&e.invuln<=0&&(e.hurt(1,this.sfx),e.vy=-220,this.onEvent({type:"hud"}),e.dead&&(this.mode="dead",this.onEvent({type:"dead",reason:"spikes"}))),((h=this.map[s])==null?void 0:h[n])==="+"||((d=this.map[o])==null?void 0:d[n])==="+"){const g=((u=this.map[s])==null?void 0:u[n])==="+"?s:o;this.map[g][n]=".",e.heal(1),this.sfx.potion(),this.onEvent({type:"hud"})}if(((f=this.map[o])==null?void 0:f[n])==="L"&&e.onGround){const g=`${n},${o}`,p=(this.looseTimers.get(g)||0)+t;if(this.looseTimers.set(g,p),p>1.1){this.map[o][n]=".",this.looseTimers.delete(g);for(let y=0;y<10;y++)this.particles.push({x:n*Gt+24,y:o*Gt+24,vx:(Math.random()-.5)*100,vy:Math.random()*40,life:.5,color:"#78350f",s:4})}}(((m=this.map[s])==null?void 0:m[n])==="X"||((v=this.map[o])==null?void 0:v[n])==="X")&&this.completeLevel()}completeLevel(){if(this.levelsCleared=Math.max(this.levelsCleared,this.levelIndex+1),this.sfx.win(),this.elapsed=Math.max(0,this.elapsed-60),this.levelIndex>=hn.length-1){this.mode="win";const t=this.elapsed;this.onEvent({type:"win",clearTime:t,levels:this.levelsCleared})}else{const t=this.levelIndex+1,e=hn[t];this.mode="levelClear",this.onEvent({type:"levelClear",level:t,clearedId:this.levelIndex+1,nextId:e.id,nextName:e.name,total:hn.length})}}advanceToNextLevel(){this.levelIndex>=hn.length-1||this.loadLevel(this.levelIndex+1)}killPrince(t){this.prince.dead||(this.prince.hurt(99,this.sfx),this.mode="dead",this.onEvent({type:"dead",reason:t}))}update(t){if(this.mode!=="play")return;if(this.elapsed+=t,this.timeLeft=qa-this.elapsed,this.timeLeft<=0){this.timeLeft=0,this.mode="timeup",this.onEvent({type:"timeup"});return}const e=this.guards.some(o=>o.alive&&Math.abs(o.x-this.prince.x)<120&&Math.abs(o.y-this.prince.y)<40),n=this.prince.update(t,this.input,this.map,this.gatesOpen,e);if(n!=null&&n.jumped&&this.sfx.jump(),n!=null&&n.landed&&this.sfx.land(),n!=null&&n.hardLanding&&(this.prince.hurt(1,this.sfx),this.onEvent({type:"hud"}),this.prince.dead)){this.mode="dead",this.onEvent({type:"dead",reason:"fall"}),this.input.endFrame();return}for(const o of this.guards){const r=o.update(t,this.prince,this.map,this.gatesOpen);if(r!=null&&r.clash&&this.sfx.clash(),r!=null&&r.hitPrince&&(this.prince.hurt(1,this.sfx),this.onEvent({type:"hud"}),this.prince.dead)){this.mode="dead",this.onEvent({type:"dead",reason:"guard"});return}}(this.prince.fighting||this.prince.strikeTimer>0)&&Jb(this.prince,this.guards,this.sfx,this.particles),this.updateHazards(t),this.tryRoomTransition(),this.input.endFrame();for(const o of this.particles)o.x+=o.vx*t,o.y+=o.vy*t,o.vy+=120*t,o.life-=t;this.particles=this.particles.filter(o=>o.life>0);const s=this.prince.x-this.canvas.clientWidth/(2*this._scale());this.camX+=(Math.max(0,Math.min(Bi*Gt-this.canvas.clientWidth/this._scale(),s))-this.camX)*.12,this.camY=0}_scale(){const t=this.canvas.clientWidth,e=this.canvas.clientHeight;return Math.min(t/(Bi*Gt),e/(Gi*Gt))}draw(){var h;const t=this.ctx,e=Math.min(window.devicePixelRatio||1,2),n=Math.max(1,this.canvas.clientWidth),s=Math.max(1,this.canvas.clientHeight),o=Math.floor(n*e),r=Math.floor(s*e);(this.canvas.width!==o||this.canvas.height!==r)&&(this.canvas.width=o,this.canvas.height=r),t.setTransform(e,0,0,e,0,0),t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high";const a=this._scale();if(Zb(t,n,s,this.elapsed,this.camX*a),!((h=this.map)!=null&&h.length)){t.fillStyle="#fde68a",t.font="bold 18px Nunito,sans-serif",t.fillText("Loading palace…",24,s/2);return}t.save();const l=(n-Bi*Gt*a)/2,c=(s-Gi*Gt*a)/2;t.translate(l,c),t.scale(a,a),t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(6,8,Bi*Gt+8,Gi*Gt+8),t.fillStyle="rgba(15,23,42,0.5)",t.fillRect(-4,-4,Bi*Gt+8,Gi*Gt+8),Yb(t,this.map,this.gatesOpen,this.elapsed,this.particles,this.gateDefs);for(const d of this.guards)d.alive&&Xb(t,d.x+d.w/2,d.y,d.facing,d.anim,d.frame,d.fighting);(!this.prince.dead||this.mode==="dead")&&(this.prince.invuln<=0||Math.floor(this.elapsed*20)%2===0)&&qb(t,this.prince.x+this.prince.w/2,this.prince.y,this.prince.facing,this.prince.anim,this.prince.frame,this.prince.fighting),Kb(t,{map:this.map,gatesOpen:this.gatesOpen,gateDefs:this.gateDefs,objective:this.roomObjective,links:this.links,time:this.elapsed,princeX:this.prince.x,princeY:this.prince.y}),t.restore()}frame(t){if(!this.running)return;const e=Math.min(.05,(t-this._last)/1e3);this._last=t;try{this.update(e),this.draw()}catch(n){console.error("Palace Runner frame error",n),this._lastDrawError=String((n==null?void 0:n.message)||n)}this.mode==="play"&&Math.floor(this.elapsed)!==Math.floor(this.elapsed-e)&&this.onEvent({type:"hud"}),requestAnimationFrame(this._boundFrame)}formatTime(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/60),s=e%60;return`${n}:${String(s).padStart(2,"0")}`}};async function e1({container:i,onExitToHome:t}){const e=document.createElement("div");e.className="pr-root",i.appendChild(e);const n=document.createElement("canvas");n.className="pr-canvas",n.tabIndex=0,n.setAttribute("aria-label","Palace Runner game"),e.appendChild(n);const s=document.createElement("div");s.className="pr-hud",e.appendChild(s);const o=document.createElement("div");o.className="pr-touch",o.innerHTML=`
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
  `,e.appendChild(o);let r=0,a=0;const l=await ns("palace-runner");r=Number(l.best||0),a=Number(l.levels||0);const c=new t1({canvas:n,onEvent:b=>g(b)});c.input.bindTouch(o),c.best=r;function h(b,x){let E='<span class="pr-health">';for(let S=0;S<x;S++)E+=`<span class="pr-heart ${S<b?"":"empty"}"></span>`;return E+"</span>"}function d(){if(c.mode!=="play")return;const b=hn[c.levelIndex],x=b.id,E=hn.length,S=c.roomHint||"Explore the palace — find the golden EXIT.";s.innerHTML=`
      <div class="pr-top">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="pr-btn pr-btn-ghost" data-act="home" type="button">← Home</button>
          <button class="pr-btn pr-btn-ghost" data-act="menu" type="button">Menu</button>
        </div>
        <div class="pr-pill pr-pill-level">Level ${x}/${E} · ${b.name}</div>
        <div class="pr-pill">Room ${c.roomNum}/${c.roomTotal}</div>
        <div class="pr-pill">${h(c.prince.hp,c.prince.maxHp)}
          · ⏱ ${c.formatTime(c.timeLeft)}
          · Best ${r?c.formatTime(r):"—"}
        </div>
      </div>
      <div class="pr-objective" role="status">${S}</div>
    `,s.querySelector('[data-act="home"]').onclick=()=>{p(),t()},s.querySelector('[data-act="menu"]').onclick=()=>m()}function u(){e.querySelectorAll(".pr-overlay").forEach(b=>b.remove())}function f({title:b,body:x,buttons:E}){u();const S=document.createElement("div");S.className="pr-overlay",S.innerHTML=`
      <div class="pr-panel">
        <h2>${b}</h2>
        <div>${x}</div>
        <div class="pr-stack" style="margin-top:16px;" data-actions></div>
      </div>
    `;const M=S.querySelector("[data-actions]");for(const A of E){const _=document.createElement("button");_.className=`pr-btn ${A.ghost?"pr-btn-ghost":""}`,_.textContent=A.label,_.onclick=()=>{var w;A.close!==!1&&u(),(w=A.onClick)==null||w.call(A)},M.appendChild(_)}e.appendChild(S)}function m(){c.mode=c.mode==="play"?"paused":c.mode;const b=hn.map((x,E)=>{const S=E>a;return`<button class="pr-lvl-btn ${S?"locked":""}" data-lv="${E}" type="button" ${S?"disabled":""} title="${x.name}">${S?"🔒":x.id}</button>`}).join("");f({title:"Palace Runner",body:`
        <p>Escape the moonlit sandstone palace across <strong>${hn.length} levels</strong>. Follow the yellow arrow — plates open gates, then find the golden EXIT.</p>
        <p><strong>Controls:</strong> Arrows/WASD move · Space/Up jump · Down/X fight</p>
        <p>Best escape: <strong>${r?c.formatTime(r):"—"}</strong> · Levels cleared: <strong>${a}</strong> / ${hn.length}</p>
        <p class="pr-level-pick-label">Pick a level</p>
        <div class="pr-level-grid">${b}</div>
      `,buttons:[{label:"Continue Escape",onClick:()=>{c.mode==="paused"?(c.mode="play",d(),n.focus({preventScroll:!0})):v(Math.min(a,hn.length-1))}},{label:"Restart Level 1",ghost:!0,onClick:()=>v(0)},{label:"Back to Game Center",ghost:!0,onClick:()=>{p(),t()}}]}),e.querySelectorAll("[data-lv]").forEach(x=>{x.addEventListener("click",()=>{const E=Number(x.dataset.lv);E>a||(u(),v(E))})})}function v(b){c.sfx.unlock(),c.elapsed=b===0?0:c.elapsed,b===0&&(c.elapsed=0),c.levelsCleared=Math.max(c.levelsCleared,a),c.loadLevel(b),d(),n.focus({preventScroll:!0})}async function g(b){b.type==="hud"&&d(),b.type==="dead"&&f({title:"Fallen!",body:`<p>${b.reason==="spikes"?"The spikes caught you.":b.reason==="guard"?"A palace guard bested you.":"A hard fall ended your run."} Restart the room with your remaining courage.</p>`,buttons:[{label:"Retry Room",onClick:()=>{c.prince.hp=c.prince.maxHp,c.prince.dead=!1,c.prince.respawn(),c.mode="play",d(),n.focus({preventScroll:!0})}},{label:"Menu",ghost:!0,onClick:()=>m()}]}),b.type==="timeup"&&f({title:"Time Has Run Out",body:"<p>The palace doors seal shut. Try a faster escape!</p>",buttons:[{label:"Try Again",onClick:()=>v(0)},{label:"Menu",ghost:!0,onClick:()=>m()}]}),b.type==="levelClear"&&(a=Math.max(a,b.level),await Wn("palace-runner",{levels:a,best:r}),f({title:`Level ${b.clearedId} Clear!`,body:`<p>Nice escape. Next up: <strong>Level ${b.nextId}/${b.total}</strong> — ${b.nextName}.</p>`,buttons:[{label:`Play Level ${b.nextId}`,onClick:()=>{c.advanceToNextLevel(),d(),n.focus({preventScroll:!0})}},{label:"Menu",ghost:!0,onClick:()=>m()}]})),b.type==="win"&&(a=Math.max(a,b.levels),(!r||b.clearTime<r)&&(r=b.clearTime),await Wn("palace-runner",{best:r,levels:a}),f({title:"You Escaped!",body:`<p>You cleared all <strong>${hn.length}</strong> palace levels! Time <strong>${c.formatTime(b.clearTime)}</strong>.</p>`,buttons:[{label:"Play Again",onClick:()=>v(0)},{label:"Menu",ghost:!0,onClick:()=>m()},{label:"Game Center",ghost:!0,onClick:()=>{p(),t()}}]}))}function p(){c.stop(),e.remove()}const y=()=>c.sfx.unlock();return e.addEventListener("pointerdown",y,{once:!0}),window.addEventListener("keydown",y,{once:!0}),c.start(),m(),p}class n1{constructor({canvas:t,quality:e="high"}){this.canvas=t,this.quality=e,this.renderer=new Vr({canvas:t,antialias:e!=="low",powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=me,this.renderer.toneMapping=Or,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=e==="high",this.renderer.shadowMap.type=Fr,this.setQuality(e),this.scene=new Mo,this.camera=new Oe(62,1,.25,520),this.camera.position.set(0,12,18),this.clock=new yy,this.fps=60,this._fpsFrames=0,this._fpsTimer=0,this._raf=0,this._tick=null,this._accum=0,this.fixedDt=1/60,this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),this.resize()}setQuality(t){this.quality=t;const e=t==="high"?Math.min(window.devicePixelRatio||1,2):t==="medium"?Math.min(window.devicePixelRatio||1,1.5):1;this.renderer.setPixelRatio(e),this.renderer.shadowMap.enabled=t==="high"}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1)}start(t){this.stop(),this._tick=t,this.clock.start();const e=()=>{var r,a;this._raf=requestAnimationFrame(e);const n=Math.min(.05,this.clock.getDelta());this._accum+=n,this._fpsFrames+=1,this._fpsTimer+=n,this._fpsTimer>=.4&&(this.fps=Math.round(this._fpsFrames/this._fpsTimer),this._fpsFrames=0,this._fpsTimer=0);let s=0;for(;this._accum>=this.fixedDt&&s<5;)(r=this._tick)==null||r.call(this,this.fixedDt,"fixed"),this._accum-=this.fixedDt,s+=1;const o=this._accum/this.fixedDt;(a=this._tick)==null||a.call(this,n,"frame",o),this.renderer.render(this.scene,this.camera)};this._raf=requestAnimationFrame(e)}stop(){this._raf&&cancelAnimationFrame(this._raf),this._raf=0,this._tick=null}dispose(){var t;for(this.stop(),window.removeEventListener("resize",this._onResize);this.scene.children.length;){const e=this.scene.children[0];this.scene.remove(e),(t=e.traverse)==null||t.call(e,n=>{var s,o;(o=(s=n.geometry)==null?void 0:s.dispose)==null||o.call(s),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(a=>{var l,c,h;(c=(l=a.map)==null?void 0:l.dispose)==null||c.call(l),(h=a.dispose)==null||h.call(a)})})}this.renderer.dispose()}}class i1{constructor(){this.keys=Object.create(null),this._bound=!1,this._onKeyDown=t=>{this.keys[t.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault()},this._onKeyUp=t=>{this.keys[t.code]=!1}}bind(){this._bound||(window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),this._bound=!0)}unbind(){this._bound&&(window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this._bound=!1)}bindTouch(t){const e=(n,s)=>{this.keys[n]=s};t.querySelectorAll("[data-dir], [data-act]").forEach(n=>{const s={up:"KeyW",down:"KeyS",left:"KeyA",right:"KeyD",enter:"KeyE",jump:"Space",boost:"ShiftLeft"},o=n.dataset.dir||n.dataset.act,r=s[o];if(!r)return;const a=c=>{c.preventDefault(),e(r,!0)},l=c=>{c.preventDefault(),e(r,!1)};n.addEventListener("pointerdown",a),n.addEventListener("pointerup",l),n.addEventListener("pointerleave",l),n.addEventListener("pointercancel",l)})}get moveX(){let t=0;return(this.keys.KeyA||this.keys.ArrowLeft)&&(t-=1),(this.keys.KeyD||this.keys.ArrowRight)&&(t+=1),t}get moveZ(){let t=0;return(this.keys.KeyW||this.keys.ArrowUp)&&(t-=1),(this.keys.KeyS||this.keys.ArrowDown)&&(t+=1),t}get jump(){return!!this.keys.Space}get interact(){return!!this.keys.KeyE}get boost(){return!!(this.keys.ShiftLeft||this.keys.ShiftRight)}consume(t){return this.keys[t]?(this.keys[t]=!1,!0):!1}}function Qe(i,t,e=0){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function s1(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,128,256);for(let n=8;n<248;n+=14)for(let s=6;s<122;s+=12){if(Math.random()>.38){const r=Math.random()>.55;t.fillStyle=r?"#fde68a":"#7dd3fc",t.globalAlpha=.55+Math.random()*.45}else t.fillStyle="#1e293b",t.globalAlpha=1;t.fillRect(s,n,8,10)}t.globalAlpha=1;const e=new Xe(i);return e.colorSpace=me,e.wrapS=e.wrapT=ze,e.anisotropy=4,e}function o1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#1e293b",t.fillRect(0,0,256,256),t.fillStyle="#334155";for(let n=0;n<40;n++)t.fillRect(Math.random()*256,Math.random()*256,2,2);t.strokeStyle="#f8fafc",t.lineWidth=4,t.setLineDash([18,16]),t.beginPath(),t.moveTo(128,0),t.lineTo(128,256),t.stroke();const e=new Xe(i);return e.colorSpace=me,e.wrapS=e.wrapT=ze,e.repeat.set(1,8),e}const te={size:220,block:28,road:10};function r1(i,{quality:t="high"}={}){const e=new ne;e.name="NeonBayCity";const n=[],s=[],o=[],r=new sn(480,32,16),a=new qn({side:Ue,depthWrite:!1,uniforms:{topColor:{value:new kt("#0b1026")},midColor:{value:new kt("#1e1b4b")},bottomColor:{value:new kt("#7c2d12")},offset:{value:12},exponent:{value:.65}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      uniform float offset;
      uniform float exponent;
      varying vec3 vWorld;
      void main() {
        float h = normalize(vWorld + vec3(0.0, offset, 0.0)).y;
        float t = max(pow(max(h, 0.0), exponent), 0.0);
        vec3 col = mix(bottomColor, midColor, smoothstep(0.0, 0.45, t));
        col = mix(col, topColor, smoothstep(0.35, 1.0, t));
        gl_FragColor = vec4(col, 1.0);
      }
    `}),l=new Z(r,a);e.add(l),n.push(r,a),i.fog=new wo(1708080,.0032),i.background=new kt("#0b1026");const c=new Ao(9684477,1973067,.55);e.add(c);const h=new Dn(16772565,1.15);h.position.set(60,90,40),h.castShadow=t==="high",h.castShadow&&(h.shadow.mapSize.set(2048,2048),h.shadow.camera.near=10,h.shadow.camera.far=260,h.shadow.camera.left=-140,h.shadow.camera.right=140,h.shadow.camera.top=140,h.shadow.camera.bottom=-140),e.add(h);const d=new Dn(3718648,.35);d.position.set(-40,30,-50),e.add(d);const u=new pn(te.size*2.4,te.size*2.4,1,1),f=new bt({color:988970,roughness:.95,metalness:.05}),m=new Z(u,f);m.rotation.x=-Math.PI/2,m.position.y=-.05,m.receiveShadow=!0,e.add(m),n.push(u,f);const v=new pn(te.size*2.6,70),g=new bt({color:947344,roughness:.15,metalness:.65,emissive:537412,emissiveIntensity:.35}),p=new Z(v,g);p.rotation.x=-Math.PI/2,p.position.set(0,-.4,te.size*.72),e.add(p),o.push({update(G){p.position.y=-.4+Math.sin(G*1.2)*.05,g.emissiveIntensity=.3+Math.sin(G*2)*.08}}),n.push(v,g);const y=s1(),b=o1();n.push(y,b);const x=new bt({map:b,roughness:.85,metalness:.1}),E=new bt({color:4674921,roughness:.9}),S=new bt({color:1467700,roughness:.95});n.push(x,E,S);const M=[new bt({map:y,color:13358561,roughness:.45,metalness:.25,emissive:1981023,emissiveMap:y,emissiveIntensity:.55}),new yn({color:165063,roughness:.12,metalness:.85,clearcoat:.8,emissive:223649,emissiveIntensity:.2}),new bt({map:y,color:15857145,roughness:.5,metalness:.15,emissive:3223169,emissiveMap:y,emissiveIntensity:.4})];n.push(...M);const A=new Lt(1,1,1);n.push(A);const _=te.size/2,w=te.block+te.road,C=[],H=[],D=[];for(let G=-_;G<_;G+=w)for(let $=-_;$<_;$+=w){const J=G+te.block/2,I=$+te.block/2;if(Math.hypot(J,I)>_*.92)continue;const V=new Z(new Lt(te.road,.08,te.block+te.road),x);V.position.set(G+te.block+te.road/2,.02,I),e.add(V);const Q=new Z(new Lt(te.block+te.road,.08,te.road),x);if(Q.position.set(J,.02,$+te.block+te.road/2),e.add(Q),D.push({x:G+te.block+te.road/2,z:I,axis:"z"},{x:J,z:$+te.block+te.road/2,axis:"x"}),Qe(G,$,9)>.82){const st=new Z(new Lt(te.block*.86,.12,te.block*.86),S);st.position.set(J,.06,I),e.add(st),H.push({x:J,z:I});for(let ut=0;ut<5;ut++){const dt=a1(Qe(G,$,ut+1));dt.position.set(J+(Qe(G,$,20+ut)-.5)*te.block*.55,0,I+(Qe(G,$,30+ut)-.5)*te.block*.55),e.add(dt)}continue}const ht=new Z(new Lt(te.block*.92,.1,te.block*.92),E);ht.position.set(J,.05,I),ht.receiveShadow=!0,e.add(ht);const X=t==="low"?1:1+Math.floor(Qe(G,$,3)*2);for(let st=0;st<X;st++){const ut=6+Qe(G,$,10+st)*8,dt=6+Qe(G,$,20+st)*8,Mt=10+Qe(G,$,30+st)*(t==="high"?55:38),W=M[Math.floor(Qe(G,$,40+st)*M.length)],Ot=new Z(A,W),Ht=(Qe(G,$,50+st)-.5)*(te.block-ut-2),Vt=(Qe(G,$,60+st)-.5)*(te.block-dt-2);if(Ot.scale.set(ut,Mt,dt),Ot.position.set(J+Ht,Mt/2,I+Vt),Ot.castShadow=t==="high",Ot.receiveShadow=!0,e.add(Ot),C.push({x:Ot.position.x,z:Ot.position.z,w:ut,d:dt,h:Mt}),Qe(G,$,70+st)>.45){const ft=[2282478,11032055,16096779,16007006][Math.floor(Qe(G,$,80+st)*4)],Nt=new Z(A,new bt({color:ft,emissive:ft,emissiveIntensity:1.4,roughness:.3}));if(Nt.scale.set(ut*.7,.35,.25),Nt.position.set(J+Ht,Math.min(Mt*.55,18),I+Vt+dt/2+.2),e.add(Nt),s.push(Nt),t!=="low"){const pt=new Sr(ft,1.2,28,2);pt.position.copy(Nt.position),e.add(pt),o.push({update(R){const T=.85+Math.sin(R*3+G*.1+st)*.35;Nt.material.emissiveIntensity=1.1+T,pt.intensity=.9+T}})}}if(Mt>28){const ft=new Z(A,new bt({color:6583435,metalness:.6,roughness:.35}));ft.scale.set(ut*.45,3+Qe(G,$,90+st)*6,dt*.45),ft.position.set(J+Ht,Mt+ft.scale.y/2,I+Vt),e.add(ft)}}}const k=new bt({color:1976635,metalness:.7,roughness:.4}),F=new bt({color:16708551,emissive:16498468,emissiveIntensity:1.6});n.push(k,F);for(let G=-_;G<=_;G+=w)for(let $=-_;$<=_;$+=36){if(Math.hypot(G,$)>_*.9)continue;const J=new Z(new Me(.12,.18,5.5,6),k);J.position.set(G+te.road/2,2.75,$),e.add(J);const I=new Z(new sn(.35,8,8),F);if(I.position.set(G+te.road/2,5.6,$),e.add(I),t==="high"){const V=new Sr(16498468,.7,22,2);V.position.copy(I.position),e.add(V)}}const P=new Z(new Lt(40,.6,18),new bt({color:9584654,roughness:.85}));P.position.set(0,.2,_*.55),e.add(P);const U=new Z(new Me(1.2,1.6,18,10),new bt({color:16317180,emissive:3718648,emissiveIntensity:.8}));U.position.set(0,9,_*.55+4),e.add(U);const z=new Sr(3718648,2.5,60,2);z.position.copy(U.position).add(new O(0,8,0)),e.add(z),o.push({update(G){U.material.emissiveIntensity=.7+Math.sin(G*4)*.5,z.intensity=2+Math.sin(G*4)*1.2}});const N=new bt({color:11032055,emissive:11032055,emissiveIntensity:1.2}),B=new Z(new Nn(7,.35,8,32,Math.PI),N);return B.rotation.z=Math.PI,B.position.set(0,.2,18),e.add(B),i.add(e),{root:e,buildings:C,parkCenters:H,roadCenters:D,pier:{x:0,z:_*.55},spawn:{x:0,z:8},neonLights:s,update(G,$=0){for(const I of o)I.update(G);const J=1+$*.45;for(const I of s)I.material&&(I.material.emissiveIntensity=(1.1+Math.sin(G*3)*.3)*J);a.uniforms.midColor.value.setHSL(.72-$*.08,.65,.28+$*.08),i.fog&&(i.fog.density=.0032-$*8e-4)},dispose(){i.remove(e),n.forEach(G=>{var $;return($=G.dispose)==null?void 0:$.call(G)})}}}function a1(i){const t=new ne,e=new Z(new Me(.2,.28,2.2,6),new bt({color:7877903,roughness:.9}));e.position.y=1.1,t.add(e);const n=new Z(new sn(1.1+i*.4,8,8),new bt({color:1483594,roughness:.85}));return n.position.y=2.6,n.scale.y=.85,t.add(n),t}function Wl(i,t,e,n=.6){let s=t,o=e;for(const a of i){const l=a.w/2+n,c=a.d/2+n,h=s-a.x,d=o-a.z;if(Math.abs(h)<l&&Math.abs(d)<c){const u=l-Math.abs(h),f=c-Math.abs(d);u<f?s=a.x+Math.sign(h||1)*l:o=a.z+Math.sign(d||1)*c}}const r=te.size*.95;return s=Math.max(-r,Math.min(r,s)),o=Math.max(-r,Math.min(r,o)),{x:s,z:o}}class l1{constructor(t){this.group=new ne,this.group.position.set(0,0,8),this.yaw=0,this.speed=0,this.vy=0,this.onGround=!0,this.inVehicle=null;const e=new bt({color:16347926,roughness:.45,metalness:.2,emissive:8138002,emissiveIntensity:.25}),n=new bt({color:959977,emissive:223649,emissiveIntensity:.4,roughness:.4}),s=new bt({color:1976635,roughness:.7}),o=new Z(new go(.35,.55,4,8),e);o.position.y=1.15,o.castShadow=!0,this.group.add(o);const r=new Z(new sn(.28,12,12),n);r.position.y=1.85,this.group.add(r);const a=new Z(new Lt(.32,.12,.1),new bt({color:2282478,emissive:2282478,emissiveIntensity:1.2}));a.position.set(0,1.88,.22),this.group.add(a),this.legL=new Z(new go(.12,.35,3,6),s),this.legR=this.legL.clone(),this.legL.position.set(-.15,.45,0),this.legR.position.set(.15,.45,0),this.group.add(this.legL,this.legR),this.armL=new Z(new go(.09,.28,3,6),e),this.armR=this.armL.clone(),this.armL.position.set(-.48,1.2,0),this.armR.position.set(.48,1.2,0),this.group.add(this.armL,this.armR),t.add(this.group),this._bob=0}get position(){return this.group.position}setVisible(t){this.group.visible=t}update(t,e,n,s){if(this.inVehicle){this.group.visible=!1;return}this.group.visible=!0;const o=new O(s.x,0,s.z).normalize(),r=new O().crossVectors(o,new O(0,1,0)).normalize(),a=new O().addScaledVector(o,-e.moveZ).addScaledVector(r,e.moveX);if(a.lengthSq()>.001?(a.normalize(),this.yaw=Math.atan2(a.x,a.z),this.speed=Hn.lerp(this.speed,e.boost?11.5:7.2,1-Math.exp(-10*t))):this.speed=Hn.lerp(this.speed,0,1-Math.exp(-12*t)),e.jump&&this.onGround&&(this.vy=7.5,this.onGround=!1),this.vy-=22*t,this.group.position.y+=this.vy*t,this.group.position.y<=0&&(this.group.position.y=0,this.vy=0,this.onGround=!0),this.speed>.05){const l=this.group.position.x+Math.sin(this.yaw)*this.speed*t,c=this.group.position.z+Math.cos(this.yaw)*this.speed*t,h=Wl(n,l,c,.55);this.group.position.x=h.x,this.group.position.z=h.z,this._bob+=t*this.speed*2.2,this.legL.rotation.x=Math.sin(this._bob)*.7,this.legR.rotation.x=Math.sin(this._bob+Math.PI)*.7,this.armL.rotation.x=Math.sin(this._bob+Math.PI)*.5,this.armR.rotation.x=Math.sin(this._bob)*.5}else this.legL.rotation.x=Hn.lerp(this.legL.rotation.x,0,.2),this.legR.rotation.x=Hn.lerp(this.legR.rotation.x,0,.2);this.group.rotation.y=this.yaw}}const zr=[15680580,2278750,3900150,16096779,11032055,15485081,440020];function c1(i,t=!1){const e=new ne,n=new bt({color:i,roughness:.28,metalness:.65,emissive:i,emissiveIntensity:.12}),s=new bt({color:988970,roughness:.5,metalness:.4}),o=new yn({color:959977,roughness:.08,metalness:.2,transmission:.35,transparent:!0,opacity:.85}),r=new bt({color:2282478,emissive:2282478,emissiveIntensity:1.4}),a=new Z(new Lt(2.1,.55,t?4.2:3.8),n);a.position.y=.55,a.castShadow=!0,e.add(a);const l=new Z(new Lt(1.7,.55,1.6),o);l.position.set(0,1.05,t?-.15:-.1),e.add(l);const c=new Z(new Lt(1.95,.12,1.1),n);c.position.set(0,.78,1.15),e.add(c);const h=new Me(.38,.38,.28,12);h.rotateZ(Math.PI/2);const d=[];for(const[v,g]of[[-.95,1.25],[.95,1.25],[-.95,-1.25],[.95,-1.25]]){const p=new Z(h,s);p.position.set(v,.38,g),e.add(p),d.push(p)}const u=new Z(new Lt(.35,.16,.1),r),f=u.clone();u.position.set(-.65,.55,t?2.1:1.9),f.position.set(.65,.55,t?2.1:1.9),e.add(u,f);const m=new Z(new Lt(1.4,.12,.08),new bt({color:15680580,emissive:15680580,emissiveIntensity:.9}));if(m.position.set(0,.55,t?-2.1:-1.9),e.add(m),t){const v=new Z(new Lt(1.6,.08,.45),s);v.position.set(0,1.15,-1.85),e.add(v)}return e.userData.wheels=d,e.userData.bodyMat=n,e}class co{constructor(t,{x:e,z:n,yaw:s=0,color:o,playerCar:r=!1}){this.mesh=c1(o??zr[Math.floor(Math.random()*zr.length)],r),this.mesh.position.set(e,0,n),this.yaw=s,this.mesh.rotation.y=s,this.speed=0,this.maxSpeed=r?38:14+Math.random()*8,this.accel=r?28:10,this.turnRate=r?1.65:1.2,this.playerCar=r,this.occupied=!1,t.add(this.mesh)}get position(){return this.mesh.position}updateDrive(t,e,n){const s=-e.moveZ,o=-e.moveX,r=e.boost?1.35:1;Math.abs(s)>.05?this.speed+=s*this.accel*r*t:this.speed*=Math.pow(.15,t),this.speed=Hn.clamp(this.speed,-this.maxSpeed*.35,this.maxSpeed*r);const a=Hn.clamp(Math.abs(this.speed)/12,.25,1);Math.abs(this.speed)>.4&&(this.yaw+=o*this.turnRate*a*Math.sign(this.speed||1)*t);const l=this.mesh.position.x+Math.sin(this.yaw)*this.speed*t,c=this.mesh.position.z+Math.cos(this.yaw)*this.speed*t,h=Wl(n,l,c,1.15);Math.hypot(h.x-l,h.z-c)>.01&&(this.speed*=.35),this.mesh.position.x=h.x,this.mesh.position.z=h.z,this.mesh.rotation.y=this.yaw,this.mesh.rotation.z=Hn.lerp(this.mesh.rotation.z,-o*.05,.1),this.mesh.position.y=0;const d=this.speed*t*2.2;for(const u of this.mesh.userData.wheels||[])u.rotation.x+=d}updateTraffic(t,e,n){if(this.occupied)return;this.speed=Hn.lerp(this.speed,this.maxSpeed*.55,.02),this.yaw+=Math.sin(n*.3+this.mesh.position.x*.01)*.15*t;const s=this.mesh.position.x+Math.sin(this.yaw)*this.speed*t,o=this.mesh.position.z+Math.cos(this.yaw)*this.speed*t,r=Wl(e,s,o,1.2);Math.hypot(r.x-s,r.z-o)>.02&&(this.yaw+=Math.PI*.5,this.speed*=.3),this.mesh.position.x=r.x,this.mesh.position.z=r.z,this.mesh.rotation.y=this.yaw}}function h1(i,t,e=18){const n=[],s=new Set;for(let r=0;r<e&&t.length;r++){let a=Math.floor(Math.random()*t.length),l=0;for(;s.has(a)&&l++<20;)a=Math.floor(Math.random()*t.length);s.add(a);const c=t[a],h=c.axis==="x"?Math.PI/2:0;n.push(new co(i,{x:c.x+(Math.random()-.5)*4,z:c.z+(Math.random()-.5)*4,yaw:h+(Math.random()>.5?Math.PI:0),color:zr[r%zr.length]}))}return[...[new co(i,{x:4,z:12,yaw:0,color:15680580,playerCar:!0}),new co(i,{x:-5,z:14,yaw:Math.PI*.1,color:2282478,playerCar:!0}),new co(i,{x:8,z:-6,yaw:-.4,color:11032055,playerCar:!0}),new co(i,{x:-220*.15,z:te.size*.2,yaw:1.2,color:16096779,playerCar:!0})],...n]}function yd(i,t,e=4.5){let n=null,s=e;for(const o of i){if(o.occupied)continue;const r=Math.hypot(o.position.x-t.x,o.position.z-t.z);r<s&&(s=r,n=o)}return n}const $l=[{id:"welcome",title:"Welcome to Neon Bay",hint:"Hop in a car (E) and drive to the glowing pier beacon!",hypeGain:.12},{id:"courier",title:"Neon Courier",hint:"Hit all 3 glowing delivery pads — go go go!",hypeGain:.16},{id:"dash",title:"Sunset Dash",hint:"Race through the checkpoint gates before the timer hits zero!",hypeGain:.18},{id:"stars",title:"Skyline Stars",hint:"Collect 8 floating neon stars scattered across the city!",hypeGain:.2},{id:"heatwave",title:"Heatwave Circuit",hint:"Full-city blaze: clear every gate with max hype. Feel that rush!",hypeGain:.25}];class d1{constructor(t){this.scene=t,this.index=0,this.markers=[],this.collectibles=[],this.progress=0,this.target=1,this.timer=0,this.active=!1,this.completedAll=!1,this.group=new ne,t.add(this.group)}get current(){return $l[this.index]||null}start(){this.active=!0,this.index=0,this.completedAll=!1,this._setupMission()}clearMarkers(){var t,e,n,s;for(;this.group.children.length;){const o=this.group.children[0];this.group.remove(o),(e=(t=o.geometry)==null?void 0:t.dispose)==null||e.call(t),(s=(n=o.material)==null?void 0:n.dispose)==null||s.call(n)}this.markers=[],this.collectibles=[]}_ring(t,e=.4){const n=new Z(new Nn(2.2,.18,8,28),new bt({color:t,emissive:t,emissiveIntensity:1.6,roughness:.3}));return n.rotation.x=Math.PI/2,n.position.y=e,n}_pad(t){const e=new Z(new Me(2.4,2.4,.2,24),new bt({color:t,emissive:t,emissiveIntensity:1.1,transparent:!0,opacity:.85}));return e.position.y=.12,e}_star(){return new Z(new dc(.7,0),new bt({color:16498468,emissive:16096779,emissiveIntensity:1.8,metalness:.6,roughness:.25}))}_setupMission(){this.clearMarkers(),this.progress=0;const t=this.current;if(!t){this.completedAll=!0,this.active=!1;return}if(t.id==="welcome"){this.target=1,this.timer=0;const e=this._ring(3718648,1.2);e.position.set(0,1.2,te.size*.55),this.group.add(e),this.markers.push({mesh:e,x:0,z:te.size*.55,r:5,baseY:1.2})}else if(t.id==="courier")this.target=3,[{x:40,z:-30},{x:-55,z:20},{x:25,z:70}].forEach((n,s)=>{const o=this._pad([2278750,11032055,16096779][s]);o.position.set(n.x,.12,n.z),this.group.add(o),this.markers.push({mesh:o,...n,r:4,done:!1,baseY:.12})});else if(t.id==="dash")this.target=5,this.timer=75,[{x:20,z:40},{x:60,z:10},{x:30,z:-50},{x:-40,z:-20},{x:-20,z:50}].forEach((n,s)=>{const o=this._ring(16007006,2.5);o.scale.set(1.4,1.4,1.4),o.position.set(n.x,2.5,n.z),this.group.add(o),this.markers.push({mesh:o,...n,r:5.5,done:!1,order:s,baseY:2.5})});else if(t.id==="stars"){this.target=8;for(let e=0;e<8;e++){const n=e/8*Math.PI*2,s=35+e%3*22,o=Math.cos(n)*s,r=Math.sin(n)*s+10,a=this._star();a.position.set(o,3.5+e%3,r),this.group.add(a),this.collectibles.push({mesh:a,x:o,z:r,r:2.8,got:!1})}}else if(t.id==="heatwave"){this.target=8,this.timer=95;for(let e=0;e<8;e++){const n=e/8*Math.PI*2+.4,s=50,o=Math.cos(n)*s,r=Math.sin(n)*s,a=this._ring(16498468,3);a.scale.setScalar(1.6),a.position.set(o,3,r),this.group.add(a),this.markers.push({mesh:a,x:o,z:r,r:6,done:!1,baseY:3})}}}update(t,e,n){if(!this.active||this.completedAll)return{event:null};for(const r of this.markers){if(!r.mesh||r.done)continue;r.mesh.rotation.z=n*1.5;const a=r.baseY??1.2;r.mesh.position.y=a+Math.sin(n*3+(r.x||0)*.05)*.25}for(const r of this.collectibles)r.got||(r.mesh.rotation.y=n*2.5,r.mesh.position.y=3.2+Math.sin(n*4+r.x)*.55);if(this.timer>0&&(this.timer-=t,this.timer<=0))return this.timer=0,this._setupMission(),{event:"failed",message:"Time's up — try that run again!"};const s=(r,a="done")=>{for(const l of r){if(l[a])continue;if(Math.hypot(e.x-l.x,e.z-l.z)<l.r)return l[a]=!0,l.mesh&&(l.mesh.visible=!1),this.progress+=1,!0}return!1};let o=!1;if(this.collectibles.length?o=s(this.collectibles,"got"):o=s(this.markers,"done"),o&&this.progress>=this.target){const r=this.current;return this.index+=1,this.index>=$l.length?(this.completedAll=!0,this.active=!1,this.clearMarkers(),{event:"all_done",mission:r}):(this._setupMission(),{event:"complete",mission:r})}return o?{event:"progress",progress:this.progress,target:this.target}:{event:null}}statusText(){if(this.completedAll)return"City cleared! Free roam with max hype.";const t=this.current;if(!t)return"";let e=`${this.progress}/${this.target}`;return this.timer>0&&(e+=` · ⏱ ${Math.ceil(this.timer)}s`),`${t.title}: ${t.hint} (${e})`}}class u1{constructor(t){this.scene=t,this.particles=[],this.group=new ne,t.add(this.group);const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,30);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.4,"rgba(125,211,252,0.7)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),this.tex=new Xe(e),this.burstGeo=new _e;const o=120;this._pos=new Float32Array(o*3),this._vel=[],this._life=[];for(let r=0;r<o;r++)this._pos[r*3]=0,this._pos[r*3+1]=-10,this._pos[r*3+2]=0,this._vel.push(new O),this._life.push(0);this.burstGeo.setAttribute("position",new Be(this._pos,3)),this.burstMat=new So({map:this.tex,size:1.4,transparent:!0,depthWrite:!1,blending:ks,color:16777215}),this.points=new $r(this.burstGeo,this.burstMat),this.group.add(this.points),this._cursor=0,this.speedLines=[];for(let r=0;r<24;r++){const a=new Z(new Lt(.05,.05,2.5),new Te({color:6809849,transparent:!0,opacity:0}));this.group.add(a),this.speedLines.push(a)}}burst(t,e=16498468,n=18){this.burstMat.color.set(e);for(let s=0;s<n;s++){const o=this._cursor++%this._life.length;this._pos[o*3]=t.x,this._pos[o*3+1]=t.y+1,this._pos[o*3+2]=t.z,this._vel[o].set((Math.random()-.5)*14,Math.random()*10+2,(Math.random()-.5)*14),this._life[o]=.6+Math.random()*.5}this.burstGeo.attributes.position.needsUpdate=!0}update(t,e,n,s,o){for(let a=0;a<this._life.length;a++)this._life[a]<=0||(this._life[a]-=t,this._vel[a].y-=12*t,this._pos[a*3]+=this._vel[a].x*t,this._pos[a*3+1]+=this._vel[a].y*t,this._pos[a*3+2]+=this._vel[a].z*t,this._life[a]<=0&&(this._pos[a*3+1]=-20));this.burstGeo.attributes.position.needsUpdate=!0;const r=Hn.clamp((Math.abs(e)-12)/25+n*.5,0,1);for(let a=0;a<this.speedLines.length;a++){const l=this.speedLines[a];if(r<.05){l.material.opacity=0;continue}if(l.material.opacity<.05||Math.random()>.92){const c=(Math.random()-.5)*10,h=Math.random()*4+.5,d=new O(0,0,-1).applyQuaternion(o.quaternion);l.position.copy(s).addScaledVector(d,-4-Math.random()*8),l.position.x+=c,l.position.y+=h,l.lookAt(s),l.material.opacity=.15+r*.55,l.scale.z=.8+r*2}else l.material.opacity*=.92}}dispose(){this.scene.remove(this.group),this.tex.dispose(),this.burstGeo.dispose(),this.burstMat.dispose()}}function xd(i,t,e){let n=t-i;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return i+n*e}class f1{constructor(t){this.camera=t,this.offset=new O(0,6.5,12),this.look=new O,this._pos=new O,this._yaw=0,this._lookYaw=0,this.forward=new O(0,0,-1)}update(t,e,n,s=0,o=!1,r=0){const a=o?11+Math.min(5,Math.abs(s)*.1):8.5,l=o?5.2:4.8,c=o?5+Math.abs(s)*.06:2.5;let h=o?2.6:2;!o&&Math.abs(r)>.5&&Math.abs(s)>.5?h=.55:o&&(h=2.2);const d=1-Math.exp(-h*t);this._yaw=xd(this._yaw,n,d),this._lookYaw=xd(this._lookYaw,n,d*.8);const u=new O(e.x-Math.sin(this._yaw)*a,e.y+l,e.z-Math.cos(this._yaw)*a),f=1-Math.exp(-(o?3.2:5)*t);this._pos.lerp(u,f),this.camera.position.copy(this._pos),this.look.set(e.x+Math.sin(this._lookYaw)*c,e.y+1.4,e.z+Math.cos(this._lookYaw)*c),this.camera.lookAt(this.look),this.forward.set(Math.sin(this._yaw),0,Math.cos(this._yaw));const m=o?62+Math.min(10,Math.abs(s)*.2):58;this.camera.fov=Hn.lerp(this.camera.fov,m,.06),this.camera.updateProjectionMatrix()}}class p1{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this._engine=null,this._musicTimer=null,this._step=0,this.hype=0,this.enabled=!0}async unlock(){if(this.ctx){this.ctx.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.22,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.45,this.sfxGain.connect(this.master),this._startMusic()}_tone(t,e,n="square",s=.2,o=0){if(!this.ctx)return;const r=this.ctx.currentTime+o,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=n,a.frequency.setValueAtTime(t,r),l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(.001,r+e),a.connect(l),l.connect(this.sfxGain),a.start(r),a.stop(r+e+.02)}blip(){this._tone(880,.08,"triangle",.18),this._tone(1320,.1,"sine",.12,.05)}success(){[523,659,784,1046].forEach((t,e)=>this._tone(t,.15,"square",.14,e*.08))}fanfare(){[392,523,659,784,1046].forEach((t,e)=>this._tone(t,.22,"sawtooth",.12,e*.1))}setEngine(t,e){if(!this.ctx)return;if(!e||Math.abs(t)<.5){this._engine&&this._engine.gain.gain.linearRampToValueAtTime(.001,this.ctx.currentTime+.1);return}if(!this._engine){const s=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),r=this.ctx.createGain();s.type="sawtooth",o.type="lowpass",o.frequency.value=400,r.gain.value=.001,s.connect(o),o.connect(r),r.connect(this.sfxGain),s.start(),this._engine={o:s,f:o,gain:r}}const n=80+Math.abs(t)*18;this._engine.o.frequency.setTargetAtTime(n,this.ctx.currentTime,.05),this._engine.f.frequency.setTargetAtTime(300+Math.abs(t)*25,this.ctx.currentTime,.08),this._engine.gain.gain.setTargetAtTime(.04+Math.min(.12,Math.abs(t)*.004),this.ctx.currentTime,.05)}setHype(t){this.hype=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(.18+t*.2,this.ctx.currentTime,.3)}_startMusic(){const t=[[110,164,196],[123,185,246],[130,196,261],[98,146,196]],e=()=>{if(!this.ctx)return;const n=t[this._step%t.length],s=.28-this.hype*.08;n.forEach((h,d)=>{const u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=d===0?"triangle":"square",u.frequency.value=h*(1+this.hype*.5),f.gain.value=.04,f.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+s*.9),u.connect(f),f.connect(this.musicGain),u.start(),u.stop(this.ctx.currentTime+s)});const o=Math.floor(this.ctx.sampleRate*.04),r=this.ctx.createBuffer(1,o,this.ctx.sampleRate),a=r.getChannelData(0);for(let h=0;h<o;h++)a[h]=Math.random()*2-1;const l=this.ctx.createBufferSource();l.buffer=r;const c=this.ctx.createGain();c.gain.value=.03+this.hype*.04,l.connect(c),c.connect(this.musicGain),l.start(),this._step+=1,this._musicTimer=setTimeout(e,s*1e3)};e()}dispose(){var t;this._musicTimer&&clearTimeout(this._musicTimer);try{(t=this.ctx)==null||t.close()}catch{}this.ctx=null}}async function m1({container:i,onExitToHome:t}){const e=document.createElement("div");e.className="nb-root",i.appendChild(e);const n=document.createElement("canvas");n.className="nb-canvas",n.tabIndex=0,n.setAttribute("aria-label","Neon Bay open world"),e.appendChild(n);const s=document.createElement("div");s.className="nb-hud",e.appendChild(s);const o=document.createElement("div");o.className="nb-touch",o.innerHTML=`
    <div class="nb-dpad">
      <button class="nb-pad" data-dir="up" type="button">▲</button>
      <button class="nb-pad" data-dir="left" type="button">◀</button>
      <button class="nb-pad" data-dir="down" type="button">▼</button>
      <button class="nb-pad" data-dir="right" type="button">▶</button>
    </div>
    <div class="nb-actions">
      <button class="nb-pad" data-act="enter" type="button">E</button>
      <button class="nb-pad" data-act="boost" type="button">⚡</button>
      <button class="nb-pad" data-act="jump" type="button">⬆</button>
    </div>
  `,e.appendChild(o),fc()&&o.classList.add("show");const r=document.createElement("div");r.className="nb-toast",e.appendChild(r);let a=0,l=0;try{const I=await ns("neon-bay");a=Number(I.score||0),l=Number(I.missions||0)}catch{}const c=new n1({canvas:n,quality:"high"}),h=new i1;h.bind(),h.bindTouch(o);const d=r1(c.scene,{quality:"high"}),u=new l1(c.scene);u.group.position.set(d.spawn.x,0,d.spawn.z);const f=h1(c.scene,d.roadCenters,16),m=new d1(c.scene),v=new u1(c.scene),g=new f1(c.camera),p=new p1;let y="menu",b=0,x=0,E=!1,S=null,M=!1;const A=document.createElement("canvas");A.width=148,A.height=148;const _=A.getContext("2d");function w(I,V=2e3){r.textContent=I,r.style.display="block",clearTimeout(r._t),r._t=setTimeout(()=>{r.style.display="none"},V)}function C(){e.querySelectorAll(".nb-overlay").forEach(I=>I.remove())}function H(){y="menu",C();const I=document.createElement("div");I.className="nb-overlay",I.innerHTML=`
      <div class="nb-panel">
        <h1>NEON BAY</h1>
        <p>
          Open-world city nights. Sprint on foot, steal the spotlight in glowing rides,
          and clear wilder missions as the streets heat up. Best score: <strong>${a}</strong>
        </p>
        <div class="nb-stack">
          <button class="nb-btn nb-btn-primary" data-act="start">▶ Enter the City</button>
          <button class="nb-btn nb-btn-ghost" data-act="home">← Game Center</button>
        </div>
        <p style="margin-top:16px;font-size:0.82rem;color:#94a3b8;">
          WASD / arrows move · E enter/exit car · Shift boost · Space jump
        </p>
      </div>
    `,I.querySelector('[data-act="start"]').onclick=()=>P(),I.querySelector('[data-act="home"]').onclick=()=>{J(),t==null||t()},e.appendChild(I)}function D(){y="pause";const I=document.createElement("div");I.className="nb-overlay",I.innerHTML=`
      <div class="nb-panel">
        <h2>Paused</h2>
        <p>Neon Bay never sleeps — but you can catch a breath.</p>
        <div class="nb-stack">
          <button class="nb-btn nb-btn-primary" data-act="resume">Resume</button>
          <button class="nb-btn" data-act="restart">Restart Run</button>
          <button class="nb-btn nb-btn-ghost" data-act="home">← Home</button>
        </div>
      </div>
    `,I.querySelector('[data-act="resume"]').onclick=()=>{C(),y="play"},I.querySelector('[data-act="restart"]').onclick=()=>P(),I.querySelector('[data-act="home"]').onclick=()=>{J(),t==null||t()},e.appendChild(I)}function k(){y="win",p.fanfare(),C();const I=document.createElement("div");I.className="nb-overlay",I.innerHTML=`
      <div class="nb-panel">
        <h1>CITY LEGEND</h1>
        <p>
          You cleared every Neon Bay mission. Score <strong>${b}</strong> · Hype maxed.
          Keep free-roaming or run it back hotter.
        </p>
        <div class="nb-stack">
          <button class="nb-btn nb-btn-primary" data-act="roam">Free Roam</button>
          <button class="nb-btn" data-act="restart">Play Again</button>
          <button class="nb-btn nb-btn-ghost" data-act="home">← Home</button>
        </div>
      </div>
    `,I.querySelector('[data-act="roam"]').onclick=()=>{C(),y="play",x=1},I.querySelector('[data-act="restart"]').onclick=()=>P(),I.querySelector('[data-act="home"]').onclick=()=>{J(),t==null||t()},e.appendChild(I),F()}async function F(){b>a&&(a=b);const I=m.index;I>l&&(l=I),await Wn("neon-bay",{score:a,missions:l})}function P(){C(),b=0,x=0,u.inVehicle&&(u.inVehicle.occupied=!1,u.inVehicle=null),u.group.position.set(d.spawn.x,0,d.spawn.z),u.yaw=0,u.speed=0,m.start(),y="play",p.unlock(),p.blip(),w("Welcome to Neon Bay — find a ride!"),z()}function U(){if(E)return;if(E=!0,setTimeout(()=>{E=!1},350),u.inVehicle){const V=u.inVehicle;V.occupied=!1,V.speed=0,u.group.position.set(V.position.x+2.2,0,V.position.z),u.inVehicle=null,w("On foot"),p.blip();return}const I=yd(f,u.position,4.8);I&&(I.occupied=!0,I.speed=0,u.inVehicle=I,w("Let's roll!"),p.blip())}function z(){var tt,ht,X;const I=u.inVehicle?Math.abs(u.inVehicle.speed):u.speed,V=Math.round(I*2.8),Q="★".repeat(Math.min(5,Math.floor(x*5)))+"☆".repeat(Math.max(0,5-Math.floor(x*5)));s.innerHTML=`
      <div class="nb-top">
        <div class="nb-top-left">
          <button class="nb-btn nb-btn-ghost" data-act="home" type="button">← Home</button>
          <button class="nb-btn nb-btn-ghost" data-act="menu" type="button">Menu</button>
        </div>
        <div class="nb-top-right">
          <div class="nb-pill">Neon Bay</div>
          <div class="nb-pill">Score ${b}</div>
          <div class="nb-pill nb-pill-hype">HYPE ${Q}</div>
        </div>
      </div>
      <div class="nb-objective">${m.statusText()}</div>
      <div class="nb-prompt ${S&&!u.inVehicle?"show":""}">Press E — Enter Vehicle</div>
      <div class="nb-minimap"></div>
      <div class="nb-speedo"><div style="text-align:center"><strong>${V}</strong><br/><span>SPEED</span></div></div>
      <div class="nb-hype-bar"><div class="nb-hype-fill" style="width:${Math.round(x*100)}%"></div></div>
    `,(tt=s.querySelector(".nb-minimap"))==null||tt.appendChild(A),(ht=s.querySelector('[data-act="home"]'))==null||ht.addEventListener("click",()=>{J(),t==null||t()}),(X=s.querySelector('[data-act="menu"]'))==null||X.addEventListener("click",()=>{y==="play"&&D()})}function N(){_.fillStyle="#020617",_.fillRect(0,0,148,148);const V=148/240,Q=u.inVehicle?u.inVehicle.position.x:u.position.x,tt=u.inVehicle?u.inVehicle.position.z:u.position.z;_.fillStyle="#1e293b";for(let ht=-100;ht<=100;ht+=38)_.fillRect(148/2+(ht-Q)*V-1,0,2,148),_.fillRect(0,148/2+(ht-tt)*V-1,148,2);_.fillStyle="#38bdf8",_.beginPath(),_.arc(148/2+(0-Q)*V,148/2+(B-tt)*V,4,0,Math.PI*2),_.fill();for(const ht of m.markers)ht.done||(_.fillStyle="#fbbf24",_.fillRect(148/2+(ht.x-Q)*V-2,148/2+(ht.z-tt)*V-2,4,4));for(const ht of m.collectibles)ht.got||(_.fillStyle="#a855f7",_.beginPath(),_.arc(148/2+(ht.x-Q)*V,148/2+(ht.z-tt)*V,2.5,0,Math.PI*2),_.fill());_.fillStyle="#f97316",_.beginPath(),_.arc(148/2,148/2,4,0,Math.PI*2),_.fill()}const B=d.pier.z;let G=0,$=0;c.start((I,V)=>{var Q;if(M||y!=="play"){V==="frame"&&(d.update($,x),c.renderer.toneMappingExposure=1.1+x*.25);return}if(V==="fixed"){$+=I,(h.consume("KeyE")||h.consume("KeyF"))&&U(),(h.consume("Escape")||h.consume("KeyP"))&&D();const tt=u.inVehicle?u.inVehicle:u;u.inVehicle?u.inVehicle.yaw:u.yaw,u.inVehicle?(u.inVehicle.updateDrive(I,h,d.buildings),u.group.position.copy(u.inVehicle.position)):u.update(I,h,d.buildings,g.forward);for(const ut of f)ut.occupied||ut.updateTraffic(I,d.buildings,$);S=u.inVehicle?null:yd(f,u.position,4.8);const ht=tt.position,X=m.update(I,ht,$);X.event==="progress"?(b+=50,x=Math.min(1,x+.04),p.blip(),v.burst(ht,2282478,12)):X.event==="complete"?(b+=400+Math.round(x*200),x=Math.min(1,x+(((Q=X.mission)==null?void 0:Q.hypeGain)||.15)),p.success(),v.burst(ht,16498468,28),w(`Mission clear: ${X.mission.title}!`),F()):X.event==="all_done"?(b+=1e3,x=1,k()):X.event==="failed"&&(w(X.message),p.blip());const st=u.inVehicle?Math.abs(u.inVehicle.speed):u.speed;st>22?x=Math.min(1,x+I*.03):x=Math.max(x*.999,m.index/$l.length),p.setEngine(st,!!u.inVehicle),p.setHype(x),G+=I,G>.12&&(G=0,z(),N())}if(V==="frame"){d.update($,x);const tt=u.inVehicle?u.inVehicle.position:u.position,ht=u.inVehicle?u.inVehicle.yaw:u.yaw,X=u.inVehicle?u.inVehicle.speed:u.speed;g.update(I,tt,ht,X,!!u.inVehicle,h.moveX),v.update(I,X,x,tt,c.camera),c.renderer.toneMappingExposure=1.12+x*.28}}),e.addEventListener("pointerdown",()=>{p.unlock()},{once:!0}),H(),n.focus();function J(){M=!0,y="menu",h.unbind(),p.dispose(),v.dispose(),d.dispose(),m.clearMarkers(),c.dispose(),e.remove()}return J}const vn=document.getElementById("app");let Ei=null,Ps=Cu();const g1={"/games/velocity-rush":Ab,"/games/puzzle-workshop":Cb,"/games/sky-rally":Lb,"/games/logic-lab":Pb,"/games/island-adventure":kb,"/games/mini-sports-arena":Ib,"/games/palace-runner":e1,"/games/neon-bay":m1};async function v1(){if(!bd())return Ps=null,!1;try{return Ps=await se.getMe(),!0}catch{return Yl(),Ps=null,!1}}function Su(){typeof Ei=="function"&&(Ei(),Ei=null),vn.innerHTML="",vn.appendChild(Iu({onAuthenticated:i=>{Ps=i,Zr(window.location.pathname||"/",!1)}}))}async function y1(){try{await se.logout()}catch{}Yl(),Ps=null,Su()}async function Zr(i,t=!1){if(!await v1()){Su();return}t&&window.location.pathname!==i&&window.history.pushState({},"",i),typeof Ei=="function"&&(Ei(),Ei=null);const n=i.replace(/\/+$/,"")||"/",s={health:null,user:Ps,onNavigate:Ss,onLogout:y1},o=g1[n];if(o){vn.innerHTML="",Ei=await o({container:vn,onExitToHome:()=>Ss("/")});return}const r=n.match(/^\/games\/blockwood\/play\/([a-zA-Z0-9_-]+)$/);if(r){const h=decodeURIComponent(r[1]);vn.innerHTML="",Ei=await rx({container:vn,worldId:h,onExitToLobby:()=>Ss("/games/blockwood"),onExitToHome:()=>Ss("/")});return}if(n==="/games/blockwood"){const[h,d]=await Promise.all([se.getHealth().catch(()=>null),se.listWorlds().catch(()=>[])]);vn.innerHTML="",vn.appendChild(Rc({...s,activeNav:"games",health:h})),vn.appendChild(Du({initialWorlds:d,onNavigate:Ss}));return}const[a,l,c]=await Promise.all([se.getHealth().catch(()=>null),se.getGames().catch(()=>({games:[]})),se.listWorlds().catch(()=>[])]);vn.innerHTML="",vn.appendChild(Rc({...s,activeNav:"home",health:a})),vn.appendChild(ku({gamesCatalog:l,worlds:c,health:a,onNavigate:Ss}))}function Ss(i){Zr(i,!0)}window.addEventListener("popstate",()=>{Zr(window.location.pathname,!1)});Zr(window.location.pathname,!1);
