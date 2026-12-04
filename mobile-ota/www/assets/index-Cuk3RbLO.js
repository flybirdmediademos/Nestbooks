(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const l of n)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function a(n){const l={};return n.integrity&&(l.integrity=n.integrity),n.referrerPolicy&&(l.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?l.credentials="include":n.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(n){if(n.ep)return;n.ep=!0;const l=a(n);fetch(n.href,l)}})();const Fe="modulepreload",Le=function(e,t){return new URL(e,t).href},be={},ct=function(t,a,s){let n=Promise.resolve();if(a&&a.length>0){const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),m=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));n=Promise.allSettled(a.map(o=>{if(o=Le(o,s),o in be)return;be[o]=!0;const b=o.endsWith(".css"),i=b?'[rel="stylesheet"]':"";if(!!s)for(let B=r.length-1;B>=0;B--){const p=r[B];if(p.href===o&&(!b||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${i}`))return;const v=document.createElement("link");if(v.rel=b?"stylesheet":Fe,b||(v.as="script"),v.crossOrigin="",v.href=o,m&&v.setAttribute("nonce",m),document.head.appendChild(v),b)return new Promise((B,p)=>{v.addEventListener("load",B),v.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${o}`)))})}))}function l(r){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=r,window.dispatchEvent(c),!c.defaultPrevented)throw r}return n.then(r=>{for(const c of r||[])c.status==="rejected"&&l(c.reason);return t().catch(l)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Me=e=>{const t=new Map;t.set("web",{name:"web"});const a=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},s=(l,r)=>{a.platforms.set(l,r)},n=l=>{a.platforms.has(l)&&(a.currentPlatform=a.platforms.get(l))};return a.addPlatform=s,a.setPlatform=n,a},ze=e=>e.CapacitorPlatforms=Me(e),Te=ze(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Te.addPlatform;Te.setPlatform;var Bt;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Bt||(Bt={}));class _t extends Error{constructor(t,a,s){super(t),this.message=t,this.code=a,this.data=s}}const je=e=>{var t,a;return e!=null&&e.androidBridge?"android":!((a=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||a===void 0)&&a.bridge?"ios":"web"},Ue=e=>{var t,a,s,n,l;const r=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},m=c.Plugins=c.Plugins||{},o=e.CapacitorPlatforms,b=()=>r!==null?r.name:je(e),i=((t=o==null?void 0:o.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||b,u=()=>i()!=="web",v=((a=o==null?void 0:o.currentPlatform)===null||a===void 0?void 0:a.isNativePlatform)||u,B=$=>{const E=y.get($);return!!(E!=null&&E.platforms.has(i())||h($))},p=((s=o==null?void 0:o.currentPlatform)===null||s===void 0?void 0:s.isPluginAvailable)||B,w=$=>{var E;return(E=c.PluginHeaders)===null||E===void 0?void 0:E.find(D=>D.name===$)},h=((n=o==null?void 0:o.currentPlatform)===null||n===void 0?void 0:n.getPluginHeader)||w,q=$=>e.console.error($),S=($,E,D)=>Promise.reject(`${D} does not have an implementation of "${E}".`),y=new Map,k=($,E={})=>{const D=y.get($);if(D)return console.warn(`Capacitor plugin "${$}" already registered. Cannot register plugins twice.`),D.proxy;const L=i(),M=h($);let z;const N=async()=>(!z&&L in E?z=typeof E[L]=="function"?z=await E[L]():z=E[L]:r!==null&&!z&&"web"in E&&(z=typeof E.web=="function"?z=await E.web():z=E.web),z),I=(W,Q)=>{var K,Z;if(M){const tt=M==null?void 0:M.methods.find(V=>Q===V.name);if(tt)return tt.rtype==="promise"?V=>c.nativePromise($,Q.toString(),V):(V,it)=>c.nativeCallback($,Q.toString(),V,it);if(W)return(K=W[Q])===null||K===void 0?void 0:K.bind(W)}else{if(W)return(Z=W[Q])===null||Z===void 0?void 0:Z.bind(W);throw new _t(`"${$}" plugin is not implemented on ${L}`,Bt.Unimplemented)}},U=W=>{let Q;const K=(...Z)=>{const tt=N().then(V=>{const it=I(V,W);if(it){const yt=it(...Z);return Q=yt==null?void 0:yt.remove,yt}else throw new _t(`"${$}.${W}()" is not implemented on ${L}`,Bt.Unimplemented)});return W==="addListener"&&(tt.remove=async()=>Q()),tt};return K.toString=()=>`${W.toString()}() { [capacitor code] }`,Object.defineProperty(K,"name",{value:W,writable:!1,configurable:!1}),K},at=U("addListener"),pt=U("removeListener"),Wt=(W,Q)=>{const K=at({eventName:W},Q),Z=async()=>{const V=await K;pt({eventName:W,callbackId:V},Q)},tt=new Promise(V=>K.then(()=>V({remove:Z})));return tt.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Z()},tt},wt=new Proxy({},{get(W,Q){switch(Q){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return M?Wt:at;case"removeListener":return pt;default:return U(Q)}}});return m[$]=wt,y.set($,{name:$,proxy:wt,platforms:new Set([...Object.keys(E),...M?[L]:[]])}),wt},f=((l=o==null?void 0:o.currentPlatform)===null||l===void 0?void 0:l.registerPlugin)||k;return c.convertFileSrc||(c.convertFileSrc=$=>$),c.getPlatform=i,c.handleError=q,c.isNativePlatform=v,c.isPluginAvailable=p,c.pluginMethodNoop=S,c.registerPlugin=f,c.Exception=_t,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},He=e=>e.Capacitor=Ue(e),Ft=He(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),nt=Ft.registerPlugin;Ft.Plugins;class le{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,a){let s=!1;this.listeners[t]||(this.listeners[t]=[],s=!0),this.listeners[t].push(a);const l=this.windowListeners[t];l&&!l.registered&&this.addWindowListener(l),s&&this.sendRetainedArgumentsForEvent(t);const r=async()=>this.removeListener(t,a);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,a,s){const n=this.listeners[t];if(!n){if(s){let l=this.retainedEventArguments[t];l||(l=[]),l.push(a),this.retainedEventArguments[t]=l}return}n.forEach(l=>l(a))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,a){this.windowListeners[a]={registered:!1,windowEventName:t,pluginEventName:a,handler:s=>{this.notifyListeners(a,s)}}}unimplemented(t="not implemented"){return new Ft.Exception(t,Bt.Unimplemented)}unavailable(t="not available"){return new Ft.Exception(t,Bt.Unavailable)}async removeListener(t,a){const s=this.listeners[t];if(!s)return;const n=s.indexOf(a);this.listeners[t].splice(n,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const a=this.retainedEventArguments[t];a&&(delete this.retainedEventArguments[t],a.forEach(s=>{this.notifyListeners(t,s)}))}}const ve=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ye=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Ge extends le{async getCookies(){const t=document.cookie,a={};return t.split(";").forEach(s=>{if(s.length<=0)return;let[n,l]=s.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");n=ye(n).trim(),l=ye(l).trim(),a[n]=l}),a}async setCookie(t){try{const a=ve(t.key),s=ve(t.value),n=`; expires=${(t.expires||"").replace("expires=","")}`,l=(t.path||"/").replace("path=",""),r=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${a}=${s||""}${n}; path=${l}; ${r};`}catch(a){return Promise.reject(a)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(a){return Promise.reject(a)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const a of t)document.cookie=a.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}nt("CapacitorCookies",{web:()=>new Ge});const We=async e=>new Promise((t,a)=>{const s=new FileReader;s.onload=()=>{const n=s.result;t(n.indexOf(",")>=0?n.split(",")[1]:n)},s.onerror=n=>a(n),s.readAsDataURL(e)}),Qe=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(n=>n.toLocaleLowerCase()).reduce((n,l,r)=>(n[l]=e[t[r]],n),{})},Ve=(e,t=!0)=>e?Object.entries(e).reduce((s,n)=>{const[l,r]=n;let c,m;return Array.isArray(r)?(m="",r.forEach(o=>{c=t?encodeURIComponent(o):o,m+=`${l}=${c}&`}),m.slice(0,-1)):(c=t?encodeURIComponent(r):r,m=`${l}=${c}`),`${s}&${m}`},"").substr(1):null,Je=(e,t={})=>{const a=Object.assign({method:e.method||"GET",headers:e.headers},t),n=Qe(e.headers)["content-type"]||"";if(typeof e.data=="string")a.body=e.data;else if(n.includes("application/x-www-form-urlencoded")){const l=new URLSearchParams;for(const[r,c]of Object.entries(e.data||{}))l.set(r,c);a.body=l.toString()}else if(n.includes("multipart/form-data")||e.data instanceof FormData){const l=new FormData;if(e.data instanceof FormData)e.data.forEach((c,m)=>{l.append(m,c)});else for(const c of Object.keys(e.data))l.append(c,e.data[c]);a.body=l;const r=new Headers(a.headers);r.delete("content-type"),a.headers=r}else(n.includes("application/json")||typeof e.data=="object")&&(a.body=JSON.stringify(e.data));return a};class Ye extends le{async request(t){const a=Je(t,t.webFetchExtra),s=Ve(t.params,t.shouldEncodeUrlParams),n=s?`${t.url}?${s}`:t.url,l=await fetch(n,a),r=l.headers.get("content-type")||"";let{responseType:c="text"}=l.ok?t:{};r.includes("application/json")&&(c="json");let m,o;switch(c){case"arraybuffer":case"blob":o=await l.blob(),m=await We(o);break;case"json":m=await l.json();break;case"document":case"text":default:m=await l.text()}const b={};return l.headers.forEach((i,u)=>{b[u]=i}),{data:m,headers:b,status:l.status,url:l.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}nt("CapacitorHttp",{web:()=>new Ye});const Zt=nt("App",{web:()=>ct(()=>import("./web-BdTgAU7r.js"),[],import.meta.url).then(e=>new e.AppWeb)}),fe=nt("SplashScreen",{web:()=>ct(()=>import("./web-BKJyS8gN.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var Xt;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Xt||(Xt={}));var ge;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(ge||(ge={}));const he=nt("StatusBar"),we=nt("Network",{web:()=>ct(()=>import("./web-CdoK9u2i.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),de=nt("Preferences",{web:()=>ct(()=>import("./web--qDNpToY.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function Dt(e,t){const a=t==null?"":String(t);try{await de.set({key:e,value:a})}catch{localStorage.setItem(e,a)}}async function qt(e,t=""){try{const{value:a}=await de.get({key:e});return a??t}catch{return localStorage.getItem(e)??t}}async function Ke(e){try{await de.remove({key:e})}catch{localStorage.removeItem(e)}}function re(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const J={getServerUrl:()=>qt("nb_server_url",re()),setServerUrl:e=>Dt("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>qt("nb_auth_token",""),setToken:e=>Dt("nb_auth_token",e),clearToken:()=>Ke("nb_auth_token"),getBusinessId:()=>qt("nb_business_id",""),setBusinessId:e=>Dt("nb_business_id",e?String(e):""),getLastIdentifier:()=>qt("nb_last_identifier",""),setLastIdentifier:e=>Dt("nb_last_identifier",e||"")},R={serverUrl:re(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function Ze(){R.serverUrl=await J.getServerUrl(),R.token=await J.getToken(),R.businessId=await J.getBusinessId();try{const e=await we.getStatus();R.online=!!e.connected,we.addListener("networkStatusChange",t=>{R.online=!!t.connected,R.onNetworkChange&&R.onNetworkChange(R.online)})}catch{R.online=typeof navigator<"u"?navigator.onLine:!0}}function Lt(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${R.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function g(e,t={}){const a=R.serverUrl||re(),s={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};R.token&&(s.Authorization=`Bearer ${R.token}`),R.businessId&&(s["X-Business-Id"]=String(R.businessId));const n=Number(t.timeoutMs||15e3),l=new AbortController,r=setTimeout(()=>l.abort(),n);let c;try{c=await fetch(`${a}${e}`,{cache:"no-store",...t,headers:s,signal:l.signal})}catch(o){throw(o==null?void 0:o.name)==="AbortError"?new Error(`Server timed out (${a}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${a}). Check internet or Server URL.`)}finally{clearTimeout(r)}const m=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw R.token="",await J.clearToken(),R.onUnauthorized&&R.onUnauthorized(),new Error(m.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(m.error||`Request failed (${c.status})`);return m}async function Xe(e){const t=String(e||"").trim().replace(/\/+$/,""),a=new AbortController,s=setTimeout(()=>a.abort(),1e4);try{const n=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:a.signal});if(!n.ok)throw new Error(`HTTP ${n.status}`);return n.json()}catch(n){throw(n==null?void 0:n.name)==="AbortError"?new Error("Connection timed out (10s)"):n}finally{clearTimeout(s)}}const tn=nt("Browser",{web:()=>ct(()=>import("./web-GmF0W36u.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),en=nt("Share",{web:()=>ct(()=>import("./web-BJGw_6BO.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var te;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(te||(te={}));var xe;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(xe||(xe={}));const nn=nt("Filesystem",{web:()=>ct(()=>import("./web-DmkKaU9G.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var ft;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(ft||(ft={}));var Pt;(function(e){e.Rear="REAR",e.Front="FRONT"})(Pt||(Pt={}));var ee;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(ee||(ee={}));class Ae extends le{async getPhoto(t){return new Promise(async(a,s)=>{if(t.webUseInput||t.source===ft.Photos)this.fileInputExperience(t,a,s);else if(t.source===ft.Prompt){let n=document.querySelector("pwa-action-sheet");n||(n=document.createElement("pwa-action-sheet"),document.body.appendChild(n)),n.header=t.promptLabelHeader||"Photo",n.cancelable=!1,n.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],n.addEventListener("onSelection",async l=>{l.detail===0?this.fileInputExperience(t,a,s):this.cameraExperience(t,a,s)})}else this.cameraExperience(t,a,s)})}async pickImages(t){return new Promise(async(a,s)=>{this.multipleFileInputExperience(a,s)})}async cameraExperience(t,a,s){if(customElements.get("pwa-camera-modal")){const n=document.createElement("pwa-camera-modal");n.facingMode=t.direction===Pt.Front?"user":"environment",document.body.appendChild(n);try{await n.componentOnReady(),n.addEventListener("onPhoto",async l=>{const r=l.detail;r===null?s(new _t("User cancelled photos app")):r instanceof Error?s(r):a(await this._getCameraPhoto(r,t)),n.dismiss(),document.body.removeChild(n)}),n.present()}catch{this.fileInputExperience(t,a,s)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,a,s)}fileInputExperience(t,a,s){let n=document.querySelector("#_capacitor-camera-input");const l=()=>{var r;(r=n.parentNode)===null||r===void 0||r.removeChild(n)};n||(n=document.createElement("input"),n.id="_capacitor-camera-input",n.type="file",n.hidden=!0,document.body.appendChild(n),n.addEventListener("change",r=>{const c=n.files[0];let m="jpeg";if(c.type==="image/png"?m="png":c.type==="image/gif"&&(m="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const o=new FileReader;o.addEventListener("load",()=>{if(t.resultType==="dataUrl")a({dataUrl:o.result,format:m});else if(t.resultType==="base64"){const b=o.result.split(",")[1];a({base64String:b,format:m})}l()}),o.readAsDataURL(c)}else a({webPath:URL.createObjectURL(c),format:m}),l()}),n.addEventListener("cancel",r=>{s(new _t("User cancelled photos app")),l()})),n.accept="image/*",n.capture=!0,t.source===ft.Photos||t.source===ft.Prompt?n.removeAttribute("capture"):t.direction===Pt.Front?n.capture="user":t.direction===Pt.Rear&&(n.capture="environment"),n.click()}multipleFileInputExperience(t,a){let s=document.querySelector("#_capacitor-camera-input-multiple");const n=()=>{var l;(l=s.parentNode)===null||l===void 0||l.removeChild(s)};s||(s=document.createElement("input"),s.id="_capacitor-camera-input-multiple",s.type="file",s.hidden=!0,s.multiple=!0,document.body.appendChild(s),s.addEventListener("change",l=>{const r=[];for(let c=0;c<s.files.length;c++){const m=s.files[c];let o="jpeg";m.type==="image/png"?o="png":m.type==="image/gif"&&(o="gif"),r.push({webPath:URL.createObjectURL(m),format:o})}t({photos:r}),n()}),s.addEventListener("cancel",l=>{a(new _t("User cancelled photos app")),n()})),s.accept="image/*",s.click()}_getCameraPhoto(t,a){return new Promise((s,n)=>{const l=new FileReader,r=t.type.split("/")[1];a.resultType==="uri"?s({webPath:URL.createObjectURL(t),format:r,saved:!1}):(l.readAsDataURL(t),l.onloadend=()=>{const c=l.result;a.resultType==="dataUrl"?s({dataUrl:c,format:r,saved:!1}):s({base64String:c.split(",")[1],format:r,saved:!1})},l.onerror=c=>{n(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Ae;const an=nt("Camera",{web:()=>new Ae}),d=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),j=()=>new Date().toISOString().slice(0,10);function ht(e,t){const a=new Date(e||j());return a.setDate(a.getDate()+Number(t||0)),a.toISOString().slice(0,10)}function _(e,t="₹"){const a=Number(e||0),s=a<0?"-":"",n=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(a));return`${s}${t}${n}`}function bt(e,t="₹"){const a=Number(e||0);return a===0?`${t}0`:_(a,t)}function F(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function vt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let $e;function x(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout($e),$e=setTimeout(()=>t.classList.remove("show"),2600))}function G(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function A({title:e="",html:t="",center:a=!1,onOpen:s=null}){P();const n=document.createElement("div");n.id="nbSheetBackdrop",n.className=`sheet-backdrop ${a?"center":""}`,n.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${a?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${d(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,n.addEventListener("click",r=>{r.target===n&&P()}),document.body.appendChild(n);const l=document.getElementById("nbSheetCloseBtn");return l&&(l.onclick=P),s&&s(n),n}function P(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function kt({title:e,message:t,confirmLabel:a="Confirm",danger:s=!1}){return new Promise(n=>{A({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${d(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${s?"btn-danger":"btn-dark"}" id="nbConfirmOk">${d(a)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{P(),n(!1)},document.getElementById("nbConfirmOk").onclick=()=>{P(),n(!0)}}})})}async function rt(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await tn.open({url:e})}catch{window.open(e,"_blank")}}function ut(e,t="Nest Books Document"){var s;if((s=window.NestBooksNative)!=null&&s.printHtml){window.NestBooksNative.printHtml(e,t);return}const a=window.open("","_blank");a?(a.document.write(e),a.document.close(),setTimeout(()=>a.print(),300)):x("Print preview opened")}function St(e="invoice",t="",a=""){return`${([e,t,a].map(l=>String(l||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function It(e="",t=""){const a=String(e||t||"Customer").trim(),s=String(t||"Nest Books").trim();return`Hello ${a},

Here's the recent document you created with ${s} - GST Invoice Manager.`}async function sn(e){var l;const[{jsPDF:t},a]=await Promise.all([ct(()=>import("./jspdf.es.min-CuXgIQkp.js").then(r=>r.j),[],import.meta.url),ct(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),s=a.default||a,n=document.createElement("iframe");n.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(n);try{await new Promise(k=>{let f=!1;const $=()=>{f||(f=!0,k())};n.onload=$;const E=n.contentDocument;E&&(E.open(),E.write(e),E.close()),setTimeout($,180)});const r=n.contentDocument,c=Array.from((r==null?void 0:r.images)||[]);c.length&&await Promise.race([Promise.all(c.map(k=>k.complete?Promise.resolve():new Promise(f=>{k.onload=f,k.onerror=f}))),new Promise(k=>setTimeout(k,1500))]),await new Promise(k=>setTimeout(k,60));const m=(r==null?void 0:r.querySelector(".sheet"))||(r==null?void 0:r.body),o=Math.max((m==null?void 0:m.scrollHeight)||1123,((l=r==null?void 0:r.body)==null?void 0:l.scrollHeight)||1123);n.style.height=`${o+40}px`;const b=await s(m,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:o+40}),i=new t({orientation:"portrait",unit:"pt",format:"a4"}),u=i.internal.pageSize.getWidth(),v=i.internal.pageSize.getHeight(),B=16,p=u-B*2,w=v-B*2,h=Math.floor(b.width*w/p);let q=0,S=0;for(;q<b.height;){const k=Math.min(h,b.height-q),f=document.createElement("canvas");f.width=b.width,f.height=k;const $=f.getContext("2d");$.fillStyle="#ffffff",$.fillRect(0,0,f.width,f.height),$.drawImage(b,0,q,b.width,k,0,0,b.width,k),S>0&&i.addPage();const E=k*p/b.width;i.addImage(f.toDataURL("image/jpeg",.94),"JPEG",B,B,p,E,void 0,"FAST"),q+=k,S+=1}const y=i.output("datauristring");return String(y||"").split(",")[1]||""}finally{n.remove()}}async function et({html:e,filename:t="invoice.pdf",title:a="Invoice PDF",text:s="",phone:n="",preferWhatsApp:l=!1}){var r;try{x("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),m=await sn(e);if(!m)throw new Error("Empty PDF output");if((r=window.NestBooksNative)!=null&&r.sharePdfBase64){window.NestBooksNative.sharePdfBase64(m,c,s||"",n||"",!!l);return}try{const o=await nn.writeFile({path:c,data:m,directory:te.Cache});await en.share({title:a,text:s,url:o.uri,dialogTitle:l?"Send PDF via WhatsApp":a});return}catch{const o=atob(m),b=new Uint8Array(o.length);for(let B=0;B<o.length;B+=1)b[B]=o.charCodeAt(B);const i=new Blob([b],{type:"application/pdf"}),u=URL.createObjectURL(i),v=document.createElement("a");v.href=u,v.download=c,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>URL.revokeObjectURL(u),5e3),l?Nt(s||a,n):x(`Saved ${c}`)}}catch(c){x((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),l&&Nt(s||a,n)}}function Nt(e,t=""){const a=String(t||"").replace(/\D/g,""),s=a.length===10?`91${a}`:a,n=s?`https://wa.me/${s}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;rt(n)}function Ce({to:e="",subject:t="",body:a=""}){const s=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(a)}`;rt(s)}async function ce(){try{const e=await an.getPhoto({quality:75,allowEditing:!1,resultType:ee.DataUrl,source:ft.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var n;const a=(n=t.files)==null?void 0:n[0];if(!a)return e(null);const s=new FileReader;s.onload=()=>e({dataBase64:s.result,filename:a.name}),s.readAsDataURL(a)},t.click()})}}function At(e,t){if(!t||t==="all")return!0;if(!e)return!1;const a=String(e).slice(0,10),s=j();return t==="today"?a===s:t==="month"?a.slice(0,7)===s.slice(0,7):t==="30d"?a>=ht(s,-30):!0}function gt({title:e="Select",items:t=[],labelFn:a=r=>r.name||"",subFn:s=()=>"",placeholder:n="Type to search...",onSelect:l}){const r=document.getElementById("nbPickerBackdrop");r&&r.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${d(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${d(n)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const m=()=>c.remove();c.addEventListener("click",u=>{u.target===c&&m()}),document.getElementById("nbPickerCloseBtn").onclick=m;const o=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function i(u=""){const v=u.trim().toLowerCase(),B=t.filter(p=>v?`${a(p)} ${s(p)}`.toLowerCase().includes(v):!0).slice(0,60);o.innerHTML=B.length?B.map((p,w)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${w}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${d(a(p))}</div>
          ${s(p)?`<div class="text-xs muted">${d(s(p))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',o.querySelectorAll(".nb-pick-item").forEach(p=>{p.onclick=()=>{const w=B[Number(p.dataset.idx)];m(),w&&l&&l(w)}})}b.oninput=u=>i(u.target.value),i(""),setTimeout(()=>b.focus(),50)}const on=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,ln=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,dn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,rn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,cn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,un=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,pn=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,mn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,bn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,vn=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,yn=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,fn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,gn=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,hn=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,wn=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,xn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,$n=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,_n=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Bn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,kn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Sn=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,T={invoices:on,retail:ln,quotation:dn,einvoice:rn,eway:cn,autosync:un,proforma:pn,receipts:mn,debitnote:bn,creditnote:vn,challan:yn,purchases:fn,paymentsMade:gn,digitalSign:hn,inventory:wn,ledgers:xn,reports:$n,expenses:_n,jobWork:Bn,payShop:kn,payTax:Sn};function Mt(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function Qt(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function ot(e,t="#EFF6FF",a="#2563EB",s=""){return`<div class="tile-icon ${s}" style="background:${t};color:${a}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const H={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},ne="1.0.9",lt={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},In=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Et=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],Ht=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],Ct=[0,5,12,18,28];function En(e,{onLoginSuccess:t}){let a="login";async function s(){const n=await J.getLastIdentifier();e.innerHTML=`
      <div class="app-shell no-nav" style="background:linear-gradient(180deg,#171022 0%,#241938 42%,#f3f4f6 42%)">
        <div style="padding:calc(32px + var(--safe-top)) 18px 24px;color:#fff;text-align:center">
          <div style="width:64px;height:64px;margin:0 auto 12px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px;box-shadow:0 8px 20px rgba(0,0,0,0.28)">NB</div>
          <h1 style="margin:0;font-size:22px;font-weight:800">Nest Books</h1>
          <p style="margin:4px 0 0;font-size:13px;color:#f5c518;font-weight:600">GST Invoice Manager</p>
        </div>

        <div style="padding:0 16px 24px">
          <div class="section-card" style="padding:18px;border-radius:20px">
            <div class="flex-between" style="margin-bottom:14px">
              <div style="display:flex;gap:8px">
                <button type="button" class="filter-chip ${a==="login"?"active":""}" id="tabLoginBtn">Sign In</button>
                <button type="button" class="filter-chip ${a==="register"?"active":""}" id="tabRegBtn">Create Account</button>
              </div>
              <button type="button" id="serverCfgBtn" class="text-xs fw-700" style="color:#2563eb;padding:6px 8px">⚙ Server</button>
            </div>

            ${a==="login"?`
              <form id="loginForm">
                <div class="field">
                  <label>Email or Mobile</label>
                  <input class="input" name="identifier" value="${d(n||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${d(R.serverUrl)}</strong><br>
                  Default owner account: <strong>admin@nestbooks.in</strong> / <strong>NestBooks@2026</strong>
                </div>
                <button type="submit" class="btn btn-primary" style="width:100%" id="loginSubmitBtn">Sign In to Nest Books</button>
              </form>
            `:`
              <form id="registerForm">
                <div class="field"><label>Full Name</label><input class="input" name="name" placeholder="Your name" required></div>
                <div class="field"><label>Business Name</label><input class="input" name="business_name" placeholder="Your business name" required></div>
                <div class="row-2">
                  <div class="field"><label>Email</label><input class="input" name="email" type="email" placeholder="you@company.in" required></div>
                  <div class="field"><label>Mobile</label><input class="input" name="mobile" type="tel" placeholder="9876543210" required></div>
                </div>
                <div class="field"><label>Password (min 6 chars)</label><input class="input" name="password" type="password" minlength="6" required></div>
                <button type="submit" class="btn btn-primary" style="width:100%" id="regSubmitBtn">Create Nest Books Account</button>
              </form>
            `}
          </div>

          <div style="text-align:center;margin-top:16px" class="text-xs muted">
            Nest Books Android App v${ne} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{a="login",s()},document.getElementById("tabRegBtn").onclick=()=>{a="register",s()},document.getElementById("serverCfgBtn").onclick=()=>De(s);const l=document.getElementById("loginForm");l&&(l.onsubmit=async c=>{var o;c.preventDefault();const m=document.getElementById("loginSubmitBtn");m.disabled=!0,m.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(l).entries()),i=await g("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});R.token=i.token,R.businessId=String(((o=i.user)==null?void 0:o.business_id)||""),await J.setToken(i.token),await J.setBusinessId(R.businessId),await J.setLastIdentifier(b.identifier),x(`Welcome, ${i.user.name}`),await t()}catch(b){x(b.message)}finally{m.disabled=!1,m.textContent="Sign In to Nest Books"}});const r=document.getElementById("registerForm");r&&(r.onsubmit=async c=>{var o;c.preventDefault();const m=document.getElementById("regSubmitBtn");m.disabled=!0,m.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(r).entries()),i=await g("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});R.token=i.token,R.businessId=String(((o=i.user)==null?void 0:o.business_id)||""),await J.setToken(i.token),await J.setBusinessId(R.businessId),await J.setLastIdentifier(b.email||b.mobile),x("Account created"),await t()}catch(b){x(b.message)}finally{m.disabled=!1,m.textContent="Create Nest Books Account"}})}s()}function De(e=null){A({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${d(R.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${In.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${d(t.url)}">${d(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),a=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(s=>{s.onclick=()=>{t.value=s.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{a.textContent="Testing...";try{const s=await Xe(t.value);a.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${d(s.version||"1.0.0")})</span>`}catch(s){a.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${d(s.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const s=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(s))return x("Enter a valid http:// or https:// URL");R.serverUrl=s,await J.setServerUrl(s),P(),x("Server URL saved"),e&&e()}}})}function ae(e){var a,s;return`nb_einvoice_linked_${((s=(a=e.boot)==null?void 0:a.business)==null?void 0:s.id)||"1"}`}function qe(e){try{return!!localStorage.getItem(ae(e))}catch{return!1}}function Oe(e){A({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          Link your E-invoice account with<br>Nest Books
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${T.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${T.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="einvSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("einvSetupNowBtn").onclick=()=>{P(),e.navigate("einvoice-setup")}}})}function Pn(e,t){var l;const a=((l=t.boot)==null?void 0:l.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(ae(t))||"{}")}catch{s={}}e.innerHTML=`
    <div style="min-height:100vh;background:linear-gradient(180deg,#ffffff 0%,#fef3c7 18%,#fde047 58%,#eab308 100%);display:flex;flex-direction:column">
      <div style="background:#fff;height:54px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #f1f5f9">
        <button type="button" id="einvBackBtn" style="font-size:22px;color:#111827;padding:4px 8px">←</button>
        <button type="button" id="einvHelpBtn" style="display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:600;color:#111827;line-height:1.1">
          <span style="background:#f5c518;color:#fff;width:20px;height:20px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;margin-bottom:2px">?</span>
          <span>Help</span>
        </button>
      </div>

      <div style="padding:18px 20px 14px;text-align:center">
        <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Turnover above Rs.5Cr?</h1>
        <p style="margin:0;font-size:14px;color:#334155;line-height:1.45">
          Start E-Invoicing to avoid the penalties.<br>
          Login with your eWay bill credentials to<br>
          start using E-Invoices with Nest Books
        </p>
      </div>

      <div style="padding:8px 22px 28px;flex:1;display:flex;align-items:flex-start;justify-content:center">
        <form id="einvLoginForm" style="width:100%;max-width:400px;background:#fff;border-radius:18px;padding:22px 18px 20px;box-shadow:0 10px 28px rgba(0,0,0,0.12);text-align:center">
          <div style="margin:0 auto 10px;width:54px;height:60px;display:grid;place-items:center">
            <svg width="46" height="54" viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M32 6C26 6 22 11 22 17V28H42V17C42 11 38 6 32 6Z" fill="#475569"/>
              <circle cx="24" cy="18" r="5" fill="#64748B"/>
              <circle cx="40" cy="18" r="5" fill="#64748B"/>
              <circle cx="32" cy="15" r="6" fill="#334155"/>
              <rect x="16" y="30" width="32" height="6" rx="2" fill="#475569"/>
              <rect x="20" y="38" width="24" height="6" rx="2" fill="#64748B"/>
              <circle cx="32" cy="49" r="5" stroke="#334155" stroke-width="2" fill="#E2E8F0"/>
              <path d="M18 62H46L43 68H21L18 62Z" fill="#334155"/>
              <text x="32" y="74" text-anchor="middle" font-size="6.5" fill="#475569" font-weight="700">सत्यमेव जयते</text>
            </svg>
          </div>

          <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">E-Invoice System Login</h2>

          <div class="field" style="text-align:left;margin-bottom:14px">
            <input class="input" id="einvGstin" value="${d(s.gstin||a.gstin||"")}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
          </div>

          <div class="field" style="text-align:left;margin-bottom:14px">
            <input class="input" id="einvUser" value="${d(s.username||"")}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
          </div>

          <div class="field" style="text-align:left;margin-bottom:18px;position:relative">
            <input class="input" id="einvPass" type="password" placeholder="Password" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px;padding-right:44px" required>
            <button type="button" id="einvTogglePassBtn" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:18px;color:#31398c" aria-label="Show password">👁</button>
          </div>

          <button type="submit" class="btn" style="width:100%;height:48px;border-radius:10px;background:#3b3896;color:#fff;font-size:17px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:12px">
            <span>Login</span><span style="font-size:20px">⇒</span>
          </button>

          <button type="button" id="einvCallHelpBtn" style="margin:16px auto 0;display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827;text-decoration:underline">
            <span>📞</span><span>Call Us for any help</span>
          </button>
        </form>
      </div>
    </div>`,document.getElementById("einvBackBtn").onclick=()=>t.back(),document.getElementById("einvHelpBtn").onclick=()=>t.navigate("help-center"),document.getElementById("einvCallHelpBtn").onclick=()=>t.navigate("help-center");const n=document.getElementById("einvPass");document.getElementById("einvTogglePassBtn").onclick=()=>{n.type=n.type==="password"?"text":"password"},document.getElementById("einvLoginForm").onsubmit=r=>{r.preventDefault();const c=document.getElementById("einvGstin").value.trim().toUpperCase(),m=document.getElementById("einvUser").value.trim(),o=n.value;if(c.length<15)return x("Enter a valid 15-character GSTIN");if(!m||!o)return x("Enter Username and Password");localStorage.setItem(ae(t),JSON.stringify({gstin:c,username:m,linkedAt:new Date().toISOString()})),x("E-Invoice account linked with Nest Books"),t.navigate("module-einvoice")}}async function _e(e,t){var c,m,o,b,i;const a=((c=t.boot)==null?void 0:c.business)||{},s=!!(a.gstin||"").trim(),n=[{label:"e-Invoice",screen:"module-einvoice",img:T.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:T.eway},{label:"Autosync Invoice",screen:"tax-settings",img:T.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:T.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:T.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:T.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:T.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:T.challan}],l=[{label:"Purchases",screen:"purchases",img:T.purchases},{label:"Payments Made",screen:"payments-made",img:T.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:T.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:T.inventory},{label:"Ledgers",screen:"ledgers",img:T.ledgers},{label:"Reports",screen:"reports",img:T.reports},{label:"Expenses",screen:"expenses",img:T.expenses},{label:"Job Work",screen:"module-job-work",img:T.jobWork,badge:"New"}];let r=null;try{r=await g("/api/dashboard")}catch{r=null}e.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${d(a.name||"Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${s?"reg":"unreg"}">
            ${s?`GST · ${d(a.gstin)}`:"Unregistered"}
          </div>
        </button>

        <button type="button" class="header-create-link" id="topCreateInvBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${H.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${Qt(T.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${Qt(T.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${Qt(T.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${n.map(u=>`
            <button type="button" class="action-tile" data-nav="${u.screen}">
              ${u.badge?`<span class="badge-new">${u.badge}</span>`:""}
              ${Mt(u.img,d(u.label))}
              <span class="tile-label">${d(u.label)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">More Options</h2>
          <button type="button" class="section-link" data-nav="all-modules">View All</button>
        </div>
        <div class="action-grid-4">
          ${l.map(u=>`
            <button type="button" class="action-tile" data-nav="${u.screen}">
              ${u.badge?`<span class="badge-new">${u.badge}</span>`:""}
              ${Mt(u.img,d(u.label))}
              <span class="tile-label">${d(u.label)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="overview-strip">
        <div class="flex-between">
          <div>
            <div class="text-xs" style="color:#f5c518;font-weight:700">BUSINESS OVERVIEW</div>
            <div style="font-size:15px;font-weight:800;margin-top:2px">Live Books Snapshot</div>
          </div>
          <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022;font-weight:800" data-nav="dashboard">View Report ›</button>
        </div>
        <div class="overview-kpis">
          <div class="kpi-pill"><span>You Will Receive</span><strong>${r?bt(((m=r.kpis)==null?void 0:m.receivables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${r?bt(((o=r.kpis)==null?void 0:o.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${r?bt(((b=r.kpis)==null?void 0:b.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${r?bt(((i=r.kpis)==null?void 0:i.gst_payable)??0):"—"}</strong></div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:15px">Workspace &amp; Compliance</h2>
        </div>
        <div class="action-grid-3">
          <button type="button" class="action-tile" data-nav="banking">${ot(H.bank,"#EFF6FF","#1D4ED8")}<span class="tile-label">Banking</span></button>
          <button type="button" class="action-tile" data-nav="accounting">${ot(H.chart,"#F5F3FF","#6D28D9")}<span class="tile-label">Accounting</span></button>
          <button type="button" class="action-tile" data-nav="masters">${ot(H.users,"#ECFEFF","#0E7490")}<span class="tile-label">Masters</span></button>
          <button type="button" class="action-tile" data-nav="staff">${ot(H.users,"#FEF3C7","#B45309")}<span class="tile-label">Manage Staff</span></button>
          <button type="button" class="action-tile" data-nav="gst-filing">${ot(H.shield,"#ECFDF5","#059669")}<span class="tile-label">GST Filing</span></button>
          <button type="button" class="action-tile" data-nav="restore-deleted">${ot(H.trashRestore,"#FEF2F2","#DC2626")}<span class="tile-label">Restore Deleted</span></button>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${H.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>zt(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(u=>{u.onclick=()=>{const v=u.dataset.nav;if(v==="module-einvoice"&&!qe(t)){Oe(t);return}t.navigate(v)}})}function Nn(e,t){const a=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",T.invoices],["Retail Invoices","retail",T.retail],["Quotations","quotations",T.quotation],["Proforma Invoices","module-proforma",T.proforma],["Delivery Challans","module-delivery-challans",T.challan],["Payment Receipts","payment-receipts",T.receipts],["Credit Notes","module-credit-notes",T.creditnote],["Sales Debit Notes","module-sales-debit-note",T.debitnote],["Sales Orders","sales-orders",T.invoices],["e-Invoice","module-einvoice",T.einvoice],["e-Way Bills","module-eway-bill",T.eway],["Export Invoices","module-export-invoice",T.proforma],["Recurring Invoices","module-recurring-invoices",T.autosync],["Refund Vouchers","module-refund-vouchers",T.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",T.purchases],["Purchase Orders","purchase-orders",T.purchases],["Debit Notes","module-debit-notes",T.debitnote],["Payments Made","payments-made",T.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",T.paymentsMade],["Expenses","expenses",T.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",T.reports],["Inventory & Stock","inventory",T.inventory],["Party Ledgers","ledgers",T.ledgers],["Masters (Party & Item)","masters",T.retail],["Banking & Cash","banking",T.expenses],["Accounting","accounting",T.ledgers],["Financial Reports","reports",T.reports],["Job Work","module-job-work",T.jobWork],["Digital Signature","digital-signature",T.digitalSign],["Manage Staff","staff",T.paymentsMade],["GST Filing","gst-filing",T.einvoice],["Restore Deleted Docs","restore-deleted",T.autosync]]}];e.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${a.map(s=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${d(s.title)}</h2>
          <div class="action-grid-3">
            ${s.items.map(([n,l,r])=>`
              <button type="button" class="action-tile" data-nav="${l}">
                ${Mt(r,d(n))}
                <span class="tile-label">${d(n)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(s=>{s.onclick=()=>{const n=s.dataset.nav;if(n==="module-einvoice"&&!qe(t)){Oe(t);return}t.navigate(n)}})}function zt(e){var s,n,l;const t=((s=e.boot)==null?void 0:s.businesses)||[],a=(l=(n=e.boot)==null?void 0:n.business)==null?void 0:l.id;A({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${t.map(r=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${r.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${r.id===a?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${d(r.name)}</div>
              <div class="text-xs muted">${d(r.state||"India")} · ${r.gstin?d(r.gstin):"Unregistered"}</div>
            </div>
            ${r.id===a?'<span class="chip chip-paid">Active</span>':'<span class="text-xs fw-700" style="color:#2563eb">Select</span>'}
          </button>
        `).join("")}
      </div>
      <details>
        <summary style="font-weight:700;color:#2563eb;cursor:pointer;padding:6px 0">+ Create New Company</summary>
        <form id="addCompanyForm" style="margin-top:10px">
          <div class="field"><label>Business Name</label><input class="input" name="name" required></div>
          <div class="row-2">
            <div class="field"><label>State</label><select class="select" name="state">${Et.map(r=>`<option ${r==="Maharashtra"?"selected":""}>${d(r)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const m=Number(c.dataset.id);await g("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:m})}).catch(()=>{}),R.businessId=String(m),await J.setBusinessId(R.businessId),P(),x("Switched active business"),await e.reloadBoot(),e.rerender()}});const r=document.getElementById("addCompanyForm");r&&(r.onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(r).entries()),o=await g("/api/businesses",{method:"POST",body:JSON.stringify(m)});R.businessId=String(o.id),await J.setBusinessId(R.businessId),P(),x("New business created"),await e.reloadBoot(),e.rerender()})}})}async function Tn(e,t){let a="fy",s="sales",n="2026-04-01",l=j();function r(b){a=b;const i=j();b==="month"?(n=`${i.slice(0,7)}-01`,l=i):b==="30d"?(n=ht(i,-30),l=i):(n="2026-04-01",l=i),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${G(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const b=await g(`/api/dashboard?from=${encodeURIComponent(n)}&to=${encodeURIComponent(l)}`),i=b.kpis||{},u=b.trend||[];o(b,i,u)}catch(b){x(b.message)}}function m(b,i){const u=b.map(q=>Number(q[i]||0)),v=Math.max(1,...u),B=320,p=130,w=Math.max(12,Math.floor((B-24)/Math.max(1,b.length))-6),h=b.map((q,S)=>{const y=14+S*((B-28)/Math.max(1,b.length)),k=Math.max(3,Number(q[i]||0)/v*86),f=98-k,$=i==="sales"?"#f5c518":i==="purchases"?"#2563eb":i==="collections"?"#16a34a":"#ea580c";return`<rect x="${y.toFixed(1)}" y="${f.toFixed(1)}" width="${w}" height="${k.toFixed(1)}" rx="4" fill="${$}" />
              <text x="${(y+w/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${d((q.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${B} ${p}" style="width:100%;height:140px;display:block">${h}</svg>`}function o(b,i,u){const v=b.outstanding_receivables||[],B=b.outstanding_payables||[],p=u.reduce((S,y)=>S+Number(y.sales||0),0),w=u.reduce((S,y)=>S+Number(y.purchases||0),0),h=u.reduce((S,y)=>S+Number(y.collections||0),0),q=u.reduce((S,y)=>S+Number(y.expenses||0),0);e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>

      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="fy"?"active":""}" data-range="fy">Current FY</button>
          <button type="button" class="filter-chip ${a==="month"?"active":""}" data-range="month">This Month</button>
          <button type="button" class="filter-chip ${a==="30d"?"active":""}" data-range="30d">Last 30 Days</button>
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${F(n)} → ${F(l)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${_(i.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${_(i.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${_(i.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${_(i.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${bt(i.sales??p)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${bt(i.purchases??w)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${bt(i.collections??h)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${bt(i.expenses??q)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(S=>`<button type="button" class="filter-chip ${s===S?"active":""}" data-trend="${S}">${S[0].toUpperCase()+S.slice(1)}</button>`).join("")}
          </div>
          ${u.length?m(u,s):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${v.length})</h2>
          ${v.length?v.slice(0,6).map(S=>`
            <div class="list-row">
              <div><div class="fw-700">${d(S.customer_name||S.number)}</div><div class="text-xs muted">${d(S.number)} · Due ${F(S.due_date)}</div></div>
              <strong style="color:#16a34a">${_(S.balance??S.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${B.length})</h2>
          ${B.length?B.slice(0,6).map(S=>`
            <div class="list-row">
              <div><div class="fw-700">${d(S.supplier_name||S.number)}</div><div class="text-xs muted">${d(S.number)} · ${F(S.purchase_date)}</div></div>
              <strong style="color:#dc2626">${_(S.balance??S.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(S=>{S.onclick=()=>r(S.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(S=>{S.onclick=()=>{s=S.dataset.trend,o(b,i,u)}})}c()}async function An(e,t){let a="overview";async function s(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${G(4)}</div>`;try{const[l,r,c,m]=await Promise.all([g("/api/payments"),g("/api/invoices"),g("/api/purchases"),g("/api/dashboard")]);n(l,r,c,m)}catch(l){x(l.message)}}function n(l,r,c,m){var M,z,N;const o=((M=t.boot)==null?void 0:M.business)||{},b=l.filter(I=>I.party_type==="customer"),i=l.filter(I=>I.party_type==="supplier"),u=r.filter(I=>Number(I.grand_total)>Number(I.paid_amount||0)&&I.status!=="Cancelled"),v=c.filter(I=>Number(I.grand_total)>Number(I.paid_amount||0)),B=b.reduce((I,U)=>I+Number(U.amount||0),0),p=i.reduce((I,U)=>I+Number(U.amount||0),0),w=Number(((z=m==null?void 0:m.kpis)==null?void 0:z.gst_payable)??((N=m==null?void 0:m.cards)==null?void 0:N.gstToPay)??0),h=[["Credit Card Bill...","Business Card Bill",H.wallet],["Mobile Prepaid","Prepaid Plans",H.billPhonePre],["Mobile Postpaid","Monthly Postpaid",H.billPhonePost],["FASTag","Fleet Tolls",H.truck],["Electricity","Office Power Utility",H.bulb],["Insurance (Health /...","Business & Health Cover",H.shield],["DTH","TV Services",H.dish],["Broadband Postpaid","Internet / Leased Line",H.router]];e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <button type="button" class="pay-avatar" id="payProfileBtn" aria-label="Account profile">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#854d0e" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg>
          </button>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <button type="button" class="pay-pill-tag" id="payAddBtn">
            <span class="pay-tag-icon">▣</span>
            <span>PAY</span>
          </button>
        </div>

        <div class="flex-between" style="margin-top:16px">
          <span style="font-size:16px;font-weight:800;color:#1f2937">Pay with Credit Card</span>
          <div style="display:flex;align-items:center;gap:5px">
            <span style="font-weight:900;font-size:15px;color:#1d4ed8">B</span>
            <span style="font-size:11px;font-weight:700;color:#ea580c;line-height:1.05">Bharat<br>Connect</span>
          </div>
        </div>
      </div>

      <div class="page-body" style="padding-top:10px">
        ${a==="overview"?`
          <div class="row-2">
            <button type="button" class="pay-feature-card" id="actBizPayBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Business<br>Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">Paid: ${_(p)}</div>
              </div>
              <img src="${T.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${_(w)}</div>
              </div>
              <img src="${T.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>
          </div>

          <section class="section-card" style="padding:16px 14px">
            <div class="flex-between" style="margin-bottom:6px">
              <div style="font-size:16px;font-weight:800;color:#111827">Recharge and Bills ›</div>
              <div style="text-align:right">
                <div style="font-weight:900;font-size:14px;color:#1d4ed8;line-height:1">B</div>
                <div style="font-size:10px;color:#4b5563">Bill Payment</div>
              </div>
            </div>
            <div style="margin-bottom:8px">
              <span class="instant-pill">⚡ INSTANT</span>
            </div>
            <div style="margin-bottom:14px">
              <button type="button" id="bbpsFeeInfoBtn" style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;border:1.2px solid #eab308;background:#fefce8;font-size:12px;font-weight:700;color:#1f2937">
                <span>₹0 Service Charge*</span>
                <span style="width:16px;height:16px;border-radius:50%;border:1px solid #1f2937;display:inline-flex;align-items:center;justify-content:center;font-size:10px">i</span>
              </button>
              <span class="setup-chip" style="margin-left:6px">Setup Required</span>
            </div>
            <div class="action-grid-4">
              ${h.map(([I,U,at])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${d(I)}" data-desc="${d(U)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${at}</svg>
                  </div>
                  <span class="tile-label">${d(I)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${_(B)} · Due: ${u.length} invoices</div>
              </div>
              <button type="button" class="section-link" id="openPayHistoryTab">History (${l.length}) ›</button>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-outline btn-sm" id="actCollectBtn">+ Customer Receipt</button>
              <button type="button" class="btn btn-primary btn-sm" id="actPayLinkBtn">Share UPI Link</button>
            </div>
          </section>

          <section class="nb-promo-card">
            <div style="background:#fff;border:4px solid #111827;border-radius:22px;padding:10px;max-width:250px;margin:0 auto 14px;box-shadow:0 8px 20px rgba(0,0,0,0.14);text-align:left">
              <div class="flex-between" style="margin-bottom:8px">
                <div><div style="font-size:11px;font-weight:800;color:#111827">${d(o.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${T.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${T.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${T.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${T.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${T.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${T.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${T.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
              </div>
            </div>
            <div style="font-size:17px;font-weight:800;color:#111827">Create an Invoice in 5 sec using</div>
            <div style="font-size:24px;font-weight:900;color:#78350f;margin:2px 0 12px">Nest Books</div>
            <button type="button" class="btn btn-dark" style="width:100%" id="promoCreateInvBtn">+ Create Invoice Now</button>
          </section>
        `:""}

        ${a==="history"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip active" data-tab="history">History (${l.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${u.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${l.length?l.map(I=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${d(I.party_name||"-")} <span class="chip ${I.party_type==="customer"?"chip-paid":"chip-unpaid"}">${I.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${F(I.payment_date)} · ${d(I.payment_mode||I.mode||"Bank")} ${I.reference?`· Ref: ${d(I.reference)}`:""}</div>
                </div>
                <strong style="color:${I.party_type==="customer"?"#16a34a":"#dc2626"}">${_(I.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${a==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${l.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${u.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${u.length})</h2>
            ${u.length?u.map(I=>{const U=Number(I.grand_total)-Number(I.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${d(I.customer_name)}</div>
                    <div class="text-xs muted">${d(I.number)} · Total ${_(I.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${_(U)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${I.id}" data-cid="${I.customer_id}" data-due="${U}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${v.length})</h2>
            ${v.length?v.map(I=>{const U=Number(I.grand_total)-Number(I.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${d(I.supplier_name)}</div>
                    <div class="text-xs muted">${d(I.number)} · ${F(I.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${_(U)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${I.supplier_id}" data-due="${U}" data-id="${I.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>dt("customer",{},s,t);const q=document.getElementById("payProfileBtn");q&&(q.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(I=>{I.onclick=()=>{a=I.dataset.tab,n(l,r,c,m)}});const S=document.getElementById("openPayHistoryTab");S&&(S.onclick=()=>{a="history",n(l,r,c,m)});const y=document.getElementById("actBizPayBtn");y&&(y.onclick=()=>dt("supplier",{},s,t));const k=document.getElementById("actCollectBtn");k&&(k.onclick=()=>dt("customer",{},s,t));const f=document.getElementById("actPayLinkBtn");f&&(f.onclick=()=>Cn(o,u));const $=document.getElementById("actTaxBtn");$&&($.onclick=()=>t.navigate("gst-filing"));const E=document.getElementById("promoCreateInvBtn");E&&(E.onclick=()=>t.navigate("invoice-create"));const D=(I,U)=>{A({title:`${I} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${d(I)} (${d(U)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},L=document.getElementById("bbpsFeeInfoBtn");L&&(L.onclick=()=>D("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(I=>{I.onclick=()=>D(I.dataset.service,I.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(I=>{I.onclick=()=>dt("customer",{party_id:I.dataset.cid,document_id:I.dataset.id,amount:I.dataset.due},s,t)}),e.querySelectorAll(".pay-sup-btn").forEach(I=>{I.onclick=()=>dt("supplier",{party_id:I.dataset.sid,document_id:I.dataset.id,amount:I.dataset.due},s,t)})}s()}function dt(e,t={},a,s){var l,r;const n=e==="customer"?((l=s.boot)==null?void 0:l.customers)||[]:((r=s.boot)==null?void 0:r.suppliers)||[];A({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${n.map(c=>`<option value="${c.id}" ${String(c.id)===String(t.party_id||"")?"selected":""}>${d(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${d(t.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${j()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async m=>{m.preventDefault();const o=Object.fromEntries(new FormData(c).entries());o.party_type=e,t.document_id&&(o.document_id=Number(t.document_id)),await g("/api/payments",{method:"POST",body:JSON.stringify(o)}),P(),x("Payment saved & synced"),a&&a()}}})}function Cn(e,t){const a=(e.upi_id||"").trim();A({title:"Share UPI Payment Request",html:a?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${d(a)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(s=>`<option value="${Number(s.grand_total)-Number(s.paid_amount||0)}" data-no="${d(s.number)}">${d(s.number)} · ${d(s.customer_name)} (${_(Number(s.grand_total)-Number(s.paid_amount||0))})</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>Amount (₹)</label><input class="input" name="amt" id="upiAmtInput" type="number" step="0.01" min="1" required></div>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="upiWaBtn">Share via WhatsApp</button>
          <button type="button" class="btn btn-primary" id="upiOpenBtn">Open UPI App</button>
        </div>
      </form>`:`
      <p style="margin:0 0 12px;color:#374151">Add your Business UPI ID in Settings → Bank &amp; Payment Settings to generate customer UPI payment requests.</p>
      <button type="button" class="btn btn-dark" style="width:100%" id="closeUpiMissing">Close</button>
    `,onOpen:()=>{const s=document.getElementById("closeUpiMissing");if(s){s.onclick=P;return}const n=document.getElementById("upiInvSel"),l=document.getElementById("upiAmtInput");n.onchange=()=>{n.value&&(l.value=Number(n.value).toFixed(2))};const r=()=>{const c=Number(l.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(a)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!l.value)return x("Enter amount");const c=r();Nt(`Hello, please pay ₹${l.value} to ${e.name} via UPI ID ${a}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!l.value)return x("Enter amount");rt(r())}}})}async function Dn(e,t){var r,c;const a=((r=t.boot)==null?void 0:r.business)||{},s=((c=t.boot)==null?void 0:c.current_user)||{},n=Lt(a.logo_url),l=[["Invoices","invoice",T.invoices,""],["Quotations","quotation",T.quotation,""],["Purchases","purchase",T.purchases,""],["E-Invoices","einvoice",T.einvoice,"Setup"],["eWay Bills","ewaybill",T.eway,"Setup"],["Debit Note","debit-note",T.debitnote,""],["Credit Note","credit-note",T.creditnote,""],["Payment Receipts","payment-receipt",T.receipts,""],["Delivery Challan","delivery-challan",T.challan,""]];e.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${d(s.name||"Owner")} · ${d(s.role||"Owner")}</div>
        </div>
        <button type="button" class="btn btn-sm" style="background:#171022;color:#fff" id="switchCompSettingsBtn">Switch Company</button>
      </div>
    </div>

    <div class="settings-float-card">
      <div class="company-profile-top" style="justify-content:space-between">
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800">${d(a.name||"My Company")}</div>
          <div class="text-xs muted">${a.gstin?`GSTIN: ${d(a.gstin)}`:"GST Unregistered"}</div>
          <div class="text-xs muted">${d(a.phone||"")} ${a.email?`· ${d(a.email)}`:""}</div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" style="background:#fef3c7;color:#92400e;min-height:30px;padding:4px 10px" id="addMoreBizBtn">+ Add More Details</button>
            <button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:4px 10px" id="editBizProfileBtn">Edit Profile</button>
          </div>
        </div>
        <button type="button" class="company-logo-box" style="border-radius:50%;width:68px;height:68px" id="uploadLogoBtn">
          ${n?`<img src="${d(n)}" alt="${d(a.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${d(a.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${d(s.email||s.mobile||"Account")})</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setPasswordBtn"><span class="list-row-left"><span class="row-icon">🔑</span><span>Change Password</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setStaffBtn"><span class="list-row-left"><span class="row-icon">👥</span><span>Manage Staff, Roles &amp; Permissions</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setCompanyBtn"><span class="list-row-left"><span class="row-icon">🏢</span><span>Company Switching</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setTemplateBtn"><span class="list-row-left"><span class="row-icon">📄</span><span>Change Template</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setPrefixBtn"><span class="list-row-left"><span class="row-icon">#</span><span>Prefix Settings</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setFyBtn"><span class="list-row-left"><span class="row-icon">📅</span><span>Financial Year &amp; Sequence Reset</span></span><span>›</span></button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:12px">Document Settings</h2>
        <div class="action-grid-3">
          ${l.map(([m,o,b,i])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${o}" data-label="${d(m)}">
              ${i?`<span class="badge-new">${i}</span>`:""}
              ${Mt(b,d(m))}
              <span class="tile-label">${d(m)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Additional Settings</h2>
        <button type="button" class="list-row" id="setPrintBtn"><span class="list-row-left"><span class="row-icon">🖨</span><span>Invoice Print &amp; Format Settings</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setBankBtn"><span class="list-row-left"><span class="row-icon">🏦</span><span>Bank &amp; Payment Settings (UPI)</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setSignBtn"><span class="list-row-left"><span class="row-icon">✍</span><span>Digital Signature</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setTaxBtn"><span class="list-row-left"><span class="row-icon">%</span><span>Tax Settings &amp; Invoice Auto-Sync</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setReminderBtn"><span class="list-row-left"><span class="row-icon">🔔</span><span>Auto Payment Reminders</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setRestoreBtn"><span class="list-row-left"><span class="row-icon">♻</span><span>Restore Deleted Documents</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setMergeBtn"><span class="list-row-left"><span class="row-icon">⇄</span><span>Merge Duplicate Records</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setServerBtn"><span class="list-row-left"><span class="row-icon">🌐</span><span>Server Connection URL</span></span><span>›</span></button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Legal &amp; Session</h2>
        <button type="button" class="list-row" id="setPrivacyBtn"><span class="list-row-left"><span class="row-icon">🛡</span><span>Privacy Policy</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setTermsBtn"><span class="list-row-left"><span class="row-icon">📜</span><span>Terms &amp; Conditions</span></span><span>›</span></button>
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${ne}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>zt(t),document.getElementById("setCompanyBtn").onclick=()=>zt(t),document.getElementById("editBizProfileBtn").onclick=()=>Vt(t),document.getElementById("addMoreBizBtn").onclick=()=>Vt(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const m=await ce();if(m)try{const o=await g("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:m.dataBase64,folder:"logos",filename:m.filename})});await g("/api/business",{method:"PUT",body:JSON.stringify({...a,logo_url:o.url})}),x("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(o){x(o.message)}},document.getElementById("setProfileBtn").onclick=()=>A({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${d(s.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${d(s.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${d(s.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${d(s.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${d(a.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Vt(t)}}),document.getElementById("setPasswordBtn").onclick=()=>qn(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>On(),document.getElementById("setPrefixBtn").onclick=()=>Rn(t),document.getElementById("setFyBtn").onclick=()=>Fn(),document.getElementById("setPrintBtn").onclick=()=>Ln(t),document.getElementById("setBankBtn").onclick=()=>Mn(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>zn(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>Un(t),document.getElementById("setServerBtn").onclick=()=>De(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var m,o;x("Checking for latest updates..."),window.__nbOtaStatus=(b,i)=>{b==="up_to_date"?x(`Already on latest version (${i||ne})`):b==="downloading"?x(`Downloading update v${i||""}...`):b==="native_apk_required"?x("New APK update available on website Settings"):b==="error"&&x(`Update check failed: ${i||"offline"}`)},(m=window.NestBooksNative)!=null&&m.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(o=window.NestBooksNative)!=null&&o.checkOtaUpdate||x("Refreshed latest data"),t.rerender()}catch(b){x((b==null?void 0:b.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(m=>{m.onclick=()=>jn(m.dataset.key,m.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>A({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>A({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${d(a.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await kt({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function Vt(e,t=!1){var s;const a=((s=e.boot)==null?void 0:s.business)||{};A({title:t?"Additional Business Details":"Edit Company Profile",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${d(a.name||"")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${d(a.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${d(a.pan||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${Et.map(n=>`<option ${n===a.state?"selected":""}>${d(n)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${d(a.phone||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${d(a.email||"")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${d(a.website||"")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${d(a.address||"")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${d(a.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const n=document.getElementById("editBizSheetForm");n.onsubmit=async l=>{l.preventDefault();const r={...a,...Object.fromEntries(new FormData(n).entries())};await g("/api/business",{method:"PUT",body:JSON.stringify(r)}),P(),x("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function qn(){A({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await g("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),P(),x("Password updated")}catch(a){x(a.message)}}}})}async function On(){const e=await g("/api/template-settings");let t="invoice";function a(){const s=e[t]||{},n=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];A({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([l,r])=>`<option value="${l}" ${t===l?"selected":""}>${r}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${n.map(([l,r])=>`<option value="${l}" ${(s.template_key||"classic")===l?"selected":""}>${d(r)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${d(s.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${d(s.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${s.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${s.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${s.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${s.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${s.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${d(s.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=r=>{t=r.target.value,a()};const l=document.getElementById("tplForm");l.onsubmit=async r=>{r.preventDefault();const c={doc_type:t,template_key:l.template_key.value,accent_color:l.accent_color.value,header_label:l.header_label.value,footer_note:l.footer_note.value,show_logo:l.show_logo.checked,show_hsn:l.show_hsn.checked,show_gst_breakup:l.show_gst_breakup.checked,show_bank_details:l.show_bank_details.checked,show_signature:l.show_signature.checked,show_terms:!0};await g("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),P(),x("Template saved & synced")}}})}a()}async function Rn(e){const t=await g("/api/prefix-settings");A({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([s,n,l])=>`<div class="field"><label>${d(n)}</label><input class="input" name="${s}" value="${d(t[s]??l)}" placeholder="${l}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const s=document.getElementById("pfxForm");s.onsubmit=async n=>{n.preventDefault(),await g("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(s).entries()))}),P(),x("Prefix settings synced"),await e.reloadBoot()}}})}async function Fn(){const e=await g("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");A({title:"Financial Year & Sequence Reset",html:`
      <form id="seqResetForm">
        <p class="text-xs muted" style="margin:0 0 12px">Pick the financial year whose sequence number new documents should follow.</p>
        <div class="field"><label>Active Financial Year</label>
          <select class="select" name="financial_year">
            <option value="2025-2026" ${t.startsWith("2025")?"selected":""}>FY 2025-26 (1 Apr 2025 - 31 Mar 2026)</option>
            <option value="2026-2027" ${t.startsWith("2026")?"selected":""}>FY 2026-27 (1 Apr 2026 - 31 Mar 2027)</option>
            <option value="2027-2028" ${t.startsWith("2027")?"selected":""}>FY 2027-28 (1 Apr 2027 - 31 Mar 2028)</option>
          </select>
        </div>
        <div class="list-row" style="margin-bottom:12px"><span>Reset document counters to 1</span><label class="switch"><input type="checkbox" name="reset_counters"><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Financial Year</button>
      </form>`,onOpen:()=>{const a=document.getElementById("seqResetForm");a.onsubmit=async s=>{s.preventDefault(),await g("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:a.financial_year.value,reset_counters:a.reset_counters.checked})}),P(),x("Sequence reset setting saved")}}})}async function Ln(e){const t=await g("/api/format-settings");A({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(a=>`<option ${t.currency_format===a?"selected":""}>${a}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(a=>`<option ${t.date_format===a?"selected":""}>${a}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("fmtForm");a.onsubmit=async s=>{s.preventDefault(),await g("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:a.currency_format.value,comma_format:a.comma_format.value,date_format:a.date_format.value,show_bank:a.show_bank.checked?1:0,show_signature:a.show_signature.checked?1:0})}),P(),x("Print format saved"),await e.reloadBoot()}}})}function Mn(e){var a;const t=((a=e.boot)==null?void 0:a.business)||{};A({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${d(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${d(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const s=document.getElementById("bankSetForm");s.onsubmit=async n=>{n.preventDefault(),await g("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(s).entries())})}),P(),x("Bank details synced"),await e.reloadBoot()}}})}async function zn(){const e=await g("/api/auto-payment-reminder");A({title:"Auto Payment Reminders & Notifications",html:`
      <form id="remForm">
        <div class="list-row">
          <div><div class="fw-700">Enable Auto Payment Reminders</div><div class="text-xs muted">Remind buyers about pending invoices around due date</div></div>
          <label class="switch"><input type="checkbox" name="enabled" ${Number(e.enabled)?"checked":""}><span class="slider"></span></label>
        </div>
        <div class="row-2" style="margin-top:12px">
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="before_due_days" value="${d(e.before_due_days??3)}"></div>
          <div class="field"><label>Follow-up Overdue (Days)</label><input class="input" type="number" name="after_due_days" value="${d(e.after_due_days??7)}"></div>
        </div>
        <div class="list-row"><span>Remind on WhatsApp</span><label class="switch"><input type="checkbox" name="send_whatsapp" ${Number(e.send_whatsapp??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Email</span><label class="switch"><input type="checkbox" name="send_email" ${Number(e.send_email??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Due Date</span><label class="switch"><input type="checkbox" name="on_due_date" ${Number(e.on_due_date??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:10px"><label>Message Template</label><textarea class="textarea" name="message_template">${d(e.message_template||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async a=>{a.preventDefault(),await g("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),P(),x("Reminder settings saved")}}})}async function jn(e,t){const s=(await g("/api/document-settings"))[e]||{};A({title:`${t} Settings`,html:`
      <form id="singleDocSetForm">
        ${e==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${s.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${s.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${s.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${s.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${s.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${s.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${d(t)} Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("singleDocSetForm");n.onsubmit=async l=>{l.preventDefault();const r={...s,cash_discount:n.cash_discount.checked,additional_charges:n.additional_charges.checked,round_off:n.round_off.checked,show_signature:n.show_signature.checked};n.receive_payment&&(r.receive_payment=n.receive_payment.checked),n.party_balance&&(r.party_balance=n.party_balance.checked),await g("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:r})}),P(),x(`${t} settings synced`)}}})}function Un(e){let t="customers";function a(){var l,r,c;const n=(t==="customers"?((l=e.boot)==null?void 0:l.customers)||[]:t==="suppliers"?((r=e.boot)==null?void 0:r.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(m=>`<option value="${m.id}">${d(m.name)}</option>`).join("");A({title:"Merge Duplicate Records",html:`
        <div class="filter-chips" style="margin-bottom:12px">
          <button type="button" class="filter-chip ${t==="customers"?"active":""}" data-mt="customers">Buyers</button>
          <button type="button" class="filter-chip ${t==="suppliers"?"active":""}" data-mt="suppliers">Sellers</button>
          <button type="button" class="filter-chip ${t==="products"?"active":""}" data-mt="products">Products</button>
        </div>
        <form id="mergeForm">
          <div class="field"><label>Duplicate Record (Will be Merged &amp; Removed)</label><select class="select" name="source_id" required>${n}</select></div>
          <div class="field"><label>Primary Record (Keep &amp; Transfer Transactions)</label><select class="select" name="target_id" required>${n}</select></div>
          <p class="text-xs muted">All existing invoices/purchases linked to the duplicate record will be reassigned cleanly to the primary record.</p>
          <button type="submit" class="btn btn-danger" style="width:100%">Confirm &amp; Merge</button>
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(o=>{o.onclick=()=>{t=o.dataset.mt,a()}});const m=document.getElementById("mergeForm");m.onsubmit=async o=>{o.preventDefault();const b=Number(m.source_id.value),i=Number(m.target_id.value);if(!b||!i||b===i)return x("Select two different records to merge");await kt({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await g(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:i,duplicate_id:b,primary_id:i})}),P(),x("Records merged & synced"),await e.reloadBoot())}}})}a()}const Hn=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],Gn=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function ue(e){A({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ot(H.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${lt.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ot(H.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ot(H.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${lt.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>rt(lt.phoneHref),document.getElementById("supWaBtn").onclick=()=>rt(lt.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>rt(`${lt.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{P(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{P(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{P(),e.navigate("help-center")}}})}function Wn(e,t){e.innerHTML=`
    <div class="sub-header">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="helpBackBtn">←</button>
        <h1>Help Center &amp; Support</h1>
      </div>
      <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="helpCallExpertBtn">Expert</button>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Official Support Channels</h2>
        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${lt.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${Gn.map(([a,s])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${d(a)}</div>
            <div class="text-xs muted" style="line-height:1.5">${d(s)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${Hn.map(([a,s])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${d(a)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${d(s)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>ue(t),document.getElementById("hcPhone").onclick=()=>rt(lt.phoneHref),document.getElementById("hcEmail").onclick=()=>rt(lt.mailtoHref),document.getElementById("hcWa").onclick=()=>rt(lt.whatsappUrl)}const Jt={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Be(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const a=String(e||"").replace(/\s*\(New\)$/i,"").trim();return Jt[a]||Jt[Object.keys(Jt).find(s=>s.toLowerCase()===a.toLowerCase())]||"-"}function Qn(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const a=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],s=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],n=i=>i<20?a[i]:`${s[Math.floor(i/10)]}${i%10?" "+a[i%10]:""}`,l=i=>{const u=Math.floor(i/100),v=i%100;return`${u?a[u]+" Hundred":""}${u&&v?" ":""}${v?n(v):""}`.trim()};let r=[];const c=Math.floor(t/1e7),m=Math.floor(t%1e7/1e5),o=Math.floor(t%1e5/1e3),b=t%1e3;return c&&r.push(`${n(c)} Crore`),m&&r.push(`${n(m)} Lakh`),o&&r.push(`${n(o)} Thousand`),b&&r.push(l(b)),`${r.join(" ")} Rupees Only`}function Yt(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function Vn(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const a=String(e),s=a.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),n=a.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),l=a.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),r=a.match(/Branch[:\s-]*([^\n,|]+)/i),c=a.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:s?s[1].trim():a.trim(),ifsc:n?n[1].trim():"-",bank:l?l[1].trim():"-",branch:r?r[1].trim():"-"}}function X(e,t={},a="Tax Invoice"){const s=Lt(t.logo_url),n=Lt(e.signature_url||""),l=e.items||[],r=Number(e.igst_total||0)>0,c=l.reduce((S,y)=>S+Number(y.quantity||0),0),m=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),o=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},b=Vn(o.bank||t.bank_details,t.name),i=t.state||"",u=e.place_of_supply||e.customer_state||i,v=Be(i,t.gstin),B=Be(u,e.customer_gstin),p=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,w=String(p).split(/\r?\n/).filter(Boolean).map(S=>`<div>${d(S)}</div>`).join(""),h=Math.max(0,6-l.length),q=l.map((S,y)=>{const k=Number(S.quantity||0),f=Number(S.rate||0),$=Number(S.gst_rate||0),E=Number(S.taxable_amount??k*f),D=Number(S.cgst??(r?0:E*$/200)),L=Number(S.sgst??(r?0:E*$/200)),M=Number(S.igst??(r?E*$/100:0)),z=Number(S.total??E+D+L+M);return`
      <tr>
        <td class="c">${y+1}</td>
        <td><strong>${d(S.product_name||S.description||"Item")}</strong>${S.description&&S.product_name?`<br><span class="muted">${d(S.description)}</span>`:""}</td>
        <td class="c">${d(S.hsn_sac||"-")}</td>
        <td class="r">${Yt(k)}</td>
        <td class="c">${d(S.unit||"PCS")}</td>
        <td class="r">${Yt(f)}</td>
        <td class="r">${_(E)}</td>
        ${r?`
          <td class="r">${$.toFixed(2)}%</td>
          <td class="r">${_(M)}</td>
        `:`
          <td class="r">${($/2).toFixed(2)}%</td>
          <td class="r">${_(D)}</td>
          <td class="r">${($/2).toFixed(2)}%</td>
          <td class="r">${_(L)}</td>
        `}
        <td class="r"><strong>${_(z)}</strong></td>
      </tr>`}).join("")+Array.from({length:h}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${r?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join("");return`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${d(a)} - ${d(e.number||"")}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
  .sheet { border: 1.5px solid #1e293b; width: 100%; }
  .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: 1.5px solid #1e293b; gap: 12px; }
  .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
  .biz-center { flex: 1; text-align: center; }
  .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
  .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid #1e293b; background: #dbeafe; }
  .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
  .copy-box { width: 170px; border-left: 1px solid #1e293b; background: #eff6ff; font-size: 9.5px; }
  .copy-row { display: flex; align-items: center; border-bottom: 1px solid #94a3b8; }
  .copy-row:last-child { border-bottom: none; }
  .copy-chk { width: 22px; text-align: center; font-weight: 700; border-right: 1px solid #94a3b8; padding: 2px 0; }
  .copy-lbl { padding: 2px 6px; }
  .grid-2 { display: table; width: 100%; border-collapse: collapse; border-bottom: 1.5px solid #1e293b; }
  .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 6px 8px; }
  .col-2 + .col-2 { border-left: 1.5px solid #1e293b; }
  .kv-row { display: flex; margin-bottom: 2px; }
  .kv-k { width: 112px; color: #1e293b; }
  .kv-v { flex: 1; font-weight: 600; }
  .subhead { background: #dbeafe; font-weight: 800; text-align: center; padding: 4px 6px; border-bottom: 1px solid #1e293b; font-size: 11px; }
  table.items { width: 100%; border-collapse: collapse; }
  table.items th { background: #dbeafe; border: 1px solid #1e293b; padding: 4px 5px; font-size: 10px; text-align: center; }
  table.items td { border-left: 1px solid #1e293b; border-right: 1px solid #1e293b; padding: 4px 5px; vertical-align: top; }
  table.items tr.blank-row td { height: 18px; }
  table.items tfoot td { border-top: 1.5px solid #1e293b; border-bottom: 1.5px solid #1e293b; background: #dbeafe; font-weight: 800; padding: 5px; }
  .c { text-align: center; }
  .r { text-align: right; }
  .muted { color: #475569; font-size: 10px; }
  .bottom-grid { display: table; width: 100%; border-collapse: collapse; }
  .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: 1.5px solid #1e293b; }
  .b-right { display: table-cell; width: 42%; vertical-align: top; }
  .b-block { padding: 6px 8px; border-bottom: 1px solid #1e293b; }
  .b-block:last-child { border-bottom: none; }
  .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
  .tot-line.hi { background: #dbeafe; font-weight: 800; font-size: 12px; border-top: 1px solid #1e293b; border-bottom: 1.5px solid #1e293b; }
  .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="top-banner">
      ${s?`<div class="logo-wrap"><img src="${d(s)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${d(t.name||"Nest Books Business")}</div>
        <div><strong>${d(t.address||"")}</strong></div>
        <div><strong>${d(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${d(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${d(t.gstin)}</strong></div>`:""}
      </div>
    </div>

    <div class="title-strip">
      <div class="title-main">${d(a.toUpperCase())}</div>
      <div class="copy-box">
        <div class="copy-row"><div class="copy-chk">✓</div><div class="copy-lbl">Original for Recipient</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Duplicate for Transporter</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Triplicate for Supplier</div></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${d(o.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${a==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${d(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${a==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${F(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${d(i||"-")} &nbsp; State Code : ${d(v)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${a==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${a==="Quotation"?F(e.valid_until):d(o.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${d(o.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${F(o.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${d(u||"-")}</span></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${a==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${d(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${d(e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${d(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${d(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${d(u||"-")} &nbsp; State Code : ${d(B)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${d(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${d(e.shipping_address||e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${d(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${d(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${d(u||"-")} &nbsp; State Code : ${d(B)}</span></div>
        </div>
      </div>
    </div>

    <table class="items">
      <thead>
        <tr>
          <th rowspan="2">Sr.<br>No.</th>
          <th rowspan="2" style="width:28%">Name of product</th>
          <th rowspan="2">HSN/SAC</th>
          <th rowspan="2">QTY</th>
          <th rowspan="2">Unit</th>
          <th rowspan="2">Rate</th>
          <th rowspan="2">Taxable<br>Value</th>
          ${r?'<th colspan="2">IGST</th>':'<th colspan="2">CGST</th><th colspan="2">SGST</th>'}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${r?"<th>Rate</th><th>Amount</th>":"<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"}
        </tr>
      </thead>
      <tbody>${q}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Yt(c)}</td>
          <td colspan="2"></td>
          <td class="r">${_(e.taxable_total)}</td>
          ${r?`
            <td></td><td class="r">${_(e.igst_total)}</td>
          `:`
            <td></td><td class="r">${_(e.cgst_total)}</td>
            <td></td><td class="r">${_(e.sgst_total)}</td>
          `}
          <td class="r">${_(e.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${d(Qn(e.grand_total))}</div>
        </div>
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${d(b.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${d(b.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${d(b.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${d(b.bank)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Branch Name</span><span class="kv-v">: ${d(b.branch)}</span></div>
        </div>
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${w}
          ${e.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${d(e.notes)}</div>`:""}
        </div>
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${_(e.taxable_total)}</span></div>
        ${r?`
          <div class="tot-line"><span>Add : IGST</span><span>${_(e.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${_(e.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${_(e.sgst_total)}</span></div>
        `}
        ${Number(e.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${_(e.cash_discount)}</span></div>`:""}
        ${Number(e.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${_(e.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${_(m)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${_(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${_(e.grand_total)}</span></div>
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${d(t.name||"Nest Books")}</strong></div>
          <div>${n?`<img src="${d(n)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`}const Gt=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function ke(e,t,a="all"){const s=`invoices:${a}`,n=t.getScreenState?t.getScreenState(s,{activeChip:"All",dateRange:"all",searchQ:""}):{};let l=n.activeChip||"All",r=n.dateRange||"all",c=n.searchQ||"",m=25;const o=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,s,{activeChip:l,dateRange:r,searchQ:c})};async function b(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${a==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${G(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const B=await g(a==="retail"?"/api/invoices?type=Retail":"/api/invoices");u(B)}catch(v){x(v.message)}}function i(v){const B=String(v||"").toLowerCase();return B==="paid"?"ref-badge-status paid":B==="partial"?"ref-badge-status partial":B==="draft"||B==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function u(v){const B=v.filter(h=>{if(l==="E-Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("e-invoice")&&!h.irn||l==="Export Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(l)&&String(h.status)!==l||!At(h.invoice_date,r))return!1;if(c.trim()){const q=c.toLowerCase();return String(h.number||"").toLowerCase().includes(q)||String(h.customer_name||"").toLowerCase().includes(q)}return!0}),p=B.slice(0,m);if(a==="retail"&&!v.length){e.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left">
            <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
            <h1>Retail Invoices</h1>
          </div>
          <button type="button" style="color:#111827;font-size:15px;font-weight:500" id="invListCreateBtn">Create New</button>
        </div>
        <div class="ret-empty-state" id="retEmptyTapArea">
          <div><strong id="retTapHereBtn" style="color:#111827;cursor:pointer">Tap here</strong> to create your<br>first Retail Invoice<br>or<br>Use <strong style="color:#111827">Create New</strong> button in<br>the top</div>
        </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:"Retail"}),document.getElementById("retTapHereBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:"Retail"}),document.getElementById("retEmptyTapArea").onclick=()=>t.navigate("invoice-create",{invoiceType:"Retail"});return}e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${a==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:14px;font-weight:700" id="invListCreateBtn">${a==="retail"?"Create New":"📝 Create New"}</button>
      </div>

      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span style="color:#94a3b8;font-size:16px">🔍</span>
            <input id="invSearchInput" value="${d(c)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(h=>`<button type="button" class="ref-chip ${l===h?"active":""}" data-ichip="${h}">${h}</button>`).join("")}
        </div>

        ${p.length?p.map(h=>{const q=Math.max(0,Number(h.grand_total)-Number(h.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${h.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${d(h.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(h.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${d(h.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${F(h.invoice_date)}</div>
              </div>
              <span class="${i(h.status)}">${d(h.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${h.id}" data-cid="${h.customer_id}" data-bal="${q}">
                <span>🧾</span>
                <span>${q<=0&&h.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${h.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${B.length>p.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${B.length-p.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:a==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=h=>{c=h.target.value,o(),u(v)},document.querySelectorAll("[data-ichip]").forEach(h=>{h.onclick=()=>{l=h.dataset.ichip,o(),u(v)}});const w=document.getElementById("loadMoreInvBtn");w&&(w.onclick=()=>{m+=25,u(v)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{A({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Gt.map(h=>`<button type="button" class="filter-chip ${r===h.id?"active":""}" data-fdr="${h.id}">${h.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(h=>`<button type="button" class="filter-chip ${l===h?"active":""}" data-fst="${h}">${h}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(h=>{h.onclick=()=>{r=h.dataset.fdr,o(),P(),u(v)}}),document.querySelectorAll("[data-fst]").forEach(h=>{h.onclick=()=>{l=h.dataset.fst,o(),P(),u(v)}})}})},document.querySelectorAll(".ref-inv-card").forEach(h=>{h.onclick=q=>{q.target.closest(".inv-card-pay")||q.target.closest(".inv-card-more")||jt(Number(h.dataset.id),t,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(h=>{h.onclick=q=>{q.stopPropagation();const S=Number(h.dataset.bal||0);if(S<=0){jt(Number(h.dataset.id),t,{onDone:b});return}dt("customer",{party_id:Number(h.dataset.cid),document_id:Number(h.dataset.id),amount:S},b,t)}}),document.querySelectorAll(".inv-card-more").forEach(h=>{h.onclick=q=>{q.stopPropagation(),Jn(Number(h.dataset.id),b,t)}})}b()}async function jt(e,t,{onDone:a}={}){var B;const s=document.getElementById("nbDraftOverlay");s&&s.remove();const n=await g(`/api/invoices/${e}`),l=((B=t.boot)==null?void 0:B.business)||{},r=n.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",c=X(n,l,r);Math.max(0,Number(n.grand_total)-Number(n.paid_amount||0));const m=document.createElement("div");m.id="nbDraftOverlay",m.className="ref-overlay-page",m.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${d(n.number)} (${d(n.status||"Draft")})</h1>
      </div>
      <button type="button" class="btn btn-sm btn-dark" id="draftEditTopBtn">Edit</button>
    </div>
    <div class="ref-overlay-body" style="background:#e2e8f0;padding:10px">
      <iframe id="draftPdfFrame" title="Invoice PDF Preview" style="width:100%;height:calc(100vh - 210px);border:1px solid #cbd5e1;border-radius:10px;background:#fff"></iframe>
    </div>
    <div class="ref-sticky-footer">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="draftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="draftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="draftSharePdfBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="draftDoneBtn">Done</button>
      </div>
    </div>`,document.body.appendChild(m);const o=document.getElementById("draftPdfFrame");o.srcdoc=c;const b=()=>{m.remove(),a&&a()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{m.remove(),t.navigate("invoice-create",{editId:n.id})},document.getElementById("draftPrintBtn").onclick=()=>ut(c,n.number);const i=n.invoice_type==="Retail"?"retail_invoice":"invoice",u=St(i,n.number,n.customer_name||l.name),v=It(n.customer_name||l.name,l.name);document.getElementById("draftSharePdfBtn").onclick=()=>et({html:c,filename:u,title:`${r} ${n.number}`,text:v,phone:n.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>et({html:c,filename:u,title:`${r} ${n.number}`,text:v,phone:n.customer_phone||"",preferWhatsApp:!0})}async function Jn(e,t,a){var m;const s=await g(`/api/invoices/${e}`),n=((m=a.boot)==null?void 0:m.business)||{},l=Math.max(0,Number(s.grand_total)-Number(s.paid_amount||0)),r=s.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",c=s.payments||[];A({title:`${s.number} (${s.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${d(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${F(s.invoice_date)} · Due: ${F(s.due_date)} · ${d(s.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${_(s.grand_total)}</strong> · Paid: <strong>${_(s.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${_(l)}</strong></div>
      </div>

      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.slice(0,5).map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${d(o.product_name||o.description||"Item")} × ${o.quantity} ${d(o.unit||"")}</span>
              <strong>${_(o.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${F(o.payment_date)} · ${d(o.payment_mode||o.mode||"UPI")}</span>
              <strong style="color:#15803d">${_(o.amount)}</strong>
            </div>`).join("")}
        </div>`:""}

      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="actInvPrint">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="actInvEdit">Edit Invoice</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="actInvWa">WhatsApp Share</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvEmail">Email Share</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="actInvPay" ${l<=0?"disabled":""}>${l<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvDup">Duplicate</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="actInvShareFile">Share File</button>
        <button type="button" class="btn btn-danger btn-sm" id="actInvDel">Delete</button>
      </div>
      ${s.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const o=X(s,n,r),b=s.invoice_type==="Retail"?"retail_invoice":"invoice",i=St(b,s.number,s.customer_name||n.name),u=It(s.customer_name||n.name,n.name);document.getElementById("actInvPrint").onclick=()=>ut(o,s.number),document.getElementById("actInvShareFile").onclick=()=>et({html:o,filename:i,title:`${r} ${s.number}`,text:u,phone:s.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{P(),a.navigate("invoice-create",{editId:s.id})},document.getElementById("actInvWa").onclick=()=>et({html:o,filename:i,title:`${r} ${s.number}`,text:u,phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{Ce({to:s.customer_email||"",subject:`${r} ${s.number} - ${n.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find ${r} ${s.number} (${F(s.invoice_date)}).
Grand Total: ${_(s.grand_total)}
Balance Due: ${_(l)}

Regards,
${n.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{P(),dt("customer",{party_id:s.customer_id,document_id:s.id,amount:l||s.grand_total},t,a)},document.getElementById("actInvDup").onclick=async()=>{const B=await g(`/api/invoices/${s.id}/duplicate`,{method:"POST",body:"{}"});P(),x(`Duplicated as ${B.number}`),t()};const v=document.getElementById("actInvCancel");v&&(v.onclick=async()=>{await kt({title:"Cancel Invoice",message:`Mark ${s.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await g(`/api/invoices/${s.id}/cancel`,{method:"POST",body:"{}"}),P(),x("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await kt({title:"Delete Invoice",message:`Move ${s.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await g(`/api/invoices/${s.id}`,{method:"DELETE"}),P(),x("Invoice moved to Restore Deleted Docs"),await a.reloadBoot(),t())}}})}async function Yn(e,t){const a=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let s=a.qSearch||"",n=a.qStatus||"All",l=a.dateRange||"all",r=!!a.showFilters;const c=()=>{var i;return(i=t.setScreenState)==null?void 0:i.call(t,"quotations",{qSearch:s,qStatus:n,dateRange:l,showFilters:r})};async function m(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${G(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const i=await g("/api/quotations");b(i)}function o(i,u){const v=String(i||"Pending");return u==="All"?!0:u==="Pending"?v==="Pending"||v==="Draft"||v==="Sent":u==="Accepted"?v==="Accepted"||v==="Converted":u==="Cancelled"?v==="Cancelled"||v==="Rejected":v===u}function b(i){const u=i.filter(w=>!(!o(w.status,n)||!At(w.quotation_date,l)||s&&!String((w.number||"")+(w.customer_name||"")).toLowerCase().includes(s.toLowerCase()))),v=!i.length&&!s&&n==="All"&&l==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${d(s)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${r?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Gt.map(w=>`<button type="button" class="filter-chip ${l===w.id?"active":""}" data-qdr="${w.id}">${w.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(w=>`<button type="button" class="ref-chip ${n===w?"active":""}" data-qst="${w}">${w}</button>`).join("")}
        </div>

        ${v?`
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:34px 16px 24px;text-align:center">
            <svg width="132" height="120" viewBox="0 0 140 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="70" cy="60" r="46" fill="#EFE4D2"/>
              <rect x="28" y="88" width="76" height="14" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
              <path d="M52 72H59V88H52V72Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
              <path d="M59 75C62 75 62 82 59 82" stroke="#94A3B8" stroke-width="1.2"/>
              <path d="M55 68C54 62 58 60 56 54" stroke="#CBD5E1" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M78 30L94 30L91 52H81L78 30Z" fill="#FFFFFF"/>
              <path d="M80 52L76 72L84 72L87 52Z" fill="#1E40AF"/>
              <path d="M87 52L90 72L96 72L92 52Z" fill="#1D4ED8"/>
              <circle cx="86" cy="23" r="6" fill="#FDBA74"/>
              <path d="M62 86L95 26L101 29L68 89L60 92L62 86Z" fill="#F5B82E" stroke="#B45309" stroke-width="1.2"/>
            </svg>
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px">Create your first Quotation</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="qEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>Create Quotation</span>
            </button>
          </div>
        `:u.length?u.map(w=>`
          <div class="ref-inv-card q-card" data-id="${w.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${d(w.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${d(w.number)} · ${F(w.quotation_date)}${w.valid_until?` · Valid till ${F(w.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${_(w.grand_total)}</div>
                <span class="${vt(w.status)}" style="margin-top:4px;display:inline-block">${d(w.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const B=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=B;const p=document.getElementById("qEmptyCreateBtn");p&&(p.onclick=B),document.getElementById("qToggleFilterBtn").onclick=()=>{r=!r,c(),b(i)},document.getElementById("qSearchInp").oninput=w=>{s=w.target.value,c(),b(i)},document.querySelectorAll("[data-qdr]").forEach(w=>{w.onclick=()=>{l=w.dataset.qdr,c(),b(i)}}),document.querySelectorAll("[data-qst]").forEach(w=>{w.onclick=()=>{n=w.dataset.qst,c(),b(i)}}),document.querySelectorAll(".q-card").forEach(w=>{w.onclick=()=>Zn(Number(w.dataset.id),m,t)})}m()}async function Kn(e,t,a={}){var u;const{onDone:s}=a,n=await g(`/api/quotations/${e}`),l=((u=t.boot)==null?void 0:u.business)||{},r=X(n,l,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${d(n.number)}</h2>
      </div>
      <button type="button" id="qDraftEditTopBtn" style="font-size:14px;font-weight:600;color:#111827">Edit</button>
    </div>
    <div style="flex:1;overflow:auto;background:#e5e7eb;padding:10px">
      <iframe id="qDraftPdfFrame" style="width:100%;height:76vh;border:0;background:#fff;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,0.08)"></iframe>
    </div>
    <div class="ref-sticky-footer">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="qDraftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qDraftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="qDraftSharePdfBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="qDraftDoneBtn">Done</button>
      </div>
    </div>`,document.body.appendChild(c);const m=document.getElementById("qDraftPdfFrame");m.srcdoc=r;const o=()=>{c.remove(),s&&s()};document.getElementById("qDraftCloseBtn").onclick=o,document.getElementById("qDraftDoneBtn").onclick=o,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:n.id})},document.getElementById("qDraftPrintBtn").onclick=()=>ut(r,n.number);const b=St("quotation",n.number,n.customer_name||l.name),i=It(n.customer_name||l.name,l.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>et({html:r,filename:b,title:`Quotation ${n.number}`,text:i,phone:n.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>et({html:r,filename:b,title:`Quotation ${n.number}`,text:i,phone:n.customer_phone||"",preferWhatsApp:!0})}async function Zn(e,t,a){var l;const s=await g(`/api/quotations/${e}`),n=((l=a.boot)==null?void 0:l.business)||{};A({title:`Quotation ${s.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${d(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${F(s.quotation_date)} · Valid: ${F(s.valid_until)} · Total: <strong>${_(s.grand_total)}</strong></div>
      </div>
      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.map(r=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${d(r.product_name||"Item")} × ${r.quantity}</span><strong>${_(r.total)}</strong></div>`).join("")}
        </div>`:""}
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="qPrintBtn">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qConvertBtn">${s.converted_invoice_id?"Converted":"Convert to Invoice"}</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="qWaBtn">WhatsApp</button>
        <button type="button" class="btn btn-outline btn-sm" id="qMailBtn">Email</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="qEditBtn">Edit</button>
        <button type="button" class="btn btn-danger btn-sm" id="qDelBtn">Delete</button>
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>ut(X(s,n,"Quotation"),s.number);const r=document.getElementById("qConvertBtn");s.converted_invoice_id&&(r.disabled=!0),r.onclick=async()=>{const c=await g(`/api/quotations/${s.id}/convert`,{method:"POST",body:"{}"});P(),x(`Converted to Invoice ${c.number}`),await a.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>et({html:X(s,n,"Quotation"),filename:St("quotation",s.number,s.customer_name||n.name),title:`Quotation ${s.number}`,text:It(s.customer_name||n.name,n.name),phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{Ce({subject:`Quotation ${s.number} - ${n.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find Quotation ${s.number} for ${_(s.grand_total)}.

Regards,
${n.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{P(),a.navigate("quotation-create",{editId:s.id})},document.getElementById("qDelBtn").onclick=async()=>{await kt({title:"Delete Quotation",message:`Archive ${s.number}?`,confirmLabel:"Delete",danger:!0})&&(await g(`/api/quotations/${s.id}`,{method:"DELETE"}),P(),x("Quotation moved to Restore Deleted Docs"),t())}}})}async function Xn(e,t,{moduleKey:a,title:s}){let n="",l="all";async function r(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${d(s)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const o=await g(`/api/module-records?module=${encodeURIComponent(a)}`);c(o)}function c(o){const b=o.filter(i=>!(!At(i.record_date,l)||n&&!String((i.title||"")+(i.party_name||"")+(i.doc_number||"")).toLowerCase().includes(n.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${d(s)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${d(n)}" placeholder="Search ${d(s)}...">
        <div class="filter-chips">
          ${Gt.map(i=>`<button type="button" class="filter-chip ${l===i.id?"active":""}" data-mdr="${i.id}">${i.label}</button>`).join("")}
        </div>
        ${b.length?b.map(i=>{var u;return`
          <div class="doc-card mod-rec-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(i.title||i.doc_number||s)}</div><div class="text-xs muted">${d(i.party_name||((u=i.data)==null?void 0:u.party)||"-")} · ${F(i.record_date)}${i.doc_number?` · ${d(i.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${_(i.amount)}</div><span class="${vt(i.status)}">${d(i.status)}</span></div>
            </div>
            ${i.notes?`<div class="text-xs muted">${d(i.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${d(s)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=i=>{n=i.target.value,c(o)},document.querySelectorAll("[data-mdr]").forEach(i=>{i.onclick=()=>{l=i.dataset.mdr,c(o)}}),document.getElementById("modAddBtn").onclick=()=>m(null),document.querySelectorAll(".mod-rec-card").forEach(i=>{i.onclick=()=>{const u=o.find(v=>String(v.id)===i.dataset.id);u&&m(u)}})}async function m(o){var p,w;const b=((p=t.boot)==null?void 0:p.business)||{},i=typeof(o==null?void 0:o.data)=="string"?(()=>{try{return JSON.parse(o.data)}catch{return{}}})():(o==null?void 0:o.data)||{};let u=[];try{u=await g("/api/invoices")}catch{}const v=((w=t.boot)==null?void 0:w.customers)||[],B=()=>a==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${d(i.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${d(i.ack_no||"")}"></div></div>`:a==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${d(i.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${d(i.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${d(i.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${d(i.distance_km||"")}"></div></div>`:a==="debit-notes"||a==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${d(i.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${d(i.reason||"Sales/Purchase Return")}"></div></div>`:a==="delivery-challans"||a==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${d(i.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${d(i.purpose||(a==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:a==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${d(i.valid_until||ht(j(),15))}"></div>`:"";A({title:o?`Edit ${s}`:`New ${s}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${d((o==null?void 0:o.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${d((o==null?void 0:o.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${d((o==null?void 0:o.record_date)||j())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${d((o==null?void 0:o.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((o==null?void 0:o.amount)||0)}"></div>
          </div>
          ${B()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(h=>`<option ${((o==null?void 0:o.status)||"Active")===h?"selected":""}>${h}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${d((o==null?void 0:o.notes)||"")}</textarea></div>
          ${o?`
            <div class="row-2" style="margin-bottom:8px">
              <button type="button" class="btn btn-outline btn-sm" id="modPrintBtn">Preview / PDF</button>
              <button type="button" class="btn btn-outline btn-sm" id="modWaBtn">WhatsApp</button>
            </div>
            ${a==="proforma-invoices"?'<button type="button" class="btn btn-dark btn-sm" style="width:100%;margin-bottom:8px" id="modConvertProformaBtn">Convert to Tax Invoice</button>':""}
          `:""}
          <div class="row-2">
            ${o?'<button type="button" class="btn btn-danger" id="modDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="modCancelBtn">Cancel</button>'}
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>`,onOpen:()=>{const h=document.getElementById("modCancelBtn");if(h&&(h.onclick=P),document.getElementById("modLinkCustBtn").onclick=()=>gt({title:"Pick Customer",items:v,labelFn:y=>y.name,subFn:y=>y.gstin||y.phone||y.state||"",onSelect:y=>{document.getElementById("modPartyInp").value=y.name}}),document.getElementById("modLinkInvBtn").onclick=()=>gt({title:"Link Existing Invoice",items:u,labelFn:y=>`${y.number} · ${y.customer_name||"Customer"}`,subFn:y=>`${F(y.invoice_date)} · ${_(y.grand_total)}`,onSelect:y=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${s} - ${y.number}`),document.getElementById("modPartyInp").value=y.customer_name||"",document.getElementById("modAmtInp").value=Number(y.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=y.number);const k=document.querySelector('#modRecForm input[name="linked_invoice"]');k&&(k.value=y.number)}}),o){document.getElementById("modPrintBtn").onclick=()=>{const k={number:o.doc_number||`${a.toUpperCase()}-${o.id}`,invoice_date:o.record_date,customer_name:o.party_name||"Party",taxable_total:o.amount,grand_total:o.amount,notes:o.notes,items:[{product_name:o.title||s,quantity:1,unit:"NOS",rate:o.amount,total:o.amount}]};ut(X(k,b,s),k.number)},document.getElementById("modWaBtn").onclick=()=>{Nt(`${s}: ${o.title||o.doc_number}
Party: ${o.party_name||"-"}
Date: ${F(o.record_date)}
Amount: ${_(o.amount)}
- ${b.name||"Nest Books"}`)};const y=document.getElementById("modConvertProformaBtn");y&&(y.onclick=async()=>{var E,D;const k=v.find(L=>(L.name||"").toLowerCase()===(o.party_name||"").toLowerCase())||v[0],f=(D=(E=t.boot)==null?void 0:E.products)==null?void 0:D[0];if(!k||!f)return x("Ensure at least 1 customer and 1 product exist");const $=await g("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:k.id,invoice_type:"Tax",invoice_date:j(),notes:`Converted from Proforma ${o.doc_number||o.title}`,items:[{product_id:f.id,quantity:1,rate:Number(o.amount||f.sale_price||0),gst_rate:Number(f.gst_rate??18)}]})});await g(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify({...o,status:"Completed"})}),P(),x(`Converted to Tax Invoice ${$.number}`),r()})}const q=document.getElementById("modRecForm");q.onsubmit=async y=>{y.preventDefault();const k=Object.fromEntries(new FormData(q).entries()),f=["title","doc_number","record_date","party_name","amount","status","notes"],$={};Object.entries(k).forEach(([D,L])=>{f.includes(D)||($[D]=L)});const E={module_key:a,title:k.title,doc_number:k.doc_number,record_date:k.record_date,party_name:k.party_name,amount:Number(k.amount||0),status:k.status,notes:k.notes,data:$};o?await g(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify(E)}):await g("/api/module-records",{method:"POST",body:JSON.stringify(E)}),P(),x(`${s} saved`),r()};const S=document.getElementById("modDelBtn");S&&(S.onclick=async()=>{await g(`/api/module-records/${o.id}`,{method:"DELETE"}),P(),x("Moved to Restore Deleted Docs"),r()})}})}r()}async function Se(e,t,a="customer",s="Payment Receipts"){let n="",l="all";async function r(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${d(s)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="pAddBtn">+ Record</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const m=await g(`/api/payments?party_type=${a}`);c(m)}function c(m){const o=m.filter(i=>!(!At(i.payment_date,l)||n&&!String((i.party_name||"")+(i.reference||"")+(i.payment_mode||i.mode||"")).toLowerCase().includes(n.toLowerCase()))),b=o.reduce((i,u)=>i+Number(u.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${d(s)} (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="pAddBtn">+ Record</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total ${d(s)}</span><strong style="font-size:17px;color:#f5c518">${_(b)}</strong></div>
        </section>
        <input class="input" id="paySearchInp" value="${d(n)}" placeholder="Search party, ref or payment mode...">
        <div class="filter-chips">
          ${Gt.map(i=>`<button type="button" class="filter-chip ${l===i.id?"active":""}" data-pdr="${i.id}">${i.label}</button>`).join("")}
        </div>
        ${o.length?o.map(i=>`
          <div class="doc-card pay-row-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(i.party_name||"-")}</div><div class="text-xs muted">${F(i.payment_date)} · ${d(i.payment_mode||i.mode||"Bank")} ${i.reference?`· ${d(i.reference)}`:""}</div></div>
              <strong style="color:${a==="customer"?"#16a34a":"#dc2626"}">${_(i.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back(),document.getElementById("pAddBtn").onclick=()=>dt(a,{},r,t),document.getElementById("paySearchInp").oninput=i=>{n=i.target.value,c(m)},document.querySelectorAll("[data-pdr]").forEach(i=>{i.onclick=()=>{l=i.dataset.pdr,c(m)}}),document.querySelectorAll(".pay-row-card").forEach(i=>{i.onclick=()=>{const u=o.find(B=>String(B.id)===i.dataset.id);if(!u)return;const v=u.payment_mode||u.mode||"Bank";A({title:`${a==="customer"?"Payment Receipt":"Payment Voucher"} #${u.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${d(u.party_name||"-")}</div>
              <div class="text-xs muted">${F(u.payment_date)} · Mode: ${d(v)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${_(u.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp Share</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>{var p;const B={number:`PAY-${u.id}`,invoice_date:u.payment_date,customer_name:u.party_name,taxable_total:u.amount,grand_total:u.amount,items:[{product_name:`${a==="customer"?"Receipt":"Payment"} (${v})${u.reference?` · ${u.reference}`:""}`,quantity:1,unit:"NOS",rate:u.amount,total:u.amount}]};ut(X(B,(p=t.boot)==null?void 0:p.business,s),B.number)},document.getElementById("pRecWaBtn").onclick=()=>{Nt(`${s}
Party: ${u.party_name}
Amount: ${_(u.amount)}
Mode: ${v}
Date: ${F(u.payment_date)}${u.reference?`
Ref: ${u.reference}`:""}`)}}})}})}r()}async function ta(e,t){async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const s=await g("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(n=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(n.customer_name)}</div><div class="text-xs muted">${d(n.number)} · ${F(n.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${_(n.grand_total)}</div><span class="${vt(n.status)}">${d(n.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${n.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${n.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${n.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>ea(a,t),e.querySelectorAll(".so-conv").forEach(n=>{n.onclick=async()=>{await g(`/api/sales-orders/${n.dataset.id}/convert`,{method:"POST",body:"{}"}),x("Converted to Invoice"),await t.reloadBoot(),a()}}),e.querySelectorAll(".so-del").forEach(n=>{n.onclick=async()=>{await g(`/api/sales-orders/${n.dataset.id}`,{method:"DELETE"}),x("Moved to trash"),a()}})}a()}function ea(e,t){var r,c,m;const a=((r=t.boot)==null?void 0:r.customers)||[],s=((c=t.boot)==null?void 0:c.products)||[],n={customer_id:((m=a[0])==null?void 0:m.id)||"",order_date:j(),due_date:ht(j(),10),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function l(){A({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${a.map(o=>`<option value="${o.id}" ${String(o.id)===String(n.customer_id)?"selected":""}>${d(o.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${n.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${n.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${n.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${n.items.map((o,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${d(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=o=>{n.customer_id=o.target.value},document.getElementById("soDate").onchange=o=>{n.order_date=o.target.value},document.getElementById("soDue").onchange=o=>{n.due_date=o.target.value},document.getElementById("soAddItemBtn").onclick=()=>gt({title:"Add Product",items:s,labelFn:o=>o.name,subFn:o=>`${_(o.sale_price||0)} · Stock ${Number(o.current_stock??0)}`,onSelect:o=>{n.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.sale_price||0),gst_rate:Number(o.gst_rate??18)}),l()}}),document.querySelectorAll(".so-rem").forEach(o=>{o.onclick=()=>{n.items.length>1&&(n.items.splice(Number(o.dataset.idx),1),l())}}),document.querySelectorAll(".so-qty").forEach(o=>{o.oninput=()=>{n.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".so-rate").forEach(o=>{o.oninput=()=>{n.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("soForm").onsubmit=async o=>{o.preventDefault(),await g("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(n.customer_id),order_date:n.order_date,due_date:n.due_date,items:n.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),P(),x("Sales Order saved"),e()}}})}l()}function na(e=""){const t=String(e||"").split(",").map(n=>n.trim()).filter(Boolean);let a="",s="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const n=t[t.length-1].match(/(\d{6})/);n&&(a=n[1])}return t.length>=2&&(s=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:s,pincode:a}}async function aa(e,t,a={}){var S;const s=((S=t.boot)==null?void 0:S.business)||{},n=a.editId||null,l=a.invoiceType||"Tax";let r=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,m=!0,o=null;const b={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:j(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let i={invoice_type:l,retail_prefix:"",customer_id:"",number:"",invoice_date:j(),due_date:l==="Retail"?j():ht(j(),15),place_of_supply:s.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:l==="Retail"?"This is an electronically generated document.":s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:"",payment_status:l==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:l==="Retail"?"Cash":"UPI",extra:b,items:[]};function u(y){var f,$,E;const k=(((f=t.boot)==null?void 0:f.customers)||[]).find(D=>String(D.id)===String(y));k&&(i.customer_gstin=k.gstin||"",i.billing_address=k.billing_address||"",i.shipping_address=k.shipping_address||k.billing_address||"",i.place_of_supply=k.state||((E=($=t.boot)==null?void 0:$.business)==null?void 0:E.state)||"Andhra Pradesh")}if(n)try{const y=await g(`/api/invoices/${n}`);i={...i,invoice_type:y.invoice_type||"Tax",customer_id:y.customer_id,number:y.number||"",invoice_date:y.invoice_date||j(),due_date:y.due_date||ht(j(),15),place_of_supply:y.place_of_supply||s.state||"Andhra Pradesh",billing_address:y.billing_address||y.customer_address||"",shipping_address:y.shipping_address||"",customer_gstin:y.customer_gstin||"",cash_discount:Number(y.cash_discount||0),additional_charges:Number(y.additional_charges||0),round_off_auto:Number(y.round_off||0)!==0,terms_conditions:y.terms_conditions||s.terms_conditions||i.terms_conditions,notes:y.notes||"",include_signature:y.include_signature!==0,attachment_url:y.attachment_url||"",payment_status:y.status||"Unpaid",items:(y.items||[]).map(k=>({product_id:k.product_id,name:k.product_name||"",hsn_sac:k.hsn_sac||"",quantity:Number(k.quantity||1),unit:k.unit||"PCS",rate:Number(k.rate||0),discount_rate:Number(k.discount_rate||0),gst_rate:Number(k.gst_rate||0)}))}}catch(y){x(y.message)}function v(){var at;const y=((at=t.boot)==null?void 0:at.business)||s,k=(i.place_of_supply||y.state)&&y.state&&i.place_of_supply!==y.state;let f=0,$=0,E=0,D=0,L=0,M=0;const z=i.items.map(pt=>{const Wt=Number(pt.quantity||0),wt=Number(pt.rate||0),W=Number(pt.discount_rate||0),Q=Number(pt.gst_rate||0),K=i.tax_inclusive&&Q>0?wt/(1+Q/100):wt,Z=Wt*K,tt=Z*(W/100),V=Math.max(0,Z-tt),it=V*(Q/100),yt=k?it:0,pe=k?0:it/2,me=k?0:it/2;return f+=Z,$+=tt,E+=V,D+=pe,L+=me,M+=yt,{...pt,effective_rate:Number(K.toFixed(4)),taxable_amount:V,cgst:pe,sgst:me,igst:yt,total:V+it}}),N=E+D+L+M-Number(i.cash_discount||0)+Number(i.additional_charges||0),I=i.round_off_auto?Math.round(N)-N:0,U=Math.max(0,N+I);return{interState:k,subtotal:f,discountTotal:$,taxable:E,cgst:D,sgst:L,igst:M,roundOff:I,grand:U,computedItems:z}}function B(y){const k=i.items[y];k&&A({title:`Edit ${k.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${k.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${Ht.map(f=>`<option ${f===k.unit?"selected":""}>${f}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${k.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${k.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${Ct.map(f=>`<option value="${f}" ${Number(k.gst_rate)===f?"selected":""}>${f}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${d(k.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=f=>{f.preventDefault();const $=Object.fromEntries(new FormData(f.target).entries());i.items[y]={...k,quantity:Number($.quantity||1),unit:$.unit,rate:Number($.rate||0),discount_rate:Number($.discount_rate||0),gst_rate:Number($.gst_rate||0),hsn_sac:$.hsn_sac},P(),p()}}})}function p(){var D,L;if(i.invoice_type==="Retail"){h();return}const y=((D=t.boot)==null?void 0:D.business)||{},k=((L=t.boot)==null?void 0:L.customers)||[],f=v(),$=k.find(M=>String(M.id)===String(i.customer_id)),E=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${n?"Edit Invoice":"Create Invoice"}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      <div class="ref-type-bar">
        <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
          <span>${d(E)}</span>
          <span style="font-size:13px">▾</span>
        </button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">Invoice No: <strong style="color:#31398c">${d(i.number||"Auto")}</strong></div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${F(i.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${d(y.name||"My Company")}</div>
              ${y.gstin?`<div class="text-xs muted">GSTIN: ${d(y.gstin)} · ${d(y.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${i.shipping_address?"✓ Dispatch Address":"+ Dispatch Address"}
            </button>
          </div>
        </div>

        <!-- Block 3: Buyer Details -->
        <div class="ref-block">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
            <span>👤</span><span>Buyer Details</span>
          </div>
          ${$?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${d($.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${$.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${d($.gstin)}</div>`:""}
              ${i.billing_address?`<div class="text-xs muted" style="margin-top:2px">${d(i.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${d(i.place_of_supply)}</div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">+ Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${i.items.length?`(${i.items.length})`:""}</span>
            </div>
            ${i.items.length?`<label class="text-xs muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="invTaxIncChk" ${i.tax_inclusive?"checked":""}> Tax Incl.</label>`:""}
          </div>

          ${f.computedItems.map((M,z)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${d(M.name)}</strong>
                <strong style="font-size:14px;color:#111827">${_(M.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${M.quantity} ${d(M.unit)} × ${_(M.rate)} · GST ${M.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${z}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${z}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${n?"":`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(i.record_payment_amount||0)>0?`✓ Received ${_(i.record_payment_amount)} (${d(i.record_payment_mode)})`:"+ Receive Payment"}
            </button>
          </div>
        `}

        <!-- Collapsible Optional Details (Images 3, 8, 9) -->
        <div class="ref-block" style="padding-top:10px;padding-bottom:10px">
          <button type="button" id="toggleOptionalBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${m?"▾":"▸"}</span>
          </button>

          ${m?`
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🚚</span><span style="font-size:15px">Transport Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${i.extra.vehicle_no||i.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${i.extra.additional_fields.map((M,z)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${d(M.label)}:</strong> ${d(M.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${z}" style="color:#dc2626">✕</button>
                </div>
              `).join("")}
              <button type="button" id="optAddFieldBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:600;font-size:13px;padding-left:6px">
                <span style="background:#31398c;color:#fff;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:14px">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📄</span><span style="font-size:15px">Other Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${i.cash_discount||i.additional_charges||i.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${y.bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${d(i.terms_conditions.split(`
`).slice(0,2).join(`
`))}</span>
                <span>▾</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>✍</span><span style="font-size:15px">Signature and Stamp</span></div>
              <button type="button" class="btn-pill-indigo" id="optSigBtn">${i.include_signature?"Enabled":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <!-- Sticky Bottom Amount & Save Bar -->
      <div class="ref-sticky-footer">
        <button type="button" id="totBreakupBtn" style="width:100%;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;font-size:15px;color:#111827">
          <span>Total Invoice Amount</span>
          <span style="color:#16a34a">↙</span>
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(f.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${n?"Update Invoice":"Save Invoice"}
        </button>
      </div>
    `,w()}function w(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{A({title:"Invoice Quick Settings",html:`
          <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" id="qsRoundChk" ${i.round_off_auto?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Tax-Inclusive Pricing</span><label class="switch"><input type="checkbox" id="qsTaxIncChk" ${i.tax_inclusive?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Include Signature on PDF</span><label class="switch"><input type="checkbox" id="qsSigChk" ${i.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("qsRoundChk").onchange=f=>{i.round_off_auto=f.target.checked,p()},document.getElementById("qsTaxIncChk").onchange=f=>{i.tax_inclusive=f.target.checked,p()},document.getElementById("qsSigChk").onchange=f=>{i.include_signature=f.target.checked,p()}}})},document.getElementById("invTypePickBtn").onclick=()=>{A({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(f=>{f.onclick=()=>{var $;if(i.invoice_type=f.dataset.picktype,i.invoice_type==="Retail"){const E=((($=t.boot)==null?void 0:$.customers)||[]).find(D=>/cash|walk[-\s]?in/i.test(D.name||""));E&&!i.customer_id&&(i.customer_id=E.id,u(E.id)),i.payment_status="Paid"}P(),p()}})}})},document.getElementById("invMetaBlockBtn").onclick=()=>{A({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${d(i.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(f=>`<option ${i.payment_status===f?"selected":""}>${f}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${d(i.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${d(i.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${Et.map(f=>`<option ${f===i.place_of_supply?"selected":""}>${d(f)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=f=>{f.preventDefault();const $=Object.fromEntries(new FormData(f.target).entries());i.number=$.number,i.payment_status=$.payment_status,i.invoice_date=$.invoice_date,i.due_date=$.due_date,i.place_of_supply=$.place_of_supply,P(),p()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>Tt(t,()=>p()),document.getElementById("invDispatchBtn").onclick=()=>{A({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${d(i.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${d(i.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=f=>{f.preventDefault(),i.billing_address=f.target.billing.value,i.shipping_address=f.target.shipping.value,P(),p()}}})},document.getElementById("selectBuyerBtn").onclick=()=>se(t,f=>{i.customer_id=f.id,u(f.id),p()}),document.getElementById("addItemOverlayBtn").onclick=()=>ie(t,i.items,f=>{i.items=f,p()});const y=document.getElementById("invTaxIncChk");y&&(y.onchange=f=>{i.tax_inclusive=f.target.checked,p()}),document.querySelectorAll(".edit-line-btn").forEach(f=>{f.onclick=()=>B(Number(f.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(f=>{f.onclick=()=>{i.items.splice(Number(f.dataset.idx),1),p()}});const k=document.getElementById("recPaySheetBtn");k&&(k.onclick=()=>{const f=v().grand;A({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${d(i.record_payment_amount||(f?f.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map($=>`<option ${i.record_payment_mode===$?"selected":""}>${$}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=$=>{$.preventDefault();const E=Number($.target.amount.value||0);i.record_payment_amount=E>0?String(E):"",i.record_payment_mode=$.target.mode.value,E>=f&&f>0?i.payment_status="Paid":E>0&&(i.payment_status="Partial"),P(),p()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{m=!m,p()},m&&(document.getElementById("optTransportBtn").onclick=()=>{A({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${d(i.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${d(i.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${d(i.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${i.extra.reverse_charge==="No"?"selected":""}>No</option><option ${i.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=f=>{f.preventDefault();const $=Object.fromEntries(new FormData(f.target).entries());i.extra={...i.extra,...$},P(),p()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{A({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=f=>{f.preventDefault(),i.extra.additional_fields.push({label:f.target.label.value,value:f.target.value.value}),P(),p()}}})},document.querySelectorAll(".rem-add-field").forEach(f=>{f.onclick=()=>{i.extra.additional_fields.splice(Number(f.dataset.i),1),p()}}),document.getElementById("optOtherBtn").onclick=()=>{A({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${i.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${i.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${i.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${d(i.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=f=>{f.preventDefault(),i.cash_discount=Number(f.target.cash_discount.value||0),i.additional_charges=Number(f.target.additional_charges.value||0),i.round_off_auto=f.target.round_off.checked,i.notes=f.target.notes.value,P(),p()}}})},document.getElementById("optBankBtn").onclick=()=>{var $;const f=(($=t.boot)==null?void 0:$.business)||{};A({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${d(f.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${d(f.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async E=>{E.preventDefault(),await g("/api/business",{method:"PUT",body:JSON.stringify({...f,bank_details:E.target.bank_details.value,upi_id:E.target.upi_id.value})}),await t.reloadBoot(),P(),x("Bank details saved"),p()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{A({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${d(i.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=f=>{f.preventDefault(),i.terms_conditions=f.target.terms.value,P(),p()}}})},document.getElementById("optSigBtn").onclick=()=>{A({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${i.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=f=>{i.include_signature=f.target.checked,p()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const f=v();A({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${_(f.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${_(f.taxable)}</strong></div>
          ${f.interState?`<div class="list-row"><span>IGST</span><strong>${_(f.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${_(f.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${_(f.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${_(f.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${_(f.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>q()}function h(){var M,z;const y=((M=t.boot)==null?void 0:M.business)||{},k=((z=t.boot)==null?void 0:z.customers)||[],f=v(),$=k.find(N=>String(N.id)===String(i.customer_id)),E=Number((f.cgst+f.sgst+f.igst).toFixed(2)),D=N=>Number(N||0).toFixed(2),L=N=>Number(N||0)%1===0?String(Number(N||0)):Number(N||0).toFixed(2);if(e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${o?"Retail Invoice":n?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${o?"Update":n?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${d(i.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${d(i.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${d(i.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${o?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${d(y.name||"Flybirdmedia")}</div>
            ${y.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${d(y.address)}</div>`:""}
            ${y.state?`<div class="text-sm muted">${d(y.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${$?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${d($.name)}</div>
                ${$.phone||$.email?`<div class="text-xs muted">${d($.phone||$.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${i.items.map((N,I)=>{const U=Number(N.quantity||0)*Number(N.rate||0)*(1-Number(N.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${d(N.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${I}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${I}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${L(N.quantity)} x ${L(N.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${L(U)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${i.items.length>0||o?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${D(f.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${D(f.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${D(E)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${D(E)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${D(f.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${d(i.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${d(i.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${d(i.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${d(i.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${d(i.terms_conditions)}">
        </div>
      </div>

      ${o?`
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      `:""}
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=N=>{i.invoice_date=N.target.value},document.getElementById("retPrefixInp").oninput=N=>{i.retail_prefix=N.target.value},document.getElementById("retNoInp").oninput=N=>{i.number=N.target.value},document.getElementById("retEditBizBtn").onclick=()=>Tt(t,()=>p()),document.getElementById("retAddBuyerBtn").onclick=()=>sa(t,N=>{i.customer_id=N.id,u(N.id),p()}),document.getElementById("retPickBuyerListBtn").onclick=()=>se(t,N=>{i.customer_id=N.id,u(N.id),p()}),document.getElementById("retAddProdBtn").onclick=()=>ie(t,i.items,N=>{i.items=N,p()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(N=>{N.onclick=()=>B(Number(N.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(N=>{N.onclick=()=>{i.items.splice(Number(N.dataset.idx),1),p()}}),document.getElementById("retOptF1").oninput=N=>{i.extra.opt_f1=N.target.value},document.getElementById("retOptV1").oninput=N=>{i.extra.opt_v1=N.target.value},document.getElementById("retOptF2").oninput=N=>{i.extra.opt_f2=N.target.value},document.getElementById("retOptV2").oninput=N=>{i.extra.opt_v2=N.target.value},document.getElementById("retTermsInp").oninput=N=>{i.terms_conditions=N.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>q(),o){const N=o,I=X(N,y,"Retail Invoice"),U=St("retail_invoice",N.number,N.customer_name||y.name),at=It(N.customer_name||y.name,y.name);document.getElementById("retBarPreview").onclick=()=>jt(N.id,t),document.getElementById("retBarSend").onclick=()=>et({html:I,filename:U,title:`Retail Invoice ${N.number}`,text:at,phone:N.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>et({html:I,filename:U,title:`Retail Invoice ${N.number}`,text:at,phone:N.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>et({html:I,filename:U,title:`Retail Invoice ${N.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>ut(I,N.number)}}async function q(){var k,f;if(c)return;if(!i.customer_id&&i.invoice_type==="Retail"){const $=((k=t.boot)==null?void 0:k.customers)||[],E=$.find(D=>/cash|walk[-\s]?in/i.test(D.name||""))||$[0];E&&(i.customer_id=E.id)}if(!i.customer_id){x("Select a Buyer first");return}if(!i.items.length){x("Add at least one item");return}c=!0;const y=document.getElementById("saveInvoiceBtn");y&&(y.disabled=!0,y.textContent="Saving...");try{const $=v(),E=[i.extra.opt_f1&&i.extra.opt_v1?`${i.extra.opt_f1}: ${i.extra.opt_v1}`:"",i.extra.opt_f2&&i.extra.opt_v2?`${i.extra.opt_f2}: ${i.extra.opt_v2}`:""].filter(Boolean),D=[i.notes,i.extra.vehicle_no?`Vehicle: ${i.extra.vehicle_no}`:"",i.extra.challan_no?`Challan: ${i.extra.challan_no}`:"",...E,...i.extra.additional_fields.map(I=>`${I.label}: ${I.value}`)].filter(Boolean).join(" | ");let L=i.number.trim();L&&i.retail_prefix.trim()&&!L.startsWith(i.retail_prefix.trim())&&(L=`${i.retail_prefix.trim()}${L}`);const M={customer_id:Number(i.customer_id),number:L||void 0,invoice_date:i.invoice_date,due_date:i.due_date,place_of_supply:i.place_of_supply,invoice_type:i.invoice_type,billing_address:i.billing_address,shipping_address:i.shipping_address,customer_gstin:i.customer_gstin,cash_discount:Number(i.cash_discount||0),additional_charges:Number(i.additional_charges||0),round_off:Number($.roundOff.toFixed(2)),terms_conditions:i.terms_conditions,notes:D,attachment_url:i.attachment_url||null,include_signature:i.include_signature?1:0,status:i.payment_status,client_request_id:r,record_payment_amount:i.record_payment_amount?Number(i.record_payment_amount):0,record_payment_mode:i.record_payment_mode,items:$.computedItems.map(I=>({product_id:Number(I.product_id),hsn_sac:I.hsn_sac,quantity:Number(I.quantity||1),unit:I.unit,rate:Number(I.effective_rate||0),discount_rate:Number(I.discount_rate||0),gst_rate:Number(I.gst_rate||0)}))},z=n||(o==null?void 0:o.id)||null;let N=z;if(z)await g(`/api/invoices/${z}`,{method:"PUT",body:JSON.stringify(M)}),x("Invoice updated");else{const I=await g("/api/invoices",{method:"POST",body:JSON.stringify(M)});N=I.id,I.number&&(i.number=I.number)}await t.reloadBoot(),i.invoice_type==="Retail"&&N?(o=await g(`/api/invoices/${N}`),p(),ia(o,((f=t.boot)==null?void 0:f.business)||{})):N?(x("Invoice saved — opening PDF Draft"),await jt(N,t,{onDone:()=>t.navigate("invoices")})):t.navigate("invoices")}catch($){x($.message)}finally{c=!1,y&&(y.disabled=!1,y.textContent=i.invoice_type==="Retail"?o?"Update":n?"Save":"Create":n?"Update Invoice":"Save Invoice")}}p()}function Tt(e,t){var m;const a={...((m=e.boot)==null?void 0:m.business)||{}},s=na(a.address||"");let n=a.logo_url||"",l=[];const r=document.createElement("div");r.className="ref-overlay-page";function c(){const o=Lt(n);r.innerHTML=`
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:12px">
          <button type="button" id="bizOvCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Edit Business Details</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="bizOvSaveBtn" style="border-radius:8px;padding:6px 18px">Save</button>
      </div>
      <div class="ref-overlay-body">
        <div class="ref-outline-field"><label>GST Number</label><input id="bzGstin" value="${d(a.gstin||"")}" placeholder="27AABCU9603R1ZM"></div>
        <div class="ref-outline-field"><label>Firm Name</label><input id="bzName" value="${d(a.name||"")}" required></div>
        <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${d(a.phone||"")}"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${d(a.address||"")}" placeholder="Street, Building"></div>
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${d(s.city||"")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${Et.map(b=>`<option ${b===(a.state||"Andhra Pradesh")?"selected":""}>${d(b)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${d(s.pincode||"")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${d(a.pan||"")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${d(a.email||"")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${o?`<img src="${d(o)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${l.map((b,i)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${d(b.label)}:</strong> ${d(b.value)}</span><button type="button" data-re="${i}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>r.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await ce();if(!b)return;n=(await g("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,x("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const i=window.prompt(`Value for ${b}`)||"";l.push({label:b,value:i}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),i=document.getElementById("bzCity").value.trim(),u=document.getElementById("bzPin").value.trim();let v=b;i&&!b.toLowerCase().includes(i.toLowerCase())&&(v=[v,i].filter(Boolean).join(", ")),u&&!v.includes(u)&&(v=[v,u].filter(Boolean).join(" - ")),await g("/api/business",{method:"PUT",body:JSON.stringify({...a,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||a.name,phone:document.getElementById("bzPhone").value.trim(),address:v,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:n})}),await e.reloadBoot(),r.remove(),x("Business details saved"),t&&t()}}document.body.appendChild(r),c()}function se(e,t){let a="",s=!1,n="all",l=[];try{l=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{l=[]}const r=document.createElement("div");r.className="ref-overlay-page";function c(){var b;const m=((b=e.boot)==null?void 0:b.customers)||[],o=m.filter(i=>{if(s&&!l.includes(i.id)||n==="gst"&&!i.gstin||n==="unreg"&&i.gstin)return!1;if(a.trim()){const u=a.toLowerCase();return((i.name||"")+" "+(i.gstin||"")+" "+(i.phone||"")).toLowerCase().includes(u)}return!0});r.innerHTML=`
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:10px">
          <button type="button" id="plBackBtn" style="font-size:20px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">Party Lists</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="plNewBtn" style="border-radius:8px">+ Create New</button>
      </div>
      <div class="ref-overlay-body">
        <div class="ref-search-box" style="width:100%">
          <span style="color:#94a3b8;font-size:16px">🔍</span>
          <input id="plSearchInp" value="${d(a)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${s?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${n==="gst"?"GST Only":n==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${o.length?o.map(i=>{const u=l.includes(i.id),v=[i.billing_address,i.city,i.state,i.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${i.id}">
            <div class="ref-party-card-head">
              <span>${d(i.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${i.id}" style="font-size:16px">${u?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?d(v):"<span>⭐ No address available</span>"}
              ${i.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${d(i.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>r.remove(),document.getElementById("plSearchInp").oninput=i=>{a=i.target.value,c()},document.getElementById("plFavBtn").onclick=()=>{s=!s,c()},document.getElementById("plViewBtn").onclick=()=>{n=n==="all"?"gst":n==="gst"?"unreg":"all",c()},document.getElementById("plImportBtn").onclick=()=>oe(e,()=>c()),document.getElementById("plNewBtn").onclick=()=>oe(e,i=>{var v;const u=(((v=e.boot)==null?void 0:v.customers)||[]).find(B=>String(B.id)===String(i));u?(r.remove(),t(u)):c()}),r.querySelectorAll(".pl-star-btn").forEach(i=>{i.onclick=u=>{u.stopPropagation();const v=Number(i.dataset.cid);l=l.includes(v)?l.filter(B=>B!==v):[...l,v],localStorage.setItem("nb_fav_parties",JSON.stringify(l)),c()}}),r.querySelectorAll(".ref-party-card").forEach(i=>{i.onclick=()=>{const u=m.find(v=>String(v.id)===i.dataset.cid);r.remove(),u&&t&&t(u)}})}document.body.appendChild(r),c()}function sa(e,t){const a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" id="rabCloseBtn" style="font-size:20px;color:#111827;padding:4px 8px">⌄</button>
        <h1 style="flex:1;text-align:center;font-size:19px">Add Buyer</h1>
      </div>
      <button type="button" id="rabSaveBtn" style="font-size:22px;color:#111827;font-weight:700;padding:4px 10px">✓</button>
    </div>
    <div class="ref-overlay-body" style="padding:18px 16px;gap:22px">
      <div>
        <div class="text-xs muted" style="margin-bottom:4px">Buyer Name <span style="color:#dc2626">*</span></div>
        <input class="ret-underline-inp" id="rabName" placeholder="e.g. MANASA ENTERPRISES" autofocus>
      </div>
      <div>
        <div class="text-xs muted" style="margin-bottom:4px">E-Mail</div>
        <input class="ret-underline-inp" type="email" id="rabEmail" placeholder="name@example.com">
      </div>
      <div>
        <div class="text-xs muted" style="margin-bottom:4px">Mobile Number</div>
        <input class="ret-underline-inp" type="tel" id="rabPhone" placeholder="10-digit mobile number">
      </div>
    </div>`,document.body.appendChild(a),document.getElementById("rabCloseBtn").onclick=()=>a.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var m,o,b;const s=document.getElementById("rabName").value.trim();if(!s)return x("Enter Buyer Name");const n=document.getElementById("rabEmail").value.trim(),l=document.getElementById("rabPhone").value.trim(),r=await g("/api/customers",{method:"POST",body:JSON.stringify({name:s,email:n,phone:l,state:((o=(m=e.boot)==null?void 0:m.business)==null?void 0:o.state)||"Andhra Pradesh"})});await e.reloadBoot(),a.remove(),x("Buyer added");const c=(((b=e.boot)==null?void 0:b.customers)||[]).find(i=>String(i.id)===String(r.id))||{id:r.id,name:s,email:n,phone:l};t&&t(c)}}function ia(e,t={}){A({html:`
      <div style="text-align:center;padding:8px 6px 14px;position:relative">
        <button type="button" id="waSentCloseBtn" style="position:absolute;top:0;right:4px;font-size:22px;color:#111827">✕</button>
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin:10px auto 16px">
          <div style="width:68px;height:68px;border-radius:50%;background:#dbeafe;display:flex;align-items:center;justify-content:center;font-size:38px">🧑‍💼</div>
          <div style="width:46px;height:46px;border-radius:50%;background:#22c55e;color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;margin-left:-14px;margin-top:-24px;box-shadow:0 4px 10px rgba(34,197,94,0.35)">💬</div>
        </div>
        <h3 style="margin:0 0 10px;font-size:18px;font-weight:700;color:#111827;text-align:left">We've sent this document to the party on WhatsApp</h3>
        <p class="text-sm muted" style="margin:0 0 16px;text-align:left;line-height:1.5">
          By default, We send all the documents that you create to the buyer or seller on WhatsApp. To disable this, you can change the setting from the WhatsApp Settings section.
        </p>
        <button type="button" class="btn btn-primary" id="waOpenShareNowBtn" style="width:100%">Send PDF on WhatsApp</button>
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>P(),document.getElementById("waOpenShareNowBtn").onclick=()=>{P();const a=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",s=e.invoice_type==="Retail"?"retail_invoice":"invoice",n=X(e,t,a);et({html:n,filename:St(s,e.number,e.customer_name||t.name),title:`${a} ${e.number}`,text:It(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function ie(e,t,a,s={}){const n=s.defaultGstZero?0:null;let l="",r=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const m=t.map(i=>({...i})),o=document.createElement("div");o.className="ref-overlay-page";function b(){var B;const i=((B=e.boot)==null?void 0:B.products)||[],u=i.filter(p=>r&&!c.includes(p.id)?!1:l.trim()?((p.name||"")+" "+(p.hsn_sac||"")).toLowerCase().includes(l.toLowerCase()):!0),v=m.reduce((p,w)=>p+Number(w.quantity||0)*Number(w.rate||0)*(1+Number(w.gst_rate||0)/100),0);o.innerHTML=`
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:10px">
          <button type="button" id="prlBackBtn" style="font-size:20px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">Product List</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="prlNewBtn" style="border-radius:8px">+ Create New</button>
      </div>
      <div class="ref-overlay-body" style="padding-bottom:96px">
        <div class="ref-search-box" style="width:100%">
          <span style="color:#94a3b8;font-size:16px">🔍</span>
          <input id="prlSearchInp" value="${d(l)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${r?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${u.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${u.length?u.map(p=>{const w=m.find(h=>String(h.product_id)===String(p.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${d(p.name)}</div>
                <div class="text-xs muted">Rate: ${_(p.sale_price||0)} · GST ${Number(p.gst_rate??18)}% · Stock ${Number(p.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${w?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${p.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${w.quantity}</strong>
                    <button type="button" class="prl-inc fw-700" data-pid="${p.id}" style="padding:2px 6px">+</button>
                  </div>
                `:`<button type="button" class="ref-add-btn prl-add-btn" data-pid="${p.id}">ADD</button>`}
                <button type="button" class="prl-more-btn" data-pid="${p.id}" style="font-size:18px;padding:4px;color:#475569">⋮</button>
              </div>
            </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No products found. Tap + Create New above.</div>'}
        </div>
      </div>
      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="prlDoneBtn" style="width:100%;font-size:15px;border-radius:10px">
          Done (${m.length} ${m.length===1?"Item":"Items"} · ${_(v)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>o.remove(),document.getElementById("prlDoneBtn").onclick=()=>{o.remove(),a(m)},document.getElementById("prlSearchInp").oninput=p=>{l=p.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{r=!r,b()},document.getElementById("prlImportBtn").onclick=()=>Ut(e,()=>b()),document.getElementById("prlNewBtn").onclick=()=>Ut(e,p=>{m.push({product_id:p.id,name:p.name,hsn_sac:p.hsn_sac||"",quantity:1,unit:p.primary_unit||"PCS",rate:Number(p.sale_price||0),discount_rate:0,gst_rate:n!==null?n:Number(p.gst_rate??18)}),b()}),o.querySelectorAll(".prl-add-btn").forEach(p=>{p.onclick=()=>{const w=i.find(h=>String(h.id)===p.dataset.pid);w&&(m.push({product_id:w.id,name:w.name,hsn_sac:w.hsn_sac||"",quantity:1,unit:w.primary_unit||"PCS",rate:Number(w.sale_price||0),discount_rate:0,gst_rate:n!==null?n:Number(w.gst_rate??18)}),b())}}),o.querySelectorAll(".prl-inc").forEach(p=>{p.onclick=()=>{const w=m.find(h=>String(h.product_id)===p.dataset.pid);w&&(w.quantity=Number(w.quantity||0)+1,b())}}),o.querySelectorAll(".prl-dec").forEach(p=>{p.onclick=()=>{const w=m.findIndex(h=>String(h.product_id)===p.dataset.pid);w!==-1&&(m[w].quantity>1?m[w].quantity-=1:m.splice(w,1),b())}}),o.querySelectorAll(".prl-more-btn").forEach(p=>{p.onclick=()=>{const w=Number(p.dataset.pid);c=c.includes(w)?c.filter(h=>h!==w):[...c,w],localStorage.setItem("nb_fav_products",JSON.stringify(c)),x(c.includes(w)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(o),b()}function oe(e,t){A({title:"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>Customer / Business Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Et.map(a=>{var s,n;return`<option ${a===(((n=(s=e.boot)==null?void 0:s.business)==null?void 0:n.state)||"Andhra Pradesh")?"selected":""}>${d(a)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="billing_address" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Customer</button>
      </form>`,onOpen:()=>{const a=document.getElementById("qcForm");a.onsubmit=async s=>{s.preventDefault();const n=await g("/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(a).entries()))});await e.reloadBoot(),P(),x("Customer added"),t&&t(n.id)}}})}function Ut(e,t){A({title:"Add New Product / Service",html:`
      <form id="qpForm">
        <div class="field"><label>Item Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Sale Price (₹)</label><input class="input" name="sale_price" type="number" step="0.01" required></div>
          <div class="field"><label>Purchase Price (₹)</label><input class="input" name="purchase_price" type="number" step="0.01" value="0"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${Ct.map(a=>`<option value="${a}" ${a===18?"selected":""}>${a}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${Ht.map(a=>`<option>${a}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Product</button>
      </form>`,onOpen:()=>{const a=document.getElementById("qpForm");a.onsubmit=async s=>{s.preventDefault();const n=Object.fromEntries(new FormData(a).entries()),l=await g("/api/products",{method:"POST",body:JSON.stringify(n)});await e.reloadBoot(),P(),x("Product added"),t&&t({id:l.id,...n})}}})}function oa(e=[]){const t=e.map(a=>Number(String(a.number||"").replace(/\D+/g,""))).filter(a=>Number.isFinite(a)&&a>0);return String((t.length?Math.max(...t):0)+1)}async function la(e,t,a={}){var v,B;const s=((v=t.boot)==null?void 0:v.business)||{},n=a.editId||null;let l=null;if(n)try{l=await g(`/api/quotations/${n}`)}catch(p){x(p.message||"Could not load quotation")}let r=!0,c=!1;const o={prefix:"",number:(l==null?void 0:l.number)||oa(((B=t.boot)==null?void 0:B.quotations)||[]),quotation_date:(l==null?void 0:l.quotation_date)||j(),valid_until:(l==null?void 0:l.valid_until)||"",status:(l==null?void 0:l.status)||"Pending",customer_id:(l==null?void 0:l.customer_id)||"",place_of_supply:(l==null?void 0:l.customer_state)||s.state||"",notes:(l==null?void 0:l.notes)||"",terms_conditions:(l==null?void 0:l.terms_conditions)||s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(s.bank_name||s.upi_id),additional_fields:[],items:((l==null?void 0:l.items)||[]).map(p=>({product_id:p.product_id,name:p.product_name||p.name||"Item",hsn_sac:p.hsn_sac||"",quantity:Number(p.quantity||1),unit:p.unit||"PCS",rate:Number(p.rate||0),discount_rate:Number(p.discount_rate||0),gst_rate:Number(p.gst_rate??18)}))};function b(){var f,$;const p=(((f=t.boot)==null?void 0:f.customers)||[]).find(E=>String(E.id)===String(o.customer_id)),w=(($=t.boot)==null?void 0:$.business)||s,h=o.place_of_supply&&w.state&&o.place_of_supply!==w.state;let q=0,S=0;const y=o.items.map(E=>{const D=Number(E.quantity||0),L=Number(E.rate||0),M=Number(E.discount_rate||0),z=Math.max(0,D*L*(1-M/100)),N=z*(Number(E.gst_rate||0)/100);return q+=z,S+=N,{...E,taxable:q,gst:N,total:z+N,isInter:h}}),k=q+S;return{taxable:q,gstTotal:S,grand:k,computedItems:y,cust:p}}function i(){const{cust:p,taxable:w,gstTotal:h,grand:q}=b();return{number:o.number||"1",quotation_date:o.quotation_date,valid_until:o.valid_until,status:o.status,customer_name:(p==null?void 0:p.name)||"Sample Buyer",billing_address:(p==null?void 0:p.billing_address)||"",customer_gstin:(p==null?void 0:p.gstin)||"",customer_phone:(p==null?void 0:p.phone)||"",customer_state:o.place_of_supply||(p==null?void 0:p.state)||"",taxable_total:w,cgst_total:h/2,sgst_total:h/2,igst_total:0,grand_total:q,notes:o.notes,terms_conditions:o.terms_conditions,include_signature:o.include_signature?1:0,items:o.items.map(S=>({product_name:S.name,hsn_sac:S.hsn_sac,quantity:S.quantity,unit:S.unit,rate:S.rate,discount_rate:S.discount_rate,gst_rate:S.gst_rate,total:Number(S.quantity||0)*Number(S.rate||0)*(1-Number(S.discount_rate||0)/100)*(1+Number(S.gst_rate||0)/100)}))}}function u(){var S;const p=((S=t.boot)==null?void 0:S.business)||s,{grand:w,cust:h}=b();e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="qFormBackBtn">←</button>
          <h1>${n?"Edit Quotation":"Create Quotation"}</h1>
        </div>
        <button type="button" class="icon-btn-circle" id="qSettingsGearBtn" title="Quotation Settings">⚙</button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Quotation Number & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qMetaRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${d((o.prefix||"")+(o.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${F(o.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${d(p.name||"Nest Books Business")}</div>
              ${p.gstin?`<div class="text-xs muted">GSTIN: ${d(p.gstin)} · ${d(p.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 3: Buyer Details -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>👤</span><span>Buyer Details</span>
            </div>
            ${h?'<button type="button" class="section-link" id="qClearBuyerBtn">Clear</button>':""}
          </div>
          ${h?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${d(h.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${h.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${d(h.gstin)}</div>`:""}
              ${h.billing_address?`<div class="text-xs muted" style="margin-top:2px">${d(h.billing_address)}</div>`:""}
              ${h.phone?`<div class="text-xs muted" style="margin-top:2px">${d(h.phone)}</div>`:""}
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="qSelectBuyerBtn" style="width:100%">+ &nbsp; Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${o.items.length?`(${o.items.length})`:""}</span>
            </div>
          </div>
          ${o.items.map((y,k)=>{const f=Number(y.quantity||0)*Number(y.rate||0)*(1-Number(y.discount_rate||0)/100)*(1+Number(y.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${k}" style="font-size:14px;color:#111827;cursor:pointer">${d(y.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${_(f)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${y.quantity} ${d(y.unit)} × ${_(y.rate)} · GST ${y.gst_rate}%${y.discount_rate?` · Disc ${y.discount_rate}%`:""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${k}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${k}" style="color:#dc2626">Remove</button>
                  </div>
                </div>
              </div>`}).join("")}
          <button type="button" class="btn-soft-yellow" id="qAddItemBtn" style="width:100%">+ &nbsp; Add Item</button>
        </div>

        <!-- Block 5: Collapsible Optional Details -->
        <div class="ref-block" style="padding-top:12px;padding-bottom:16px">
          <button type="button" id="qOptToggleBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${r?"⌃":"⌄"}</span>
          </button>

          ${r?`
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${o.additional_fields.map((y,k)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${d(y.label)}:</strong> ${d(y.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${k}" style="color:#dc2626;font-weight:700">✕</button>
                </div>
              `).join("")}
              <button type="button" id="qAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px;padding-left:4px">
                <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">📋</span><span style="font-size:15px">Notes</span></div>
                ${o.notes?`<div class="text-xs muted" style="margin-top:3px">${d(o.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${o.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${o.show_bank_details&&(p.bank_name||p.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${d(p.bank_name||"")}${p.upi_id?` · UPI: ${d(p.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${o.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${d(o.terms_conditions)}</textarea>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">✍</span><span style="font-size:15px">Signature and Stamp</span></div>
                <div class="text-xs muted" style="margin-top:2px">${o.include_signature?p.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
              </div>
              <button type="button" class="btn-pill-indigo" id="qSignBtn">${o.include_signature?"Change":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">👤</span><span style="font-size:15px">Contact Person</span></div>
                ${o.contact_person?`<div class="text-xs muted" style="margin-top:3px">${d(o.contact_person)}${o.contact_phone?` (${d(o.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${o.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${_(w)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${n?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>da(t,i(),()=>u()),document.getElementById("qMetaRowBtn").onclick=()=>A({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${o.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${o.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${o.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${o.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${d(o.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${d(o.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${d(o.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=y=>{y.preventDefault(),o.prefix=document.getElementById("qmPrefix").value,o.number=document.getElementById("qmNum").value.trim()||o.number,o.quotation_date=document.getElementById("qmDate").value||o.quotation_date,o.valid_until=document.getElementById("qmValid").value||"",P(),u()}}}),document.getElementById("qBizRowBtn").onclick=()=>Tt(t,()=>u()),document.getElementById("qSelectBuyerBtn").onclick=()=>se(t,y=>{o.customer_id=y.id,o.place_of_supply=y.state||o.place_of_supply,u()});const q=document.getElementById("qClearBuyerBtn");q&&(q.onclick=()=>{o.customer_id="",u()}),document.getElementById("qAddItemBtn").onclick=()=>ie(t,o.items,y=>{o.items=y,u()}),e.querySelectorAll(".q-rem-item").forEach(y=>{y.onclick=()=>{o.items.splice(Number(y.dataset.idx),1),u()}}),e.querySelectorAll(".q-edit-item").forEach(y=>{y.onclick=()=>{const k=Number(y.dataset.idx),f=o.items[k];A({title:`Edit ${f.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${f.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${f.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${f.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${Ct.map($=>`<option value="${$}" ${Number(f.gst_rate)===$?"selected":""}>${$}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=$=>{$.preventDefault(),f.quantity=Number(document.getElementById("qiQty").value||1),f.rate=Number(document.getElementById("qiRate").value||0),f.discount_rate=Number(document.getElementById("qiDisc").value||0),f.gst_rate=Number(document.getElementById("qiGst").value||0),P(),u()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{r=!r,u()},r&&(document.getElementById("qAddFieldBtn").onclick=()=>A({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=y=>{y.preventDefault(),o.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),P(),u()}}}),e.querySelectorAll(".q-del-af").forEach(y=>{y.onclick=()=>{o.additional_fields.splice(Number(y.dataset.idx),1),u()}}),document.getElementById("qEditNotesBtn").onclick=()=>A({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${d(o.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=y=>{y.preventDefault(),o.notes=document.getElementById("qNoteText").value.trim(),P(),u()}}}),document.getElementById("qBankBtn").onclick=()=>A({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${d(p.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${d(p.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${d(p.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${d(p.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async y=>{y.preventDefault(),await g("/api/business",{method:"PUT",body:JSON.stringify({...p,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),o.show_bank_details=!0,await t.reloadBoot(),P(),x("Bank details saved"),u()}}}),document.getElementById("qTermsInp").oninput=y=>{o.terms_conditions=y.target.value},document.getElementById("qSignBtn").onclick=()=>A({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${o.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=y=>{o.include_signature=y.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const y=await ce();if(!y)return;const k=await g("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:y.dataBase64,folder:"signatures",filename:y.filename})});await g("/api/business",{method:"PUT",body:JSON.stringify({...p,signature_url:k.url})}),await t.reloadBoot(),x("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{P(),u()}}}),document.getElementById("qContactBtn").onclick=()=>A({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${d(o.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${d(o.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=y=>{y.preventDefault(),o.contact_person=document.getElementById("qCpName").value.trim(),o.contact_phone=document.getElementById("qCpPhone").value.trim(),P(),u()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!o.customer_id)return x("Select a Buyer first");if(!o.items.length)return x("Add at least one item");c=!0;const y=document.getElementById("saveQuotationBtn");y&&(y.disabled=!0,y.textContent="Saving...");try{const k=[o.notes,o.contact_person?`Contact: ${o.contact_person}${o.contact_phone?` (${o.contact_phone})`:""}`:"",...o.additional_fields.map(D=>`${D.label}: ${D.value}`)].filter(Boolean).join(" | ");let f=o.number.trim();f&&o.prefix&&!f.startsWith(o.prefix)&&(f=`${o.prefix}${f}`);const $={customer_id:Number(o.customer_id),number:f||void 0,quotation_date:o.quotation_date,valid_until:o.valid_until||ht(o.quotation_date,15),place_of_supply:o.place_of_supply,status:o.status||"Pending",notes:k,terms_conditions:o.terms_conditions,items:o.items.map(D=>({product_id:Number(D.product_id),quantity:Number(D.quantity||1),unit:D.unit||"PCS",rate:Number(D.rate||0),discount_rate:Number(D.discount_rate||0),gst_rate:Number(D.gst_rate??18)}))};let E=n;n?(await g(`/api/quotations/${n}`,{method:"PUT",body:JSON.stringify($)}),x("Quotation updated")):(E=(await g("/api/quotations",{method:"POST",body:JSON.stringify($)})).id,x("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await Kn(E,t,{onDone:()=>t.navigate("quotations")})}catch(k){x(k.message||"Could not save quotation")}finally{c=!1,y&&(y.disabled=!1,y.textContent=n?"Update Quotation":"Save Quotation")}}}u()}function da(e,t,a){var c;const s=((c=e.boot)==null?void 0:c.business)||{};let n=localStorage.getItem("nb_quotation_template")||"Classic";const l=document.createElement("div");l.className="ref-overlay-page";function r(){const m=X(t,s,"Quotation");l.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="qsBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Quotation Settings</h2>
        </div>
        <button type="button" id="qsHelpBtn" style="font-size:20px;color:#111827">📞</button>
      </div>
      <div class="ref-overlay-body" style="background:#f4f5f7;padding:12px">
        <div style="background:#fef3c7;border:1px solid #fde68a;border-radius:12px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="font-size:24px">🖌️</span>
            <span style="background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px">New</span>
            <div style="font-size:13px;font-weight:600;color:#111827;line-height:1.3">Customise your own<br>Invoice Format?</div>
          </div>
          <button type="button" id="qsGetItBtn" class="btn btn-primary btn-sm" style="border-radius:8px;white-space:nowrap">Get it Now</button>
        </div>

        <div style="background:#fff;border-radius:10px;padding:8px;box-shadow:0 2px 10px rgba(0,0,0,0.06);margin-bottom:16px">
          <div id="qsPreviewScaler" style="position:relative;width:100%;height:360px;overflow:hidden;background:#fff">
            <iframe id="qsPreviewFrame" style="position:absolute;top:0;left:0;width:794px;height:1050px;border:0;background:#fff;transform-origin:top left;pointer-events:none"></iframe>
          </div>
        </div>

        <div class="flex-between" style="margin-bottom:12px">
          <button type="button" id="qsCustomiseBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:700;font-size:15px">
            <span>🎨</span><span>Customise</span>
          </button>
          <strong style="font-size:16px;color:#1e293b">Quotation PDF</strong>
        </div>

        <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:8px">
          ${["Classic","Modern","Minimal"].map(i=>`
            <button type="button" class="qs-tpl-card" data-tpl="${i}" style="text-align:center;background:#fff;border:2px solid ${n===i?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${n===i?"#31398c":"#334155"}">${i}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const o=l.querySelector("#qsPreviewScaler"),b=l.querySelector("#qsPreviewFrame");if(b&&o){const i=o.clientWidth||window.innerWidth-40,u=Math.min(.48,i/794);b.style.transform=`scale(${u})`,o.style.height=`${Math.round(920*u)}px`,b.srcdoc=m}l.querySelector("#qsBackBtn").onclick=()=>{l.remove(),a&&a()},l.querySelector("#qsHelpBtn").onclick=()=>{l.remove(),e.navigate("help-center")},l.querySelector("#qsGetItBtn").onclick=()=>Tt(e,()=>r()),l.querySelector("#qsCustomiseBtn").onclick=()=>Tt(e,()=>r()),l.querySelectorAll(".qs-tpl-card").forEach(i=>{i.onclick=()=>{n=i.dataset.tpl,localStorage.setItem("nb_quotation_template",n),x(`${n} Quotation template selected`),r()}})}document.body.appendChild(l),r()}const ra=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function ca(e,t){let a="",s="All",n="all";async function l(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div><button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const c=await g("/api/purchases");r(c)}function r(c){const m=c.filter(i=>!(s!=="All"&&String(i.status)!==s||!At(i.purchase_date,n)||a&&!String((i.number||"")+(i.supplier_name||"")+(i.supplier_invoice_number||"")).toLowerCase().includes(a.toLowerCase()))),o=m.reduce((i,u)=>i+Number(u.grand_total||0),0),b=m.reduce((i,u)=>i+Number(u.paid_amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases (${m.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Purchases</span><span>Balance Payable</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${_(o)}</strong>
            <strong style="font-size:15px;color:#f87171">${_(Math.max(0,o-b))}</strong>
          </div>
        </section>
        <input class="input" id="purSearchInp" value="${d(a)}" placeholder="Search bill no. or supplier...">
        <div class="filter-chips">
          ${ra.map(i=>`<button type="button" class="filter-chip ${n===i.id?"active":""}" data-pudr="${i.id}">${i.label}</button>`).join("")}
        </div>
        <div class="filter-chips">
          ${["All","Unpaid","Partial","Paid"].map(i=>`<button type="button" class="filter-chip ${s===i?"active":""}" data-pust="${i}">${i}</button>`).join("")}
        </div>
        ${m.length?m.map(i=>`
          <div class="doc-card pur-row-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(i.supplier_name)}</div><div class="text-xs muted">${d(i.number)}${i.supplier_invoice_number?` · Ref ${d(i.supplier_invoice_number)}`:""} · ${F(i.purchase_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${_(i.grand_total)}</div><span class="${vt(i.status)}">${d(i.status)}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${_(i.paid_amount||0)}</span>
              <span>Due: ${_(Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=i=>{a=i.target.value,r(c)},document.querySelectorAll("[data-pudr]").forEach(i=>{i.onclick=()=>{n=i.dataset.pudr,r(c)}}),document.querySelectorAll("[data-pust]").forEach(i=>{i.onclick=()=>{s=i.dataset.pust,r(c)}}),document.getElementById("purAddBtn").onclick=()=>pa(l,t),document.querySelectorAll(".pur-row-card").forEach(i=>{i.onclick=()=>{const u=m.find(v=>String(v.id)===i.dataset.id);u&&ua(u,l,t)}})}l()}function ua(e,t,a){const s=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));A({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${d(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${F(e.purchase_date)} · Vendor Ref: ${d(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${_(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${_(s)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${s<=0?"disabled":""}>${s<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{P(),dt("supplier",{party_id:e.supplier_id,document_id:e.id,amount:s||e.grand_total},t,a)},document.getElementById("purDetPrint").onclick=()=>{var l;const n={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};ut(X(n,(l=a.boot)==null?void 0:l.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await kt({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await g(`/api/purchases/${e.id}`,{method:"DELETE"}),P(),x("Purchase moved to Restore Deleted Docs"),await a.reloadBoot(),t())}}})}function pa(e,t){var c,m,o;const a=((c=t.boot)==null?void 0:c.suppliers)||[],s=((m=t.boot)==null?void 0:m.products)||[],n={supplier_id:((o=a[0])==null?void 0:o.id)||"",purchase_date:j(),supplier_invoice_number:"",notes:"",pay_now:"",payment_mode:"Bank Transfer",items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,unit:s[0].primary_unit||"PCS",rate:Number(s[0].purchase_price||s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function l(){return n.items.reduce((b,i)=>b+Number(i.quantity||0)*Number(i.rate||0)*(1+Number(i.gst_rate||0)/100),0)}function r(){A({title:"Record Purchase Invoice",html:!a.length||!s.length?`
        <p class="text-sm muted">Add a Vendor and Product in Masters first before recording a Purchase bill.</p>
      `:`
        <form id="purForm">
          <div class="flex-between" style="margin-bottom:4px">
            <label class="text-xs fw-700 muted">Supplier / Vendor</label>
            <button type="button" class="section-link" id="purPickSupBtn">Search</button>
          </div>
          <div class="field"><select class="select" id="purSupSel">${a.map(b=>`<option value="${b.id}" ${String(b.id)===String(n.supplier_id)?"selected":""}>${d(b.name)}</option>`).join("")}</select></div>
          <div class="row-2">
            <div class="field"><label>Purchase Date</label><input class="input" type="date" id="purDateInp" value="${n.purchase_date}" required></div>
            <div class="field"><label>Vendor Inv No.</label><input class="input" id="purRefInp" value="${d(n.supplier_invoice_number)}" placeholder="Supplier bill ref"></div>
          </div>

          <div class="flex-between" style="margin:6px 0">
            <strong class="text-sm">Purchase Items (${n.items.length})</strong>
            <button type="button" class="section-link" id="purAddItemBtn">+ Add Item</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${n.items.map((b,i)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <button type="button" class="text-xs fw-700 pur-pick-item" data-idx="${i}">${d(b.product_name)} ▾</button>
                  <button type="button" class="text-xs fw-700 pur-rem-item" data-idx="${i}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input pur-qty" data-idx="${i}" type="number" step="0.001" min="0.001" value="${b.quantity}"></div>
                  <div class="field" style="margin:0"><label>Unit</label><select class="select pur-unit" data-idx="${i}">${Ht.map(u=>`<option ${u===b.unit?"selected":""}>${u}</option>`).join("")}</select></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Buy Rate (₹)</label><input class="input pur-rate" data-idx="${i}" type="number" step="0.01" min="0" value="${b.rate}"></div>
                  <div class="field" style="margin:0"><label>GST %</label><select class="select pur-gst" data-idx="${i}">${Ct.map(u=>`<option value="${u}" ${Number(b.gst_rate)===u?"selected":""}>${u}%</option>`).join("")}</select></div>
                </div>
              </div>`).join("")}
          </div>

          <div class="row-2">
            <div class="field"><label>Pay Now (₹ Optional)</label><input class="input" type="number" step="0.01" min="0" id="purPayNow" value="${d(n.pay_now)}" placeholder="0.00"></div>
            <div class="field"><label>Payment Mode</label><select class="select" id="purPayMode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          </div>
          <div class="field"><label>Notes</label><input class="input" id="purNotesInp" value="${d(n.notes)}"></div>
          <div class="flex-between" style="margin-bottom:10px;padding:8px 12px;background:#171022;color:#fff;border-radius:10px">
            <span class="text-sm">Total Bill</span>
            <strong id="purTotalSpan" style="color:#f5c518">${_(l())}</strong>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Bill</button>
        </form>`,onOpen:()=>{const b=document.getElementById("purForm");if(!b)return;document.getElementById("purPickSupBtn").onclick=()=>gt({title:"Pick Supplier",items:a,labelFn:u=>u.name,subFn:u=>u.phone||u.state||"",onSelect:u=>{n.supplier_id=u.id,r()}}),document.getElementById("purSupSel").onchange=u=>{n.supplier_id=u.target.value},document.getElementById("purDateInp").onchange=u=>{n.purchase_date=u.target.value},document.getElementById("purRefInp").oninput=u=>{n.supplier_invoice_number=u.target.value},document.getElementById("purPayNow").oninput=u=>{n.pay_now=u.target.value},document.getElementById("purPayMode").onchange=u=>{n.payment_mode=u.target.value},document.getElementById("purNotesInp").oninput=u=>{n.notes=u.target.value},document.getElementById("purAddItemBtn").onclick=()=>gt({title:"Add Purchase Product",items:s,labelFn:u=>u.name,subFn:u=>`Buy: ${_(u.purchase_price||u.sale_price||0)} · Stock ${Number(u.current_stock??0)}`,onSelect:u=>{n.items.push({product_id:u.id,product_name:u.name,quantity:1,unit:u.primary_unit||"PCS",rate:Number(u.purchase_price||u.sale_price||100),gst_rate:Number(u.gst_rate??18)}),r()}}),document.querySelectorAll(".pur-pick-item").forEach(u=>{u.onclick=()=>{const v=Number(u.dataset.idx);gt({title:"Select Product",items:s,labelFn:B=>B.name,subFn:B=>`Buy: ${_(B.purchase_price||B.sale_price||0)}`,onSelect:B=>{n.items[v]={...n.items[v],product_id:B.id,product_name:B.name,unit:B.primary_unit||"PCS",rate:Number(B.purchase_price||B.sale_price||100),gst_rate:Number(B.gst_rate??18)},r()}})}}),document.querySelectorAll(".pur-rem-item").forEach(u=>{u.onclick=()=>{n.items.length>1&&(n.items.splice(Number(u.dataset.idx),1),r())}});const i=()=>{const u=document.getElementById("purTotalSpan");u&&(u.textContent=_(l()))};document.querySelectorAll(".pur-qty").forEach(u=>{u.oninput=()=>{n.items[Number(u.dataset.idx)].quantity=Number(u.value||0),i()}}),document.querySelectorAll(".pur-unit").forEach(u=>{u.onchange=()=>{n.items[Number(u.dataset.idx)].unit=u.value}}),document.querySelectorAll(".pur-rate").forEach(u=>{u.oninput=()=>{n.items[Number(u.dataset.idx)].rate=Number(u.value||0),i()}}),document.querySelectorAll(".pur-gst").forEach(u=>{u.onchange=()=>{n.items[Number(u.dataset.idx)].gst_rate=Number(u.value||0),i()}}),b.onsubmit=async u=>{u.preventDefault();const v=await g("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(n.supplier_id),supplier_invoice_number:n.supplier_invoice_number||void 0,purchase_date:n.purchase_date,notes:n.notes,items:n.items.map(p=>({product_id:Number(p.product_id),quantity:Number(p.quantity),unit:p.unit,rate:Number(p.rate),gst_rate:Number(p.gst_rate)}))})}),B=Number(n.pay_now||0);B>0&&(v!=null&&v.id)&&await g("/api/payments",{method:"POST",body:JSON.stringify({party_type:"supplier",party_id:Number(n.supplier_id),document_id:v.id,amount:B,payment_date:n.purchase_date,payment_mode:n.payment_mode,notes:`Paid with bill ${v.number||""}`})}),P(),x("Purchase saved & stock increased"),await t.reloadBoot(),e()}}})}r()}async function ma(e,t){async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const s=await g("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(n=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(n.supplier_name)}</div><div class="text-xs muted">${d(n.number)} · ${F(n.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${_(n.grand_total)}</div><span class="${vt(n.status)}">${d(n.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${n.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${n.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${n.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>ba(a,t),e.querySelectorAll(".po-conv").forEach(n=>{n.onclick=async()=>{await g(`/api/purchase-orders/${n.dataset.id}/convert`,{method:"POST",body:"{}"}),x("Converted to Purchase & stock increased"),await t.reloadBoot(),a()}}),e.querySelectorAll(".po-del").forEach(n=>{n.onclick=async()=>{await g(`/api/purchase-orders/${n.dataset.id}`,{method:"DELETE"}),x("Moved to trash"),a()}})}a()}function ba(e,t){var r,c,m;const a=((r=t.boot)==null?void 0:r.suppliers)||[],s=((c=t.boot)==null?void 0:c.products)||[],n={supplier_id:((m=a[0])==null?void 0:m.id)||"",order_date:j(),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].purchase_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function l(){A({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${a.map(o=>`<option value="${o.id}" ${String(o.id)===String(n.supplier_id)?"selected":""}>${d(o.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${n.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${n.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${n.items.map((o,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${d(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=o=>{n.supplier_id=o.target.value},document.getElementById("poDateInp").onchange=o=>{n.order_date=o.target.value},document.getElementById("poAddItemBtn").onclick=()=>gt({title:"Add PO Product",items:s,labelFn:o=>o.name,subFn:o=>`Buy: ${_(o.purchase_price||0)}`,onSelect:o=>{n.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.purchase_price||0),gst_rate:Number(o.gst_rate??18)}),l()}}),document.querySelectorAll(".po-rem").forEach(o=>{o.onclick=()=>{n.items.length>1&&(n.items.splice(Number(o.dataset.idx),1),l())}}),document.querySelectorAll(".po-qty").forEach(o=>{o.oninput=()=>{n.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".po-rate").forEach(o=>{o.oninput=()=>{n.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("poForm").onsubmit=async o=>{o.preventDefault(),await g("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(n.supplier_id),order_date:n.order_date,items:n.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),P(),x("Purchase Order saved"),e()}}})}l()}async function va(e,t){async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${G(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const s=await g("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(n=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(n.supplier_name||"-")}</div><div class="text-xs muted">${d(n.voucher_number)} · ${F(n.refund_date)} · ${d(n.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${_(n.amount)}</div><span class="${vt(n.status)}">${d(n.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${d(n.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${n.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(n=>{n.onclick=async()=>{await g(`/api/vendor-refund-vouchers/${n.dataset.id}`,{method:"DELETE"}),x("Deleted"),a()}}),document.getElementById("vrAddBtn").onclick=()=>{var l;const n=((l=t.boot)==null?void 0:l.suppliers)||[];A({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${n.map(r=>`<option value="${r.id}">${d(r.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${j()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async r=>{r.preventDefault();const c=Object.fromEntries(new FormData(r.target).entries()),m=n.find(o=>String(o.id)===String(c.supplier_id));await g("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(m==null?void 0:m.name)||""})}),P(),x("Vendor refund saved"),a()}}})}}a()}async function ya(e,t){let a="All",s=[];async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[r,c]=await Promise.all([g("/api/expenses"),g("/api/expense-categories").catch(()=>[])]);s=(c||[]).map(m=>m.name),s.length||(s=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),l(r)}function l(r){const c=r.filter(o=>a==="All"||o.category===a),m=c.reduce((o,b)=>o+Number(b.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${_(m)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...s].map(o=>`<button type="button" class="filter-chip ${a===o?"active":""}" data-ecat="${d(o)}">${d(o)}</button>`).join("")}
        </div>
        ${c.length?c.map(o=>`
          <div class="doc-card exp-row-card" data-id="${o.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(o.name||o.category)}</div><div class="text-xs muted">${d(o.category)} · ${F(o.expense_date)} ${o.vendor?`· ${d(o.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${_(o.amount)}</div><span class="${vt(o.status||"Paid")}">${d(o.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${d(o.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${o.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Ie(null,s,n),document.querySelectorAll("[data-ecat]").forEach(o=>{o.onclick=()=>{a=o.dataset.ecat,l(r)}}),e.querySelectorAll(".exp-row-card").forEach(o=>{o.onclick=b=>{if(b.target.closest(".exp-del-btn"))return;const i=c.find(u=>String(u.id)===o.dataset.id);i&&Ie(i,s,n)}}),e.querySelectorAll(".exp-del-btn").forEach(o=>{o.onclick=async()=>{await g(`/api/expenses/${o.dataset.id}`,{method:"DELETE"}),x("Moved to Restore Deleted Docs"),n()}})}n()}function Ie(e,t,a){const s=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];A({title:e?"Edit Business Expense":"Add Business Expense",html:`
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${d((e==null?void 0:e.name)||"")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${s.map(n=>`<option ${(e==null?void 0:e.category)===n?"selected":""}>${d(n)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${e?Number(e.amount||0):""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${d((e==null?void 0:e.expense_date)||j())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI","Bank Transfer","Cash","Card"].map(n=>`<option ${(e==null?void 0:e.payment_mode)===n?"selected":""}>${n}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${d((e==null?void 0:e.vendor)||"")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${e?"Update Expense":"Save Expense"}</button>
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async n=>{n.preventDefault();const l=JSON.stringify(Object.fromEntries(new FormData(n.target).entries()));e?await g(`/api/expenses/${e.id}`,{method:"PUT",body:l}):await g("/api/expenses",{method:"POST",body:l}),P(),x(e?"Expense updated":"Expense saved & synced"),a()}}})}async function fa(e,t){let a="",s="items";async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const[r,c]=await Promise.all([g("/api/products").catch(()=>{var m;return((m=t.boot)==null?void 0:m.products)||[]}),g("/api/inventory").catch(()=>[])]);l(Array.isArray(r)?r:[],Array.isArray(c)?c:[])}function l(r,c){const m=r.filter(u=>Number(u.current_stock||0)<=Number(u.minimum_stock||0)).length,o=r.reduce((u,v)=>u+Math.max(0,Number(v.current_stock||0))*Number(v.purchase_price||v.sale_price||0),0),b=r.filter(u=>!(s==="low"&&Number(u.current_stock||0)>Number(u.minimum_stock||0)||a&&!String((u.name||"")+(u.sku||"")+(u.hsn_sac||"")).toLowerCase().includes(a.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${r.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Stock Value</span><span>Low Stock Alerts</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${_(o)}</strong>
            <strong style="font-size:15px;color:${m?"#f87171":"#4ade80"}">${m} items</strong>
          </div>
        </section>

        <div class="filter-chips">
          <button type="button" class="filter-chip ${s==="items"?"active":""}" data-itab="items">All Items (${r.length})</button>
          <button type="button" class="filter-chip ${s==="low"?"active":""}" data-itab="low">Low Stock (${m})</button>
          <button type="button" class="filter-chip ${s==="moves"?"active":""}" data-itab="moves">Movements (${c.length})</button>
        </div>

        ${s!=="moves"?`
          <input class="input" id="invtSearch" value="${d(a)}" placeholder="Search item, SKU or HSN...">
          ${b.length?b.map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${d(u.name)}</div><div class="text-xs muted">HSN: ${d(u.hsn_sac||"-")} · GST ${Number(u.gst_rate||0)}% · Sale ${_(u.sale_price||0)}</div></div>
                <div style="text-align:right">
                  <div class="fw-700" style="color:${Number(u.current_stock||0)<=Number(u.minimum_stock||0)?"#dc2626":"#16a34a"}">${Number(u.current_stock||0)} ${d(u.primary_unit||"PCS")}</div>
                  <button type="button" class="text-xs fw-700 adj-stock-btn" style="color:#2563eb" data-id="${u.id}" data-name="${d(u.name)}">Adjust Stock</button>
                </div>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No items match filter.</div>'}
        `:`
          ${c.length?c.slice(0,40).map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${d(u.product_name||"Item")}</div><div class="text-xs muted">${d(u.transaction_type||"Adjustment")} · ${F(u.transaction_date)} ${u.reference_number?`· ${d(u.reference_number)}`:""}</div></div>
                <strong style="color:${Number(u.quantity_change)>=0?"#16a34a":"#dc2626"}">${Number(u.quantity_change)>=0?"+":""}${Number(u.quantity_change||0)}</strong>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No stock movements recorded yet.</div>'}
        `}
      </div>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-itab]").forEach(u=>{u.onclick=()=>{s=u.dataset.itab,l(r,c)}});const i=document.getElementById("invtSearch");i&&(i.oninput=u=>{a=u.target.value,l(r,c)}),document.getElementById("invtAddProdBtn").onclick=()=>Ut(t,n),e.querySelectorAll(".adj-stock-btn").forEach(u=>{u.onclick=()=>{A({title:`Adjust Stock — ${u.dataset.name}`,html:`<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
          </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async v=>{v.preventDefault();const B=Object.fromEntries(new FormData(v.target).entries());await g("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(u.dataset.id),quantity_change:Number(B.qty),notes:B.reason})}),P(),x("Stock updated"),await t.reloadBoot(),n()}}})}})}n()}async function ga(e,t){var r;let a="customer";const s=()=>{var c,m;return a==="customer"?((c=t.boot)==null?void 0:c.customers)||[]:((m=t.boot)==null?void 0:m.suppliers)||[]};let n=((r=s()[0])==null?void 0:r.id)||"";async function l(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back();const c=n?await g(`/api/ledger?party_type=${a}&party_id=${n}`).catch(()=>({entries:[]})):{entries:[]},m=c.entries||c.rows||(Array.isArray(c)?c:[]),o=s(),b=o.find(p=>String(p.id)===String(n)),i=m.reduce((p,w)=>p+Number(w.debit_amount??w.debit??0),0),u=m.reduce((p,w)=>p+Number(w.credit_amount??w.credit??0),0),v=c.closing_balance??(m.length?m[m.length-1].balance:0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div>
        ${m.length?'<button type="button" class="btn btn-sm btn-dark" id="ledPrintBtn">Print</button>':""}
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="customer"?"active":""}" data-pt="customer">Customers</button>
          <button type="button" class="filter-chip ${a==="supplier"?"active":""}" data-pt="supplier">Suppliers</button>
        </div>
        <select class="select" id="ledPartySel">
          ${o.length?o.map(p=>`<option value="${p.id}" ${String(p.id)===String(n)?"selected":""}>${d(p.name)}</option>`).join(""):`<option value="">No ${a}s found</option>`}
        </select>

        ${m.length?`
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${_(i)}</strong>
              <strong>${_(u)}</strong>
              <strong style="color:#f5c518">${_(v||0)}</strong>
            </div>
          </section>`:""}

        ${m.length?m.map(p=>{const w=Number(p.debit_amount??p.debit??0),h=Number(p.credit_amount??p.credit??0),q=p.transaction_type||p.particulars||p.description||p.type||"Entry",S=p.entry_date||p.date,y=p.voucher_no||p.ref||"";return`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(q)}</div><div class="text-xs muted">${F(S)} ${y?`· ${d(y)}`:""}</div></div>
              <div style="text-align:right">
                ${w?`<div class="text-xs" style="color:#16a34a">Dr ${_(w)}</div>`:""}
                ${h?`<div class="text-xs" style="color:#dc2626">Cr ${_(h)}</div>`:""}
                ${p.balance!==void 0?`<div class="fw-700 text-xs">Bal ${_(p.balance)}</div>`:""}
              </div>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>'}
      </div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-pt]").forEach(p=>{p.onclick=()=>{var w;a=p.dataset.pt,n=((w=s()[0])==null?void 0:w.id)||"",l()}}),document.getElementById("ledPartySel").onchange=p=>{n=p.target.value,l()};const B=document.getElementById("ledPrintBtn");B&&(B.onclick=()=>{var w;const p={number:`LEDGER-${n}`,invoice_date:j(),customer_name:(b==null?void 0:b.name)||"Party Ledger",taxable_total:v||0,grand_total:v||0,items:m.map(h=>({product_name:`${F(h.entry_date||h.date)} · ${h.transaction_type||h.particulars||"Entry"} (${h.voucher_no||h.ref||""})`,quantity:1,unit:"-",rate:Number(h.debit_amount??h.debit??0)||Number(h.credit_amount??h.credit??0),total:Number(h.balance??0)}))};ut(X(p,(w=t.boot)==null?void 0:w.business,"Party Ledger Statement"),`Ledger-${(b==null?void 0:b.name)||""}`)})}l()}async function ha(e,t){let a="customers",s="";async function n(){var c,m,o,b,i,u;const l=a==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:a==="suppliers"?((m=t.boot)==null?void 0:m.suppliers)||[]:((o=t.boot)==null?void 0:o.products)||[],r=l.filter(v=>!s||String((v.name||"")+(v.phone||"")+(v.gstin||"")+(v.hsn_sac||"")).toLowerCase().includes(s.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=t.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${a==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((i=t.boot)==null?void 0:i.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${a==="products"?"active":""}" data-mtab="products">Products (${(((u=t.boot)==null?void 0:u.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${d(s)}" placeholder="Search ${a}...">
        ${r.length?r.map(v=>`
          <div class="doc-card mas-row-card" data-id="${v.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(v.name)}</div><div class="text-xs muted">${d(v.gstin||v.hsn_sac||v.state||"-")}</div></div>
              ${a==="products"?`<div style="text-align:right"><strong>${_(v.sale_price)}</strong><div class="text-xs muted">Stock ${Number(v.current_stock??0)}</div></div>`:`<span class="text-xs muted">${d(v.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${a} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=v=>{s=v.target.value,n()},e.querySelectorAll("[data-mtab]").forEach(v=>{v.onclick=()=>{a=v.dataset.mtab,s="",n()}}),e.querySelectorAll(".mas-row-card").forEach(v=>{v.onclick=()=>{const B=l.find(p=>String(p.id)===v.dataset.id);B&&Ee(a,B,t,n)}}),document.getElementById("masAddBtn").onclick=()=>{if(a==="customers")return oe(t,n);if(a==="products")return Ut(t,n);Ee("suppliers",null,t,n)}}n()}function Ee(e,t,a,s){if(e==="products"){A({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${d((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${Ct.map(r=>`<option value="${r}" ${Number((t==null?void 0:t.gst_rate)??18)===r?"selected":""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${Ht.map(r=>`<option ${(t==null?void 0:t.primary_unit)===r?"selected":""}>${r}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${d((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=P);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await g(`/api/products/${t.id}`,{method:"DELETE"}),await a.reloadBoot(),P(),x("Product deleted"),s()}),document.getElementById("masProdForm").onsubmit=async m=>{m.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await g(`/api/products/${t.id}`,{method:"PUT",body:o}):await g("/api/products",{method:"POST",body:o}),await a.reloadBoot(),P(),x("Product saved"),s()}}});return}const n=e==="customers"?"/api/customers":"/api/suppliers",l=e==="customers"?"Customer":"Vendor";A({title:t?`Edit ${l}`:`Add New ${l}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${d((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${d((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${d((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${d((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Et.map(r=>{var c,m;return`<option ${r===((t==null?void 0:t.state)||((m=(c=a.boot)==null?void 0:c.business)==null?void 0:m.state)||"Maharashtra")?"selected":""}>${d(r)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${d((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=P);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await g(`${n}/${t.id}`,{method:"DELETE"}),await a.reloadBoot(),P(),x(`${l} deleted`),s()}),document.getElementById("masPartyForm").onsubmit=async m=>{m.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await g(`${n}/${t.id}`,{method:"PUT",body:o}):await g(n,{method:"POST",body:o}),await a.reloadBoot(),P(),x(`${l} saved`),s()}}})}async function wa(e,t){let a="sales";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const n=await g(`/api/reports/${a}`);let l=[];if(a==="gst"&&n&&!Array.isArray(n)&&(n.outward||n.inward)){const c=n.outward||{},m=n.inward||{},o=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),b=Number(m.cgst||0)+Number(m.sgst||0)+Number(m.igst||0)+Number(m.cess||0);l=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((o-b).toFixed(2))}]}else l=Array.isArray(n)?n:n.rows||[];const r=a==="gst"&&l.length?Number(l[l.length-1].amount||0):l.reduce((c,m)=>c+Number(m.grand_total??m.amount??m.balance??m.stock_value??m.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,m])=>`
            <button type="button" class="filter-chip ${a===c?"active":""}" data-rtype="${c}">${m}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${a.toUpperCase()} (${l.length} rows)</span><strong style="color:#f5c518">${_(r)}</strong></div>
        </section>
        ${l.length?l.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${d(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${_(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{a=c.dataset.rtype,s()}})}s()}async function xa(e,t){async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const s=await g("/api/banking"),n=s.accounts||[],l=s.transactions||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${n.length})</h2>
          ${n.map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${d(r.account_name||r.bank_name)}</div><div class="text-xs muted">${d(r.account_type||"Bank")} ${r.ifsc?`· ${d(r.ifsc)}`:""}</div></div>
              <strong>${_(r.current_balance??r.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${l.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${l.slice(0,20).map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${d(r.party_name||r.description||r.txn_type)}</div><div class="text-xs muted">${F(r.txn_date)} · ${d(r.txn_type)}</div></div>
              <strong style="color:${r.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${_(r.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{A({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async r=>{r.preventDefault(),await g("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),P(),x("Account saved"),a()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!n.length)return x("Add an account first");A({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${n.map(r=>`<option value="${r.id}">${d(r.account_name||r.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${j()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async r=>{r.preventDefault(),await g("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),P(),x("Transaction saved"),a()}}})}}a()}async function $a(e,t){let a="coa";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[l,r,c,m]=await Promise.all([g("/api/chart-of-accounts").catch(()=>[]),g("/api/journal-entries").catch(()=>[]),g("/api/accounting-reports").catch(()=>[]),g("/api/reports/profit").catch(()=>[])]);n(Array.isArray(l)?l:l.rows||[],Array.isArray(r)?r:r.rows||[],Array.isArray(c)?c:[],Array.isArray(m)?m:[])}function n(l,r,c,m){const o=p=>l.filter(w=>String(w.account_type||w.type||"").toLowerCase()===p).reduce((w,h)=>w+Number(h.closing_balance??h.balance??0),0),b=o("asset"),i=o("liability")+o("equity"),u=o("income"),v=o("expense"),B=m.reduce((p,w)=>p+Number(w.profit||0),0)||u-v;e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${a==="journal"?"+ Journal":a==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="coa"?"active":""}" data-at="coa">Chart of Accounts (${l.length})</button>
          <button type="button" class="filter-chip ${a==="journal"?"active":""}" data-at="journal">Journal (${r.length})</button>
          <button type="button" class="filter-chip ${a==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${a==="coa"?l.length?l.slice(0,60).map(p=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${d(p.account_name||p.name)}</div><div class="text-xs muted">${d(p.account_group||p.type||"")} · ${d(p.account_type||"")}</div></div><strong>${_(p.closing_balance??p.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${a==="journal"?r.length?r.slice(0,50).map(p=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${d(p.entry_name||p.journal_no||p.narration||"Journal")}</div><div class="text-xs muted">${d(p.journal_no||"")} · ${F(p.entry_date)}${p.debit_account_name?` · ${d(p.debit_account_name)} → ${d(p.credit_account_name||"")}`:""}</div></div><strong>${_(p.amount||p.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${a==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${_(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${_(i)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${_(u)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${_(v)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${B>=0?"#16a34a":"#dc2626"}">${_(B)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${c.length})</h2>
            ${c.length?c.map(p=>`
              <div class="list-row">
                <div><div class="fw-700">${d(p.report_name)}</div><div class="text-xs muted">${d(p.reference_no)} · ${d(p.date_range)}</div></div>
                <span class="chip chip-paid">${d(p.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(p=>{p.onclick=()=>{a=p.dataset.at,n(l,r,c,m)}}),document.getElementById("accTopAddBtn").onclick=async()=>{a==="coa"?A({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async p=>{p.preventDefault(),await g("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(p.target).entries()))}),P(),x("Account added"),s()}}}):a==="journal"?A({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${l.map(p=>`<option value="${p.id}">${d(p.account_name||p.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${l.map(p=>`<option value="${p.id}">${d(p.account_name||p.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${j()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async p=>{p.preventDefault(),await g("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(p.target).entries()))}),P(),x("Journal posted"),s()}}}):(await g("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${j()})`,date_range:`${j()} to ${j()}`,data:{assets:b,liabilities:i,income:u,expense:v,profitNet:B}})}),x("Accounting snapshot saved"),s())}}s()}async function _a(e,t){var n;const a=((n=t.boot)==null?void 0:n.business)||{},s=await g("/api/digital-signature/profile").catch(()=>({}));e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="dsBackBtn">←</button><h1>Digital Signature</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Authorised Signatory Profile</h2>
        <form id="dsForm">
          <div class="field"><label>Authorised Signatory Name</label><input class="input" name="signer_name" value="${d(s.signer_name||a.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${d(s.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${s.id_type==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${s.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${s.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Certificate / Reference ID (Masked)</label><input class="input" name="masked_id" value="${d(s.masked_id||"")}" placeholder="e.g. XXXX-1234"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Signatory Profile</button>
        </form>
        <p class="text-xs muted" style="margin:10px 0 0;line-height:1.5">Authorised signatory details appear automatically in PDF invoice footers when signature is enabled.</p>
      </section>
    </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsForm").onsubmit=async l=>{l.preventDefault(),await g("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(l.target).entries()))}),x("Signatory profile saved")}}async function Ba(e,t){async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const n=(await g("/api/staff")).rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${n.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${n.length?n.map(r=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(r.name)}</div><div class="text-xs muted">${d(r.mobile)} ${r.email?`· ${d(r.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${d(r.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${r.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${r.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const l=(r=null)=>{A({title:r?`Edit ${r.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${d((r==null?void 0:r.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${d((r==null?void 0:r.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${d((r==null?void 0:r.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((r==null?void 0:r.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${r?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(c.target).entries());m.password||delete m.password,r?await g(`/api/staff/${r.id}`,{method:"PUT",body:JSON.stringify(m)}):await g("/api/staff",{method:"POST",body:JSON.stringify(m)}),P(),x("Staff saved"),a()}}})};document.getElementById("stfAddBtn").onclick=()=>l(null),e.querySelectorAll(".stf-edit-btn").forEach(r=>{r.onclick=()=>{const c=n.find(m=>String(m.id)===r.dataset.id);c&&l(c)}}),e.querySelectorAll(".stf-del-btn").forEach(r=>{r.onclick=async()=>{await g(`/api/staff/${r.dataset.id}`,{method:"DELETE"}),x("Staff removed"),a()}})}a()}async function ka(e,t){let a="records";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[l,r,c]=await Promise.all([g("/api/gst-filing/session").catch(()=>null),g("/api/gst-filing/records").catch(()=>[]),g("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);n(l,Array.isArray(r)?r:[],c)}function n(l,r,c){var o,b,i,u,v,B;const m=c.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${l!=null&&l.gstin?`GSTIN ${d(l.gstin)} · User: ${d(l.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${l!=null&&l.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${r.length})</button>
          <button type="button" class="filter-chip ${a==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${m.length})</button>
        </div>
        ${a==="records"?r.length?r.map(p=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(p.supplier_name||p.supplier_gstin)}</div><div class="text-xs muted">${d(p.return_type)} · ${d(p.invoice_number)} · ${F(p.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${_(p.taxable_amount??p.taxable_value??0)}</strong><div class="text-xs muted">Tax ${_(p.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${p.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((o=c.summary)==null?void 0:o.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=c.summary)==null?void 0:b.mismatch)??((i=c.summary)==null?void 0:i.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((u=c.summary)==null?void 0:u.missing)??(((v=c.summary)==null?void 0:v.missing_in_books)??0)+(((B=c.summary)==null?void 0:B.missing_in_portal)??0)}</strong></div>
          </section>
          ${m.slice(0,40).map(p=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${d(p.supplier_name||p.supplier_gstin||"-")}</div><div class="text-xs muted">${d(p.invoice_number)} · Portal ${_(p.portal_tax||0)} vs Books ${_(p.books_tax||0)}</div></div>
                <span class="${vt(p.status==="Matched"?"Paid":"Cancelled")}">${d(p.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(p=>{p.onclick=()=>{a=p.dataset.gt,n(l,r,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var p,w;A({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${d((l==null?void 0:l.gstin)||((w=(p=t.boot)==null?void 0:p.business)==null?void 0:w.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${d((l==null?void 0:l.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async h=>{h.preventDefault(),await g("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(h.target).entries()),connected:!0})}),P(),x("GST session saved"),s()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{A({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${j().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${j()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async p=>{p.preventDefault(),await g("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(p.target).entries()))}),P(),x("Record added"),s()}}})},e.querySelectorAll(".gst-del-rec").forEach(p=>{p.onclick=async()=>{await g(`/api/gst-filing/records/${p.dataset.id}`,{method:"DELETE"}),x("Removed"),s()}})}s()}async function Sa(e,t){const a=await g("/api/tax-settings");e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="taxBackBtn">←</button><h1>Tax &amp; Auto-Sync Settings</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <form id="mobTaxForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${d(a.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${d(a.pan||"")}"></div>
          <div class="list-row"><span>Tax-Inclusive Pricing Default</span><label class="switch"><input type="checkbox" name="tax_inclusive_default" ${Number(a.tax_inclusive_default)?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Invoice Auto-Sync Enabled</span><label class="switch"><input type="checkbox" name="invoice_autosync" ${Number(a.invoice_autosync)?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:10px"><label>Default Invoice Terms</label><textarea class="textarea" name="terms_conditions">${d(a.terms_conditions||"")}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Tax Settings</button>
        </form>
      </section>
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async s=>{s.preventDefault();const n=s.target;await g("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:n.gstin.value.trim(),pan:n.pan.value.trim(),tax_inclusive_default:n.tax_inclusive_default.checked?1:0,invoice_autosync:n.invoice_autosync.checked?1:0,terms_conditions:n.terms_conditions.value})}),x("Tax settings synced"),await t.reloadBoot()}}async function Ia(e,t){async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const s=await g("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${s.length})</h1></div>
        ${s.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${s.length?s.map(l=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${d(l.doc_type)} · ${d(l.doc_number)}</div><div class="text-xs muted">${d(l.party_name||"-")} · Deleted ${F(l.deleted_date)}</div></div>
              <strong>${_(l.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${l.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${l.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const n=document.getElementById("resAllBtn");n&&(n.onclick=async()=>{await g("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:s.map(l=>l.id)})}),x("All documents restored"),await t.reloadBoot(),a()}),e.querySelectorAll(".res-ok-btn").forEach(l=>{l.onclick=async()=>{await g(`/api/deleted-documents/${l.dataset.id}/restore`,{method:"POST",body:"{}"}),x("Document restored & synced"),await t.reloadBoot(),a()}}),e.querySelectorAll(".res-perm-btn").forEach(l=>{l.onclick=async()=>{await g(`/api/deleted-documents/${l.dataset.id}`,{method:"DELETE"}),x("Removed permanently"),a()}})}a()}const Re=document.getElementById("app"),Kt={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},xt=new Map;let $t=null,Pe=0;function Ea(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],a=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #draftCloseBtn, #qDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return a?a.click():t.remove(),!0}const C={boot:null,activeTab:"home",screen:"home",params:{},history:[]},O={get boot(){return C.boot},getScreenState(e,t={}){return xt.has(e)||xt.set(e,{...t}),xt.get(e)},setScreenState(e,t={}){const a=xt.get(e)||{};xt.set(e,{...a,...t})},navigate(e,t={}){if(!(C.screen===e&&JSON.stringify(C.params||{})===JSON.stringify(t||{}))){const s=window.scrollY||document.documentElement.scrollTop||0;C.history.push({tab:C.activeTab,screen:C.screen,params:C.params,scrollY:s}),C.history.length>50&&C.history.shift()}["home","pay","settings"].includes(e)&&(C.activeTab=e),C.screen=e,C.params=t,Kt[C.activeTab]={screen:e,params:t},$t=0,st()},switchTab(e){if(e==="contact"){ue(O);return}const t=Kt[e]||{screen:e,params:{}};if(e!==C.activeTab||t.screen!==C.screen){const a=window.scrollY||document.documentElement.scrollTop||0;C.history.push({tab:C.activeTab,screen:C.screen,params:C.params,scrollY:a}),C.history.length>50&&C.history.shift()}C.activeTab=e,C.screen=t.screen,C.params=t.params,$t=0,st()},back(e={}){if(Y){mt();return}if(document.getElementById("nbSheetBackdrop")){P();return}if(Ea())return;const t=C.history.pop();if(t){C.activeTab=t.tab,C.screen=t.screen,C.params=t.params||{},Kt[t.tab]={screen:t.screen,params:t.params||{}},$t=Number(t.scrollY||0),st();return}if(C.screen!=="home"){C.activeTab="home",C.screen="home",C.params={},$t=0,st();return}if(e.fromHardwareBack){const a=Date.now();a-Pe<2e3?Zt.exitApp():(Pe=a,x("Press back again to exit"))}},rerender(){st()},async reloadBoot(){C.boot=await g("/api/bootstrap")},openDrawer(){Pa()},async logout(){await g("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),R.token="",await J.clearToken(),C.boot=null,C.history=[],xt.clear(),Rt()}};function Rt(){mt(),P(),En(Re,{onLoginSuccess:async()=>{await O.reloadBoot(),C.activeTab="home",C.screen="home",C.history=[],st()}})}let Y=null;function mt(){Y&&(Y.remove(),Y=null)}function Pa(){var a,s;mt();const e=((a=C.boot)==null?void 0:a.business)||{},t=((s=C.boot)==null?void 0:s.current_user)||{};Y=document.createElement("div"),Y.className="drawer-backdrop",Y.innerHTML=`
    <aside class="drawer-panel">
      <div style="padding:18px 16px;border-bottom:1px solid rgba(255,255,255,0.12)">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:40px;height:40px;border-radius:12px;background:#f5c518;color:#171022;display:grid;place-items:center;font-weight:900">NB</div>
          <div>
            <div style="font-weight:800;font-size:15px">Nest Books</div>
            <div class="text-xs" style="color:#f5c518">${d(e.name||"GST Invoice Manager")}</div>
          </div>
        </div>
        <div class="text-xs" style="color:#cbd5e1;margin-top:8px">${d(t.name||"")} (${d(t.role||"Owner")})</div>
      </div>
      <button class="drawer-item" data-dn="home"><span>Home</span><span>›</span></button>
      <button class="drawer-item" data-dn="dashboard"><span>Business Overview Dashboard</span><span>›</span></button>
      <button class="drawer-item" data-dn="invoices"><span>Tax &amp; Retail Invoices</span><span>›</span></button>
      <button class="drawer-item" data-dn="quotations"><span>Quotations</span><span>›</span></button>
      <button class="drawer-item" data-dn="purchases"><span>Purchases &amp; Expenses</span><span>›</span></button>
      <button class="drawer-item" data-dn="inventory"><span>Inventory &amp; Stock</span><span>›</span></button>
      <button class="drawer-item" data-dn="ledgers"><span>Party Ledgers</span><span>›</span></button>
      <button class="drawer-item" data-dn="banking"><span>Banking &amp; Accounting</span><span>›</span></button>
      <button class="drawer-item" data-dn="gst-filing"><span>GST Filing</span><span>›</span></button>
      <button class="drawer-item" data-dn="restore-deleted"><span>Restore Deleted Docs</span><span>›</span></button>
      <button class="drawer-item" id="drawerSwitchBiz"><span>Switch Company</span><span>▾</span></button>
      <button class="drawer-item" id="drawerSupport"><span>Talk To Our Expert</span><span>›</span></button>
      <button class="drawer-item" style="color:#fca5a5" id="drawerLogout"><span>Logout</span><span>⇥</span></button>
    </aside>`,Y.onclick=n=>{n.target===Y&&mt()},document.body.appendChild(Y),Y.querySelectorAll("[data-dn]").forEach(n=>{n.onclick=()=>{mt(),O.navigate(n.dataset.dn)}}),Y.querySelector("#drawerSwitchBiz").onclick=()=>{mt(),zt(O)},Y.querySelector("#drawerSupport").onclick=()=>{mt(),ue(O)},Y.querySelector("#drawerLogout").onclick=()=>{mt(),O.logout()}}function Ot(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const Ne={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function st(){const e=C.screen==="invoice-create"||C.screen==="quotation-create"||C.screen==="einvoice-setup";Re.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${R.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${C.activeTab==="home"?"active":""}" data-tab="home">${Ot(H.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${C.activeTab==="pay"?"active":""}" data-tab="pay">${Ot(H.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${C.activeTab==="settings"?"active":""}" data-tab="settings">${Ot(H.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Ot(H.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>O.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(r=>{r.onclick=()=>O.switchTab(r.dataset.tab)});const a=document.getElementById("screenContent"),s=C.screen,n=()=>s==="home"?_e(a,O):s==="all-modules"?Nn(a,O):s==="dashboard"?Tn(a,O):s==="pay"?An(a,O):s==="settings"?Dn(a,O):s==="help-center"?Wn(a,O):s==="invoice-create"?aa(a,O,C.params):s==="invoices"?ke(a,O,"all"):s==="retail"?ke(a,O,"retail"):s==="quotations"?Yn(a,O):s==="quotation-create"?la(a,O,C.params):s==="einvoice-setup"?Pn(a,O):s==="payment-receipts"?Se(a,O,"customer","Payment Receipts"):s==="payments-made"?Se(a,O,"supplier","Payments Made"):s==="sales-orders"?ta(a,O):s==="purchases"?ca(a,O):s==="purchase-orders"?ma(a,O):s==="vendor-refund-vouchers"?va(a,O):s==="expenses"?ya(a,O):s==="inventory"?fa(a,O):s==="ledgers"?ga(a,O):s==="masters"?ha(a,O):s==="reports"?wa(a,O):s==="banking"?xa(a,O):s==="accounting"?$a(a,O):s==="digital-signature"?_a(a,O):s==="staff"?Ba(a,O):s==="gst-filing"?ka(a,O):s==="tax-settings"?Sa(a,O):s==="restore-deleted"?Ia(a,O):Ne[s]?Xn(a,O,Ne[s]):_e(a,O),l=$t;$t=null,Promise.resolve(n()).then(()=>{l!==null&&(window.scrollTo(0,l),setTimeout(()=>window.scrollTo(0,l),120))}).catch(r=>{if(x((r==null?void 0:r.message)||"Failed to load screen"),!a)return;a.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${d((r==null?void 0:r.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${d(R.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const c=document.getElementById("errBackBtn"),m=document.getElementById("errBack2Btn"),o=document.getElementById("errRetryBtn");c&&(c.onclick=()=>O.back()),m&&(m.onclick=()=>O.back()),o&&(o.onclick=()=>st())})}async function Na(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function Ta(){await Na(),await Ze(),/^http:\/\/192\.168\.1\.16:4173$/i.test(R.serverUrl||"")&&(R.serverUrl="https://nstbooks.flybirdmedia.online",await J.setServerUrl(R.serverUrl)),R.onUnauthorized=()=>{x("Session expired — sign in again"),Rt()},R.onNetworkChange=()=>{C.boot&&st()};try{await he.setStyle({style:Xt.Light}),await he.setBackgroundColor({color:"#F5C518"})}catch{}try{Zt.addListener("appStateChange",async({isActive:e})=>{if(e&&R.token&&C.boot)try{C.boot=await g("/api/bootstrap",{timeoutMs:8e3}),st()}catch{}}),Zt.addListener("backButton",()=>{O.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{fe.hide().catch(()=>{})},350),R.token)try{C.boot=await g("/api/bootstrap",{timeoutMs:8e3}),st()}catch(e){x((e==null?void 0:e.message)||"Please sign in"),Rt()}else Rt();try{await fe.hide()}catch{}}Ta();export{xe as E,le as W,ct as _,Je as b};
