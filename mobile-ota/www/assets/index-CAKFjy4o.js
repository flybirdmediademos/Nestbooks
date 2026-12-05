(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=n(a);fetch(a.href,l)}})();const Ge="modulepreload",We=function(e,t){return new URL(e,t).href},ye={},ct=function(t,n,s){let a=Promise.resolve();if(n&&n.length>0){const d=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),m=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=Promise.allSettled(n.map(o=>{if(o=We(o,s),o in ye)return;ye[o]=!0;const b=o.endsWith(".css"),i=b?'[rel="stylesheet"]':"";if(!!s)for(let k=d.length-1;k>=0;k--){const p=d[k];if(p.href===o&&(!b||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${i}`))return;const v=document.createElement("link");if(v.rel=b?"stylesheet":Ge,b||(v.as="script"),v.crossOrigin="",v.href=o,m&&v.setAttribute("nonce",m),document.head.appendChild(v),b)return new Promise((k,p)=>{v.addEventListener("load",k),v.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${o}`)))})}))}function l(d){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=d,window.dispatchEvent(c),!c.defaultPrevented)throw d}return a.then(d=>{for(const c of d||[])c.status==="rejected"&&l(c.reason);return t().catch(l)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Qe=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},s=(l,d)=>{n.platforms.set(l,d)},a=l=>{n.platforms.has(l)&&(n.currentPlatform=n.platforms.get(l))};return n.addPlatform=s,n.setPlatform=a,n},Ve=e=>e.CapacitorPlatforms=Qe(e),Ae=Ve(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Ae.addPlatform;Ae.setPlatform;var kt;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(kt||(kt={}));class Bt extends Error{constructor(t,n,s){super(t),this.message=t,this.code=n,this.data=s}}const Je=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Ye=e=>{var t,n,s,a,l;const d=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},m=c.Plugins=c.Plugins||{},o=e.CapacitorPlatforms,b=()=>d!==null?d.name:Je(e),i=((t=o==null?void 0:o.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||b,u=()=>i()!=="web",v=((n=o==null?void 0:o.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||u,k=$=>{const P=y.get($);return!!(P!=null&&P.platforms.has(i())||h($))},p=((s=o==null?void 0:o.currentPlatform)===null||s===void 0?void 0:s.isPluginAvailable)||k,x=$=>{var P;return(P=c.PluginHeaders)===null||P===void 0?void 0:P.find(D=>D.name===$)},h=((a=o==null?void 0:o.currentPlatform)===null||a===void 0?void 0:a.getPluginHeader)||x,q=$=>e.console.error($),S=($,P,D)=>Promise.reject(`${D} does not have an implementation of "${P}".`),y=new Map,_=($,P={})=>{const D=y.get($);if(D)return console.warn(`Capacitor plugin "${$}" already registered. Cannot register plugins twice.`),D.proxy;const L=i(),z=h($);let M;const N=async()=>(!M&&L in P?M=typeof P[L]=="function"?M=await P[L]():M=P[L]:d!==null&&!M&&"web"in P&&(M=typeof P.web=="function"?M=await P.web():M=P.web),M),I=(W,Q)=>{var K,Z;if(z){const tt=z==null?void 0:z.methods.find(V=>Q===V.name);if(tt)return tt.rtype==="promise"?V=>c.nativePromise($,Q.toString(),V):(V,lt)=>c.nativeCallback($,Q.toString(),V,lt);if(W)return(K=W[Q])===null||K===void 0?void 0:K.bind(W)}else{if(W)return(Z=W[Q])===null||Z===void 0?void 0:Z.bind(W);throw new Bt(`"${$}" plugin is not implemented on ${L}`,kt.Unimplemented)}},U=W=>{let Q;const K=(...Z)=>{const tt=N().then(V=>{const lt=I(V,W);if(lt){const yt=lt(...Z);return Q=yt==null?void 0:yt.remove,yt}else throw new Bt(`"${$}.${W}()" is not implemented on ${L}`,kt.Unimplemented)});return W==="addListener"&&(tt.remove=async()=>Q()),tt};return K.toString=()=>`${W.toString()}() { [capacitor code] }`,Object.defineProperty(K,"name",{value:W,writable:!1,configurable:!1}),K},it=U("addListener"),pt=U("removeListener"),Vt=(W,Q)=>{const K=it({eventName:W},Q),Z=async()=>{const V=await K;pt({eventName:W,callbackId:V},Q)},tt=new Promise(V=>K.then(()=>V({remove:Z})));return tt.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Z()},tt},xt=new Proxy({},{get(W,Q){switch(Q){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return z?Vt:it;case"removeListener":return pt;default:return U(Q)}}});return m[$]=xt,y.set($,{name:$,proxy:xt,platforms:new Set([...Object.keys(P),...z?[L]:[]])}),xt},f=((l=o==null?void 0:o.currentPlatform)===null||l===void 0?void 0:l.registerPlugin)||_;return c.convertFileSrc||(c.convertFileSrc=$=>$),c.getPlatform=i,c.handleError=q,c.isNativePlatform=v,c.isPluginAvailable=p,c.pluginMethodNoop=S,c.registerPlugin=f,c.Exception=Bt,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},Ke=e=>e.Capacitor=Ye(e),Lt=Ke(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),st=Lt.registerPlugin;Lt.Plugins;class re{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let s=!1;this.listeners[t]||(this.listeners[t]=[],s=!0),this.listeners[t].push(n);const l=this.windowListeners[t];l&&!l.registered&&this.addWindowListener(l),s&&this.sendRetainedArgumentsForEvent(t);const d=async()=>this.removeListener(t,n);return Promise.resolve({remove:d})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,s){const a=this.listeners[t];if(!a){if(s){let l=this.retainedEventArguments[t];l||(l=[]),l.push(n),this.retainedEventArguments[t]=l}return}a.forEach(l=>l(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:s=>{this.notifyListeners(n,s)}}}unimplemented(t="not implemented"){return new Lt.Exception(t,kt.Unimplemented)}unavailable(t="not available"){return new Lt.Exception(t,kt.Unavailable)}async removeListener(t,n){const s=this.listeners[t];if(!s)return;const a=s.indexOf(n);this.listeners[t].splice(a,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(s=>{this.notifyListeners(t,s)}))}}const fe=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ge=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Ze extends re{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(s=>{if(s.length<=0)return;let[a,l]=s.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=ge(a).trim(),l=ge(l).trim(),n[a]=l}),n}async setCookie(t){try{const n=fe(t.key),s=fe(t.value),a=`; expires=${(t.expires||"").replace("expires=","")}`,l=(t.path||"/").replace("path=",""),d=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${s||""}${a}; path=${l}; ${d};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}st("CapacitorCookies",{web:()=>new Ze});const Xe=async e=>new Promise((t,n)=>{const s=new FileReader;s.onload=()=>{const a=s.result;t(a.indexOf(",")>=0?a.split(",")[1]:a)},s.onerror=a=>n(a),s.readAsDataURL(e)}),tn=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(a=>a.toLocaleLowerCase()).reduce((a,l,d)=>(a[l]=e[t[d]],a),{})},en=(e,t=!0)=>e?Object.entries(e).reduce((s,a)=>{const[l,d]=a;let c,m;return Array.isArray(d)?(m="",d.forEach(o=>{c=t?encodeURIComponent(o):o,m+=`${l}=${c}&`}),m.slice(0,-1)):(c=t?encodeURIComponent(d):d,m=`${l}=${c}`),`${s}&${m}`},"").substr(1):null,nn=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),a=tn(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(a.includes("application/x-www-form-urlencoded")){const l=new URLSearchParams;for(const[d,c]of Object.entries(e.data||{}))l.set(d,c);n.body=l.toString()}else if(a.includes("multipart/form-data")||e.data instanceof FormData){const l=new FormData;if(e.data instanceof FormData)e.data.forEach((c,m)=>{l.append(m,c)});else for(const c of Object.keys(e.data))l.append(c,e.data[c]);n.body=l;const d=new Headers(n.headers);d.delete("content-type"),n.headers=d}else(a.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class an extends re{async request(t){const n=nn(t,t.webFetchExtra),s=en(t.params,t.shouldEncodeUrlParams),a=s?`${t.url}?${s}`:t.url,l=await fetch(a,n),d=l.headers.get("content-type")||"";let{responseType:c="text"}=l.ok?t:{};d.includes("application/json")&&(c="json");let m,o;switch(c){case"arraybuffer":case"blob":o=await l.blob(),m=await Xe(o);break;case"json":m=await l.json();break;case"document":case"text":default:m=await l.text()}const b={};return l.headers.forEach((i,u)=>{b[u]=i}),{data:m,headers:b,status:l.status,url:l.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}st("CapacitorHttp",{web:()=>new an});const te=st("App",{web:()=>ct(()=>import("./web-CyDtEo_H.js"),[],import.meta.url).then(e=>new e.AppWeb)}),he=st("SplashScreen",{web:()=>ct(()=>import("./web-Bitbv0lx.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var ee;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ee||(ee={}));var xe;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(xe||(xe={}));const we=st("StatusBar"),$e=st("Network",{web:()=>ct(()=>import("./web-BUut9WWu.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),ce=st("Preferences",{web:()=>ct(()=>import("./web-CphMNAf_.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function qt(e,t){const n=t==null?"":String(t);try{await ce.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function Ot(e,t=""){try{const{value:n}=await ce.get({key:e});return n??t}catch{return localStorage.getItem(e)??t}}async function sn(e){try{await ce.remove({key:e})}catch{localStorage.removeItem(e)}}function ue(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const J={getServerUrl:()=>Ot("nb_server_url",ue()),setServerUrl:e=>qt("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>Ot("nb_auth_token",""),setToken:e=>qt("nb_auth_token",e),clearToken:()=>sn("nb_auth_token"),getBusinessId:()=>Ot("nb_business_id",""),setBusinessId:e=>qt("nb_business_id",e?String(e):""),getLastIdentifier:()=>Ot("nb_last_identifier",""),setLastIdentifier:e=>qt("nb_last_identifier",e||"")},R={serverUrl:ue(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function on(){R.serverUrl=await J.getServerUrl(),R.token=await J.getToken(),R.businessId=await J.getBusinessId();try{const e=await $e.getStatus();R.online=!!e.connected,$e.addListener("networkStatusChange",t=>{R.online=!!t.connected,R.onNetworkChange&&R.onNetworkChange(R.online)})}catch{R.online=typeof navigator<"u"?navigator.onLine:!0}}function zt(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${R.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function g(e,t={}){const n=R.serverUrl||ue(),s={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};R.token&&(s.Authorization=`Bearer ${R.token}`),R.businessId&&(s["X-Business-Id"]=String(R.businessId));const a=Number(t.timeoutMs||15e3),l=new AbortController,d=setTimeout(()=>l.abort(),a);let c;try{c=await fetch(`${n}${e}`,{cache:"no-store",...t,headers:s,signal:l.signal})}catch(o){throw(o==null?void 0:o.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(d)}const m=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw R.token="",await J.clearToken(),R.onUnauthorized&&R.onUnauthorized(),new Error(m.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(m.error||`Request failed (${c.status})`);return m}async function ln(e){const t=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,s=setTimeout(()=>n.abort(),1e4);try{const a=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}catch(a){throw(a==null?void 0:a.name)==="AbortError"?new Error("Connection timed out (10s)"):a}finally{clearTimeout(s)}}const dn=st("Browser",{web:()=>ct(()=>import("./web-Ba2o6ufr.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),rn=st("Share",{web:()=>ct(()=>import("./web-m14QTVkH.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var ne;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(ne||(ne={}));var Be;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(Be||(Be={}));const cn=st("Filesystem",{web:()=>ct(()=>import("./web-BTVRwz6v.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var ft;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(ft||(ft={}));var Pt;(function(e){e.Rear="REAR",e.Front="FRONT"})(Pt||(Pt={}));var ae;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(ae||(ae={}));class De extends re{async getPhoto(t){return new Promise(async(n,s)=>{if(t.webUseInput||t.source===ft.Photos)this.fileInputExperience(t,n,s);else if(t.source===ft.Prompt){let a=document.querySelector("pwa-action-sheet");a||(a=document.createElement("pwa-action-sheet"),document.body.appendChild(a)),a.header=t.promptLabelHeader||"Photo",a.cancelable=!1,a.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],a.addEventListener("onSelection",async l=>{l.detail===0?this.fileInputExperience(t,n,s):this.cameraExperience(t,n,s)})}else this.cameraExperience(t,n,s)})}async pickImages(t){return new Promise(async(n,s)=>{this.multipleFileInputExperience(n,s)})}async cameraExperience(t,n,s){if(customElements.get("pwa-camera-modal")){const a=document.createElement("pwa-camera-modal");a.facingMode=t.direction===Pt.Front?"user":"environment",document.body.appendChild(a);try{await a.componentOnReady(),a.addEventListener("onPhoto",async l=>{const d=l.detail;d===null?s(new Bt("User cancelled photos app")):d instanceof Error?s(d):n(await this._getCameraPhoto(d,t)),a.dismiss(),document.body.removeChild(a)}),a.present()}catch{this.fileInputExperience(t,n,s)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,n,s)}fileInputExperience(t,n,s){let a=document.querySelector("#_capacitor-camera-input");const l=()=>{var d;(d=a.parentNode)===null||d===void 0||d.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input",a.type="file",a.hidden=!0,document.body.appendChild(a),a.addEventListener("change",d=>{const c=a.files[0];let m="jpeg";if(c.type==="image/png"?m="png":c.type==="image/gif"&&(m="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const o=new FileReader;o.addEventListener("load",()=>{if(t.resultType==="dataUrl")n({dataUrl:o.result,format:m});else if(t.resultType==="base64"){const b=o.result.split(",")[1];n({base64String:b,format:m})}l()}),o.readAsDataURL(c)}else n({webPath:URL.createObjectURL(c),format:m}),l()}),a.addEventListener("cancel",d=>{s(new Bt("User cancelled photos app")),l()})),a.accept="image/*",a.capture=!0,t.source===ft.Photos||t.source===ft.Prompt?a.removeAttribute("capture"):t.direction===Pt.Front?a.capture="user":t.direction===Pt.Rear&&(a.capture="environment"),a.click()}multipleFileInputExperience(t,n){let s=document.querySelector("#_capacitor-camera-input-multiple");const a=()=>{var l;(l=s.parentNode)===null||l===void 0||l.removeChild(s)};s||(s=document.createElement("input"),s.id="_capacitor-camera-input-multiple",s.type="file",s.hidden=!0,s.multiple=!0,document.body.appendChild(s),s.addEventListener("change",l=>{const d=[];for(let c=0;c<s.files.length;c++){const m=s.files[c];let o="jpeg";m.type==="image/png"?o="png":m.type==="image/gif"&&(o="gif"),d.push({webPath:URL.createObjectURL(m),format:o})}t({photos:d}),a()}),s.addEventListener("cancel",l=>{n(new Bt("User cancelled photos app")),a()})),s.accept="image/*",s.click()}_getCameraPhoto(t,n){return new Promise((s,a)=>{const l=new FileReader,d=t.type.split("/")[1];n.resultType==="uri"?s({webPath:URL.createObjectURL(t),format:d,saved:!1}):(l.readAsDataURL(t),l.onloadend=()=>{const c=l.result;n.resultType==="dataUrl"?s({dataUrl:c,format:d,saved:!1}):s({base64String:c.split(",")[1],format:d,saved:!1})},l.onerror=c=>{a(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new De;const un=st("Camera",{web:()=>new De}),r=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),j=()=>new Date().toISOString().slice(0,10);function ht(e,t){const n=new Date(e||j());return n.setDate(n.getDate()+Number(t||0)),n.toISOString().slice(0,10)}function B(e,t="₹"){const n=Number(e||0),s=n<0?"-":"",a=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${s}${t}${a}`}function bt(e,t="₹"){const n=Number(e||0);return n===0?`${t}0`:B(n,t)}function F(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function vt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let ke;function w(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(ke),ke=setTimeout(()=>t.classList.remove("show"),2600))}function G(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function C({title:e="",html:t="",center:n=!1,onOpen:s=null}){E();const a=document.createElement("div");a.id="nbSheetBackdrop",a.className=`sheet-backdrop ${n?"center":""}`,a.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${r(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,a.addEventListener("click",d=>{d.target===a&&E()}),document.body.appendChild(a);const l=document.getElementById("nbSheetCloseBtn");return l&&(l.onclick=E),s&&s(a),a}function E(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function _t({title:e,message:t,confirmLabel:n="Confirm",danger:s=!1}){return new Promise(a=>{C({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${r(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${s?"btn-danger":"btn-dark"}" id="nbConfirmOk">${r(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{E(),a(!1)},document.getElementById("nbConfirmOk").onclick=()=>{E(),a(!0)}}})})}async function nt(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await dn.open({url:e})}catch{window.open(e,"_blank")}}function ut(e,t="Nest Books Document"){var s;if((s=window.NestBooksNative)!=null&&s.printHtml){window.NestBooksNative.printHtml(e,t);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):w("Print preview opened")}function St(e="invoice",t="",n=""){return`${([e,t,n].map(l=>String(l||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function It(e="",t=""){const n=String(e||t||"Customer").trim(),s=String(t||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${s} - GST Invoice Manager.`}async function pn(e){var l;const[{jsPDF:t},n]=await Promise.all([ct(()=>import("./jspdf.es.min-3B85anVU.js").then(d=>d.j),[],import.meta.url),ct(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),s=n.default||n,a=document.createElement("iframe");a.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(a);try{await new Promise(_=>{let f=!1;const $=()=>{f||(f=!0,_())};a.onload=$;const P=a.contentDocument;P&&(P.open(),P.write(e),P.close()),setTimeout($,180)});const d=a.contentDocument,c=Array.from((d==null?void 0:d.images)||[]);c.length&&await Promise.race([Promise.all(c.map(_=>_.complete?Promise.resolve():new Promise(f=>{_.onload=f,_.onerror=f}))),new Promise(_=>setTimeout(_,1500))]),await new Promise(_=>setTimeout(_,60));const m=(d==null?void 0:d.querySelector(".sheet"))||(d==null?void 0:d.body),o=Math.max((m==null?void 0:m.scrollHeight)||1123,((l=d==null?void 0:d.body)==null?void 0:l.scrollHeight)||1123);a.style.height=`${o+40}px`;const b=await s(m,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:o+40}),i=new t({orientation:"portrait",unit:"pt",format:"a4"}),u=i.internal.pageSize.getWidth(),v=i.internal.pageSize.getHeight(),k=16,p=u-k*2,x=v-k*2,h=Math.floor(b.width*x/p);let q=0,S=0;for(;q<b.height;){const _=Math.min(h,b.height-q),f=document.createElement("canvas");f.width=b.width,f.height=_;const $=f.getContext("2d");$.fillStyle="#ffffff",$.fillRect(0,0,f.width,f.height),$.drawImage(b,0,q,b.width,_,0,0,b.width,_),S>0&&i.addPage();const P=_*p/b.width;i.addImage(f.toDataURL("image/jpeg",.94),"JPEG",k,k,p,P,void 0,"FAST"),q+=_,S+=1}const y=i.output("datauristring");return String(y||"").split(",")[1]||""}finally{a.remove()}}async function at({html:e,filename:t="invoice.pdf",title:n="Invoice PDF",text:s="",phone:a="",preferWhatsApp:l=!1}){var d;try{w("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),m=await pn(e);if(!m)throw new Error("Empty PDF output");if((d=window.NestBooksNative)!=null&&d.sharePdfBase64){window.NestBooksNative.sharePdfBase64(m,c,s||"",a||"",!!l);return}try{const o=await cn.writeFile({path:c,data:m,directory:ne.Cache});await rn.share({title:n,text:s,url:o.uri,dialogTitle:l?"Send PDF via WhatsApp":n});return}catch{const o=atob(m),b=new Uint8Array(o.length);for(let k=0;k<o.length;k+=1)b[k]=o.charCodeAt(k);const i=new Blob([b],{type:"application/pdf"}),u=URL.createObjectURL(i),v=document.createElement("a");v.href=u,v.download=c,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>URL.revokeObjectURL(u),5e3),l?Nt(s||n,a):w(`Saved ${c}`)}}catch(c){w((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),l&&Nt(s||n,a)}}function Nt(e,t=""){const n=String(t||"").replace(/\D/g,""),s=n.length===10?`91${n}`:n,a=s?`https://wa.me/${s}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;nt(a)}function qe({to:e="",subject:t="",body:n=""}){const s=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`;nt(s)}async function pe(){try{const e=await un.getPhoto({quality:75,allowEditing:!1,resultType:ae.DataUrl,source:ft.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var a;const n=(a=t.files)==null?void 0:a[0];if(!n)return e(null);const s=new FileReader;s.onload=()=>e({dataBase64:s.result,filename:n.name}),s.readAsDataURL(n)},t.click()})}}function Ct(e,t){if(!t||t==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),s=j();return t==="today"?n===s:t==="month"?n.slice(0,7)===s.slice(0,7):t==="30d"?n>=ht(s,-30):!0}function gt({title:e="Select",items:t=[],labelFn:n=d=>d.name||"",subFn:s=()=>"",placeholder:a="Type to search...",onSelect:l}){const d=document.getElementById("nbPickerBackdrop");d&&d.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${r(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${r(a)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const m=()=>c.remove();c.addEventListener("click",u=>{u.target===c&&m()}),document.getElementById("nbPickerCloseBtn").onclick=m;const o=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function i(u=""){const v=u.trim().toLowerCase(),k=t.filter(p=>v?`${n(p)} ${s(p)}`.toLowerCase().includes(v):!0).slice(0,60);o.innerHTML=k.length?k.map((p,x)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${x}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${r(n(p))}</div>
          ${s(p)?`<div class="text-xs muted">${r(s(p))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',o.querySelectorAll(".nb-pick-item").forEach(p=>{p.onclick=()=>{const x=k[Number(p.dataset.idx)];m(),x&&l&&l(x)}})}b.oninput=u=>i(u.target.value),i(""),setTimeout(()=>b.focus(),50)}const mn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,bn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,vn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,yn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,fn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,gn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,hn=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,xn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,wn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,$n=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,Bn=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,kn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,_n=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Sn=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,In=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,En=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Pn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Nn=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Tn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Cn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,An=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,T={invoices:mn,retail:bn,quotation:vn,einvoice:yn,eway:fn,autosync:gn,proforma:hn,receipts:xn,debitnote:wn,creditnote:$n,challan:Bn,purchases:kn,paymentsMade:_n,digitalSign:Sn,inventory:In,ledgers:En,reports:Pn,expenses:Nn,jobWork:Tn,payShop:Cn,payTax:An};function Mt(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function Jt(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function dt(e,t="#EFF6FF",n="#2563EB",s=""){return`<div class="tile-icon ${s}" style="background:${t};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const H={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},se="1.0.9",et={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Dn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Et=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],Wt=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],At=[0,5,12,18,28];function qn(e,{onLoginSuccess:t}){let n="login";async function s(){const a=await J.getLastIdentifier();e.innerHTML=`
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
                <button type="button" class="filter-chip ${n==="login"?"active":""}" id="tabLoginBtn">Sign In</button>
                <button type="button" class="filter-chip ${n==="register"?"active":""}" id="tabRegBtn">Create Account</button>
              </div>
              <button type="button" id="serverCfgBtn" class="text-xs fw-700" style="color:#2563eb;padding:6px 8px">⚙ Server</button>
            </div>

            ${n==="login"?`
              <form id="loginForm">
                <div class="field">
                  <label>Email or Mobile</label>
                  <input class="input" name="identifier" value="${r(a||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${r(R.serverUrl)}</strong><br>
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
            Nest Books Android App v${se} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",s()},document.getElementById("tabRegBtn").onclick=()=>{n="register",s()},document.getElementById("serverCfgBtn").onclick=()=>Oe(s);const l=document.getElementById("loginForm");l&&(l.onsubmit=async c=>{var o;c.preventDefault();const m=document.getElementById("loginSubmitBtn");m.disabled=!0,m.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(l).entries()),i=await g("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});R.token=i.token,R.businessId=String(((o=i.user)==null?void 0:o.business_id)||""),await J.setToken(i.token),await J.setBusinessId(R.businessId),await J.setLastIdentifier(b.identifier),w(`Welcome, ${i.user.name}`),await t()}catch(b){w(b.message)}finally{m.disabled=!1,m.textContent="Sign In to Nest Books"}});const d=document.getElementById("registerForm");d&&(d.onsubmit=async c=>{var o;c.preventDefault();const m=document.getElementById("regSubmitBtn");m.disabled=!0,m.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(d).entries()),i=await g("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});R.token=i.token,R.businessId=String(((o=i.user)==null?void 0:o.business_id)||""),await J.setToken(i.token),await J.setBusinessId(R.businessId),await J.setLastIdentifier(b.email||b.mobile),w("Account created"),await t()}catch(b){w(b.message)}finally{m.disabled=!1,m.textContent="Create Nest Books Account"}})}s()}function Oe(e=null){C({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${r(R.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Dn.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${r(t.url)}">${r(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(s=>{s.onclick=()=>{t.value=s.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const s=await ln(t.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${r(s.version||"1.0.0")})</span>`}catch(s){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${r(s.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const s=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(s))return w("Enter a valid http:// or https:// URL");R.serverUrl=s,await J.setServerUrl(s),E(),w("Server URL saved"),e&&e()}}})}function Dt(e,t="einvoice"){var s,a;const n=((a=(s=e.boot)==null?void 0:s.business)==null?void 0:a.id)||"1";return t==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Re(e){try{return!!localStorage.getItem(Dt(e,"einvoice"))}catch{return!1}}function Fe(e){try{return!!localStorage.getItem(Dt(e,"eway"))}catch{return!1}}function jt(){C({html:`
      <div style="padding:6px 2px 10px;text-align:center">
        <h3 style="margin:0 0 18px;font-size:19px;font-weight:600;color:#475569">Get help From Nest Books</h3>
        <div style="display:flex;flex-direction:column;gap:12px">
          <button type="button" id="portalHelpCallBtn" style="display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;font-size:16px;font-weight:700;color:#111827">
            <span style="font-size:20px">📞</span><span>Call Us</span>
          </button>
          <button type="button" id="portalHelpWaBtn" style="display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;font-size:16px;font-weight:700;color:#111827">
            <span style="width:26px;height:26px;border-radius:50%;background:#22c55e;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:15px">💬</span>
            <span>WhatsApp Us</span>
          </button>
        </div>
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{E(),nt(et.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{E(),nt(et.whatsappUrl)}}})}function Le(e,{title:t,targetScreen:n}){C({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${t}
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

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{E(),e.navigate(n)}}})}function ze(e){Le(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Me(e){Le(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function ie(e,t,n,s){return`
    <form class="portal-login-form" data-suffix="${e}" style="width:100%;max-width:400px;background:#fff;border-radius:18px;padding:22px 18px 20px;box-shadow:0 10px 28px rgba(0,0,0,0.12);text-align:center;margin:0 auto">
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

      <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">${r(t)}</h2>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-gstin" value="${r(n)}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-user" value="${r(s)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:18px;position:relative">
        <input class="input p-pass" type="password" placeholder="Password" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px;padding-right:44px" required>
        <button type="button" class="p-toggle-pass" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:18px;color:#31398c" aria-label="Show password">👁</button>
      </div>

      <button type="submit" class="btn" style="width:100%;height:48px;border-radius:10px;background:#3b3896;color:#fff;font-size:17px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:12px">
        <span>Login</span><span style="font-size:20px">⇒</span>
      </button>

      <button type="button" class="p-call-help" style="margin:16px auto 0;display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827;text-decoration:underline">
        <span>📞</span><span>Call Us for any help</span>
      </button>
    </form>`}function je(e,t,n,s,a){document.getElementById("portalBackBtn").onclick=()=>t.back(),document.getElementById("portalHelpBtn").onclick=()=>jt(),e.querySelectorAll(".p-call-help").forEach(l=>{l.onclick=()=>jt()}),e.querySelectorAll(".p-toggle-pass").forEach(l=>{l.onclick=()=>{const d=l.parentElement.querySelector(".p-pass");d&&(d.type=d.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(l=>{l.onsubmit=d=>{d.preventDefault();const c=l.querySelector(".p-gstin").value.trim().toUpperCase(),m=l.querySelector(".p-user").value.trim(),o=l.querySelector(".p-pass").value;if(c.length<15)return w("Enter a valid 15-character GSTIN");if(!m||!o)return w("Enter Username and Password");localStorage.setItem(Dt(t,n),JSON.stringify({gstin:c,username:m,linkedAt:new Date().toISOString()})),w(a),t.navigate(s)}})}function On(e,t){var a;const n=((a=t.boot)==null?void 0:a.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(Dt(t,"einvoice"))||"{}")}catch{s={}}e.innerHTML=`
    <div style="min-height:100vh;background:linear-gradient(180deg,#ffffff 0%,#fef3c7 18%,#fde047 58%,#eab308 100%);display:flex;flex-direction:column">
      <div style="background:#fff;height:54px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #f1f5f9">
        <button type="button" id="portalBackBtn" style="font-size:22px;color:#111827;padding:4px 8px">←</button>
        <button type="button" id="portalHelpBtn" style="display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:600;color:#111827;line-height:1.1">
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

      <div style="padding:8px 22px 28px;flex:1">
        ${ie("einv","E-Invoice System Login",s.gstin||n.gstin||"",s.username||"")}
      </div>
    </div>`,je(e,t,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function Rn(e,t){var l;const n=((l=t.boot)==null?void 0:l.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(Dt(t,"eway"))||"{}")}catch{s={}}const a=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
    <div style="min-height:100vh;background:#faf8f0;display:flex;flex-direction:column">
      <div style="position:sticky;top:0;z-index:20;background:#fff;height:54px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #f1f5f9">
        <button type="button" id="portalBackBtn" style="font-size:22px;color:#111827;padding:4px 8px">←</button>
        <button type="button" id="portalHelpBtn" style="display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:600;color:#111827;line-height:1.1">
          <span style="background:#f5c518;color:#fff;width:20px;height:20px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;margin-bottom:2px">?</span>
          <span>Help</span>
        </button>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:18px 20px 26px;text-align:center">
        <h1 style="margin:0 0 10px;font-size:24px;font-weight:800;color:#111827;line-height:1.35">
          Create E-Waybill in just<br>one click
        </h1>
        <p style="margin:0 0 18px;font-size:14px;color:#334155;line-height:1.45">
          Login with your eWay bill credentials<br>
          to start using E-Waybill with Nest Books
        </p>
        ${ie("ewb1","E-way Bill System Login",s.gstin||n.gstin||"",s.username||"")}
      </div>

      <div style="padding:22px 18px 14px;text-align:center">
        <h2 style="margin:0 0 10px;font-size:23px;font-weight:700;color:#1e293b;border-bottom:1.5px solid #cbd5e1;padding-bottom:8px;display:inline-block">
          Demo E-Waybill
        </h2>
        <div style="font-size:15px;color:#475569;margin-bottom:12px">Authentic Portal E-Waybill</div>
        <div style="background:#fff;border:6px solid #e2e8f0;border-radius:14px;padding:12px;text-align:left;font-size:10px;color:#1e293b;box-shadow:0 4px 16px rgba(0,0,0,0.06);max-width:340px;margin:0 auto">
          <div class="flex-between" style="border-bottom:1px solid #cbd5e1;padding-bottom:6px;margin-bottom:6px">
            <div>
              <div style="font-weight:800">${r(n.gstin||"22AQRPA5730G1Z4")}</div>
              <div style="font-weight:700">${r(n.name||"NEST BOOKS ENTERPRISES")}</div>
            </div>
            <div style="width:42px;height:42px;border:1px solid #94a3b8;display:grid;place-items:center;font-size:8px;font-weight:700;background:#f8fafc">QR CODE</div>
          </div>
          <div style="font-weight:700;margin-bottom:3px">1. E-Waybill Details</div>
          <div style="color:#475569;margin-bottom:6px">E-Way Bill No: 851264643759 · Valid Till: Tomorrow</div>
          <div style="font-weight:700;margin-bottom:3px">2. Party &amp; Goods Details</div>
          <table style="width:100%;border-collapse:collapse;font-size:9px;margin-bottom:8px">
            <tr style="background:#f1f5f9"><th style="border:1px solid #cbd5e1;padding:3px;text-align:left">Product</th><th style="border:1px solid #cbd5e1;padding:3px">Qty</th><th style="border:1px solid #cbd5e1;padding:3px;text-align:right">Total</th></tr>
            <tr><td style="border:1px solid #cbd5e1;padding:3px">Standard Supply Item</td><td style="border:1px solid #cbd5e1;padding:3px;text-align:center">1</td><td style="border:1px solid #cbd5e1;padding:3px;text-align:right">₹1,180.00</td></tr>
          </table>
          <div style="text-align:center;letter-spacing:2px;font-family:monospace;font-size:11px;border-top:1px solid #cbd5e1;padding-top:4px">||||||||||||||||||||||</div>
        </div>
      </div>

      <div style="padding:18px 18px 24px;text-align:center">
        <h2 style="margin:0 0 16px;font-size:23px;font-weight:700;color:#1e293b;border-bottom:1.5px solid #cbd5e1;padding-bottom:8px">
          Why Create E-Waybill with<br>Nest Books?
        </h2>
        <div style="display:flex;flex-direction:column;gap:14px;max-width:360px;margin:0 auto">
          ${a.map(([d,c,m,o])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${o?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${o}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${m};display:grid;place-items:center;font-size:28px">${d}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${c}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${ie("ewb2","E-way Bill System Login",s.gstin||n.gstin||"",s.username||"")}
      </div>
    </div>`,je(e,t,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function Ue(e=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${r(e)}</div>`:""}
      </div>
    </div>`}function Fn(e,t){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
    <div style="min-height:100vh;background:#f4f5f7;display:flex;flex-direction:column">
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="bcSyncBackBtn">←</button>
          <h1>Bharat Connect Sync</h1>
        </div>
        <button type="button" id="bcSyncHelpBtn" style="font-size:21px;color:#111827;padding:4px 8px">📞</button>
      </div>

      <div style="padding:16px;flex:1">
        <div style="background:#fff;border-radius:14px;padding:18px 16px;box-shadow:0 4px 14px rgba(0,0,0,0.06)">
          ${Ue()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${n.map(([s,a,l])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${s}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${a}</div>
                  <div class="text-sm muted" style="line-height:1.4">${l}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div style="padding:12px 16px 20px;background:#f4f5f7">
        <button type="button" class="btn btn-primary" id="bcSetupNowBtn" style="width:100%;min-height:48px;font-size:16px;font-weight:600;border-radius:10px">
          Set-Up Now
        </button>
      </div>
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>t.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>jt(),document.getElementById("bcSetupNowBtn").onclick=()=>t.navigate("autosync-integration")}function Ln(e,t){var c,m;const n=((c=t.boot)==null?void 0:c.business)||{},s=((m=t.boot)==null?void 0:m.current_user)||{},a=n.phone||s.mobile||s.email||"Business Account";e.innerHTML=`
    <div style="min-height:100vh;background:#f4f5f7;display:flex;flex-direction:column">
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="bcIntBackBtn">←</button>
          <h1>Bharat Connect Integration</h1>
        </div>
        <button type="button" id="bcIntHelpBtn" style="font-size:21px;color:#111827;padding:4px 8px">📞</button>
      </div>

      <div style="padding:16px;flex:1">
        <div style="background:#fff;border-radius:14px;padding:18px 16px;box-shadow:0 4px 14px rgba(0,0,0,0.06)">
          ${Ue("For Business")}
          <div style="font-size:16px;font-weight:700;color:#111827;line-height:1.35;margin-bottom:10px">
            Before You Set Up<br>Bharat Connect Sync
          </div>
          <p class="text-sm muted" style="margin:0 0 12px;line-height:1.45">
            Ensure You are Either <strong style="color:#334155">The Business Owner Or An Authorised Person</strong> To Enable Invoice Exchange For This Business
          </p>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            If You're Not The Right Person, Please Ask Someone Responsible For Compliance And Business Operations To Continue
          </p>

          <div style="font-size:15px;font-weight:700;color:#334155;margin-bottom:10px">Business Account</div>
          <div style="border:1px solid #cbd5e1;border-radius:10px;padding:14px;display:flex;align-items:center;gap:14px;margin-bottom:16px">
            <div style="width:44px;height:44px;border-radius:50%;background:#111827;color:#f5c518;display:grid;place-items:center;font-weight:800;font-size:16px;flex-shrink:0">
              ${r((n.name||"NB").slice(0,2).toUpperCase())}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:#111827">${r(a)}</div>
              <div class="text-sm muted">${r(n.name||"Nest Books Business")}</div>
            </div>
          </div>

          <label style="background:#eef0f3;border-radius:10px;padding:14px;display:flex;align-items:center;gap:12px;cursor:pointer">
            <input type="checkbox" id="bcAgreeChk" style="width:20px;height:20px;flex-shrink:0">
            <span style="font-size:13px;font-weight:600;color:#111827;line-height:1.4">
              By Clicking Proceed, You Agree To Set-Up Bharat Connect And Accept The
              <span id="bcTermsLink" style="color:#eab308;text-decoration:underline">Terms &amp; Conditions</span>
            </span>
          </label>
        </div>
      </div>

      <div style="padding:12px 16px 20px;background:#f4f5f7">
        <button type="button" class="btn btn-primary" id="bcProceedBtn" disabled style="width:100%;min-height:48px;font-size:16px;font-weight:600;border-radius:10px;opacity:0.55">
          Proceed
        </button>
      </div>
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>t.back(),document.getElementById("bcIntHelpBtn").onclick=()=>jt(),document.getElementById("bcTermsLink").onclick=o=>{o.preventDefault(),o.stopPropagation(),C({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>E()}})};const l=document.getElementById("bcAgreeChk"),d=document.getElementById("bcProceedBtn");l.onchange=()=>{d.disabled=!l.checked,d.style.opacity=l.checked?"1":"0.55"},d.onclick=async()=>{if(l.checked){d.disabled=!0,d.textContent="Connecting...";try{await g("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await t.reloadBoot(),w("Bharat Connect Autosync enabled"),t.navigate("tax-settings")}catch(o){w(o.message||"Could not enable Autosync"),d.disabled=!1,d.textContent="Proceed"}}}}async function _e(e,t){var c,m,o,b,i;const n=((c=t.boot)==null?void 0:c.business)||{},s=!!(n.gstin||"").trim(),a=[{label:"e-Invoice",screen:"module-einvoice",img:T.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:T.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:T.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:T.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:T.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:T.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:T.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:T.challan}],l=[{label:"Purchases",screen:"purchases",img:T.purchases},{label:"Payments Made",screen:"payments-made",img:T.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:T.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:T.inventory},{label:"Ledgers",screen:"ledgers",img:T.ledgers},{label:"Reports",screen:"reports",img:T.reports},{label:"Expenses",screen:"expenses",img:T.expenses},{label:"Job Work",screen:"module-job-work",img:T.jobWork,badge:"New"}];let d=null;try{d=await g("/api/dashboard")}catch{d=null}e.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${r(n.name||"Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${s?"reg":"unreg"}">
            ${s?`GST · ${r(n.gstin)}`:"Unregistered"}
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
          ${Jt(T.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${Jt(T.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${Jt(T.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${a.map(u=>`
            <button type="button" class="action-tile" data-nav="${u.screen}">
              ${u.badge?`<span class="badge-new">${u.badge}</span>`:""}
              ${Mt(u.img,r(u.label))}
              <span class="tile-label">${r(u.label)}</span>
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
              ${Mt(u.img,r(u.label))}
              <span class="tile-label">${r(u.label)}</span>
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
          <div class="kpi-pill"><span>You Will Receive</span><strong>${d?bt(((m=d.kpis)==null?void 0:m.receivables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${d?bt(((o=d.kpis)==null?void 0:o.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${d?bt(((b=d.kpis)==null?void 0:b.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${d?bt(((i=d.kpis)==null?void 0:i.gst_payable)??0):"—"}</strong></div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:15px">Workspace &amp; Compliance</h2>
        </div>
        <div class="action-grid-3">
          <button type="button" class="action-tile" data-nav="banking">${dt(H.bank,"#EFF6FF","#1D4ED8")}<span class="tile-label">Banking</span></button>
          <button type="button" class="action-tile" data-nav="accounting">${dt(H.chart,"#F5F3FF","#6D28D9")}<span class="tile-label">Accounting</span></button>
          <button type="button" class="action-tile" data-nav="masters">${dt(H.users,"#ECFEFF","#0E7490")}<span class="tile-label">Masters</span></button>
          <button type="button" class="action-tile" data-nav="staff">${dt(H.users,"#FEF3C7","#B45309")}<span class="tile-label">Manage Staff</span></button>
          <button type="button" class="action-tile" data-nav="gst-filing">${dt(H.shield,"#ECFDF5","#059669")}<span class="tile-label">GST Filing</span></button>
          <button type="button" class="action-tile" data-nav="restore-deleted">${dt(H.trashRestore,"#FEF2F2","#DC2626")}<span class="tile-label">Restore Deleted</span></button>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${H.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Ut(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(u=>{u.onclick=()=>{const v=u.dataset.nav;if(v==="module-einvoice"&&!Re(t)){ze(t);return}if(v==="module-eway-bill"&&!Fe(t)){Me(t);return}t.navigate(v)}})}function zn(e,t){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",T.invoices],["Retail Invoices","retail",T.retail],["Quotations","quotations",T.quotation],["Proforma Invoices","module-proforma",T.proforma],["Delivery Challans","module-delivery-challans",T.challan],["Payment Receipts","payment-receipts",T.receipts],["Credit Notes","module-credit-notes",T.creditnote],["Sales Debit Notes","module-sales-debit-note",T.debitnote],["Sales Orders","sales-orders",T.invoices],["e-Invoice","module-einvoice",T.einvoice],["e-Way Bills","module-eway-bill",T.eway],["Export Invoices","module-export-invoice",T.proforma],["Recurring Invoices","module-recurring-invoices",T.autosync],["Refund Vouchers","module-refund-vouchers",T.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",T.purchases],["Purchase Orders","purchase-orders",T.purchases],["Debit Notes","module-debit-notes",T.debitnote],["Payments Made","payments-made",T.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",T.paymentsMade],["Expenses","expenses",T.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",T.reports],["Inventory & Stock","inventory",T.inventory],["Party Ledgers","ledgers",T.ledgers],["Masters (Party & Item)","masters",T.retail],["Banking & Cash","banking",T.expenses],["Accounting","accounting",T.ledgers],["Financial Reports","reports",T.reports],["Job Work","module-job-work",T.jobWork],["Digital Signature","digital-signature",T.digitalSign],["Manage Staff","staff",T.paymentsMade],["GST Filing","gst-filing",T.einvoice],["Restore Deleted Docs","restore-deleted",T.autosync]]}];e.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${n.map(s=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${r(s.title)}</h2>
          <div class="action-grid-3">
            ${s.items.map(([a,l,d])=>`
              <button type="button" class="action-tile" data-nav="${l}">
                ${Mt(d,r(a))}
                <span class="tile-label">${r(a)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(s=>{s.onclick=()=>{const a=s.dataset.nav;if(a==="module-einvoice"&&!Re(t)){ze(t);return}if(a==="module-eway-bill"&&!Fe(t)){Me(t);return}t.navigate(a)}})}function Ut(e){var s,a,l;const t=((s=e.boot)==null?void 0:s.businesses)||[],n=(l=(a=e.boot)==null?void 0:a.business)==null?void 0:l.id;C({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${t.map(d=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${d.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${d.id===n?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${r(d.name)}</div>
              <div class="text-xs muted">${r(d.state||"India")} · ${d.gstin?r(d.gstin):"Unregistered"}</div>
            </div>
            ${d.id===n?'<span class="chip chip-paid">Active</span>':'<span class="text-xs fw-700" style="color:#2563eb">Select</span>'}
          </button>
        `).join("")}
      </div>
      <details>
        <summary style="font-weight:700;color:#2563eb;cursor:pointer;padding:6px 0">+ Create New Company</summary>
        <form id="addCompanyForm" style="margin-top:10px">
          <div class="field"><label>Business Name</label><input class="input" name="name" required></div>
          <div class="row-2">
            <div class="field"><label>State</label><select class="select" name="state">${Et.map(d=>`<option ${d==="Maharashtra"?"selected":""}>${r(d)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const m=Number(c.dataset.id);await g("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:m})}).catch(()=>{}),R.businessId=String(m),await J.setBusinessId(R.businessId),E(),w("Switched active business"),await e.reloadBoot(),e.rerender()}});const d=document.getElementById("addCompanyForm");d&&(d.onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(d).entries()),o=await g("/api/businesses",{method:"POST",body:JSON.stringify(m)});R.businessId=String(o.id),await J.setBusinessId(R.businessId),E(),w("New business created"),await e.reloadBoot(),e.rerender()})}})}async function Mn(e,t){let n="fy",s="sales",a="2026-04-01",l=j();function d(b){n=b;const i=j();b==="month"?(a=`${i.slice(0,7)}-01`,l=i):b==="30d"?(a=ht(i,-30),l=i):(a="2026-04-01",l=i),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${G(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const b=await g(`/api/dashboard?from=${encodeURIComponent(a)}&to=${encodeURIComponent(l)}`),i=b.kpis||{},u=b.trend||[];o(b,i,u)}catch(b){w(b.message)}}function m(b,i){const u=b.map(q=>Number(q[i]||0)),v=Math.max(1,...u),k=320,p=130,x=Math.max(12,Math.floor((k-24)/Math.max(1,b.length))-6),h=b.map((q,S)=>{const y=14+S*((k-28)/Math.max(1,b.length)),_=Math.max(3,Number(q[i]||0)/v*86),f=98-_,$=i==="sales"?"#f5c518":i==="purchases"?"#2563eb":i==="collections"?"#16a34a":"#ea580c";return`<rect x="${y.toFixed(1)}" y="${f.toFixed(1)}" width="${x}" height="${_.toFixed(1)}" rx="4" fill="${$}" />
              <text x="${(y+x/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${r((q.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${k} ${p}" style="width:100%;height:140px;display:block">${h}</svg>`}function o(b,i,u){const v=b.outstanding_receivables||[],k=b.outstanding_payables||[],p=u.reduce((S,y)=>S+Number(y.sales||0),0),x=u.reduce((S,y)=>S+Number(y.purchases||0),0),h=u.reduce((S,y)=>S+Number(y.collections||0),0),q=u.reduce((S,y)=>S+Number(y.expenses||0),0);e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>

      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="fy"?"active":""}" data-range="fy">Current FY</button>
          <button type="button" class="filter-chip ${n==="month"?"active":""}" data-range="month">This Month</button>
          <button type="button" class="filter-chip ${n==="30d"?"active":""}" data-range="30d">Last 30 Days</button>
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${F(a)} → ${F(l)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${B(i.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${B(i.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${B(i.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${B(i.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${bt(i.sales??p)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${bt(i.purchases??x)}</strong></div>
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
              <div><div class="fw-700">${r(S.customer_name||S.number)}</div><div class="text-xs muted">${r(S.number)} · Due ${F(S.due_date)}</div></div>
              <strong style="color:#16a34a">${B(S.balance??S.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${k.length})</h2>
          ${k.length?k.slice(0,6).map(S=>`
            <div class="list-row">
              <div><div class="fw-700">${r(S.supplier_name||S.number)}</div><div class="text-xs muted">${r(S.number)} · ${F(S.purchase_date)}</div></div>
              <strong style="color:#dc2626">${B(S.balance??S.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(S=>{S.onclick=()=>d(S.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(S=>{S.onclick=()=>{s=S.dataset.trend,o(b,i,u)}})}c()}async function jn(e,t){let n="overview";async function s(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${G(4)}</div>`;try{const[l,d,c,m]=await Promise.all([g("/api/payments"),g("/api/invoices"),g("/api/purchases"),g("/api/dashboard")]);a(l,d,c,m)}catch(l){w(l.message)}}function a(l,d,c,m){var z,M,N;const o=((z=t.boot)==null?void 0:z.business)||{},b=l.filter(I=>I.party_type==="customer"),i=l.filter(I=>I.party_type==="supplier"),u=d.filter(I=>Number(I.grand_total)>Number(I.paid_amount||0)&&I.status!=="Cancelled"),v=c.filter(I=>Number(I.grand_total)>Number(I.paid_amount||0)),k=b.reduce((I,U)=>I+Number(U.amount||0),0),p=i.reduce((I,U)=>I+Number(U.amount||0),0),x=Number(((M=m==null?void 0:m.kpis)==null?void 0:M.gst_payable)??((N=m==null?void 0:m.cards)==null?void 0:N.gstToPay)??0),h=[["Credit Card Bill...","Business Card Bill",H.wallet],["Mobile Prepaid","Prepaid Plans",H.billPhonePre],["Mobile Postpaid","Monthly Postpaid",H.billPhonePost],["FASTag","Fleet Tolls",H.truck],["Electricity","Office Power Utility",H.bulb],["Insurance (Health /...","Business & Health Cover",H.shield],["DTH","TV Services",H.dish],["Broadband Postpaid","Internet / Leased Line",H.router]];e.innerHTML=`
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
        ${n==="overview"?`
          <div class="row-2">
            <button type="button" class="pay-feature-card" id="actBizPayBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Business<br>Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">Paid: ${B(p)}</div>
              </div>
              <img src="${T.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${B(x)}</div>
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
              ${h.map(([I,U,it])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${r(I)}" data-desc="${r(U)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${it}</svg>
                  </div>
                  <span class="tile-label">${r(I)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${B(k)} · Due: ${u.length} invoices</div>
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
                <div><div style="font-size:11px;font-weight:800;color:#111827">${r(o.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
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

        ${n==="history"?`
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
                  <div class="fw-700">${r(I.party_name||"-")} <span class="chip ${I.party_type==="customer"?"chip-paid":"chip-unpaid"}">${I.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${F(I.payment_date)} · ${r(I.payment_mode||I.mode||"Bank")} ${I.reference?`· Ref: ${r(I.reference)}`:""}</div>
                </div>
                <strong style="color:${I.party_type==="customer"?"#16a34a":"#dc2626"}">${B(I.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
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
                    <div class="fw-700">${r(I.customer_name)}</div>
                    <div class="text-xs muted">${r(I.number)} · Total ${B(I.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${B(U)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${I.id}" data-cid="${I.customer_id}" data-due="${U}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${v.length})</h2>
            ${v.length?v.map(I=>{const U=Number(I.grand_total)-Number(I.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(I.supplier_name)}</div>
                    <div class="text-xs muted">${r(I.number)} · ${F(I.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${B(U)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${I.supplier_id}" data-due="${U}" data-id="${I.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>rt("customer",{},s,t);const q=document.getElementById("payProfileBtn");q&&(q.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(I=>{I.onclick=()=>{n=I.dataset.tab,a(l,d,c,m)}});const S=document.getElementById("openPayHistoryTab");S&&(S.onclick=()=>{n="history",a(l,d,c,m)});const y=document.getElementById("actBizPayBtn");y&&(y.onclick=()=>rt("supplier",{},s,t));const _=document.getElementById("actCollectBtn");_&&(_.onclick=()=>rt("customer",{},s,t));const f=document.getElementById("actPayLinkBtn");f&&(f.onclick=()=>Un(o,u));const $=document.getElementById("actTaxBtn");$&&($.onclick=()=>t.navigate("gst-filing"));const P=document.getElementById("promoCreateInvBtn");P&&(P.onclick=()=>t.navigate("invoice-create"));const D=(I,U)=>{C({title:`${I} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${r(I)} (${r(U)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},L=document.getElementById("bbpsFeeInfoBtn");L&&(L.onclick=()=>D("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(I=>{I.onclick=()=>D(I.dataset.service,I.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(I=>{I.onclick=()=>rt("customer",{party_id:I.dataset.cid,document_id:I.dataset.id,amount:I.dataset.due},s,t)}),e.querySelectorAll(".pay-sup-btn").forEach(I=>{I.onclick=()=>rt("supplier",{party_id:I.dataset.sid,document_id:I.dataset.id,amount:I.dataset.due},s,t)})}s()}function rt(e,t={},n,s){var l,d;const a=e==="customer"?((l=s.boot)==null?void 0:l.customers)||[]:((d=s.boot)==null?void 0:d.suppliers)||[];C({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${a.map(c=>`<option value="${c.id}" ${String(c.id)===String(t.party_id||"")?"selected":""}>${r(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${r(t.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${j()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async m=>{m.preventDefault();const o=Object.fromEntries(new FormData(c).entries());o.party_type=e,t.document_id&&(o.document_id=Number(t.document_id)),await g("/api/payments",{method:"POST",body:JSON.stringify(o)}),E(),w("Payment saved & synced"),n&&n()}}})}function Un(e,t){const n=(e.upi_id||"").trim();C({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${r(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(s=>`<option value="${Number(s.grand_total)-Number(s.paid_amount||0)}" data-no="${r(s.number)}">${r(s.number)} · ${r(s.customer_name)} (${B(Number(s.grand_total)-Number(s.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const s=document.getElementById("closeUpiMissing");if(s){s.onclick=E;return}const a=document.getElementById("upiInvSel"),l=document.getElementById("upiAmtInput");a.onchange=()=>{a.value&&(l.value=Number(a.value).toFixed(2))};const d=()=>{const c=Number(l.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!l.value)return w("Enter amount");const c=d();Nt(`Hello, please pay ₹${l.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!l.value)return w("Enter amount");nt(d())}}})}async function Hn(e,t){var d,c;const n=((d=t.boot)==null?void 0:d.business)||{},s=((c=t.boot)==null?void 0:c.current_user)||{},a=zt(n.logo_url),l=[["Invoices","invoice",T.invoices,""],["Quotations","quotation",T.quotation,""],["Purchases","purchase",T.purchases,""],["E-Invoices","einvoice",T.einvoice,"Setup"],["eWay Bills","ewaybill",T.eway,"Setup"],["Debit Note","debit-note",T.debitnote,""],["Credit Note","credit-note",T.creditnote,""],["Payment Receipts","payment-receipt",T.receipts,""],["Delivery Challan","delivery-challan",T.challan,""]];e.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${r(s.name||"Owner")} · ${r(s.role||"Owner")}</div>
        </div>
        <button type="button" class="btn btn-sm" style="background:#171022;color:#fff" id="switchCompSettingsBtn">Switch Company</button>
      </div>
    </div>

    <div class="settings-float-card">
      <div class="company-profile-top" style="justify-content:space-between">
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800">${r(n.name||"My Company")}</div>
          <div class="text-xs muted">${n.gstin?`GSTIN: ${r(n.gstin)}`:"GST Unregistered"}</div>
          <div class="text-xs muted">${r(n.phone||"")} ${n.email?`· ${r(n.email)}`:""}</div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" style="background:#fef3c7;color:#92400e;min-height:30px;padding:4px 10px" id="addMoreBizBtn">+ Add More Details</button>
            <button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:4px 10px" id="editBizProfileBtn">Edit Profile</button>
          </div>
        </div>
        <button type="button" class="company-logo-box" style="border-radius:50%;width:68px;height:68px" id="uploadLogoBtn">
          ${a?`<img src="${r(a)}" alt="${r(n.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${r(n.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${r(s.email||s.mobile||"Account")})</span></span><span>›</span></button>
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
            <button type="button" class="action-tile doc-setting-tile" data-key="${o}" data-label="${r(m)}">
              ${i?`<span class="badge-new">${i}</span>`:""}
              ${Mt(b,r(m))}
              <span class="tile-label">${r(m)}</span>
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
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${se}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Ut(t),document.getElementById("setCompanyBtn").onclick=()=>Ut(t),document.getElementById("editBizProfileBtn").onclick=()=>Yt(t),document.getElementById("addMoreBizBtn").onclick=()=>Yt(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const m=await pe();if(m)try{const o=await g("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:m.dataBase64,folder:"logos",filename:m.filename})});await g("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:o.url})}),w("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(o){w(o.message)}},document.getElementById("setProfileBtn").onclick=()=>C({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${r(s.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${r(s.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${r(s.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${r(s.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${r(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Yt(t)}}),document.getElementById("setPasswordBtn").onclick=()=>Gn(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>Wn(),document.getElementById("setPrefixBtn").onclick=()=>Qn(t),document.getElementById("setFyBtn").onclick=()=>Vn(),document.getElementById("setPrintBtn").onclick=()=>Jn(t),document.getElementById("setBankBtn").onclick=()=>Yn(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>Kn(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>Xn(t),document.getElementById("setServerBtn").onclick=()=>Oe(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var m,o;w("Checking for latest updates..."),window.__nbOtaStatus=(b,i)=>{b==="up_to_date"?w(`Already on latest version (${i||se})`):b==="downloading"?w(`Downloading update v${i||""}...`):b==="native_apk_required"?w("New APK update available on website Settings"):b==="error"&&w(`Update check failed: ${i||"offline"}`)},(m=window.NestBooksNative)!=null&&m.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(o=window.NestBooksNative)!=null&&o.checkOtaUpdate||w("Refreshed latest data"),t.rerender()}catch(b){w((b==null?void 0:b.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(m=>{m.onclick=()=>Zn(m.dataset.key,m.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>C({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>C({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${r(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await _t({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function Yt(e,t=!1){var s;const n=((s=e.boot)==null?void 0:s.business)||{};C({title:t?"Additional Business Details":"Edit Company Profile",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${r(n.name||"")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${r(n.pan||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${Et.map(a=>`<option ${a===n.state?"selected":""}>${r(a)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${r(n.phone||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${r(n.email||"")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${r(n.website||"")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${r(n.address||"")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${r(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const a=document.getElementById("editBizSheetForm");a.onsubmit=async l=>{l.preventDefault();const d={...n,...Object.fromEntries(new FormData(a).entries())};await g("/api/business",{method:"PUT",body:JSON.stringify(d)}),E(),w("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function Gn(){C({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await g("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),E(),w("Password updated")}catch(n){w(n.message)}}}})}async function Wn(){const e=await g("/api/template-settings");let t="invoice";function n(){const s=e[t]||{},a=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];C({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([l,d])=>`<option value="${l}" ${t===l?"selected":""}>${d}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${a.map(([l,d])=>`<option value="${l}" ${(s.template_key||"classic")===l?"selected":""}>${r(d)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${r(s.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${r(s.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${s.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${s.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${s.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${s.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${s.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${r(s.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=d=>{t=d.target.value,n()};const l=document.getElementById("tplForm");l.onsubmit=async d=>{d.preventDefault();const c={doc_type:t,template_key:l.template_key.value,accent_color:l.accent_color.value,header_label:l.header_label.value,footer_note:l.footer_note.value,show_logo:l.show_logo.checked,show_hsn:l.show_hsn.checked,show_gst_breakup:l.show_gst_breakup.checked,show_bank_details:l.show_bank_details.checked,show_signature:l.show_signature.checked,show_terms:!0};await g("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),E(),w("Template saved & synced")}}})}n()}async function Qn(e){const t=await g("/api/prefix-settings");C({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([s,a,l])=>`<div class="field"><label>${r(a)}</label><input class="input" name="${s}" value="${r(t[s]??l)}" placeholder="${l}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const s=document.getElementById("pfxForm");s.onsubmit=async a=>{a.preventDefault(),await g("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(s).entries()))}),E(),w("Prefix settings synced"),await e.reloadBoot()}}})}async function Vn(){const e=await g("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");C({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async s=>{s.preventDefault(),await g("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),E(),w("Sequence reset setting saved")}}})}async function Jn(e){const t=await g("/api/format-settings");C({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${t.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${t.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async s=>{s.preventDefault(),await g("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),E(),w("Print format saved"),await e.reloadBoot()}}})}function Yn(e){var n;const t=((n=e.boot)==null?void 0:n.business)||{};C({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${r(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${r(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const s=document.getElementById("bankSetForm");s.onsubmit=async a=>{a.preventDefault(),await g("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(s).entries())})}),E(),w("Bank details synced"),await e.reloadBoot()}}})}async function Kn(){const e=await g("/api/auto-payment-reminder");C({title:"Auto Payment Reminders & Notifications",html:`
      <form id="remForm">
        <div class="list-row">
          <div><div class="fw-700">Enable Auto Payment Reminders</div><div class="text-xs muted">Remind buyers about pending invoices around due date</div></div>
          <label class="switch"><input type="checkbox" name="enabled" ${Number(e.enabled)?"checked":""}><span class="slider"></span></label>
        </div>
        <div class="row-2" style="margin-top:12px">
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="before_due_days" value="${r(e.before_due_days??3)}"></div>
          <div class="field"><label>Follow-up Overdue (Days)</label><input class="input" type="number" name="after_due_days" value="${r(e.after_due_days??7)}"></div>
        </div>
        <div class="list-row"><span>Remind on WhatsApp</span><label class="switch"><input type="checkbox" name="send_whatsapp" ${Number(e.send_whatsapp??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Email</span><label class="switch"><input type="checkbox" name="send_email" ${Number(e.send_email??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Due Date</span><label class="switch"><input type="checkbox" name="on_due_date" ${Number(e.on_due_date??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:10px"><label>Message Template</label><textarea class="textarea" name="message_template">${r(e.message_template||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async n=>{n.preventDefault(),await g("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),E(),w("Reminder settings saved")}}})}async function Zn(e,t){const s=(await g("/api/document-settings"))[e]||{};C({title:`${t} Settings`,html:`
      <form id="singleDocSetForm">
        ${e==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${s.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${s.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${s.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${s.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${s.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${s.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${r(t)} Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("singleDocSetForm");a.onsubmit=async l=>{l.preventDefault();const d={...s,cash_discount:a.cash_discount.checked,additional_charges:a.additional_charges.checked,round_off:a.round_off.checked,show_signature:a.show_signature.checked};a.receive_payment&&(d.receive_payment=a.receive_payment.checked),a.party_balance&&(d.party_balance=a.party_balance.checked),await g("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:d})}),E(),w(`${t} settings synced`)}}})}function Xn(e){let t="customers";function n(){var l,d,c;const a=(t==="customers"?((l=e.boot)==null?void 0:l.customers)||[]:t==="suppliers"?((d=e.boot)==null?void 0:d.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(m=>`<option value="${m.id}">${r(m.name)}</option>`).join("");C({title:"Merge Duplicate Records",html:`
        <div class="filter-chips" style="margin-bottom:12px">
          <button type="button" class="filter-chip ${t==="customers"?"active":""}" data-mt="customers">Buyers</button>
          <button type="button" class="filter-chip ${t==="suppliers"?"active":""}" data-mt="suppliers">Sellers</button>
          <button type="button" class="filter-chip ${t==="products"?"active":""}" data-mt="products">Products</button>
        </div>
        <form id="mergeForm">
          <div class="field"><label>Duplicate Record (Will be Merged &amp; Removed)</label><select class="select" name="source_id" required>${a}</select></div>
          <div class="field"><label>Primary Record (Keep &amp; Transfer Transactions)</label><select class="select" name="target_id" required>${a}</select></div>
          <p class="text-xs muted">All existing invoices/purchases linked to the duplicate record will be reassigned cleanly to the primary record.</p>
          <button type="submit" class="btn btn-danger" style="width:100%">Confirm &amp; Merge</button>
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(o=>{o.onclick=()=>{t=o.dataset.mt,n()}});const m=document.getElementById("mergeForm");m.onsubmit=async o=>{o.preventDefault();const b=Number(m.source_id.value),i=Number(m.target_id.value);if(!b||!i||b===i)return w("Select two different records to merge");await _t({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await g(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:i,duplicate_id:b,primary_id:i})}),E(),w("Records merged & synced"),await e.reloadBoot())}}})}n()}const ta=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],ea=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function me(e){C({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${dt(H.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${et.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${dt(H.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${dt(H.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${et.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>nt(et.phoneHref),document.getElementById("supWaBtn").onclick=()=>nt(et.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>nt(`${et.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{E(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{E(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{E(),e.navigate("help-center")}}})}function na(e,t){e.innerHTML=`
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
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${et.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${ea.map(([n,s])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${r(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${r(s)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${ta.map(([n,s])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${r(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${r(s)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>me(t),document.getElementById("hcPhone").onclick=()=>nt(et.phoneHref),document.getElementById("hcEmail").onclick=()=>nt(et.mailtoHref),document.getElementById("hcWa").onclick=()=>nt(et.whatsappUrl)}const Kt={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Se(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const n=String(e||"").replace(/\s*\(New\)$/i,"").trim();return Kt[n]||Kt[Object.keys(Kt).find(s=>s.toLowerCase()===n.toLowerCase())]||"-"}function aa(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],s=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],a=i=>i<20?n[i]:`${s[Math.floor(i/10)]}${i%10?" "+n[i%10]:""}`,l=i=>{const u=Math.floor(i/100),v=i%100;return`${u?n[u]+" Hundred":""}${u&&v?" ":""}${v?a(v):""}`.trim()};let d=[];const c=Math.floor(t/1e7),m=Math.floor(t%1e7/1e5),o=Math.floor(t%1e5/1e3),b=t%1e3;return c&&d.push(`${a(c)} Crore`),m&&d.push(`${a(m)} Lakh`),o&&d.push(`${a(o)} Thousand`),b&&d.push(l(b)),`${d.join(" ")} Rupees Only`}function Zt(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function sa(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const n=String(e),s=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),a=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),l=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),d=n.match(/Branch[:\s-]*([^\n,|]+)/i),c=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:s?s[1].trim():n.trim(),ifsc:a?a[1].trim():"-",bank:l?l[1].trim():"-",branch:d?d[1].trim():"-"}}function X(e,t={},n="Tax Invoice"){const s=zt(t.logo_url),a=zt(e.signature_url||""),l=e.items||[],d=Number(e.igst_total||0)>0,c=l.reduce((S,y)=>S+Number(y.quantity||0),0),m=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),o=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},b=sa(o.bank||t.bank_details,t.name),i=t.state||"",u=e.place_of_supply||e.customer_state||i,v=Se(i,t.gstin),k=Se(u,e.customer_gstin),p=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,x=String(p).split(/\r?\n/).filter(Boolean).map(S=>`<div>${r(S)}</div>`).join(""),h=Math.max(0,6-l.length),q=l.map((S,y)=>{const _=Number(S.quantity||0),f=Number(S.rate||0),$=Number(S.gst_rate||0),P=Number(S.taxable_amount??_*f),D=Number(S.cgst??(d?0:P*$/200)),L=Number(S.sgst??(d?0:P*$/200)),z=Number(S.igst??(d?P*$/100:0)),M=Number(S.total??P+D+L+z);return`
      <tr>
        <td class="c">${y+1}</td>
        <td><strong>${r(S.product_name||S.description||"Item")}</strong>${S.description&&S.product_name?`<br><span class="muted">${r(S.description)}</span>`:""}</td>
        <td class="c">${r(S.hsn_sac||"-")}</td>
        <td class="r">${Zt(_)}</td>
        <td class="c">${r(S.unit||"PCS")}</td>
        <td class="r">${Zt(f)}</td>
        <td class="r">${B(P)}</td>
        ${d?`
          <td class="r">${$.toFixed(2)}%</td>
          <td class="r">${B(z)}</td>
        `:`
          <td class="r">${($/2).toFixed(2)}%</td>
          <td class="r">${B(D)}</td>
          <td class="r">${($/2).toFixed(2)}%</td>
          <td class="r">${B(L)}</td>
        `}
        <td class="r"><strong>${B(M)}</strong></td>
      </tr>`}).join("")+Array.from({length:h}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${d?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join("");return`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${r(n)} - ${r(e.number||"")}</title>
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
      ${s?`<div class="logo-wrap"><img src="${r(s)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${r(t.name||"Nest Books Business")}</div>
        <div><strong>${r(t.address||"")}</strong></div>
        <div><strong>${r(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${r(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${r(t.gstin)}</strong></div>`:""}
      </div>
    </div>

    <div class="title-strip">
      <div class="title-main">${r(n.toUpperCase())}</div>
      <div class="copy-box">
        <div class="copy-row"><div class="copy-chk">✓</div><div class="copy-lbl">Original for Recipient</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Duplicate for Transporter</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Triplicate for Supplier</div></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${r(o.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${r(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${F(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${r(i||"-")} &nbsp; State Code : ${r(v)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?F(e.valid_until):r(o.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${r(o.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${F(o.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${r(u||"-")}</span></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${r(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${r(e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${r(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${r(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${r(u||"-")} &nbsp; State Code : ${r(k)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${r(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${r(e.shipping_address||e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${r(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${r(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${r(u||"-")} &nbsp; State Code : ${r(k)}</span></div>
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
          ${d?'<th colspan="2">IGST</th>':'<th colspan="2">CGST</th><th colspan="2">SGST</th>'}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${d?"<th>Rate</th><th>Amount</th>":"<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"}
        </tr>
      </thead>
      <tbody>${q}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Zt(c)}</td>
          <td colspan="2"></td>
          <td class="r">${B(e.taxable_total)}</td>
          ${d?`
            <td></td><td class="r">${B(e.igst_total)}</td>
          `:`
            <td></td><td class="r">${B(e.cgst_total)}</td>
            <td></td><td class="r">${B(e.sgst_total)}</td>
          `}
          <td class="r">${B(e.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${r(aa(e.grand_total))}</div>
        </div>
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${r(b.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${r(b.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${r(b.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${r(b.bank)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Branch Name</span><span class="kv-v">: ${r(b.branch)}</span></div>
        </div>
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${x}
          ${e.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${r(e.notes)}</div>`:""}
        </div>
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${B(e.taxable_total)}</span></div>
        ${d?`
          <div class="tot-line"><span>Add : IGST</span><span>${B(e.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${B(e.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${B(e.sgst_total)}</span></div>
        `}
        ${Number(e.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${B(e.cash_discount)}</span></div>`:""}
        ${Number(e.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${B(e.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${B(m)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${B(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${B(e.grand_total)}</span></div>
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${r(t.name||"Nest Books")}</strong></div>
          <div>${a?`<img src="${r(a)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`}const Qt=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Ie(e,t,n="all"){const s=`invoices:${n}`,a=t.getScreenState?t.getScreenState(s,{activeChip:"All",dateRange:"all",searchQ:""}):{};let l=a.activeChip||"All",d=a.dateRange||"all",c=a.searchQ||"",m=25;const o=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,s,{activeChip:l,dateRange:d,searchQ:c})};async function b(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${G(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const k=await g(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");u(k)}catch(v){w(v.message)}}function i(v){const k=String(v||"").toLowerCase();return k==="paid"?"ref-badge-status paid":k==="partial"?"ref-badge-status partial":k==="draft"||k==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function u(v){const k=v.filter(h=>{if(l==="E-Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("e-invoice")&&!h.irn||l==="Export Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(l)&&String(h.status)!==l||!Ct(h.invoice_date,d))return!1;if(c.trim()){const q=c.toLowerCase();return String(h.number||"").toLowerCase().includes(q)||String(h.customer_name||"").toLowerCase().includes(q)}return!0}),p=k.slice(0,m);if(n==="retail"&&!v.length){e.innerHTML=`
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
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:14px;font-weight:700" id="invListCreateBtn">${n==="retail"?"Create New":"📝 Create New"}</button>
      </div>

      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span style="color:#94a3b8;font-size:16px">🔍</span>
            <input id="invSearchInput" value="${r(c)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(h=>`<button type="button" class="ref-chip ${l===h?"active":""}" data-ichip="${h}">${h}</button>`).join("")}
        </div>

        ${p.length?p.map(h=>{const q=Math.max(0,Number(h.grand_total)-Number(h.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${h.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${r(h.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(h.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${r(h.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${F(h.invoice_date)}</div>
              </div>
              <span class="${i(h.status)}">${r(h.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${h.id}" data-cid="${h.customer_id}" data-bal="${q}">
                <span>🧾</span>
                <span>${q<=0&&h.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${h.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${k.length>p.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${k.length-p.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=h=>{c=h.target.value,o(),u(v)},document.querySelectorAll("[data-ichip]").forEach(h=>{h.onclick=()=>{l=h.dataset.ichip,o(),u(v)}});const x=document.getElementById("loadMoreInvBtn");x&&(x.onclick=()=>{m+=25,u(v)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{C({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Qt.map(h=>`<button type="button" class="filter-chip ${d===h.id?"active":""}" data-fdr="${h.id}">${h.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(h=>`<button type="button" class="filter-chip ${l===h?"active":""}" data-fst="${h}">${h}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(h=>{h.onclick=()=>{d=h.dataset.fdr,o(),E(),u(v)}}),document.querySelectorAll("[data-fst]").forEach(h=>{h.onclick=()=>{l=h.dataset.fst,o(),E(),u(v)}})}})},document.querySelectorAll(".ref-inv-card").forEach(h=>{h.onclick=q=>{q.target.closest(".inv-card-pay")||q.target.closest(".inv-card-more")||Ht(Number(h.dataset.id),t,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(h=>{h.onclick=q=>{q.stopPropagation();const S=Number(h.dataset.bal||0);if(S<=0){Ht(Number(h.dataset.id),t,{onDone:b});return}rt("customer",{party_id:Number(h.dataset.cid),document_id:Number(h.dataset.id),amount:S},b,t)}}),document.querySelectorAll(".inv-card-more").forEach(h=>{h.onclick=q=>{q.stopPropagation(),ia(Number(h.dataset.id),b,t)}})}b()}async function Ht(e,t,{onDone:n}={}){var k;const s=document.getElementById("nbDraftOverlay");s&&s.remove();const a=await g(`/api/invoices/${e}`),l=((k=t.boot)==null?void 0:k.business)||{},d=a.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",c=X(a,l,d);Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0));const m=document.createElement("div");m.id="nbDraftOverlay",m.className="ref-overlay-page",m.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${r(a.number)} (${r(a.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(m);const o=document.getElementById("draftPdfFrame");o.srcdoc=c;const b=()=>{m.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{m.remove(),t.navigate("invoice-create",{editId:a.id})},document.getElementById("draftPrintBtn").onclick=()=>ut(c,a.number);const i=a.invoice_type==="Retail"?"retail_invoice":"invoice",u=St(i,a.number,a.customer_name||l.name),v=It(a.customer_name||l.name,l.name);document.getElementById("draftSharePdfBtn").onclick=()=>at({html:c,filename:u,title:`${d} ${a.number}`,text:v,phone:a.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>at({html:c,filename:u,title:`${d} ${a.number}`,text:v,phone:a.customer_phone||"",preferWhatsApp:!0})}async function ia(e,t,n){var m;const s=await g(`/api/invoices/${e}`),a=((m=n.boot)==null?void 0:m.business)||{},l=Math.max(0,Number(s.grand_total)-Number(s.paid_amount||0)),d=s.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",c=s.payments||[];C({title:`${s.number} (${s.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${r(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${F(s.invoice_date)} · Due: ${F(s.due_date)} · ${r(s.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${B(s.grand_total)}</strong> · Paid: <strong>${B(s.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${B(l)}</strong></div>
      </div>

      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.slice(0,5).map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${r(o.product_name||o.description||"Item")} × ${o.quantity} ${r(o.unit||"")}</span>
              <strong>${B(o.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${F(o.payment_date)} · ${r(o.payment_mode||o.mode||"UPI")}</span>
              <strong style="color:#15803d">${B(o.amount)}</strong>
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
      ${s.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const o=X(s,a,d),b=s.invoice_type==="Retail"?"retail_invoice":"invoice",i=St(b,s.number,s.customer_name||a.name),u=It(s.customer_name||a.name,a.name);document.getElementById("actInvPrint").onclick=()=>ut(o,s.number),document.getElementById("actInvShareFile").onclick=()=>at({html:o,filename:i,title:`${d} ${s.number}`,text:u,phone:s.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{E(),n.navigate("invoice-create",{editId:s.id})},document.getElementById("actInvWa").onclick=()=>at({html:o,filename:i,title:`${d} ${s.number}`,text:u,phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{qe({to:s.customer_email||"",subject:`${d} ${s.number} - ${a.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find ${d} ${s.number} (${F(s.invoice_date)}).
Grand Total: ${B(s.grand_total)}
Balance Due: ${B(l)}

Regards,
${a.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{E(),rt("customer",{party_id:s.customer_id,document_id:s.id,amount:l||s.grand_total},t,n)},document.getElementById("actInvDup").onclick=async()=>{const k=await g(`/api/invoices/${s.id}/duplicate`,{method:"POST",body:"{}"});E(),w(`Duplicated as ${k.number}`),t()};const v=document.getElementById("actInvCancel");v&&(v.onclick=async()=>{await _t({title:"Cancel Invoice",message:`Mark ${s.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await g(`/api/invoices/${s.id}/cancel`,{method:"POST",body:"{}"}),E(),w("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await _t({title:"Delete Invoice",message:`Move ${s.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await g(`/api/invoices/${s.id}`,{method:"DELETE"}),E(),w("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function oa(e,t){const n=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let s=n.qSearch||"",a=n.qStatus||"All",l=n.dateRange||"all",d=!!n.showFilters;const c=()=>{var i;return(i=t.setScreenState)==null?void 0:i.call(t,"quotations",{qSearch:s,qStatus:a,dateRange:l,showFilters:d})};async function m(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${G(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const i=await g("/api/quotations");b(i)}function o(i,u){const v=String(i||"Pending");return u==="All"?!0:u==="Pending"?v==="Pending"||v==="Draft"||v==="Sent":u==="Accepted"?v==="Accepted"||v==="Converted":u==="Cancelled"?v==="Cancelled"||v==="Rejected":v===u}function b(i){const u=i.filter(x=>!(!o(x.status,a)||!Ct(x.quotation_date,l)||s&&!String((x.number||"")+(x.customer_name||"")).toLowerCase().includes(s.toLowerCase()))),v=!i.length&&!s&&a==="All"&&l==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${r(s)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${d?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Qt.map(x=>`<button type="button" class="filter-chip ${l===x.id?"active":""}" data-qdr="${x.id}">${x.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(x=>`<button type="button" class="ref-chip ${a===x?"active":""}" data-qst="${x}">${x}</button>`).join("")}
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
        `:u.length?u.map(x=>`
          <div class="ref-inv-card q-card" data-id="${x.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(x.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(x.number)} · ${F(x.quotation_date)}${x.valid_until?` · Valid till ${F(x.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${B(x.grand_total)}</div>
                <span class="${vt(x.status)}" style="margin-top:4px;display:inline-block">${r(x.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const k=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=k;const p=document.getElementById("qEmptyCreateBtn");p&&(p.onclick=k),document.getElementById("qToggleFilterBtn").onclick=()=>{d=!d,c(),b(i)},document.getElementById("qSearchInp").oninput=x=>{s=x.target.value,c(),b(i)},document.querySelectorAll("[data-qdr]").forEach(x=>{x.onclick=()=>{l=x.dataset.qdr,c(),b(i)}}),document.querySelectorAll("[data-qst]").forEach(x=>{x.onclick=()=>{a=x.dataset.qst,c(),b(i)}}),document.querySelectorAll(".q-card").forEach(x=>{x.onclick=()=>da(Number(x.dataset.id),m,t)})}m()}async function la(e,t,n={}){var u;const{onDone:s}=n,a=await g(`/api/quotations/${e}`),l=((u=t.boot)==null?void 0:u.business)||{},d=X(a,l,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${r(a.number)}</h2>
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
    </div>`,document.body.appendChild(c);const m=document.getElementById("qDraftPdfFrame");m.srcdoc=d;const o=()=>{c.remove(),s&&s()};document.getElementById("qDraftCloseBtn").onclick=o,document.getElementById("qDraftDoneBtn").onclick=o,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:a.id})},document.getElementById("qDraftPrintBtn").onclick=()=>ut(d,a.number);const b=St("quotation",a.number,a.customer_name||l.name),i=It(a.customer_name||l.name,l.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>at({html:d,filename:b,title:`Quotation ${a.number}`,text:i,phone:a.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>at({html:d,filename:b,title:`Quotation ${a.number}`,text:i,phone:a.customer_phone||"",preferWhatsApp:!0})}async function da(e,t,n){var l;const s=await g(`/api/quotations/${e}`),a=((l=n.boot)==null?void 0:l.business)||{};C({title:`Quotation ${s.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${r(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${F(s.quotation_date)} · Valid: ${F(s.valid_until)} · Total: <strong>${B(s.grand_total)}</strong></div>
      </div>
      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.map(d=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${r(d.product_name||"Item")} × ${d.quantity}</span><strong>${B(d.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>ut(X(s,a,"Quotation"),s.number);const d=document.getElementById("qConvertBtn");s.converted_invoice_id&&(d.disabled=!0),d.onclick=async()=>{const c=await g(`/api/quotations/${s.id}/convert`,{method:"POST",body:"{}"});E(),w(`Converted to Invoice ${c.number}`),await n.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>at({html:X(s,a,"Quotation"),filename:St("quotation",s.number,s.customer_name||a.name),title:`Quotation ${s.number}`,text:It(s.customer_name||a.name,a.name),phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{qe({subject:`Quotation ${s.number} - ${a.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find Quotation ${s.number} for ${B(s.grand_total)}.

Regards,
${a.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{E(),n.navigate("quotation-create",{editId:s.id})},document.getElementById("qDelBtn").onclick=async()=>{await _t({title:"Delete Quotation",message:`Archive ${s.number}?`,confirmLabel:"Delete",danger:!0})&&(await g(`/api/quotations/${s.id}`,{method:"DELETE"}),E(),w("Quotation moved to Restore Deleted Docs"),t())}}})}async function ra(e,t,{moduleKey:n,title:s}){let a="",l="all";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(s)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const o=await g(`/api/module-records?module=${encodeURIComponent(n)}`);c(o)}function c(o){const b=o.filter(i=>!(!Ct(i.record_date,l)||a&&!String((i.title||"")+(i.party_name||"")+(i.doc_number||"")).toLowerCase().includes(a.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(s)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${r(a)}" placeholder="Search ${r(s)}...">
        <div class="filter-chips">
          ${Qt.map(i=>`<button type="button" class="filter-chip ${l===i.id?"active":""}" data-mdr="${i.id}">${i.label}</button>`).join("")}
        </div>
        ${b.length?b.map(i=>{var u;return`
          <div class="doc-card mod-rec-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(i.title||i.doc_number||s)}</div><div class="text-xs muted">${r(i.party_name||((u=i.data)==null?void 0:u.party)||"-")} · ${F(i.record_date)}${i.doc_number?` · ${r(i.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${B(i.amount)}</div><span class="${vt(i.status)}">${r(i.status)}</span></div>
            </div>
            ${i.notes?`<div class="text-xs muted">${r(i.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${r(s)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=i=>{a=i.target.value,c(o)},document.querySelectorAll("[data-mdr]").forEach(i=>{i.onclick=()=>{l=i.dataset.mdr,c(o)}}),document.getElementById("modAddBtn").onclick=()=>m(null),document.querySelectorAll(".mod-rec-card").forEach(i=>{i.onclick=()=>{const u=o.find(v=>String(v.id)===i.dataset.id);u&&m(u)}})}async function m(o){var p,x;const b=((p=t.boot)==null?void 0:p.business)||{},i=typeof(o==null?void 0:o.data)=="string"?(()=>{try{return JSON.parse(o.data)}catch{return{}}})():(o==null?void 0:o.data)||{};let u=[];try{u=await g("/api/invoices")}catch{}const v=((x=t.boot)==null?void 0:x.customers)||[],k=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${r(i.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${r(i.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${r(i.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(i.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${r(i.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${r(i.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${r(i.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${r(i.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${r(i.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${r(i.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${r(i.valid_until||ht(j(),15))}"></div>`:"";C({title:o?`Edit ${s}`:`New ${s}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${r((o==null?void 0:o.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${r((o==null?void 0:o.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${r((o==null?void 0:o.record_date)||j())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${r((o==null?void 0:o.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((o==null?void 0:o.amount)||0)}"></div>
          </div>
          ${k()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(h=>`<option ${((o==null?void 0:o.status)||"Active")===h?"selected":""}>${h}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${r((o==null?void 0:o.notes)||"")}</textarea></div>
          ${o?`
            <div class="row-2" style="margin-bottom:8px">
              <button type="button" class="btn btn-outline btn-sm" id="modPrintBtn">Preview / PDF</button>
              <button type="button" class="btn btn-outline btn-sm" id="modWaBtn">WhatsApp</button>
            </div>
            ${n==="proforma-invoices"?'<button type="button" class="btn btn-dark btn-sm" style="width:100%;margin-bottom:8px" id="modConvertProformaBtn">Convert to Tax Invoice</button>':""}
          `:""}
          <div class="row-2">
            ${o?'<button type="button" class="btn btn-danger" id="modDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="modCancelBtn">Cancel</button>'}
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>`,onOpen:()=>{const h=document.getElementById("modCancelBtn");if(h&&(h.onclick=E),document.getElementById("modLinkCustBtn").onclick=()=>gt({title:"Pick Customer",items:v,labelFn:y=>y.name,subFn:y=>y.gstin||y.phone||y.state||"",onSelect:y=>{document.getElementById("modPartyInp").value=y.name}}),document.getElementById("modLinkInvBtn").onclick=()=>gt({title:"Link Existing Invoice",items:u,labelFn:y=>`${y.number} · ${y.customer_name||"Customer"}`,subFn:y=>`${F(y.invoice_date)} · ${B(y.grand_total)}`,onSelect:y=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${s} - ${y.number}`),document.getElementById("modPartyInp").value=y.customer_name||"",document.getElementById("modAmtInp").value=Number(y.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=y.number);const _=document.querySelector('#modRecForm input[name="linked_invoice"]');_&&(_.value=y.number)}}),o){document.getElementById("modPrintBtn").onclick=()=>{const _={number:o.doc_number||`${n.toUpperCase()}-${o.id}`,invoice_date:o.record_date,customer_name:o.party_name||"Party",taxable_total:o.amount,grand_total:o.amount,notes:o.notes,items:[{product_name:o.title||s,quantity:1,unit:"NOS",rate:o.amount,total:o.amount}]};ut(X(_,b,s),_.number)},document.getElementById("modWaBtn").onclick=()=>{Nt(`${s}: ${o.title||o.doc_number}
Party: ${o.party_name||"-"}
Date: ${F(o.record_date)}
Amount: ${B(o.amount)}
- ${b.name||"Nest Books"}`)};const y=document.getElementById("modConvertProformaBtn");y&&(y.onclick=async()=>{var P,D;const _=v.find(L=>(L.name||"").toLowerCase()===(o.party_name||"").toLowerCase())||v[0],f=(D=(P=t.boot)==null?void 0:P.products)==null?void 0:D[0];if(!_||!f)return w("Ensure at least 1 customer and 1 product exist");const $=await g("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:_.id,invoice_type:"Tax",invoice_date:j(),notes:`Converted from Proforma ${o.doc_number||o.title}`,items:[{product_id:f.id,quantity:1,rate:Number(o.amount||f.sale_price||0),gst_rate:Number(f.gst_rate??18)}]})});await g(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify({...o,status:"Completed"})}),E(),w(`Converted to Tax Invoice ${$.number}`),d()})}const q=document.getElementById("modRecForm");q.onsubmit=async y=>{y.preventDefault();const _=Object.fromEntries(new FormData(q).entries()),f=["title","doc_number","record_date","party_name","amount","status","notes"],$={};Object.entries(_).forEach(([D,L])=>{f.includes(D)||($[D]=L)});const P={module_key:n,title:_.title,doc_number:_.doc_number,record_date:_.record_date,party_name:_.party_name,amount:Number(_.amount||0),status:_.status,notes:_.notes,data:$};o?await g(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify(P)}):await g("/api/module-records",{method:"POST",body:JSON.stringify(P)}),E(),w(`${s} saved`),d()};const S=document.getElementById("modDelBtn");S&&(S.onclick=async()=>{await g(`/api/module-records/${o.id}`,{method:"DELETE"}),E(),w("Moved to Restore Deleted Docs"),d()})}})}d()}async function Ee(e,t,n="customer",s="Payment Receipts"){let a="",l="all";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(s)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="pAddBtn">+ Record</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const m=await g(`/api/payments?party_type=${n}`);c(m)}function c(m){const o=m.filter(i=>!(!Ct(i.payment_date,l)||a&&!String((i.party_name||"")+(i.reference||"")+(i.payment_mode||i.mode||"")).toLowerCase().includes(a.toLowerCase()))),b=o.reduce((i,u)=>i+Number(u.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(s)} (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="pAddBtn">+ Record</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total ${r(s)}</span><strong style="font-size:17px;color:#f5c518">${B(b)}</strong></div>
        </section>
        <input class="input" id="paySearchInp" value="${r(a)}" placeholder="Search party, ref or payment mode...">
        <div class="filter-chips">
          ${Qt.map(i=>`<button type="button" class="filter-chip ${l===i.id?"active":""}" data-pdr="${i.id}">${i.label}</button>`).join("")}
        </div>
        ${o.length?o.map(i=>`
          <div class="doc-card pay-row-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(i.party_name||"-")}</div><div class="text-xs muted">${F(i.payment_date)} · ${r(i.payment_mode||i.mode||"Bank")} ${i.reference?`· ${r(i.reference)}`:""}</div></div>
              <strong style="color:${n==="customer"?"#16a34a":"#dc2626"}">${B(i.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back(),document.getElementById("pAddBtn").onclick=()=>rt(n,{},d,t),document.getElementById("paySearchInp").oninput=i=>{a=i.target.value,c(m)},document.querySelectorAll("[data-pdr]").forEach(i=>{i.onclick=()=>{l=i.dataset.pdr,c(m)}}),document.querySelectorAll(".pay-row-card").forEach(i=>{i.onclick=()=>{const u=o.find(k=>String(k.id)===i.dataset.id);if(!u)return;const v=u.payment_mode||u.mode||"Bank";C({title:`${n==="customer"?"Payment Receipt":"Payment Voucher"} #${u.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${r(u.party_name||"-")}</div>
              <div class="text-xs muted">${F(u.payment_date)} · Mode: ${r(v)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${B(u.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp Share</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>{var p;const k={number:`PAY-${u.id}`,invoice_date:u.payment_date,customer_name:u.party_name,taxable_total:u.amount,grand_total:u.amount,items:[{product_name:`${n==="customer"?"Receipt":"Payment"} (${v})${u.reference?` · ${u.reference}`:""}`,quantity:1,unit:"NOS",rate:u.amount,total:u.amount}]};ut(X(k,(p=t.boot)==null?void 0:p.business,s),k.number)},document.getElementById("pRecWaBtn").onclick=()=>{Nt(`${s}
Party: ${u.party_name}
Amount: ${B(u.amount)}
Mode: ${v}
Date: ${F(u.payment_date)}${u.reference?`
Ref: ${u.reference}`:""}`)}}})}})}d()}async function ca(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const s=await g("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(a.customer_name)}</div><div class="text-xs muted">${r(a.number)} · ${F(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${B(a.grand_total)}</div><span class="${vt(a.status)}">${r(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${a.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>ua(n,t),e.querySelectorAll(".so-conv").forEach(a=>{a.onclick=async()=>{await g(`/api/sales-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),w("Converted to Invoice"),await t.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(a=>{a.onclick=async()=>{await g(`/api/sales-orders/${a.dataset.id}`,{method:"DELETE"}),w("Moved to trash"),n()}})}n()}function ua(e,t){var d,c,m;const n=((d=t.boot)==null?void 0:d.customers)||[],s=((c=t.boot)==null?void 0:c.products)||[],a={customer_id:((m=n[0])==null?void 0:m.id)||"",order_date:j(),due_date:ht(j(),10),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function l(){C({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(a.customer_id)?"selected":""}>${r(o.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${a.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${a.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((o,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${r(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=o=>{a.customer_id=o.target.value},document.getElementById("soDate").onchange=o=>{a.order_date=o.target.value},document.getElementById("soDue").onchange=o=>{a.due_date=o.target.value},document.getElementById("soAddItemBtn").onclick=()=>gt({title:"Add Product",items:s,labelFn:o=>o.name,subFn:o=>`${B(o.sale_price||0)} · Stock ${Number(o.current_stock??0)}`,onSelect:o=>{a.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.sale_price||0),gst_rate:Number(o.gst_rate??18)}),l()}}),document.querySelectorAll(".so-rem").forEach(o=>{o.onclick=()=>{a.items.length>1&&(a.items.splice(Number(o.dataset.idx),1),l())}}),document.querySelectorAll(".so-qty").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".so-rate").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("soForm").onsubmit=async o=>{o.preventDefault(),await g("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(a.customer_id),order_date:a.order_date,due_date:a.due_date,items:a.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),E(),w("Sales Order saved"),e()}}})}l()}function pa(e=""){const t=String(e||"").split(",").map(a=>a.trim()).filter(Boolean);let n="",s="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const a=t[t.length-1].match(/(\d{6})/);a&&(n=a[1])}return t.length>=2&&(s=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:s,pincode:n}}async function ma(e,t,n={}){var S;const s=((S=t.boot)==null?void 0:S.business)||{},a=n.editId||null,l=n.invoiceType||"Tax";let d=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,m=!0,o=null;const b={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:j(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let i={invoice_type:l,retail_prefix:"",customer_id:"",number:"",invoice_date:j(),due_date:l==="Retail"?j():ht(j(),15),place_of_supply:s.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:l==="Retail"?"This is an electronically generated document.":s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:"",payment_status:l==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:l==="Retail"?"Cash":"UPI",extra:b,items:[]};function u(y){var f,$,P;const _=(((f=t.boot)==null?void 0:f.customers)||[]).find(D=>String(D.id)===String(y));_&&(i.customer_gstin=_.gstin||"",i.billing_address=_.billing_address||"",i.shipping_address=_.shipping_address||_.billing_address||"",i.place_of_supply=_.state||((P=($=t.boot)==null?void 0:$.business)==null?void 0:P.state)||"Andhra Pradesh")}if(a)try{const y=await g(`/api/invoices/${a}`);i={...i,invoice_type:y.invoice_type||"Tax",customer_id:y.customer_id,number:y.number||"",invoice_date:y.invoice_date||j(),due_date:y.due_date||ht(j(),15),place_of_supply:y.place_of_supply||s.state||"Andhra Pradesh",billing_address:y.billing_address||y.customer_address||"",shipping_address:y.shipping_address||"",customer_gstin:y.customer_gstin||"",cash_discount:Number(y.cash_discount||0),additional_charges:Number(y.additional_charges||0),round_off_auto:Number(y.round_off||0)!==0,terms_conditions:y.terms_conditions||s.terms_conditions||i.terms_conditions,notes:y.notes||"",include_signature:y.include_signature!==0,attachment_url:y.attachment_url||"",payment_status:y.status||"Unpaid",items:(y.items||[]).map(_=>({product_id:_.product_id,name:_.product_name||"",hsn_sac:_.hsn_sac||"",quantity:Number(_.quantity||1),unit:_.unit||"PCS",rate:Number(_.rate||0),discount_rate:Number(_.discount_rate||0),gst_rate:Number(_.gst_rate||0)}))}}catch(y){w(y.message)}function v(){var it;const y=((it=t.boot)==null?void 0:it.business)||s,_=(i.place_of_supply||y.state)&&y.state&&i.place_of_supply!==y.state;let f=0,$=0,P=0,D=0,L=0,z=0;const M=i.items.map(pt=>{const Vt=Number(pt.quantity||0),xt=Number(pt.rate||0),W=Number(pt.discount_rate||0),Q=Number(pt.gst_rate||0),K=i.tax_inclusive&&Q>0?xt/(1+Q/100):xt,Z=Vt*K,tt=Z*(W/100),V=Math.max(0,Z-tt),lt=V*(Q/100),yt=_?lt:0,be=_?0:lt/2,ve=_?0:lt/2;return f+=Z,$+=tt,P+=V,D+=be,L+=ve,z+=yt,{...pt,effective_rate:Number(K.toFixed(4)),taxable_amount:V,cgst:be,sgst:ve,igst:yt,total:V+lt}}),N=P+D+L+z-Number(i.cash_discount||0)+Number(i.additional_charges||0),I=i.round_off_auto?Math.round(N)-N:0,U=Math.max(0,N+I);return{interState:_,subtotal:f,discountTotal:$,taxable:P,cgst:D,sgst:L,igst:z,roundOff:I,grand:U,computedItems:M}}function k(y){const _=i.items[y];_&&C({title:`Edit ${_.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${_.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${Wt.map(f=>`<option ${f===_.unit?"selected":""}>${f}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${_.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${_.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${At.map(f=>`<option value="${f}" ${Number(_.gst_rate)===f?"selected":""}>${f}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r(_.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=f=>{f.preventDefault();const $=Object.fromEntries(new FormData(f.target).entries());i.items[y]={..._,quantity:Number($.quantity||1),unit:$.unit,rate:Number($.rate||0),discount_rate:Number($.discount_rate||0),gst_rate:Number($.gst_rate||0),hsn_sac:$.hsn_sac},E(),p()}}})}function p(){var D,L;if(i.invoice_type==="Retail"){h();return}const y=((D=t.boot)==null?void 0:D.business)||{},_=((L=t.boot)==null?void 0:L.customers)||[],f=v(),$=_.find(z=>String(z.id)===String(i.customer_id)),P=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${a?"Edit Invoice":"Create Invoice"}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      <div class="ref-type-bar">
        <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
          <span>${r(P)}</span>
          <span style="font-size:13px">▾</span>
        </button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">Invoice No: <strong style="color:#31398c">${r(i.number||"Auto")}</strong></div>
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
              <div style="font-size:16px;font-weight:600;color:#111827">${r(y.name||"My Company")}</div>
              ${y.gstin?`<div class="text-xs muted">GSTIN: ${r(y.gstin)} · ${r(y.state||"")}</div>`:""}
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
                <strong style="font-size:15px;color:#111827">${r($.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${$.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${r($.gstin)}</div>`:""}
              ${i.billing_address?`<div class="text-xs muted" style="margin-top:2px">${r(i.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${r(i.place_of_supply)}</div>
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

          ${f.computedItems.map((z,M)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${r(z.name)}</strong>
                <strong style="font-size:14px;color:#111827">${B(z.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${z.quantity} ${r(z.unit)} × ${B(z.rate)} · GST ${z.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${M}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${M}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${a?"":`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(i.record_payment_amount||0)>0?`✓ Received ${B(i.record_payment_amount)} (${r(i.record_payment_mode)})`:"+ Receive Payment"}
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
              ${i.extra.additional_fields.map((z,M)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r(z.label)}:</strong> ${r(z.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${M}" style="color:#dc2626">✕</button>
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
                <span style="flex:1;white-space:pre-line">${r(i.terms_conditions.split(`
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
          ${a?"Update Invoice":"Save Invoice"}
        </button>
      </div>
    `,x()}function x(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{C({title:"Invoice Quick Settings",html:`
          <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" id="qsRoundChk" ${i.round_off_auto?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Tax-Inclusive Pricing</span><label class="switch"><input type="checkbox" id="qsTaxIncChk" ${i.tax_inclusive?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Include Signature on PDF</span><label class="switch"><input type="checkbox" id="qsSigChk" ${i.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("qsRoundChk").onchange=f=>{i.round_off_auto=f.target.checked,p()},document.getElementById("qsTaxIncChk").onchange=f=>{i.tax_inclusive=f.target.checked,p()},document.getElementById("qsSigChk").onchange=f=>{i.include_signature=f.target.checked,p()}}})},document.getElementById("invTypePickBtn").onclick=()=>{C({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(f=>{f.onclick=()=>{var $;if(i.invoice_type=f.dataset.picktype,i.invoice_type==="Retail"){const P=((($=t.boot)==null?void 0:$.customers)||[]).find(D=>/cash|walk[-\s]?in/i.test(D.name||""));P&&!i.customer_id&&(i.customer_id=P.id,u(P.id)),i.payment_status="Paid"}E(),p()}})}})},document.getElementById("invMetaBlockBtn").onclick=()=>{C({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${r(i.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(f=>`<option ${i.payment_status===f?"selected":""}>${f}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${r(i.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${r(i.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${Et.map(f=>`<option ${f===i.place_of_supply?"selected":""}>${r(f)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=f=>{f.preventDefault();const $=Object.fromEntries(new FormData(f.target).entries());i.number=$.number,i.payment_status=$.payment_status,i.invoice_date=$.invoice_date,i.due_date=$.due_date,i.place_of_supply=$.place_of_supply,E(),p()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>Tt(t,()=>p()),document.getElementById("invDispatchBtn").onclick=()=>{C({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${r(i.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${r(i.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=f=>{f.preventDefault(),i.billing_address=f.target.billing.value,i.shipping_address=f.target.shipping.value,E(),p()}}})},document.getElementById("selectBuyerBtn").onclick=()=>oe(t,f=>{i.customer_id=f.id,u(f.id),p()}),document.getElementById("addItemOverlayBtn").onclick=()=>le(t,i.items,f=>{i.items=f,p()});const y=document.getElementById("invTaxIncChk");y&&(y.onchange=f=>{i.tax_inclusive=f.target.checked,p()}),document.querySelectorAll(".edit-line-btn").forEach(f=>{f.onclick=()=>k(Number(f.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(f=>{f.onclick=()=>{i.items.splice(Number(f.dataset.idx),1),p()}});const _=document.getElementById("recPaySheetBtn");_&&(_.onclick=()=>{const f=v().grand;C({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${r(i.record_payment_amount||(f?f.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map($=>`<option ${i.record_payment_mode===$?"selected":""}>${$}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=$=>{$.preventDefault();const P=Number($.target.amount.value||0);i.record_payment_amount=P>0?String(P):"",i.record_payment_mode=$.target.mode.value,P>=f&&f>0?i.payment_status="Paid":P>0&&(i.payment_status="Partial"),E(),p()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{m=!m,p()},m&&(document.getElementById("optTransportBtn").onclick=()=>{C({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${r(i.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(i.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${r(i.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${i.extra.reverse_charge==="No"?"selected":""}>No</option><option ${i.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=f=>{f.preventDefault();const $=Object.fromEntries(new FormData(f.target).entries());i.extra={...i.extra,...$},E(),p()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{C({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=f=>{f.preventDefault(),i.extra.additional_fields.push({label:f.target.label.value,value:f.target.value.value}),E(),p()}}})},document.querySelectorAll(".rem-add-field").forEach(f=>{f.onclick=()=>{i.extra.additional_fields.splice(Number(f.dataset.i),1),p()}}),document.getElementById("optOtherBtn").onclick=()=>{C({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${i.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${i.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${i.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${r(i.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=f=>{f.preventDefault(),i.cash_discount=Number(f.target.cash_discount.value||0),i.additional_charges=Number(f.target.additional_charges.value||0),i.round_off_auto=f.target.round_off.checked,i.notes=f.target.notes.value,E(),p()}}})},document.getElementById("optBankBtn").onclick=()=>{var $;const f=(($=t.boot)==null?void 0:$.business)||{};C({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${r(f.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${r(f.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async P=>{P.preventDefault(),await g("/api/business",{method:"PUT",body:JSON.stringify({...f,bank_details:P.target.bank_details.value,upi_id:P.target.upi_id.value})}),await t.reloadBoot(),E(),w("Bank details saved"),p()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{C({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${r(i.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=f=>{f.preventDefault(),i.terms_conditions=f.target.terms.value,E(),p()}}})},document.getElementById("optSigBtn").onclick=()=>{C({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${i.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=f=>{i.include_signature=f.target.checked,p()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const f=v();C({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${B(f.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${B(f.taxable)}</strong></div>
          ${f.interState?`<div class="list-row"><span>IGST</span><strong>${B(f.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${B(f.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${B(f.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${B(f.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${B(f.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>q()}function h(){var z,M;const y=((z=t.boot)==null?void 0:z.business)||{},_=((M=t.boot)==null?void 0:M.customers)||[],f=v(),$=_.find(N=>String(N.id)===String(i.customer_id)),P=Number((f.cgst+f.sgst+f.igst).toFixed(2)),D=N=>Number(N||0).toFixed(2),L=N=>Number(N||0)%1===0?String(Number(N||0)):Number(N||0).toFixed(2);if(e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${o?"Retail Invoice":a?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${o?"Update":a?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${r(i.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${r(i.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${r(i.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${o?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${r(y.name||"Flybirdmedia")}</div>
            ${y.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${r(y.address)}</div>`:""}
            ${y.state?`<div class="text-sm muted">${r(y.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${$?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${r($.name)}</div>
                ${$.phone||$.email?`<div class="text-xs muted">${r($.phone||$.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${i.items.map((N,I)=>{const U=Number(N.quantity||0)*Number(N.rate||0)*(1-Number(N.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${r(N.name)}</div>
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
            <div class="flex-between"><span>GST</span><span>${D(P)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${D(P)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${D(f.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${r(i.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${r(i.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${r(i.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${r(i.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${r(i.terms_conditions)}">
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
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=N=>{i.invoice_date=N.target.value},document.getElementById("retPrefixInp").oninput=N=>{i.retail_prefix=N.target.value},document.getElementById("retNoInp").oninput=N=>{i.number=N.target.value},document.getElementById("retEditBizBtn").onclick=()=>Tt(t,()=>p()),document.getElementById("retAddBuyerBtn").onclick=()=>ba(t,N=>{i.customer_id=N.id,u(N.id),p()}),document.getElementById("retPickBuyerListBtn").onclick=()=>oe(t,N=>{i.customer_id=N.id,u(N.id),p()}),document.getElementById("retAddProdBtn").onclick=()=>le(t,i.items,N=>{i.items=N,p()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(N=>{N.onclick=()=>k(Number(N.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(N=>{N.onclick=()=>{i.items.splice(Number(N.dataset.idx),1),p()}}),document.getElementById("retOptF1").oninput=N=>{i.extra.opt_f1=N.target.value},document.getElementById("retOptV1").oninput=N=>{i.extra.opt_v1=N.target.value},document.getElementById("retOptF2").oninput=N=>{i.extra.opt_f2=N.target.value},document.getElementById("retOptV2").oninput=N=>{i.extra.opt_v2=N.target.value},document.getElementById("retTermsInp").oninput=N=>{i.terms_conditions=N.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>q(),o){const N=o,I=X(N,y,"Retail Invoice"),U=St("retail_invoice",N.number,N.customer_name||y.name),it=It(N.customer_name||y.name,y.name);document.getElementById("retBarPreview").onclick=()=>Ht(N.id,t),document.getElementById("retBarSend").onclick=()=>at({html:I,filename:U,title:`Retail Invoice ${N.number}`,text:it,phone:N.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>at({html:I,filename:U,title:`Retail Invoice ${N.number}`,text:it,phone:N.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>at({html:I,filename:U,title:`Retail Invoice ${N.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>ut(I,N.number)}}async function q(){var _,f;if(c)return;if(!i.customer_id&&i.invoice_type==="Retail"){const $=((_=t.boot)==null?void 0:_.customers)||[],P=$.find(D=>/cash|walk[-\s]?in/i.test(D.name||""))||$[0];P&&(i.customer_id=P.id)}if(!i.customer_id){w("Select a Buyer first");return}if(!i.items.length){w("Add at least one item");return}c=!0;const y=document.getElementById("saveInvoiceBtn");y&&(y.disabled=!0,y.textContent="Saving...");try{const $=v(),P=[i.extra.opt_f1&&i.extra.opt_v1?`${i.extra.opt_f1}: ${i.extra.opt_v1}`:"",i.extra.opt_f2&&i.extra.opt_v2?`${i.extra.opt_f2}: ${i.extra.opt_v2}`:""].filter(Boolean),D=[i.notes,i.extra.vehicle_no?`Vehicle: ${i.extra.vehicle_no}`:"",i.extra.challan_no?`Challan: ${i.extra.challan_no}`:"",...P,...i.extra.additional_fields.map(I=>`${I.label}: ${I.value}`)].filter(Boolean).join(" | ");let L=i.number.trim();L&&i.retail_prefix.trim()&&!L.startsWith(i.retail_prefix.trim())&&(L=`${i.retail_prefix.trim()}${L}`);const z={customer_id:Number(i.customer_id),number:L||void 0,invoice_date:i.invoice_date,due_date:i.due_date,place_of_supply:i.place_of_supply,invoice_type:i.invoice_type,billing_address:i.billing_address,shipping_address:i.shipping_address,customer_gstin:i.customer_gstin,cash_discount:Number(i.cash_discount||0),additional_charges:Number(i.additional_charges||0),round_off:Number($.roundOff.toFixed(2)),terms_conditions:i.terms_conditions,notes:D,attachment_url:i.attachment_url||null,include_signature:i.include_signature?1:0,status:i.payment_status,client_request_id:d,record_payment_amount:i.record_payment_amount?Number(i.record_payment_amount):0,record_payment_mode:i.record_payment_mode,items:$.computedItems.map(I=>({product_id:Number(I.product_id),hsn_sac:I.hsn_sac,quantity:Number(I.quantity||1),unit:I.unit,rate:Number(I.effective_rate||0),discount_rate:Number(I.discount_rate||0),gst_rate:Number(I.gst_rate||0)}))},M=a||(o==null?void 0:o.id)||null;let N=M;if(M)await g(`/api/invoices/${M}`,{method:"PUT",body:JSON.stringify(z)}),w("Invoice updated");else{const I=await g("/api/invoices",{method:"POST",body:JSON.stringify(z)});N=I.id,I.number&&(i.number=I.number)}await t.reloadBoot(),i.invoice_type==="Retail"&&N?(o=await g(`/api/invoices/${N}`),p(),va(o,((f=t.boot)==null?void 0:f.business)||{})):N?(w("Invoice saved — opening PDF Draft"),await Ht(N,t,{onDone:()=>t.navigate("invoices")})):t.navigate("invoices")}catch($){w($.message)}finally{c=!1,y&&(y.disabled=!1,y.textContent=i.invoice_type==="Retail"?o?"Update":a?"Save":"Create":a?"Update Invoice":"Save Invoice")}}p()}function Tt(e,t){var m;const n={...((m=e.boot)==null?void 0:m.business)||{}},s=pa(n.address||"");let a=n.logo_url||"",l=[];const d=document.createElement("div");d.className="ref-overlay-page";function c(){const o=zt(a);d.innerHTML=`
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:12px">
          <button type="button" id="bizOvCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Edit Business Details</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="bizOvSaveBtn" style="border-radius:8px;padding:6px 18px">Save</button>
      </div>
      <div class="ref-overlay-body">
        <div class="ref-outline-field"><label>GST Number</label><input id="bzGstin" value="${r(n.gstin||"")}" placeholder="27AABCU9603R1ZM"></div>
        <div class="ref-outline-field"><label>Firm Name</label><input id="bzName" value="${r(n.name||"")}" required></div>
        <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${r(n.phone||"")}"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${r(n.address||"")}" placeholder="Street, Building"></div>
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${r(s.city||"")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${Et.map(b=>`<option ${b===(n.state||"Andhra Pradesh")?"selected":""}>${r(b)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${r(s.pincode||"")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${r(n.pan||"")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${r(n.email||"")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${o?`<img src="${r(o)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${l.map((b,i)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${r(b.label)}:</strong> ${r(b.value)}</span><button type="button" data-re="${i}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>d.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await pe();if(!b)return;a=(await g("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,w("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const i=window.prompt(`Value for ${b}`)||"";l.push({label:b,value:i}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),i=document.getElementById("bzCity").value.trim(),u=document.getElementById("bzPin").value.trim();let v=b;i&&!b.toLowerCase().includes(i.toLowerCase())&&(v=[v,i].filter(Boolean).join(", ")),u&&!v.includes(u)&&(v=[v,u].filter(Boolean).join(" - ")),await g("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:v,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:a})}),await e.reloadBoot(),d.remove(),w("Business details saved"),t&&t()}}document.body.appendChild(d),c()}function oe(e,t){let n="",s=!1,a="all",l=[];try{l=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{l=[]}const d=document.createElement("div");d.className="ref-overlay-page";function c(){var b;const m=((b=e.boot)==null?void 0:b.customers)||[],o=m.filter(i=>{if(s&&!l.includes(i.id)||a==="gst"&&!i.gstin||a==="unreg"&&i.gstin)return!1;if(n.trim()){const u=n.toLowerCase();return((i.name||"")+" "+(i.gstin||"")+" "+(i.phone||"")).toLowerCase().includes(u)}return!0});d.innerHTML=`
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
          <input id="plSearchInp" value="${r(n)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${s?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${a==="gst"?"GST Only":a==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${o.length?o.map(i=>{const u=l.includes(i.id),v=[i.billing_address,i.city,i.state,i.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${i.id}">
            <div class="ref-party-card-head">
              <span>${r(i.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${i.id}" style="font-size:16px">${u?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?r(v):"<span>⭐ No address available</span>"}
              ${i.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${r(i.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>d.remove(),document.getElementById("plSearchInp").oninput=i=>{n=i.target.value,c()},document.getElementById("plFavBtn").onclick=()=>{s=!s,c()},document.getElementById("plViewBtn").onclick=()=>{a=a==="all"?"gst":a==="gst"?"unreg":"all",c()},document.getElementById("plImportBtn").onclick=()=>de(e,()=>c()),document.getElementById("plNewBtn").onclick=()=>de(e,i=>{var v;const u=(((v=e.boot)==null?void 0:v.customers)||[]).find(k=>String(k.id)===String(i));u?(d.remove(),t(u)):c()}),d.querySelectorAll(".pl-star-btn").forEach(i=>{i.onclick=u=>{u.stopPropagation();const v=Number(i.dataset.cid);l=l.includes(v)?l.filter(k=>k!==v):[...l,v],localStorage.setItem("nb_fav_parties",JSON.stringify(l)),c()}}),d.querySelectorAll(".ref-party-card").forEach(i=>{i.onclick=()=>{const u=m.find(v=>String(v.id)===i.dataset.cid);d.remove(),u&&t&&t(u)}})}document.body.appendChild(d),c()}function ba(e,t){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var m,o,b;const s=document.getElementById("rabName").value.trim();if(!s)return w("Enter Buyer Name");const a=document.getElementById("rabEmail").value.trim(),l=document.getElementById("rabPhone").value.trim(),d=await g("/api/customers",{method:"POST",body:JSON.stringify({name:s,email:a,phone:l,state:((o=(m=e.boot)==null?void 0:m.business)==null?void 0:o.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),w("Buyer added");const c=(((b=e.boot)==null?void 0:b.customers)||[]).find(i=>String(i.id)===String(d.id))||{id:d.id,name:s,email:a,phone:l};t&&t(c)}}function va(e,t={}){C({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>E(),document.getElementById("waOpenShareNowBtn").onclick=()=>{E();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",s=e.invoice_type==="Retail"?"retail_invoice":"invoice",a=X(e,t,n);at({html:a,filename:St(s,e.number,e.customer_name||t.name),title:`${n} ${e.number}`,text:It(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function le(e,t,n,s={}){const a=s.defaultGstZero?0:null;let l="",d=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const m=t.map(i=>({...i})),o=document.createElement("div");o.className="ref-overlay-page";function b(){var k;const i=((k=e.boot)==null?void 0:k.products)||[],u=i.filter(p=>d&&!c.includes(p.id)?!1:l.trim()?((p.name||"")+" "+(p.hsn_sac||"")).toLowerCase().includes(l.toLowerCase()):!0),v=m.reduce((p,x)=>p+Number(x.quantity||0)*Number(x.rate||0)*(1+Number(x.gst_rate||0)/100),0);o.innerHTML=`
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
          <input id="prlSearchInp" value="${r(l)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${d?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${u.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${u.length?u.map(p=>{const x=m.find(h=>String(h.product_id)===String(p.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${r(p.name)}</div>
                <div class="text-xs muted">Rate: ${B(p.sale_price||0)} · GST ${Number(p.gst_rate??18)}% · Stock ${Number(p.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${x?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${p.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${x.quantity}</strong>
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
          Done (${m.length} ${m.length===1?"Item":"Items"} · ${B(v)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>o.remove(),document.getElementById("prlDoneBtn").onclick=()=>{o.remove(),n(m)},document.getElementById("prlSearchInp").oninput=p=>{l=p.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{d=!d,b()},document.getElementById("prlImportBtn").onclick=()=>Gt(e,()=>b()),document.getElementById("prlNewBtn").onclick=()=>Gt(e,p=>{m.push({product_id:p.id,name:p.name,hsn_sac:p.hsn_sac||"",quantity:1,unit:p.primary_unit||"PCS",rate:Number(p.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(p.gst_rate??18)}),b()}),o.querySelectorAll(".prl-add-btn").forEach(p=>{p.onclick=()=>{const x=i.find(h=>String(h.id)===p.dataset.pid);x&&(m.push({product_id:x.id,name:x.name,hsn_sac:x.hsn_sac||"",quantity:1,unit:x.primary_unit||"PCS",rate:Number(x.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(x.gst_rate??18)}),b())}}),o.querySelectorAll(".prl-inc").forEach(p=>{p.onclick=()=>{const x=m.find(h=>String(h.product_id)===p.dataset.pid);x&&(x.quantity=Number(x.quantity||0)+1,b())}}),o.querySelectorAll(".prl-dec").forEach(p=>{p.onclick=()=>{const x=m.findIndex(h=>String(h.product_id)===p.dataset.pid);x!==-1&&(m[x].quantity>1?m[x].quantity-=1:m.splice(x,1),b())}}),o.querySelectorAll(".prl-more-btn").forEach(p=>{p.onclick=()=>{const x=Number(p.dataset.pid);c=c.includes(x)?c.filter(h=>h!==x):[...c,x],localStorage.setItem("nb_fav_products",JSON.stringify(c)),w(c.includes(x)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(o),b()}function de(e,t){C({title:"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>Customer / Business Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Et.map(n=>{var s,a;return`<option ${n===(((a=(s=e.boot)==null?void 0:s.business)==null?void 0:a.state)||"Andhra Pradesh")?"selected":""}>${r(n)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="billing_address" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Customer</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qcForm");n.onsubmit=async s=>{s.preventDefault();const a=await g("/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(n).entries()))});await e.reloadBoot(),E(),w("Customer added"),t&&t(a.id)}}})}function Gt(e,t){C({title:"Add New Product / Service",html:`
      <form id="qpForm">
        <div class="field"><label>Item Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Sale Price (₹)</label><input class="input" name="sale_price" type="number" step="0.01" required></div>
          <div class="field"><label>Purchase Price (₹)</label><input class="input" name="purchase_price" type="number" step="0.01" value="0"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${At.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${Wt.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Product</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm");n.onsubmit=async s=>{s.preventDefault();const a=Object.fromEntries(new FormData(n).entries()),l=await g("/api/products",{method:"POST",body:JSON.stringify(a)});await e.reloadBoot(),E(),w("Product added"),t&&t({id:l.id,...a})}}})}function ya(e=[]){const t=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((t.length?Math.max(...t):0)+1)}async function fa(e,t,n={}){var v,k;const s=((v=t.boot)==null?void 0:v.business)||{},a=n.editId||null;let l=null;if(a)try{l=await g(`/api/quotations/${a}`)}catch(p){w(p.message||"Could not load quotation")}let d=!0,c=!1;const o={prefix:"",number:(l==null?void 0:l.number)||ya(((k=t.boot)==null?void 0:k.quotations)||[]),quotation_date:(l==null?void 0:l.quotation_date)||j(),valid_until:(l==null?void 0:l.valid_until)||"",status:(l==null?void 0:l.status)||"Pending",customer_id:(l==null?void 0:l.customer_id)||"",place_of_supply:(l==null?void 0:l.customer_state)||s.state||"",notes:(l==null?void 0:l.notes)||"",terms_conditions:(l==null?void 0:l.terms_conditions)||s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(s.bank_name||s.upi_id),additional_fields:[],items:((l==null?void 0:l.items)||[]).map(p=>({product_id:p.product_id,name:p.product_name||p.name||"Item",hsn_sac:p.hsn_sac||"",quantity:Number(p.quantity||1),unit:p.unit||"PCS",rate:Number(p.rate||0),discount_rate:Number(p.discount_rate||0),gst_rate:Number(p.gst_rate??18)}))};function b(){var f,$;const p=(((f=t.boot)==null?void 0:f.customers)||[]).find(P=>String(P.id)===String(o.customer_id)),x=(($=t.boot)==null?void 0:$.business)||s,h=o.place_of_supply&&x.state&&o.place_of_supply!==x.state;let q=0,S=0;const y=o.items.map(P=>{const D=Number(P.quantity||0),L=Number(P.rate||0),z=Number(P.discount_rate||0),M=Math.max(0,D*L*(1-z/100)),N=M*(Number(P.gst_rate||0)/100);return q+=M,S+=N,{...P,taxable:q,gst:N,total:M+N,isInter:h}}),_=q+S;return{taxable:q,gstTotal:S,grand:_,computedItems:y,cust:p}}function i(){const{cust:p,taxable:x,gstTotal:h,grand:q}=b();return{number:o.number||"1",quotation_date:o.quotation_date,valid_until:o.valid_until,status:o.status,customer_name:(p==null?void 0:p.name)||"Sample Buyer",billing_address:(p==null?void 0:p.billing_address)||"",customer_gstin:(p==null?void 0:p.gstin)||"",customer_phone:(p==null?void 0:p.phone)||"",customer_state:o.place_of_supply||(p==null?void 0:p.state)||"",taxable_total:x,cgst_total:h/2,sgst_total:h/2,igst_total:0,grand_total:q,notes:o.notes,terms_conditions:o.terms_conditions,include_signature:o.include_signature?1:0,items:o.items.map(S=>({product_name:S.name,hsn_sac:S.hsn_sac,quantity:S.quantity,unit:S.unit,rate:S.rate,discount_rate:S.discount_rate,gst_rate:S.gst_rate,total:Number(S.quantity||0)*Number(S.rate||0)*(1-Number(S.discount_rate||0)/100)*(1+Number(S.gst_rate||0)/100)}))}}function u(){var S;const p=((S=t.boot)==null?void 0:S.business)||s,{grand:x,cust:h}=b();e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="qFormBackBtn">←</button>
          <h1>${a?"Edit Quotation":"Create Quotation"}</h1>
        </div>
        <button type="button" class="icon-btn-circle" id="qSettingsGearBtn" title="Quotation Settings">⚙</button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Quotation Number & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qMetaRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${r((o.prefix||"")+(o.number||"1"))}</div>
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
              <div style="font-size:16px;font-weight:600;color:#111827">${r(p.name||"Nest Books Business")}</div>
              ${p.gstin?`<div class="text-xs muted">GSTIN: ${r(p.gstin)} · ${r(p.state||"")}</div>`:""}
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
                <strong style="font-size:15px;color:#111827">${r(h.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${h.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${r(h.gstin)}</div>`:""}
              ${h.billing_address?`<div class="text-xs muted" style="margin-top:2px">${r(h.billing_address)}</div>`:""}
              ${h.phone?`<div class="text-xs muted" style="margin-top:2px">${r(h.phone)}</div>`:""}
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
          ${o.items.map((y,_)=>{const f=Number(y.quantity||0)*Number(y.rate||0)*(1-Number(y.discount_rate||0)/100)*(1+Number(y.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${_}" style="font-size:14px;color:#111827;cursor:pointer">${r(y.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${B(f)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${y.quantity} ${r(y.unit)} × ${B(y.rate)} · GST ${y.gst_rate}%${y.discount_rate?` · Disc ${y.discount_rate}%`:""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${_}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${_}" style="color:#dc2626">Remove</button>
                  </div>
                </div>
              </div>`}).join("")}
          <button type="button" class="btn-soft-yellow" id="qAddItemBtn" style="width:100%">+ &nbsp; Add Item</button>
        </div>

        <!-- Block 5: Collapsible Optional Details -->
        <div class="ref-block" style="padding-top:12px;padding-bottom:16px">
          <button type="button" id="qOptToggleBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${d?"⌃":"⌄"}</span>
          </button>

          ${d?`
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${o.additional_fields.map((y,_)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r(y.label)}:</strong> ${r(y.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${_}" style="color:#dc2626;font-weight:700">✕</button>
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
                ${o.notes?`<div class="text-xs muted" style="margin-top:3px">${r(o.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${o.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${o.show_bank_details&&(p.bank_name||p.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${r(p.bank_name||"")}${p.upi_id?` · UPI: ${r(p.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${o.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${r(o.terms_conditions)}</textarea>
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
                ${o.contact_person?`<div class="text-xs muted" style="margin-top:3px">${r(o.contact_person)}${o.contact_phone?` (${r(o.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${o.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${B(x)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${a?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>ga(t,i(),()=>u()),document.getElementById("qMetaRowBtn").onclick=()=>C({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${o.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${o.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${o.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${o.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${r(o.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${r(o.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${r(o.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=y=>{y.preventDefault(),o.prefix=document.getElementById("qmPrefix").value,o.number=document.getElementById("qmNum").value.trim()||o.number,o.quotation_date=document.getElementById("qmDate").value||o.quotation_date,o.valid_until=document.getElementById("qmValid").value||"",E(),u()}}}),document.getElementById("qBizRowBtn").onclick=()=>Tt(t,()=>u()),document.getElementById("qSelectBuyerBtn").onclick=()=>oe(t,y=>{o.customer_id=y.id,o.place_of_supply=y.state||o.place_of_supply,u()});const q=document.getElementById("qClearBuyerBtn");q&&(q.onclick=()=>{o.customer_id="",u()}),document.getElementById("qAddItemBtn").onclick=()=>le(t,o.items,y=>{o.items=y,u()}),e.querySelectorAll(".q-rem-item").forEach(y=>{y.onclick=()=>{o.items.splice(Number(y.dataset.idx),1),u()}}),e.querySelectorAll(".q-edit-item").forEach(y=>{y.onclick=()=>{const _=Number(y.dataset.idx),f=o.items[_];C({title:`Edit ${f.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${f.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${f.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${f.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${At.map($=>`<option value="${$}" ${Number(f.gst_rate)===$?"selected":""}>${$}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=$=>{$.preventDefault(),f.quantity=Number(document.getElementById("qiQty").value||1),f.rate=Number(document.getElementById("qiRate").value||0),f.discount_rate=Number(document.getElementById("qiDisc").value||0),f.gst_rate=Number(document.getElementById("qiGst").value||0),E(),u()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{d=!d,u()},d&&(document.getElementById("qAddFieldBtn").onclick=()=>C({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=y=>{y.preventDefault(),o.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),E(),u()}}}),e.querySelectorAll(".q-del-af").forEach(y=>{y.onclick=()=>{o.additional_fields.splice(Number(y.dataset.idx),1),u()}}),document.getElementById("qEditNotesBtn").onclick=()=>C({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${r(o.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=y=>{y.preventDefault(),o.notes=document.getElementById("qNoteText").value.trim(),E(),u()}}}),document.getElementById("qBankBtn").onclick=()=>C({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${r(p.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${r(p.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${r(p.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${r(p.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async y=>{y.preventDefault(),await g("/api/business",{method:"PUT",body:JSON.stringify({...p,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),o.show_bank_details=!0,await t.reloadBoot(),E(),w("Bank details saved"),u()}}}),document.getElementById("qTermsInp").oninput=y=>{o.terms_conditions=y.target.value},document.getElementById("qSignBtn").onclick=()=>C({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${o.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=y=>{o.include_signature=y.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const y=await pe();if(!y)return;const _=await g("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:y.dataBase64,folder:"signatures",filename:y.filename})});await g("/api/business",{method:"PUT",body:JSON.stringify({...p,signature_url:_.url})}),await t.reloadBoot(),w("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{E(),u()}}}),document.getElementById("qContactBtn").onclick=()=>C({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${r(o.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${r(o.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=y=>{y.preventDefault(),o.contact_person=document.getElementById("qCpName").value.trim(),o.contact_phone=document.getElementById("qCpPhone").value.trim(),E(),u()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!o.customer_id)return w("Select a Buyer first");if(!o.items.length)return w("Add at least one item");c=!0;const y=document.getElementById("saveQuotationBtn");y&&(y.disabled=!0,y.textContent="Saving...");try{const _=[o.notes,o.contact_person?`Contact: ${o.contact_person}${o.contact_phone?` (${o.contact_phone})`:""}`:"",...o.additional_fields.map(D=>`${D.label}: ${D.value}`)].filter(Boolean).join(" | ");let f=o.number.trim();f&&o.prefix&&!f.startsWith(o.prefix)&&(f=`${o.prefix}${f}`);const $={customer_id:Number(o.customer_id),number:f||void 0,quotation_date:o.quotation_date,valid_until:o.valid_until||ht(o.quotation_date,15),place_of_supply:o.place_of_supply,status:o.status||"Pending",notes:_,terms_conditions:o.terms_conditions,items:o.items.map(D=>({product_id:Number(D.product_id),quantity:Number(D.quantity||1),unit:D.unit||"PCS",rate:Number(D.rate||0),discount_rate:Number(D.discount_rate||0),gst_rate:Number(D.gst_rate??18)}))};let P=a;a?(await g(`/api/quotations/${a}`,{method:"PUT",body:JSON.stringify($)}),w("Quotation updated")):(P=(await g("/api/quotations",{method:"POST",body:JSON.stringify($)})).id,w("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await la(P,t,{onDone:()=>t.navigate("quotations")})}catch(_){w(_.message||"Could not save quotation")}finally{c=!1,y&&(y.disabled=!1,y.textContent=a?"Update Quotation":"Save Quotation")}}}u()}function ga(e,t,n){var c;const s=((c=e.boot)==null?void 0:c.business)||{};let a=localStorage.getItem("nb_quotation_template")||"Classic";const l=document.createElement("div");l.className="ref-overlay-page";function d(){const m=X(t,s,"Quotation");l.innerHTML=`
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
            <button type="button" class="qs-tpl-card" data-tpl="${i}" style="text-align:center;background:#fff;border:2px solid ${a===i?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${a===i?"#31398c":"#334155"}">${i}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const o=l.querySelector("#qsPreviewScaler"),b=l.querySelector("#qsPreviewFrame");if(b&&o){const i=o.clientWidth||window.innerWidth-40,u=Math.min(.48,i/794);b.style.transform=`scale(${u})`,o.style.height=`${Math.round(920*u)}px`,b.srcdoc=m}l.querySelector("#qsBackBtn").onclick=()=>{l.remove(),n&&n()},l.querySelector("#qsHelpBtn").onclick=()=>{l.remove(),e.navigate("help-center")},l.querySelector("#qsGetItBtn").onclick=()=>Tt(e,()=>d()),l.querySelector("#qsCustomiseBtn").onclick=()=>Tt(e,()=>d()),l.querySelectorAll(".qs-tpl-card").forEach(i=>{i.onclick=()=>{a=i.dataset.tpl,localStorage.setItem("nb_quotation_template",a),w(`${a} Quotation template selected`),d()}})}document.body.appendChild(l),d()}const ha=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function xa(e,t){let n="",s="All",a="all";async function l(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div><button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const c=await g("/api/purchases");d(c)}function d(c){const m=c.filter(i=>!(s!=="All"&&String(i.status)!==s||!Ct(i.purchase_date,a)||n&&!String((i.number||"")+(i.supplier_name||"")+(i.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase()))),o=m.reduce((i,u)=>i+Number(u.grand_total||0),0),b=m.reduce((i,u)=>i+Number(u.paid_amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases (${m.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Purchases</span><span>Balance Payable</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${B(o)}</strong>
            <strong style="font-size:15px;color:#f87171">${B(Math.max(0,o-b))}</strong>
          </div>
        </section>
        <input class="input" id="purSearchInp" value="${r(n)}" placeholder="Search bill no. or supplier...">
        <div class="filter-chips">
          ${ha.map(i=>`<button type="button" class="filter-chip ${a===i.id?"active":""}" data-pudr="${i.id}">${i.label}</button>`).join("")}
        </div>
        <div class="filter-chips">
          ${["All","Unpaid","Partial","Paid"].map(i=>`<button type="button" class="filter-chip ${s===i?"active":""}" data-pust="${i}">${i}</button>`).join("")}
        </div>
        ${m.length?m.map(i=>`
          <div class="doc-card pur-row-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(i.supplier_name)}</div><div class="text-xs muted">${r(i.number)}${i.supplier_invoice_number?` · Ref ${r(i.supplier_invoice_number)}`:""} · ${F(i.purchase_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${B(i.grand_total)}</div><span class="${vt(i.status)}">${r(i.status)}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${B(i.paid_amount||0)}</span>
              <span>Due: ${B(Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=i=>{n=i.target.value,d(c)},document.querySelectorAll("[data-pudr]").forEach(i=>{i.onclick=()=>{a=i.dataset.pudr,d(c)}}),document.querySelectorAll("[data-pust]").forEach(i=>{i.onclick=()=>{s=i.dataset.pust,d(c)}}),document.getElementById("purAddBtn").onclick=()=>$a(l,t),document.querySelectorAll(".pur-row-card").forEach(i=>{i.onclick=()=>{const u=m.find(v=>String(v.id)===i.dataset.id);u&&wa(u,l,t)}})}l()}function wa(e,t,n){const s=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));C({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${r(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${F(e.purchase_date)} · Vendor Ref: ${r(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${B(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${B(s)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${s<=0?"disabled":""}>${s<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{E(),rt("supplier",{party_id:e.supplier_id,document_id:e.id,amount:s||e.grand_total},t,n)},document.getElementById("purDetPrint").onclick=()=>{var l;const a={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};ut(X(a,(l=n.boot)==null?void 0:l.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await _t({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await g(`/api/purchases/${e.id}`,{method:"DELETE"}),E(),w("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}function $a(e,t){var c,m,o;const n=((c=t.boot)==null?void 0:c.suppliers)||[],s=((m=t.boot)==null?void 0:m.products)||[],a={supplier_id:((o=n[0])==null?void 0:o.id)||"",purchase_date:j(),supplier_invoice_number:"",notes:"",pay_now:"",payment_mode:"Bank Transfer",items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,unit:s[0].primary_unit||"PCS",rate:Number(s[0].purchase_price||s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function l(){return a.items.reduce((b,i)=>b+Number(i.quantity||0)*Number(i.rate||0)*(1+Number(i.gst_rate||0)/100),0)}function d(){C({title:"Record Purchase Invoice",html:!n.length||!s.length?`
        <p class="text-sm muted">Add a Vendor and Product in Masters first before recording a Purchase bill.</p>
      `:`
        <form id="purForm">
          <div class="flex-between" style="margin-bottom:4px">
            <label class="text-xs fw-700 muted">Supplier / Vendor</label>
            <button type="button" class="section-link" id="purPickSupBtn">Search</button>
          </div>
          <div class="field"><select class="select" id="purSupSel">${n.map(b=>`<option value="${b.id}" ${String(b.id)===String(a.supplier_id)?"selected":""}>${r(b.name)}</option>`).join("")}</select></div>
          <div class="row-2">
            <div class="field"><label>Purchase Date</label><input class="input" type="date" id="purDateInp" value="${a.purchase_date}" required></div>
            <div class="field"><label>Vendor Inv No.</label><input class="input" id="purRefInp" value="${r(a.supplier_invoice_number)}" placeholder="Supplier bill ref"></div>
          </div>

          <div class="flex-between" style="margin:6px 0">
            <strong class="text-sm">Purchase Items (${a.items.length})</strong>
            <button type="button" class="section-link" id="purAddItemBtn">+ Add Item</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((b,i)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <button type="button" class="text-xs fw-700 pur-pick-item" data-idx="${i}">${r(b.product_name)} ▾</button>
                  <button type="button" class="text-xs fw-700 pur-rem-item" data-idx="${i}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input pur-qty" data-idx="${i}" type="number" step="0.001" min="0.001" value="${b.quantity}"></div>
                  <div class="field" style="margin:0"><label>Unit</label><select class="select pur-unit" data-idx="${i}">${Wt.map(u=>`<option ${u===b.unit?"selected":""}>${u}</option>`).join("")}</select></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Buy Rate (₹)</label><input class="input pur-rate" data-idx="${i}" type="number" step="0.01" min="0" value="${b.rate}"></div>
                  <div class="field" style="margin:0"><label>GST %</label><select class="select pur-gst" data-idx="${i}">${At.map(u=>`<option value="${u}" ${Number(b.gst_rate)===u?"selected":""}>${u}%</option>`).join("")}</select></div>
                </div>
              </div>`).join("")}
          </div>

          <div class="row-2">
            <div class="field"><label>Pay Now (₹ Optional)</label><input class="input" type="number" step="0.01" min="0" id="purPayNow" value="${r(a.pay_now)}" placeholder="0.00"></div>
            <div class="field"><label>Payment Mode</label><select class="select" id="purPayMode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          </div>
          <div class="field"><label>Notes</label><input class="input" id="purNotesInp" value="${r(a.notes)}"></div>
          <div class="flex-between" style="margin-bottom:10px;padding:8px 12px;background:#171022;color:#fff;border-radius:10px">
            <span class="text-sm">Total Bill</span>
            <strong id="purTotalSpan" style="color:#f5c518">${B(l())}</strong>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Bill</button>
        </form>`,onOpen:()=>{const b=document.getElementById("purForm");if(!b)return;document.getElementById("purPickSupBtn").onclick=()=>gt({title:"Pick Supplier",items:n,labelFn:u=>u.name,subFn:u=>u.phone||u.state||"",onSelect:u=>{a.supplier_id=u.id,d()}}),document.getElementById("purSupSel").onchange=u=>{a.supplier_id=u.target.value},document.getElementById("purDateInp").onchange=u=>{a.purchase_date=u.target.value},document.getElementById("purRefInp").oninput=u=>{a.supplier_invoice_number=u.target.value},document.getElementById("purPayNow").oninput=u=>{a.pay_now=u.target.value},document.getElementById("purPayMode").onchange=u=>{a.payment_mode=u.target.value},document.getElementById("purNotesInp").oninput=u=>{a.notes=u.target.value},document.getElementById("purAddItemBtn").onclick=()=>gt({title:"Add Purchase Product",items:s,labelFn:u=>u.name,subFn:u=>`Buy: ${B(u.purchase_price||u.sale_price||0)} · Stock ${Number(u.current_stock??0)}`,onSelect:u=>{a.items.push({product_id:u.id,product_name:u.name,quantity:1,unit:u.primary_unit||"PCS",rate:Number(u.purchase_price||u.sale_price||100),gst_rate:Number(u.gst_rate??18)}),d()}}),document.querySelectorAll(".pur-pick-item").forEach(u=>{u.onclick=()=>{const v=Number(u.dataset.idx);gt({title:"Select Product",items:s,labelFn:k=>k.name,subFn:k=>`Buy: ${B(k.purchase_price||k.sale_price||0)}`,onSelect:k=>{a.items[v]={...a.items[v],product_id:k.id,product_name:k.name,unit:k.primary_unit||"PCS",rate:Number(k.purchase_price||k.sale_price||100),gst_rate:Number(k.gst_rate??18)},d()}})}}),document.querySelectorAll(".pur-rem-item").forEach(u=>{u.onclick=()=>{a.items.length>1&&(a.items.splice(Number(u.dataset.idx),1),d())}});const i=()=>{const u=document.getElementById("purTotalSpan");u&&(u.textContent=B(l()))};document.querySelectorAll(".pur-qty").forEach(u=>{u.oninput=()=>{a.items[Number(u.dataset.idx)].quantity=Number(u.value||0),i()}}),document.querySelectorAll(".pur-unit").forEach(u=>{u.onchange=()=>{a.items[Number(u.dataset.idx)].unit=u.value}}),document.querySelectorAll(".pur-rate").forEach(u=>{u.oninput=()=>{a.items[Number(u.dataset.idx)].rate=Number(u.value||0),i()}}),document.querySelectorAll(".pur-gst").forEach(u=>{u.onchange=()=>{a.items[Number(u.dataset.idx)].gst_rate=Number(u.value||0),i()}}),b.onsubmit=async u=>{u.preventDefault();const v=await g("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),supplier_invoice_number:a.supplier_invoice_number||void 0,purchase_date:a.purchase_date,notes:a.notes,items:a.items.map(p=>({product_id:Number(p.product_id),quantity:Number(p.quantity),unit:p.unit,rate:Number(p.rate),gst_rate:Number(p.gst_rate)}))})}),k=Number(a.pay_now||0);k>0&&(v!=null&&v.id)&&await g("/api/payments",{method:"POST",body:JSON.stringify({party_type:"supplier",party_id:Number(a.supplier_id),document_id:v.id,amount:k,payment_date:a.purchase_date,payment_mode:a.payment_mode,notes:`Paid with bill ${v.number||""}`})}),E(),w("Purchase saved & stock increased"),await t.reloadBoot(),e()}}})}d()}async function Ba(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const s=await g("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(a.supplier_name)}</div><div class="text-xs muted">${r(a.number)} · ${F(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${B(a.grand_total)}</div><span class="${vt(a.status)}">${r(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${a.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>ka(n,t),e.querySelectorAll(".po-conv").forEach(a=>{a.onclick=async()=>{await g(`/api/purchase-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),w("Converted to Purchase & stock increased"),await t.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(a=>{a.onclick=async()=>{await g(`/api/purchase-orders/${a.dataset.id}`,{method:"DELETE"}),w("Moved to trash"),n()}})}n()}function ka(e,t){var d,c,m;const n=((d=t.boot)==null?void 0:d.suppliers)||[],s=((c=t.boot)==null?void 0:c.products)||[],a={supplier_id:((m=n[0])==null?void 0:m.id)||"",order_date:j(),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].purchase_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function l(){C({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(a.supplier_id)?"selected":""}>${r(o.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${a.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((o,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${r(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=o=>{a.supplier_id=o.target.value},document.getElementById("poDateInp").onchange=o=>{a.order_date=o.target.value},document.getElementById("poAddItemBtn").onclick=()=>gt({title:"Add PO Product",items:s,labelFn:o=>o.name,subFn:o=>`Buy: ${B(o.purchase_price||0)}`,onSelect:o=>{a.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.purchase_price||0),gst_rate:Number(o.gst_rate??18)}),l()}}),document.querySelectorAll(".po-rem").forEach(o=>{o.onclick=()=>{a.items.length>1&&(a.items.splice(Number(o.dataset.idx),1),l())}}),document.querySelectorAll(".po-qty").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".po-rate").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("poForm").onsubmit=async o=>{o.preventDefault(),await g("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),order_date:a.order_date,items:a.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),E(),w("Purchase Order saved"),e()}}})}l()}async function _a(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${G(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const s=await g("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(a.supplier_name||"-")}</div><div class="text-xs muted">${r(a.voucher_number)} · ${F(a.refund_date)} · ${r(a.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${B(a.amount)}</div><span class="${vt(a.status)}">${r(a.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${r(a.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${a.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(a=>{a.onclick=async()=>{await g(`/api/vendor-refund-vouchers/${a.dataset.id}`,{method:"DELETE"}),w("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var l;const a=((l=t.boot)==null?void 0:l.suppliers)||[];C({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${a.map(d=>`<option value="${d.id}">${r(d.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${j()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async d=>{d.preventDefault();const c=Object.fromEntries(new FormData(d.target).entries()),m=a.find(o=>String(o.id)===String(c.supplier_id));await g("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(m==null?void 0:m.name)||""})}),E(),w("Vendor refund saved"),n()}}})}}n()}async function Sa(e,t){let n="All",s=[];async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[d,c]=await Promise.all([g("/api/expenses"),g("/api/expense-categories").catch(()=>[])]);s=(c||[]).map(m=>m.name),s.length||(s=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),l(d)}function l(d){const c=d.filter(o=>n==="All"||o.category===n),m=c.reduce((o,b)=>o+Number(b.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${B(m)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...s].map(o=>`<button type="button" class="filter-chip ${n===o?"active":""}" data-ecat="${r(o)}">${r(o)}</button>`).join("")}
        </div>
        ${c.length?c.map(o=>`
          <div class="doc-card exp-row-card" data-id="${o.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(o.name||o.category)}</div><div class="text-xs muted">${r(o.category)} · ${F(o.expense_date)} ${o.vendor?`· ${r(o.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${B(o.amount)}</div><span class="${vt(o.status||"Paid")}">${r(o.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${r(o.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${o.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Pe(null,s,a),document.querySelectorAll("[data-ecat]").forEach(o=>{o.onclick=()=>{n=o.dataset.ecat,l(d)}}),e.querySelectorAll(".exp-row-card").forEach(o=>{o.onclick=b=>{if(b.target.closest(".exp-del-btn"))return;const i=c.find(u=>String(u.id)===o.dataset.id);i&&Pe(i,s,a)}}),e.querySelectorAll(".exp-del-btn").forEach(o=>{o.onclick=async()=>{await g(`/api/expenses/${o.dataset.id}`,{method:"DELETE"}),w("Moved to Restore Deleted Docs"),a()}})}a()}function Pe(e,t,n){const s=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];C({title:e?"Edit Business Expense":"Add Business Expense",html:`
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${r((e==null?void 0:e.name)||"")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${s.map(a=>`<option ${(e==null?void 0:e.category)===a?"selected":""}>${r(a)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${e?Number(e.amount||0):""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${r((e==null?void 0:e.expense_date)||j())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI","Bank Transfer","Cash","Card"].map(a=>`<option ${(e==null?void 0:e.payment_mode)===a?"selected":""}>${a}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${r((e==null?void 0:e.vendor)||"")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${e?"Update Expense":"Save Expense"}</button>
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async a=>{a.preventDefault();const l=JSON.stringify(Object.fromEntries(new FormData(a.target).entries()));e?await g(`/api/expenses/${e.id}`,{method:"PUT",body:l}):await g("/api/expenses",{method:"POST",body:l}),E(),w(e?"Expense updated":"Expense saved & synced"),n()}}})}async function Ia(e,t){let n="",s="items";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const[d,c]=await Promise.all([g("/api/products").catch(()=>{var m;return((m=t.boot)==null?void 0:m.products)||[]}),g("/api/inventory").catch(()=>[])]);l(Array.isArray(d)?d:[],Array.isArray(c)?c:[])}function l(d,c){const m=d.filter(u=>Number(u.current_stock||0)<=Number(u.minimum_stock||0)).length,o=d.reduce((u,v)=>u+Math.max(0,Number(v.current_stock||0))*Number(v.purchase_price||v.sale_price||0),0),b=d.filter(u=>!(s==="low"&&Number(u.current_stock||0)>Number(u.minimum_stock||0)||n&&!String((u.name||"")+(u.sku||"")+(u.hsn_sac||"")).toLowerCase().includes(n.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${d.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Stock Value</span><span>Low Stock Alerts</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${B(o)}</strong>
            <strong style="font-size:15px;color:${m?"#f87171":"#4ade80"}">${m} items</strong>
          </div>
        </section>

        <div class="filter-chips">
          <button type="button" class="filter-chip ${s==="items"?"active":""}" data-itab="items">All Items (${d.length})</button>
          <button type="button" class="filter-chip ${s==="low"?"active":""}" data-itab="low">Low Stock (${m})</button>
          <button type="button" class="filter-chip ${s==="moves"?"active":""}" data-itab="moves">Movements (${c.length})</button>
        </div>

        ${s!=="moves"?`
          <input class="input" id="invtSearch" value="${r(n)}" placeholder="Search item, SKU or HSN...">
          ${b.length?b.map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(u.name)}</div><div class="text-xs muted">HSN: ${r(u.hsn_sac||"-")} · GST ${Number(u.gst_rate||0)}% · Sale ${B(u.sale_price||0)}</div></div>
                <div style="text-align:right">
                  <div class="fw-700" style="color:${Number(u.current_stock||0)<=Number(u.minimum_stock||0)?"#dc2626":"#16a34a"}">${Number(u.current_stock||0)} ${r(u.primary_unit||"PCS")}</div>
                  <button type="button" class="text-xs fw-700 adj-stock-btn" style="color:#2563eb" data-id="${u.id}" data-name="${r(u.name)}">Adjust Stock</button>
                </div>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No items match filter.</div>'}
        `:`
          ${c.length?c.slice(0,40).map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(u.product_name||"Item")}</div><div class="text-xs muted">${r(u.transaction_type||"Adjustment")} · ${F(u.transaction_date)} ${u.reference_number?`· ${r(u.reference_number)}`:""}</div></div>
                <strong style="color:${Number(u.quantity_change)>=0?"#16a34a":"#dc2626"}">${Number(u.quantity_change)>=0?"+":""}${Number(u.quantity_change||0)}</strong>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No stock movements recorded yet.</div>'}
        `}
      </div>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-itab]").forEach(u=>{u.onclick=()=>{s=u.dataset.itab,l(d,c)}});const i=document.getElementById("invtSearch");i&&(i.oninput=u=>{n=u.target.value,l(d,c)}),document.getElementById("invtAddProdBtn").onclick=()=>Gt(t,a),e.querySelectorAll(".adj-stock-btn").forEach(u=>{u.onclick=()=>{C({title:`Adjust Stock — ${u.dataset.name}`,html:`<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
          </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async v=>{v.preventDefault();const k=Object.fromEntries(new FormData(v.target).entries());await g("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(u.dataset.id),quantity_change:Number(k.qty),notes:k.reason})}),E(),w("Stock updated"),await t.reloadBoot(),a()}}})}})}a()}async function Ea(e,t){var d;let n="customer";const s=()=>{var c,m;return n==="customer"?((c=t.boot)==null?void 0:c.customers)||[]:((m=t.boot)==null?void 0:m.suppliers)||[]};let a=((d=s()[0])==null?void 0:d.id)||"";async function l(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back();const c=a?await g(`/api/ledger?party_type=${n}&party_id=${a}`).catch(()=>({entries:[]})):{entries:[]},m=c.entries||c.rows||(Array.isArray(c)?c:[]),o=s(),b=o.find(p=>String(p.id)===String(a)),i=m.reduce((p,x)=>p+Number(x.debit_amount??x.debit??0),0),u=m.reduce((p,x)=>p+Number(x.credit_amount??x.credit??0),0),v=c.closing_balance??(m.length?m[m.length-1].balance:0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div>
        ${m.length?'<button type="button" class="btn btn-sm btn-dark" id="ledPrintBtn">Print</button>':""}
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customer"?"active":""}" data-pt="customer">Customers</button>
          <button type="button" class="filter-chip ${n==="supplier"?"active":""}" data-pt="supplier">Suppliers</button>
        </div>
        <select class="select" id="ledPartySel">
          ${o.length?o.map(p=>`<option value="${p.id}" ${String(p.id)===String(a)?"selected":""}>${r(p.name)}</option>`).join(""):`<option value="">No ${n}s found</option>`}
        </select>

        ${m.length?`
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${B(i)}</strong>
              <strong>${B(u)}</strong>
              <strong style="color:#f5c518">${B(v||0)}</strong>
            </div>
          </section>`:""}

        ${m.length?m.map(p=>{const x=Number(p.debit_amount??p.debit??0),h=Number(p.credit_amount??p.credit??0),q=p.transaction_type||p.particulars||p.description||p.type||"Entry",S=p.entry_date||p.date,y=p.voucher_no||p.ref||"";return`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(q)}</div><div class="text-xs muted">${F(S)} ${y?`· ${r(y)}`:""}</div></div>
              <div style="text-align:right">
                ${x?`<div class="text-xs" style="color:#16a34a">Dr ${B(x)}</div>`:""}
                ${h?`<div class="text-xs" style="color:#dc2626">Cr ${B(h)}</div>`:""}
                ${p.balance!==void 0?`<div class="fw-700 text-xs">Bal ${B(p.balance)}</div>`:""}
              </div>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>'}
      </div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-pt]").forEach(p=>{p.onclick=()=>{var x;n=p.dataset.pt,a=((x=s()[0])==null?void 0:x.id)||"",l()}}),document.getElementById("ledPartySel").onchange=p=>{a=p.target.value,l()};const k=document.getElementById("ledPrintBtn");k&&(k.onclick=()=>{var x;const p={number:`LEDGER-${a}`,invoice_date:j(),customer_name:(b==null?void 0:b.name)||"Party Ledger",taxable_total:v||0,grand_total:v||0,items:m.map(h=>({product_name:`${F(h.entry_date||h.date)} · ${h.transaction_type||h.particulars||"Entry"} (${h.voucher_no||h.ref||""})`,quantity:1,unit:"-",rate:Number(h.debit_amount??h.debit??0)||Number(h.credit_amount??h.credit??0),total:Number(h.balance??0)}))};ut(X(p,(x=t.boot)==null?void 0:x.business,"Party Ledger Statement"),`Ledger-${(b==null?void 0:b.name)||""}`)})}l()}async function Pa(e,t){let n="customers",s="";async function a(){var c,m,o,b,i,u;const l=n==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:n==="suppliers"?((m=t.boot)==null?void 0:m.suppliers)||[]:((o=t.boot)==null?void 0:o.products)||[],d=l.filter(v=>!s||String((v.name||"")+(v.phone||"")+(v.gstin||"")+(v.hsn_sac||"")).toLowerCase().includes(s.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=t.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((i=t.boot)==null?void 0:i.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((u=t.boot)==null?void 0:u.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${r(s)}" placeholder="Search ${n}...">
        ${d.length?d.map(v=>`
          <div class="doc-card mas-row-card" data-id="${v.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(v.name)}</div><div class="text-xs muted">${r(v.gstin||v.hsn_sac||v.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${B(v.sale_price)}</strong><div class="text-xs muted">Stock ${Number(v.current_stock??0)}</div></div>`:`<span class="text-xs muted">${r(v.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=v=>{s=v.target.value,a()},e.querySelectorAll("[data-mtab]").forEach(v=>{v.onclick=()=>{n=v.dataset.mtab,s="",a()}}),e.querySelectorAll(".mas-row-card").forEach(v=>{v.onclick=()=>{const k=l.find(p=>String(p.id)===v.dataset.id);k&&Ne(n,k,t,a)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return de(t,a);if(n==="products")return Gt(t,a);Ne("suppliers",null,t,a)}}a()}function Ne(e,t,n,s){if(e==="products"){C({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${r((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${At.map(d=>`<option value="${d}" ${Number((t==null?void 0:t.gst_rate)??18)===d?"selected":""}>${d}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${Wt.map(d=>`<option ${(t==null?void 0:t.primary_unit)===d?"selected":""}>${d}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const d=document.getElementById("masCanBtn");d&&(d.onclick=E);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await g(`/api/products/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),E(),w("Product deleted"),s()}),document.getElementById("masProdForm").onsubmit=async m=>{m.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await g(`/api/products/${t.id}`,{method:"PUT",body:o}):await g("/api/products",{method:"POST",body:o}),await n.reloadBoot(),E(),w("Product saved"),s()}}});return}const a=e==="customers"?"/api/customers":"/api/suppliers",l=e==="customers"?"Customer":"Vendor";C({title:t?`Edit ${l}`:`Add New ${l}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${r((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${r((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${r((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Et.map(d=>{var c,m;return`<option ${d===((t==null?void 0:t.state)||((m=(c=n.boot)==null?void 0:c.business)==null?void 0:m.state)||"Maharashtra")?"selected":""}>${r(d)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${r((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const d=document.getElementById("masCanBtn");d&&(d.onclick=E);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await g(`${a}/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),E(),w(`${l} deleted`),s()}),document.getElementById("masPartyForm").onsubmit=async m=>{m.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await g(`${a}/${t.id}`,{method:"PUT",body:o}):await g(a,{method:"POST",body:o}),await n.reloadBoot(),E(),w(`${l} saved`),s()}}})}async function Na(e,t){let n="sales";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const a=await g(`/api/reports/${n}`);let l=[];if(n==="gst"&&a&&!Array.isArray(a)&&(a.outward||a.inward)){const c=a.outward||{},m=a.inward||{},o=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),b=Number(m.cgst||0)+Number(m.sgst||0)+Number(m.igst||0)+Number(m.cess||0);l=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((o-b).toFixed(2))}]}else l=Array.isArray(a)?a:a.rows||[];const d=n==="gst"&&l.length?Number(l[l.length-1].amount||0):l.reduce((c,m)=>c+Number(m.grand_total??m.amount??m.balance??m.stock_value??m.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,m])=>`
            <button type="button" class="filter-chip ${n===c?"active":""}" data-rtype="${c}">${m}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${n.toUpperCase()} (${l.length} rows)</span><strong style="color:#f5c518">${B(d)}</strong></div>
        </section>
        ${l.length?l.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${r(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${B(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{n=c.dataset.rtype,s()}})}s()}async function Ta(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const s=await g("/api/banking"),a=s.accounts||[],l=s.transactions||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${a.length})</h2>
          ${a.map(d=>`
            <div class="list-row">
              <div><div class="fw-700">${r(d.account_name||d.bank_name)}</div><div class="text-xs muted">${r(d.account_type||"Bank")} ${d.ifsc?`· ${r(d.ifsc)}`:""}</div></div>
              <strong>${B(d.current_balance??d.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${l.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${l.slice(0,20).map(d=>`
            <div class="list-row">
              <div><div class="fw-700">${r(d.party_name||d.description||d.txn_type)}</div><div class="text-xs muted">${F(d.txn_date)} · ${r(d.txn_type)}</div></div>
              <strong style="color:${d.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${B(d.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{C({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async d=>{d.preventDefault(),await g("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),E(),w("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!a.length)return w("Add an account first");C({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${a.map(d=>`<option value="${d.id}">${r(d.account_name||d.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${j()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async d=>{d.preventDefault(),await g("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),E(),w("Transaction saved"),n()}}})}}n()}async function Ca(e,t){let n="coa";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[l,d,c,m]=await Promise.all([g("/api/chart-of-accounts").catch(()=>[]),g("/api/journal-entries").catch(()=>[]),g("/api/accounting-reports").catch(()=>[]),g("/api/reports/profit").catch(()=>[])]);a(Array.isArray(l)?l:l.rows||[],Array.isArray(d)?d:d.rows||[],Array.isArray(c)?c:[],Array.isArray(m)?m:[])}function a(l,d,c,m){const o=p=>l.filter(x=>String(x.account_type||x.type||"").toLowerCase()===p).reduce((x,h)=>x+Number(h.closing_balance??h.balance??0),0),b=o("asset"),i=o("liability")+o("equity"),u=o("income"),v=o("expense"),k=m.reduce((p,x)=>p+Number(x.profit||0),0)||u-v;e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${n==="journal"?"+ Journal":n==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="coa"?"active":""}" data-at="coa">Chart of Accounts (${l.length})</button>
          <button type="button" class="filter-chip ${n==="journal"?"active":""}" data-at="journal">Journal (${d.length})</button>
          <button type="button" class="filter-chip ${n==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${n==="coa"?l.length?l.slice(0,60).map(p=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${r(p.account_name||p.name)}</div><div class="text-xs muted">${r(p.account_group||p.type||"")} · ${r(p.account_type||"")}</div></div><strong>${B(p.closing_balance??p.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?d.length?d.slice(0,50).map(p=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${r(p.entry_name||p.journal_no||p.narration||"Journal")}</div><div class="text-xs muted">${r(p.journal_no||"")} · ${F(p.entry_date)}${p.debit_account_name?` · ${r(p.debit_account_name)} → ${r(p.credit_account_name||"")}`:""}</div></div><strong>${B(p.amount||p.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${B(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${B(i)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${B(u)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${B(v)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${k>=0?"#16a34a":"#dc2626"}">${B(k)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${c.length})</h2>
            ${c.length?c.map(p=>`
              <div class="list-row">
                <div><div class="fw-700">${r(p.report_name)}</div><div class="text-xs muted">${r(p.reference_no)} · ${r(p.date_range)}</div></div>
                <span class="chip chip-paid">${r(p.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(p=>{p.onclick=()=>{n=p.dataset.at,a(l,d,c,m)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?C({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async p=>{p.preventDefault(),await g("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(p.target).entries()))}),E(),w("Account added"),s()}}}):n==="journal"?C({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${l.map(p=>`<option value="${p.id}">${r(p.account_name||p.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${l.map(p=>`<option value="${p.id}">${r(p.account_name||p.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${j()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async p=>{p.preventDefault(),await g("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(p.target).entries()))}),E(),w("Journal posted"),s()}}}):(await g("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${j()})`,date_range:`${j()} to ${j()}`,data:{assets:b,liabilities:i,income:u,expense:v,profitNet:k}})}),w("Accounting snapshot saved"),s())}}s()}async function Aa(e,t){var a;const n=((a=t.boot)==null?void 0:a.business)||{},s=await g("/api/digital-signature/profile").catch(()=>({}));e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="dsBackBtn">←</button><h1>Digital Signature</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Authorised Signatory Profile</h2>
        <form id="dsForm">
          <div class="field"><label>Authorised Signatory Name</label><input class="input" name="signer_name" value="${r(s.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${r(s.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${s.id_type==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${s.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${s.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Certificate / Reference ID (Masked)</label><input class="input" name="masked_id" value="${r(s.masked_id||"")}" placeholder="e.g. XXXX-1234"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Signatory Profile</button>
        </form>
        <p class="text-xs muted" style="margin:10px 0 0;line-height:1.5">Authorised signatory details appear automatically in PDF invoice footers when signature is enabled.</p>
      </section>
    </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsForm").onsubmit=async l=>{l.preventDefault(),await g("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(l.target).entries()))}),w("Signatory profile saved")}}async function Da(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${G(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const a=(await g("/api/staff")).rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(d=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(d.name)}</div><div class="text-xs muted">${r(d.mobile)} ${d.email?`· ${r(d.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${r(d.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${d.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${d.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const l=(d=null)=>{C({title:d?`Edit ${d.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${r((d==null?void 0:d.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${r((d==null?void 0:d.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${r((d==null?void 0:d.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((d==null?void 0:d.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${d?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(c.target).entries());m.password||delete m.password,d?await g(`/api/staff/${d.id}`,{method:"PUT",body:JSON.stringify(m)}):await g("/api/staff",{method:"POST",body:JSON.stringify(m)}),E(),w("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>l(null),e.querySelectorAll(".stf-edit-btn").forEach(d=>{d.onclick=()=>{const c=a.find(m=>String(m.id)===d.dataset.id);c&&l(c)}}),e.querySelectorAll(".stf-del-btn").forEach(d=>{d.onclick=async()=>{await g(`/api/staff/${d.dataset.id}`,{method:"DELETE"}),w("Staff removed"),n()}})}n()}async function qa(e,t){let n="records";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[l,d,c]=await Promise.all([g("/api/gst-filing/session").catch(()=>null),g("/api/gst-filing/records").catch(()=>[]),g("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);a(l,Array.isArray(d)?d:[],c)}function a(l,d,c){var o,b,i,u,v,k;const m=c.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${l!=null&&l.gstin?`GSTIN ${r(l.gstin)} · User: ${r(l.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${l!=null&&l.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${d.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${m.length})</button>
        </div>
        ${n==="records"?d.length?d.map(p=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(p.supplier_name||p.supplier_gstin)}</div><div class="text-xs muted">${r(p.return_type)} · ${r(p.invoice_number)} · ${F(p.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${B(p.taxable_amount??p.taxable_value??0)}</strong><div class="text-xs muted">Tax ${B(p.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${p.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((o=c.summary)==null?void 0:o.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=c.summary)==null?void 0:b.mismatch)??((i=c.summary)==null?void 0:i.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((u=c.summary)==null?void 0:u.missing)??(((v=c.summary)==null?void 0:v.missing_in_books)??0)+(((k=c.summary)==null?void 0:k.missing_in_portal)??0)}</strong></div>
          </section>
          ${m.slice(0,40).map(p=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(p.supplier_name||p.supplier_gstin||"-")}</div><div class="text-xs muted">${r(p.invoice_number)} · Portal ${B(p.portal_tax||0)} vs Books ${B(p.books_tax||0)}</div></div>
                <span class="${vt(p.status==="Matched"?"Paid":"Cancelled")}">${r(p.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(p=>{p.onclick=()=>{n=p.dataset.gt,a(l,d,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var p,x;C({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((l==null?void 0:l.gstin)||((x=(p=t.boot)==null?void 0:p.business)==null?void 0:x.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${r((l==null?void 0:l.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async h=>{h.preventDefault(),await g("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(h.target).entries()),connected:!0})}),E(),w("GST session saved"),s()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{C({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${j().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${j()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async p=>{p.preventDefault(),await g("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(p.target).entries()))}),E(),w("Record added"),s()}}})},e.querySelectorAll(".gst-del-rec").forEach(p=>{p.onclick=async()=>{await g(`/api/gst-filing/records/${p.dataset.id}`,{method:"DELETE"}),w("Removed"),s()}})}s()}async function Oa(e,t){const n=await g("/api/tax-settings");e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="taxBackBtn">←</button><h1>Tax &amp; Auto-Sync Settings</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <form id="mobTaxForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${r(n.pan||"")}"></div>
          <div class="list-row"><span>Tax-Inclusive Pricing Default</span><label class="switch"><input type="checkbox" name="tax_inclusive_default" ${Number(n.tax_inclusive_default)?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Invoice Auto-Sync Enabled</span><label class="switch"><input type="checkbox" name="invoice_autosync" ${Number(n.invoice_autosync)?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:10px"><label>Default Invoice Terms</label><textarea class="textarea" name="terms_conditions">${r(n.terms_conditions||"")}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Tax Settings</button>
        </form>
      </section>
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async s=>{s.preventDefault();const a=s.target;await g("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:a.gstin.value.trim(),pan:a.pan.value.trim(),tax_inclusive_default:a.tax_inclusive_default.checked?1:0,invoice_autosync:a.invoice_autosync.checked?1:0,terms_conditions:a.terms_conditions.value})}),w("Tax settings synced"),await t.reloadBoot()}}async function Ra(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${G(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const s=await g("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${s.length})</h1></div>
        ${s.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${s.length?s.map(l=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(l.doc_type)} · ${r(l.doc_number)}</div><div class="text-xs muted">${r(l.party_name||"-")} · Deleted ${F(l.deleted_date)}</div></div>
              <strong>${B(l.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${l.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${l.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const a=document.getElementById("resAllBtn");a&&(a.onclick=async()=>{await g("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:s.map(l=>l.id)})}),w("All documents restored"),await t.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(l=>{l.onclick=async()=>{await g(`/api/deleted-documents/${l.dataset.id}/restore`,{method:"POST",body:"{}"}),w("Document restored & synced"),await t.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(l=>{l.onclick=async()=>{await g(`/api/deleted-documents/${l.dataset.id}`,{method:"DELETE"}),w("Removed permanently"),n()}})}n()}const He=document.getElementById("app"),Xt={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},wt=new Map;let $t=null,Te=0;function Fa(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],n=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #draftCloseBtn, #qDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():t.remove(),!0}const A={boot:null,activeTab:"home",screen:"home",params:{},history:[]},O={get boot(){return A.boot},getScreenState(e,t={}){return wt.has(e)||wt.set(e,{...t}),wt.get(e)},setScreenState(e,t={}){const n=wt.get(e)||{};wt.set(e,{...n,...t})},navigate(e,t={}){if(!(A.screen===e&&JSON.stringify(A.params||{})===JSON.stringify(t||{}))){const s=window.scrollY||document.documentElement.scrollTop||0;A.history.push({tab:A.activeTab,screen:A.screen,params:A.params,scrollY:s}),A.history.length>50&&A.history.shift()}["home","pay","settings"].includes(e)&&(A.activeTab=e),A.screen=e,A.params=t,Xt[A.activeTab]={screen:e,params:t},$t=0,ot()},switchTab(e){if(e==="contact"){me(O);return}const t=Xt[e]||{screen:e,params:{}};if(e!==A.activeTab||t.screen!==A.screen){const n=window.scrollY||document.documentElement.scrollTop||0;A.history.push({tab:A.activeTab,screen:A.screen,params:A.params,scrollY:n}),A.history.length>50&&A.history.shift()}A.activeTab=e,A.screen=t.screen,A.params=t.params,$t=0,ot()},back(e={}){if(Y){mt();return}if(document.getElementById("nbSheetBackdrop")){E();return}if(Fa())return;const t=A.history.pop();if(t){A.activeTab=t.tab,A.screen=t.screen,A.params=t.params||{},Xt[t.tab]={screen:t.screen,params:t.params||{}},$t=Number(t.scrollY||0),ot();return}if(A.screen!=="home"){A.activeTab="home",A.screen="home",A.params={},$t=0,ot();return}if(e.fromHardwareBack){const n=Date.now();n-Te<2e3?te.exitApp():(Te=n,w("Press back again to exit"))}},rerender(){ot()},async reloadBoot(){A.boot=await g("/api/bootstrap")},openDrawer(){La()},async logout(){await g("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),R.token="",await J.clearToken(),A.boot=null,A.history=[],wt.clear(),Ft()}};function Ft(){mt(),E(),qn(He,{onLoginSuccess:async()=>{await O.reloadBoot(),A.activeTab="home",A.screen="home",A.history=[],ot()}})}let Y=null;function mt(){Y&&(Y.remove(),Y=null)}function La(){var n,s;mt();const e=((n=A.boot)==null?void 0:n.business)||{},t=((s=A.boot)==null?void 0:s.current_user)||{};Y=document.createElement("div"),Y.className="drawer-backdrop",Y.innerHTML=`
    <aside class="drawer-panel">
      <div style="padding:18px 16px;border-bottom:1px solid rgba(255,255,255,0.12)">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:40px;height:40px;border-radius:12px;background:#f5c518;color:#171022;display:grid;place-items:center;font-weight:900">NB</div>
          <div>
            <div style="font-weight:800;font-size:15px">Nest Books</div>
            <div class="text-xs" style="color:#f5c518">${r(e.name||"GST Invoice Manager")}</div>
          </div>
        </div>
        <div class="text-xs" style="color:#cbd5e1;margin-top:8px">${r(t.name||"")} (${r(t.role||"Owner")})</div>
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
    </aside>`,Y.onclick=a=>{a.target===Y&&mt()},document.body.appendChild(Y),Y.querySelectorAll("[data-dn]").forEach(a=>{a.onclick=()=>{mt(),O.navigate(a.dataset.dn)}}),Y.querySelector("#drawerSwitchBiz").onclick=()=>{mt(),Ut(O)},Y.querySelector("#drawerSupport").onclick=()=>{mt(),me(O)},Y.querySelector("#drawerLogout").onclick=()=>{mt(),O.logout()}}function Rt(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const Ce={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function ot(){const e=A.screen==="invoice-create"||A.screen==="quotation-create"||A.screen==="einvoice-setup"||A.screen==="eway-setup"||A.screen==="autosync-sync"||A.screen==="autosync-integration";He.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${R.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${A.activeTab==="home"?"active":""}" data-tab="home">${Rt(H.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${A.activeTab==="pay"?"active":""}" data-tab="pay">${Rt(H.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${A.activeTab==="settings"?"active":""}" data-tab="settings">${Rt(H.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Rt(H.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>O.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(d=>{d.onclick=()=>O.switchTab(d.dataset.tab)});const n=document.getElementById("screenContent"),s=A.screen,a=()=>s==="home"?_e(n,O):s==="all-modules"?zn(n,O):s==="dashboard"?Mn(n,O):s==="pay"?jn(n,O):s==="settings"?Hn(n,O):s==="help-center"?na(n,O):s==="invoice-create"?ma(n,O,A.params):s==="invoices"?Ie(n,O,"all"):s==="retail"?Ie(n,O,"retail"):s==="quotations"?oa(n,O):s==="quotation-create"?fa(n,O,A.params):s==="einvoice-setup"?On(n,O):s==="eway-setup"?Rn(n,O):s==="autosync-sync"?Fn(n,O):s==="autosync-integration"?Ln(n,O):s==="payment-receipts"?Ee(n,O,"customer","Payment Receipts"):s==="payments-made"?Ee(n,O,"supplier","Payments Made"):s==="sales-orders"?ca(n,O):s==="purchases"?xa(n,O):s==="purchase-orders"?Ba(n,O):s==="vendor-refund-vouchers"?_a(n,O):s==="expenses"?Sa(n,O):s==="inventory"?Ia(n,O):s==="ledgers"?Ea(n,O):s==="masters"?Pa(n,O):s==="reports"?Na(n,O):s==="banking"?Ta(n,O):s==="accounting"?Ca(n,O):s==="digital-signature"?Aa(n,O):s==="staff"?Da(n,O):s==="gst-filing"?qa(n,O):s==="tax-settings"?Oa(n,O):s==="restore-deleted"?Ra(n,O):Ce[s]?ra(n,O,Ce[s]):_e(n,O),l=$t;$t=null,Promise.resolve(a()).then(()=>{l!==null&&(window.scrollTo(0,l),setTimeout(()=>window.scrollTo(0,l),120))}).catch(d=>{if(w((d==null?void 0:d.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${r((d==null?void 0:d.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${r(R.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const c=document.getElementById("errBackBtn"),m=document.getElementById("errBack2Btn"),o=document.getElementById("errRetryBtn");c&&(c.onclick=()=>O.back()),m&&(m.onclick=()=>O.back()),o&&(o.onclick=()=>ot())})}async function za(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function Ma(){await za(),await on(),/^http:\/\/192\.168\.1\.16:4173$/i.test(R.serverUrl||"")&&(R.serverUrl="https://nstbooks.flybirdmedia.online",await J.setServerUrl(R.serverUrl)),R.onUnauthorized=()=>{w("Session expired — sign in again"),Ft()},R.onNetworkChange=()=>{A.boot&&ot()};try{await we.setStyle({style:ee.Light}),await we.setBackgroundColor({color:"#F5C518"})}catch{}try{te.addListener("appStateChange",async({isActive:e})=>{if(e&&R.token&&A.boot)try{A.boot=await g("/api/bootstrap",{timeoutMs:8e3}),ot()}catch{}}),te.addListener("backButton",()=>{O.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{he.hide().catch(()=>{})},350),R.token)try{A.boot=await g("/api/bootstrap",{timeoutMs:8e3}),ot()}catch(e){w((e==null?void 0:e.message)||"Please sign in"),Ft()}else Ft();try{await he.hide()}catch{}}Ma();export{Be as E,re as W,ct as _,nn as b};
