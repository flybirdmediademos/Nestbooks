(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const d of a)if(d.type==="childList")for(const r of d.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const d={};return a.integrity&&(d.integrity=a.integrity),a.referrerPolicy&&(d.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?d.credentials="include":a.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(a){if(a.ep)return;a.ep=!0;const d=n(a);fetch(a.href,d)}})();const We="modulepreload",Qe=function(e,t){return new URL(e,t).href},ye={},mt=function(t,n,s){let a=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),m=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=Promise.allSettled(n.map(o=>{if(o=Qe(o,s),o in ye)return;ye[o]=!0;const b=o.endsWith(".css"),i=b?'[rel="stylesheet"]':"";if(!!s)for(let g=r.length-1;g>=0;g--){const u=r[g];if(u.href===o&&(!b||u.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${i}`))return;const v=document.createElement("link");if(v.rel=b?"stylesheet":We,b||(v.as="script"),v.crossOrigin="",v.href=o,m&&v.setAttribute("nonce",m),document.head.appendChild(v),b)return new Promise((g,u)=>{v.addEventListener("load",g),v.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${o}`)))})}))}function d(r){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=r,window.dispatchEvent(c),!c.defaultPrevented)throw r}return a.then(r=>{for(const c of r||[])c.status==="rejected"&&d(c.reason);return t().catch(d)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Ve=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},s=(d,r)=>{n.platforms.set(d,r)},a=d=>{n.platforms.has(d)&&(n.currentPlatform=n.platforms.get(d))};return n.addPlatform=s,n.setPlatform=a,n},Je=e=>e.CapacitorPlatforms=Ve(e),Ae=Je(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Ae.addPlatform;Ae.setPlatform;var kt;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(kt||(kt={}));class _t extends Error{constructor(t,n,s){super(t),this.message=t,this.code=n,this.data=s}}const Ye=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Ke=e=>{var t,n,s,a,d;const r=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},m=c.Plugins=c.Plugins||{},o=e.CapacitorPlatforms,b=()=>r!==null?r.name:Ye(e),i=((t=o==null?void 0:o.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||b,p=()=>i()!=="web",v=((n=o==null?void 0:o.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||p,g=h=>{const P=y.get(h);return!!(P!=null&&P.platforms.has(i())||w(h))},u=((s=o==null?void 0:o.currentPlatform)===null||s===void 0?void 0:s.isPluginAvailable)||g,$=h=>{var P;return(P=c.PluginHeaders)===null||P===void 0?void 0:P.find(A=>A.name===h)},w=((a=o==null?void 0:o.currentPlatform)===null||a===void 0?void 0:a.getPluginHeader)||$,q=h=>e.console.error(h),N=(h,P,A)=>Promise.reject(`${A} does not have an implementation of "${P}".`),y=new Map,S=(h,P={})=>{const A=y.get(h);if(A)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),A.proxy;const F=i(),L=w(h);let M;const E=async()=>(!M&&F in P?M=typeof P[F]=="function"?M=await P[F]():M=P[F]:r!==null&&!M&&"web"in P&&(M=typeof P.web=="function"?M=await P.web():M=P.web),M),B=(G,W)=>{var V,K;if(L){const at=L==null?void 0:L.methods.find(J=>W===J.name);if(at)return at.rtype==="promise"?J=>c.nativePromise(h,W.toString(),J):(J,ct)=>c.nativeCallback(h,W.toString(),J,ct);if(G)return(V=G[W])===null||V===void 0?void 0:V.bind(G)}else{if(G)return(K=G[W])===null||K===void 0?void 0:K.bind(G);throw new _t(`"${h}" plugin is not implemented on ${F}`,kt.Unimplemented)}},j=G=>{let W;const V=(...K)=>{const at=E().then(J=>{const ct=B(J,G);if(ct){const gt=ct(...K);return W=gt==null?void 0:gt.remove,gt}else throw new _t(`"${h}.${G}()" is not implemented on ${F}`,kt.Unimplemented)});return G==="addListener"&&(at.remove=async()=>W()),at};return V.toString=()=>`${G.toString()}() { [capacitor code] }`,Object.defineProperty(V,"name",{value:G,writable:!1,configurable:!1}),V},X=j("addListener"),nt=j("removeListener"),dt=(G,W)=>{const V=X({eventName:G},W),K=async()=>{const J=await V;nt({eventName:G,callbackId:J},W)},at=new Promise(J=>V.then(()=>J({remove:K})));return at.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await K()},at},et=new Proxy({},{get(G,W){switch(W){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return L?dt:X;case"removeListener":return nt;default:return j(W)}}});return m[h]=et,y.set(h,{name:h,proxy:et,platforms:new Set([...Object.keys(P),...L?[F]:[]])}),et},f=((d=o==null?void 0:o.currentPlatform)===null||d===void 0?void 0:d.registerPlugin)||S;return c.convertFileSrc||(c.convertFileSrc=h=>h),c.getPlatform=i,c.handleError=q,c.isNativePlatform=v,c.isPluginAvailable=u,c.pluginMethodNoop=N,c.registerPlugin=f,c.Exception=_t,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},Ze=e=>e.Capacitor=Ke(e),jt=Ze(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),lt=jt.registerPlugin;jt.Plugins;class re{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let s=!1;this.listeners[t]||(this.listeners[t]=[],s=!0),this.listeners[t].push(n);const d=this.windowListeners[t];d&&!d.registered&&this.addWindowListener(d),s&&this.sendRetainedArgumentsForEvent(t);const r=async()=>this.removeListener(t,n);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,s){const a=this.listeners[t];if(!a){if(s){let d=this.retainedEventArguments[t];d||(d=[]),d.push(n),this.retainedEventArguments[t]=d}return}a.forEach(d=>d(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:s=>{this.notifyListeners(n,s)}}}unimplemented(t="not implemented"){return new jt.Exception(t,kt.Unimplemented)}unavailable(t="not available"){return new jt.Exception(t,kt.Unavailable)}async removeListener(t,n){const s=this.listeners[t];if(!s)return;const a=s.indexOf(n);this.listeners[t].splice(a,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(s=>{this.notifyListeners(t,s)}))}}const fe=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ge=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Xe extends re{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(s=>{if(s.length<=0)return;let[a,d]=s.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=ge(a).trim(),d=ge(d).trim(),n[a]=d}),n}async setCookie(t){try{const n=fe(t.key),s=fe(t.value),a=`; expires=${(t.expires||"").replace("expires=","")}`,d=(t.path||"/").replace("path=",""),r=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${s||""}${a}; path=${d}; ${r};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}lt("CapacitorCookies",{web:()=>new Xe});const tn=async e=>new Promise((t,n)=>{const s=new FileReader;s.onload=()=>{const a=s.result;t(a.indexOf(",")>=0?a.split(",")[1]:a)},s.onerror=a=>n(a),s.readAsDataURL(e)}),en=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(a=>a.toLocaleLowerCase()).reduce((a,d,r)=>(a[d]=e[t[r]],a),{})},nn=(e,t=!0)=>e?Object.entries(e).reduce((s,a)=>{const[d,r]=a;let c,m;return Array.isArray(r)?(m="",r.forEach(o=>{c=t?encodeURIComponent(o):o,m+=`${d}=${c}&`}),m.slice(0,-1)):(c=t?encodeURIComponent(r):r,m=`${d}=${c}`),`${s}&${m}`},"").substr(1):null,an=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),a=en(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(a.includes("application/x-www-form-urlencoded")){const d=new URLSearchParams;for(const[r,c]of Object.entries(e.data||{}))d.set(r,c);n.body=d.toString()}else if(a.includes("multipart/form-data")||e.data instanceof FormData){const d=new FormData;if(e.data instanceof FormData)e.data.forEach((c,m)=>{d.append(m,c)});else for(const c of Object.keys(e.data))d.append(c,e.data[c]);n.body=d;const r=new Headers(n.headers);r.delete("content-type"),n.headers=r}else(a.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class sn extends re{async request(t){const n=an(t,t.webFetchExtra),s=nn(t.params,t.shouldEncodeUrlParams),a=s?`${t.url}?${s}`:t.url,d=await fetch(a,n),r=d.headers.get("content-type")||"";let{responseType:c="text"}=d.ok?t:{};r.includes("application/json")&&(c="json");let m,o;switch(c){case"arraybuffer":case"blob":o=await d.blob(),m=await tn(o);break;case"json":m=await d.json();break;case"document":case"text":default:m=await d.text()}const b={};return d.headers.forEach((i,p)=>{b[p]=i}),{data:m,headers:b,status:d.status,url:d.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}lt("CapacitorHttp",{web:()=>new sn});const te=lt("App",{web:()=>mt(()=>import("./web-BfskK8r6.js"),[],import.meta.url).then(e=>new e.AppWeb)}),he=lt("SplashScreen",{web:()=>mt(()=>import("./web-DpVrl3-G.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var ee;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ee||(ee={}));var xe;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(xe||(xe={}));const we=lt("StatusBar"),$e=lt("Network",{web:()=>mt(()=>import("./web-DtLLVE5T.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),ce=lt("Preferences",{web:()=>mt(()=>import("./web-CIqpNNx3.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function Rt(e,t){const n=t==null?"":String(t);try{await ce.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function Lt(e,t=""){try{const{value:n}=await ce.get({key:e});return n??t}catch{return localStorage.getItem(e)??t}}async function on(e){try{await ce.remove({key:e})}catch{localStorage.removeItem(e)}}function pe(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const Y={getServerUrl:()=>Lt("nb_server_url",pe()),setServerUrl:e=>Rt("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>Lt("nb_auth_token",""),setToken:e=>Rt("nb_auth_token",e),clearToken:()=>on("nb_auth_token"),getBusinessId:()=>Lt("nb_business_id",""),setBusinessId:e=>Rt("nb_business_id",e?String(e):""),getLastIdentifier:()=>Lt("nb_last_identifier",""),setLastIdentifier:e=>Rt("nb_last_identifier",e||"")},z={serverUrl:pe(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function ln(){z.serverUrl=await Y.getServerUrl(),z.token=await Y.getToken(),z.businessId=await Y.getBusinessId();try{const e=await $e.getStatus();z.online=!!e.connected,$e.addListener("networkStatusChange",t=>{z.online=!!t.connected,z.onNetworkChange&&z.onNetworkChange(z.online)})}catch{z.online=typeof navigator<"u"?navigator.onLine:!0}}function Ut(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${z.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function x(e,t={}){const n=z.serverUrl||pe(),s={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};z.token&&(s.Authorization=`Bearer ${z.token}`),z.businessId&&(s["X-Business-Id"]=String(z.businessId));const a=Number(t.timeoutMs||15e3),d=new AbortController,r=setTimeout(()=>d.abort(),a);let c;try{c=await fetch(`${n}${e}`,{cache:"no-store",...t,headers:s,signal:d.signal})}catch(o){throw(o==null?void 0:o.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(r)}const m=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw z.token="",await Y.clearToken(),z.onUnauthorized&&z.onUnauthorized(),new Error(m.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(m.error||`Request failed (${c.status})`);return m}async function dn(e){const t=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,s=setTimeout(()=>n.abort(),1e4);try{const a=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}catch(a){throw(a==null?void 0:a.name)==="AbortError"?new Error("Connection timed out (10s)"):a}finally{clearTimeout(s)}}const rn=lt("Browser",{web:()=>mt(()=>import("./web-BpXeDeJc.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),cn=lt("Share",{web:()=>mt(()=>import("./web-p-DbjWku.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var ne;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(ne||(ne={}));var Be;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(Be||(Be={}));const pn=lt("Filesystem",{web:()=>mt(()=>import("./web-DiutU9_N.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var ht;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(ht||(ht={}));var Tt;(function(e){e.Rear="REAR",e.Front="FRONT"})(Tt||(Tt={}));var ae;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(ae||(ae={}));class De extends re{async getPhoto(t){return new Promise(async(n,s)=>{if(t.webUseInput||t.source===ht.Photos)this.fileInputExperience(t,n,s);else if(t.source===ht.Prompt){let a=document.querySelector("pwa-action-sheet");a||(a=document.createElement("pwa-action-sheet"),document.body.appendChild(a)),a.header=t.promptLabelHeader||"Photo",a.cancelable=!1,a.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],a.addEventListener("onSelection",async d=>{d.detail===0?this.fileInputExperience(t,n,s):this.cameraExperience(t,n,s)})}else this.cameraExperience(t,n,s)})}async pickImages(t){return new Promise(async(n,s)=>{this.multipleFileInputExperience(n,s)})}async cameraExperience(t,n,s){if(customElements.get("pwa-camera-modal")){const a=document.createElement("pwa-camera-modal");a.facingMode=t.direction===Tt.Front?"user":"environment",document.body.appendChild(a);try{await a.componentOnReady(),a.addEventListener("onPhoto",async d=>{const r=d.detail;r===null?s(new _t("User cancelled photos app")):r instanceof Error?s(r):n(await this._getCameraPhoto(r,t)),a.dismiss(),document.body.removeChild(a)}),a.present()}catch{this.fileInputExperience(t,n,s)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,n,s)}fileInputExperience(t,n,s){let a=document.querySelector("#_capacitor-camera-input");const d=()=>{var r;(r=a.parentNode)===null||r===void 0||r.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input",a.type="file",a.hidden=!0,document.body.appendChild(a),a.addEventListener("change",r=>{const c=a.files[0];let m="jpeg";if(c.type==="image/png"?m="png":c.type==="image/gif"&&(m="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const o=new FileReader;o.addEventListener("load",()=>{if(t.resultType==="dataUrl")n({dataUrl:o.result,format:m});else if(t.resultType==="base64"){const b=o.result.split(",")[1];n({base64String:b,format:m})}d()}),o.readAsDataURL(c)}else n({webPath:URL.createObjectURL(c),format:m}),d()}),a.addEventListener("cancel",r=>{s(new _t("User cancelled photos app")),d()})),a.accept="image/*",a.capture=!0,t.source===ht.Photos||t.source===ht.Prompt?a.removeAttribute("capture"):t.direction===Tt.Front?a.capture="user":t.direction===Tt.Rear&&(a.capture="environment"),a.click()}multipleFileInputExperience(t,n){let s=document.querySelector("#_capacitor-camera-input-multiple");const a=()=>{var d;(d=s.parentNode)===null||d===void 0||d.removeChild(s)};s||(s=document.createElement("input"),s.id="_capacitor-camera-input-multiple",s.type="file",s.hidden=!0,s.multiple=!0,document.body.appendChild(s),s.addEventListener("change",d=>{const r=[];for(let c=0;c<s.files.length;c++){const m=s.files[c];let o="jpeg";m.type==="image/png"?o="png":m.type==="image/gif"&&(o="gif"),r.push({webPath:URL.createObjectURL(m),format:o})}t({photos:r}),a()}),s.addEventListener("cancel",d=>{n(new _t("User cancelled photos app")),a()})),s.accept="image/*",s.click()}_getCameraPhoto(t,n){return new Promise((s,a)=>{const d=new FileReader,r=t.type.split("/")[1];n.resultType==="uri"?s({webPath:URL.createObjectURL(t),format:r,saved:!1}):(d.readAsDataURL(t),d.onloadend=()=>{const c=d.result;n.resultType==="dataUrl"?s({dataUrl:c,format:r,saved:!1}):s({base64String:c.split(",")[1],format:r,saved:!1})},d.onerror=c=>{a(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new De;const un=lt("Camera",{web:()=>new De}),l=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),U=()=>new Date().toISOString().slice(0,10);function wt(e,t){const n=new Date(e||U());return n.setDate(n.getDate()+Number(t||0)),n.toISOString().slice(0,10)}function k(e,t="₹"){const n=Number(e||0),s=n<0?"-":"",a=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${s}${t}${a}`}function ft(e,t="₹"){const n=Number(e||0);return n===0?`${t}0`:k(n,t)}function O(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function bt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let _e;function _(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(_e),_e=setTimeout(()=>t.classList.remove("show"),2600))}function Q(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function T({title:e="",html:t="",center:n=!1,onOpen:s=null}){I();const a=document.createElement("div");a.id="nbSheetBackdrop",a.className=`sheet-backdrop ${n?"center":""}`,a.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${l(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,a.addEventListener("click",r=>{r.target===a&&I()}),document.body.appendChild(a);const d=document.getElementById("nbSheetCloseBtn");return d&&(d.onclick=I),s&&s(a),a}function I(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function St({title:e,message:t,confirmLabel:n="Confirm",danger:s=!1}){return new Promise(a=>{T({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${l(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${s?"btn-danger":"btn-dark"}" id="nbConfirmOk">${l(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{I(),a(!1)},document.getElementById("nbConfirmOk").onclick=()=>{I(),a(!0)}}})})}async function it(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await rn.open({url:e})}catch{window.open(e,"_blank")}}function vt(e,t="Nest Books Document"){var s;if((s=window.NestBooksNative)!=null&&s.printHtml){window.NestBooksNative.printHtml(e,t);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):_("Print preview opened")}function Et(e="invoice",t="",n=""){return`${([e,t,n].map(d=>String(d||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function Pt(e="",t=""){const n=String(e||t||"Customer").trim(),s=String(t||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${s} - GST Invoice Manager.`}async function mn(e){var d;const[{jsPDF:t},n]=await Promise.all([mt(()=>import("./jspdf.es.min-YMIumk52.js").then(r=>r.j),[],import.meta.url),mt(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),s=n.default||n,a=document.createElement("iframe");a.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(a);try{await new Promise(S=>{let f=!1;const h=()=>{f||(f=!0,S())};a.onload=h;const P=a.contentDocument;P&&(P.open(),P.write(e),P.close()),setTimeout(h,180)});const r=a.contentDocument,c=Array.from((r==null?void 0:r.images)||[]);c.length&&await Promise.race([Promise.all(c.map(S=>S.complete?Promise.resolve():new Promise(f=>{S.onload=f,S.onerror=f}))),new Promise(S=>setTimeout(S,1500))]),await new Promise(S=>setTimeout(S,60));const m=(r==null?void 0:r.querySelector(".sheet"))||(r==null?void 0:r.body),o=Math.max((m==null?void 0:m.scrollHeight)||1123,((d=r==null?void 0:r.body)==null?void 0:d.scrollHeight)||1123);a.style.height=`${o+40}px`;const b=await s(m,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:o+40}),i=new t({orientation:"portrait",unit:"pt",format:"a4"}),p=i.internal.pageSize.getWidth(),v=i.internal.pageSize.getHeight(),g=16,u=p-g*2,$=v-g*2,w=Math.floor(b.width*$/u);let q=0,N=0;for(;q<b.height;){const S=Math.min(w,b.height-q),f=document.createElement("canvas");f.width=b.width,f.height=S;const h=f.getContext("2d");h.fillStyle="#ffffff",h.fillRect(0,0,f.width,f.height),h.drawImage(b,0,q,b.width,S,0,0,b.width,S),N>0&&i.addPage();const P=S*u/b.width;i.addImage(f.toDataURL("image/jpeg",.94),"JPEG",g,g,u,P,void 0,"FAST"),q+=S,N+=1}const y=i.output("datauristring");return String(y||"").split(",")[1]||""}finally{a.remove()}}async function ot({html:e,filename:t="invoice.pdf",title:n="Invoice PDF",text:s="",phone:a="",preferWhatsApp:d=!1}){var r;try{_("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),m=await mn(e);if(!m)throw new Error("Empty PDF output");if((r=window.NestBooksNative)!=null&&r.sharePdfBase64){window.NestBooksNative.sharePdfBase64(m,c,s||"",a||"",!!d);return}try{const o=await pn.writeFile({path:c,data:m,directory:ne.Cache});await cn.share({title:n,text:s,url:o.uri,dialogTitle:d?"Send PDF via WhatsApp":n});return}catch{const o=atob(m),b=new Uint8Array(o.length);for(let g=0;g<o.length;g+=1)b[g]=o.charCodeAt(g);const i=new Blob([b],{type:"application/pdf"}),p=URL.createObjectURL(i),v=document.createElement("a");v.href=p,v.download=c,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>URL.revokeObjectURL(p),5e3),d?At(s||n,a):_(`Saved ${c}`)}}catch(c){_((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),d&&At(s||n,a)}}function At(e,t=""){const n=String(t||"").replace(/\D/g,""),s=n.length===10?`91${n}`:n,a=s?`https://wa.me/${s}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;it(a)}function qe({to:e="",subject:t="",body:n=""}){const s=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`;it(s)}async function ue(){try{const e=await un.getPhoto({quality:75,allowEditing:!1,resultType:ae.DataUrl,source:ht.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var a;const n=(a=t.files)==null?void 0:a[0];if(!n)return e(null);const s=new FileReader;s.onload=()=>e({dataBase64:s.result,filename:n.name}),s.readAsDataURL(n)},t.click()})}}function Nt(e,t){if(!t||t==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),s=U();return t==="today"?n===s:t==="month"?n.slice(0,7)===s.slice(0,7):t==="30d"?n>=wt(s,-30):!0}function xt({title:e="Select",items:t=[],labelFn:n=r=>r.name||"",subFn:s=()=>"",placeholder:a="Type to search...",onSelect:d}){const r=document.getElementById("nbPickerBackdrop");r&&r.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${l(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${l(a)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const m=()=>c.remove();c.addEventListener("click",p=>{p.target===c&&m()}),document.getElementById("nbPickerCloseBtn").onclick=m;const o=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function i(p=""){const v=p.trim().toLowerCase(),g=t.filter(u=>v?`${n(u)} ${s(u)}`.toLowerCase().includes(v):!0).slice(0,60);o.innerHTML=g.length?g.map((u,$)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${$}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${l(n(u))}</div>
          ${s(u)?`<div class="text-xs muted">${l(s(u))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',o.querySelectorAll(".nb-pick-item").forEach(u=>{u.onclick=()=>{const $=g[Number(u.dataset.idx)];m(),$&&d&&d($)}})}b.oninput=p=>i(p.target.value),i(""),setTimeout(()=>b.focus(),50)}const bn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,vn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,yn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,fn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,gn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,hn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,xn=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,wn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,$n=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,Bn=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,_n=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,kn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,Sn=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,In=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,En=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Pn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Nn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Cn=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Tn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,An=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Dn=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,C={invoices:bn,retail:vn,quotation:yn,einvoice:fn,eway:gn,autosync:hn,proforma:xn,receipts:wn,debitnote:$n,creditnote:Bn,challan:_n,purchases:kn,paymentsMade:Sn,digitalSign:In,inventory:En,ledgers:Pn,reports:Nn,expenses:Cn,jobWork:Tn,payShop:An,payTax:Dn};function Ht(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function Jt(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function pt(e,t="#EFF6FF",n="#2563EB",s=""){return`<div class="tile-icon ${s}" style="background:${t};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const H={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},se="1.0.9",st={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},qn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Ct=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],Vt=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],qt=[0,5,12,18,28];function Fn(e,{onLoginSuccess:t}){let n="login";async function s(){const a=await Y.getLastIdentifier();e.innerHTML=`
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
                  <input class="input" name="identifier" value="${l(a||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${l(z.serverUrl)}</strong><br>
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
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",s()},document.getElementById("tabRegBtn").onclick=()=>{n="register",s()},document.getElementById("serverCfgBtn").onclick=()=>Fe(s);const d=document.getElementById("loginForm");d&&(d.onsubmit=async c=>{var o;c.preventDefault();const m=document.getElementById("loginSubmitBtn");m.disabled=!0,m.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(d).entries()),i=await x("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});z.token=i.token,z.businessId=String(((o=i.user)==null?void 0:o.business_id)||""),await Y.setToken(i.token),await Y.setBusinessId(z.businessId),await Y.setLastIdentifier(b.identifier),_(`Welcome, ${i.user.name}`),await t()}catch(b){_(b.message)}finally{m.disabled=!1,m.textContent="Sign In to Nest Books"}});const r=document.getElementById("registerForm");r&&(r.onsubmit=async c=>{var o;c.preventDefault();const m=document.getElementById("regSubmitBtn");m.disabled=!0,m.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(r).entries()),i=await x("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});z.token=i.token,z.businessId=String(((o=i.user)==null?void 0:o.business_id)||""),await Y.setToken(i.token),await Y.setBusinessId(z.businessId),await Y.setLastIdentifier(b.email||b.mobile),_("Account created"),await t()}catch(b){_(b.message)}finally{m.disabled=!1,m.textContent="Create Nest Books Account"}})}s()}function Fe(e=null){T({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${l(z.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${qn.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${l(t.url)}">${l(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(s=>{s.onclick=()=>{t.value=s.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const s=await dn(t.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${l(s.version||"1.0.0")})</span>`}catch(s){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${l(s.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const s=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(s))return _("Enter a valid http:// or https:// URL");z.serverUrl=s,await Y.setServerUrl(s),I(),_("Server URL saved"),e&&e()}}})}function Ft(e,t="einvoice"){var s,a;const n=((a=(s=e.boot)==null?void 0:s.business)==null?void 0:a.id)||"1";return t==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Oe(e){try{return!!localStorage.getItem(Ft(e,"einvoice"))}catch{return!1}}function Re(e){try{return!!localStorage.getItem(Ft(e,"eway"))}catch{return!1}}function Dt(){T({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{I(),it(st.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{I(),it(st.whatsappUrl)}}})}function Le(e,{title:t,targetScreen:n}){T({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${t}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${C.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${C.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{I(),e.navigate(n)}}})}function ze(e){Le(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Me(e){Le(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function ie(e,t,n,s){return`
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

      <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">${l(t)}</h2>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-gstin" value="${l(n)}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-user" value="${l(s)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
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
    </form>`}function je(e,t,n,s,a){document.getElementById("portalBackBtn").onclick=()=>t.back(),document.getElementById("portalHelpBtn").onclick=()=>Dt(),e.querySelectorAll(".p-call-help").forEach(d=>{d.onclick=()=>Dt()}),e.querySelectorAll(".p-toggle-pass").forEach(d=>{d.onclick=()=>{const r=d.parentElement.querySelector(".p-pass");r&&(r.type=r.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(d=>{d.onsubmit=r=>{r.preventDefault();const c=d.querySelector(".p-gstin").value.trim().toUpperCase(),m=d.querySelector(".p-user").value.trim(),o=d.querySelector(".p-pass").value;if(c.length<15)return _("Enter a valid 15-character GSTIN");if(!m||!o)return _("Enter Username and Password");localStorage.setItem(Ft(t,n),JSON.stringify({gstin:c,username:m,linkedAt:new Date().toISOString()})),_(a),t.navigate(s)}})}function On(e,t){var a;const n=((a=t.boot)==null?void 0:a.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(Ft(t,"einvoice"))||"{}")}catch{s={}}e.innerHTML=`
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
    </div>`,je(e,t,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function Rn(e,t){var d;const n=((d=t.boot)==null?void 0:d.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(Ft(t,"eway"))||"{}")}catch{s={}}const a=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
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
              <div style="font-weight:800">${l(n.gstin||"22AQRPA5730G1Z4")}</div>
              <div style="font-weight:700">${l(n.name||"NEST BOOKS ENTERPRISES")}</div>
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
          ${a.map(([r,c,m,o])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${o?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${o}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${m};display:grid;place-items:center;font-size:28px">${r}</div>`}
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
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${l(e)}</div>`:""}
      </div>
    </div>`}function Ln(e,t){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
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
            ${n.map(([s,a,d])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${s}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${a}</div>
                  <div class="text-sm muted" style="line-height:1.4">${d}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>t.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Dt(),document.getElementById("bcSetupNowBtn").onclick=()=>t.navigate("autosync-integration")}function zn(e,t){var c,m;const n=((c=t.boot)==null?void 0:c.business)||{},s=((m=t.boot)==null?void 0:m.current_user)||{},a=n.phone||s.mobile||s.email||"Business Account";e.innerHTML=`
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
              ${l((n.name||"NB").slice(0,2).toUpperCase())}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:#111827">${l(a)}</div>
              <div class="text-sm muted">${l(n.name||"Nest Books Business")}</div>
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>t.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Dt(),document.getElementById("bcTermsLink").onclick=o=>{o.preventDefault(),o.stopPropagation(),T({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>I()}})};const d=document.getElementById("bcAgreeChk"),r=document.getElementById("bcProceedBtn");d.onchange=()=>{r.disabled=!d.checked,r.style.opacity=d.checked?"1":"0.55"},r.onclick=async()=>{if(d.checked){r.disabled=!0,r.textContent="Connecting...";try{await x("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await t.reloadBoot(),_("Bharat Connect Autosync enabled"),t.navigate("tax-settings")}catch(o){_(o.message||"Could not enable Autosync"),r.disabled=!1,r.textContent="Proceed"}}}}async function ke(e,t){var c,m,o,b,i;const n=((c=t.boot)==null?void 0:c.business)||{},s=!!(n.gstin||"").trim(),a=[{label:"e-Invoice",screen:"module-einvoice",img:C.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:C.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:C.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:C.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:C.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:C.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:C.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:C.challan}],d=[{label:"Purchases",screen:"purchases",img:C.purchases},{label:"Payments Made",screen:"payments-made",img:C.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:C.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:C.inventory},{label:"Ledgers",screen:"ledgers",img:C.ledgers},{label:"Reports",screen:"reports",img:C.reports},{label:"Expenses",screen:"expenses",img:C.expenses},{label:"Job Work",screen:"module-job-work",img:C.jobWork,badge:"New"}];let r=null;try{r=await x("/api/dashboard")}catch{r=null}e.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${l(n.name||"Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${s?"reg":"unreg"}">
            ${s?`GST · ${l(n.gstin)}`:"Unregistered"}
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
          ${Jt(C.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${Jt(C.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${Jt(C.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${a.map(p=>`
            <button type="button" class="action-tile" data-nav="${p.screen}">
              ${p.badge?`<span class="badge-new">${p.badge}</span>`:""}
              ${Ht(p.img,l(p.label))}
              <span class="tile-label">${l(p.label)}</span>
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
          ${d.map(p=>`
            <button type="button" class="action-tile" data-nav="${p.screen}">
              ${p.badge?`<span class="badge-new">${p.badge}</span>`:""}
              ${Ht(p.img,l(p.label))}
              <span class="tile-label">${l(p.label)}</span>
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
          <div class="kpi-pill"><span>You Will Receive</span><strong>${r?ft(((m=r.kpis)==null?void 0:m.receivables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${r?ft(((o=r.kpis)==null?void 0:o.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${r?ft(((b=r.kpis)==null?void 0:b.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${r?ft(((i=r.kpis)==null?void 0:i.gst_payable)??0):"—"}</strong></div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:15px">Workspace &amp; Compliance</h2>
        </div>
        <div class="action-grid-3">
          <button type="button" class="action-tile" data-nav="banking">${pt(H.bank,"#EFF6FF","#1D4ED8")}<span class="tile-label">Banking</span></button>
          <button type="button" class="action-tile" data-nav="accounting">${pt(H.chart,"#F5F3FF","#6D28D9")}<span class="tile-label">Accounting</span></button>
          <button type="button" class="action-tile" data-nav="masters">${pt(H.users,"#ECFEFF","#0E7490")}<span class="tile-label">Masters</span></button>
          <button type="button" class="action-tile" data-nav="staff">${pt(H.users,"#FEF3C7","#B45309")}<span class="tile-label">Manage Staff</span></button>
          <button type="button" class="action-tile" data-nav="gst-filing">${pt(H.shield,"#ECFDF5","#059669")}<span class="tile-label">GST Filing</span></button>
          <button type="button" class="action-tile" data-nav="restore-deleted">${pt(H.trashRestore,"#FEF2F2","#DC2626")}<span class="tile-label">Restore Deleted</span></button>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${H.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Gt(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(p=>{p.onclick=()=>{const v=p.dataset.nav;if(v==="module-einvoice"&&!Oe(t)){ze(t);return}if(v==="module-eway-bill"&&!Re(t)){Me(t);return}t.navigate(v)}})}function Mn(e,t){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",C.invoices],["Retail Invoices","retail",C.retail],["Quotations","quotations",C.quotation],["Proforma Invoices","module-proforma",C.proforma],["Delivery Challans","module-delivery-challans",C.challan],["Payment Receipts","payment-receipts",C.receipts],["Credit Notes","module-credit-notes",C.creditnote],["Sales Debit Notes","module-sales-debit-note",C.debitnote],["Sales Orders","sales-orders",C.invoices],["e-Invoice","module-einvoice",C.einvoice],["e-Way Bills","module-eway-bill",C.eway],["Export Invoices","module-export-invoice",C.proforma],["Recurring Invoices","module-recurring-invoices",C.autosync],["Refund Vouchers","module-refund-vouchers",C.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",C.purchases],["Purchase Orders","purchase-orders",C.purchases],["Debit Notes","module-debit-notes",C.debitnote],["Payments Made","payments-made",C.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",C.paymentsMade],["Expenses","expenses",C.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",C.reports],["Inventory & Stock","inventory",C.inventory],["Party Ledgers","ledgers",C.ledgers],["Masters (Party & Item)","masters",C.retail],["Banking & Cash","banking",C.expenses],["Accounting","accounting",C.ledgers],["Financial Reports","reports",C.reports],["Job Work","module-job-work",C.jobWork],["Digital Signature","digital-signature",C.digitalSign],["Manage Staff","staff",C.paymentsMade],["GST Filing","gst-filing",C.einvoice],["Restore Deleted Docs","restore-deleted",C.autosync]]}];e.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${n.map(s=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${l(s.title)}</h2>
          <div class="action-grid-3">
            ${s.items.map(([a,d,r])=>`
              <button type="button" class="action-tile" data-nav="${d}">
                ${Ht(r,l(a))}
                <span class="tile-label">${l(a)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(s=>{s.onclick=()=>{const a=s.dataset.nav;if(a==="module-einvoice"&&!Oe(t)){ze(t);return}if(a==="module-eway-bill"&&!Re(t)){Me(t);return}t.navigate(a)}})}function Gt(e){var s,a,d;const t=((s=e.boot)==null?void 0:s.businesses)||[],n=(d=(a=e.boot)==null?void 0:a.business)==null?void 0:d.id;T({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${t.map(r=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${r.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${r.id===n?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${l(r.name)}</div>
              <div class="text-xs muted">${l(r.state||"India")} · ${r.gstin?l(r.gstin):"Unregistered"}</div>
            </div>
            ${r.id===n?'<span class="chip chip-paid">Active</span>':'<span class="text-xs fw-700" style="color:#2563eb">Select</span>'}
          </button>
        `).join("")}
      </div>
      <details>
        <summary style="font-weight:700;color:#2563eb;cursor:pointer;padding:6px 0">+ Create New Company</summary>
        <form id="addCompanyForm" style="margin-top:10px">
          <div class="field"><label>Business Name</label><input class="input" name="name" required></div>
          <div class="row-2">
            <div class="field"><label>State</label><select class="select" name="state">${Ct.map(r=>`<option ${r==="Maharashtra"?"selected":""}>${l(r)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const m=Number(c.dataset.id);await x("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:m})}).catch(()=>{}),z.businessId=String(m),await Y.setBusinessId(z.businessId),I(),_("Switched active business"),await e.reloadBoot(),e.rerender()}});const r=document.getElementById("addCompanyForm");r&&(r.onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(r).entries()),o=await x("/api/businesses",{method:"POST",body:JSON.stringify(m)});z.businessId=String(o.id),await Y.setBusinessId(z.businessId),I(),_("New business created"),await e.reloadBoot(),e.rerender()})}})}async function jn(e,t){let n="fy",s="sales",a="2026-04-01",d=U();function r(b){n=b;const i=U();b==="month"?(a=`${i.slice(0,7)}-01`,d=i):b==="30d"?(a=wt(i,-30),d=i):(a="2026-04-01",d=i),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${Q(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const b=await x(`/api/dashboard?from=${encodeURIComponent(a)}&to=${encodeURIComponent(d)}`),i=b.kpis||{},p=b.trend||[];o(b,i,p)}catch(b){_(b.message)}}function m(b,i){const p=b.map(q=>Number(q[i]||0)),v=Math.max(1,...p),g=320,u=130,$=Math.max(12,Math.floor((g-24)/Math.max(1,b.length))-6),w=b.map((q,N)=>{const y=14+N*((g-28)/Math.max(1,b.length)),S=Math.max(3,Number(q[i]||0)/v*86),f=98-S,h=i==="sales"?"#f5c518":i==="purchases"?"#2563eb":i==="collections"?"#16a34a":"#ea580c";return`<rect x="${y.toFixed(1)}" y="${f.toFixed(1)}" width="${$}" height="${S.toFixed(1)}" rx="4" fill="${h}" />
              <text x="${(y+$/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${l((q.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${g} ${u}" style="width:100%;height:140px;display:block">${w}</svg>`}function o(b,i,p){const v=b.outstanding_receivables||[],g=b.outstanding_payables||[],u=p.reduce((N,y)=>N+Number(y.sales||0),0),$=p.reduce((N,y)=>N+Number(y.purchases||0),0),w=p.reduce((N,y)=>N+Number(y.collections||0),0),q=p.reduce((N,y)=>N+Number(y.expenses||0),0);e.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${O(a)} → ${O(d)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${k(i.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${k(i.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${k(i.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${k(i.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${ft(i.sales??u)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${ft(i.purchases??$)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${ft(i.collections??w)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${ft(i.expenses??q)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(N=>`<button type="button" class="filter-chip ${s===N?"active":""}" data-trend="${N}">${N[0].toUpperCase()+N.slice(1)}</button>`).join("")}
          </div>
          ${p.length?m(p,s):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${v.length})</h2>
          ${v.length?v.slice(0,6).map(N=>`
            <div class="list-row">
              <div><div class="fw-700">${l(N.customer_name||N.number)}</div><div class="text-xs muted">${l(N.number)} · Due ${O(N.due_date)}</div></div>
              <strong style="color:#16a34a">${k(N.balance??N.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${g.length})</h2>
          ${g.length?g.slice(0,6).map(N=>`
            <div class="list-row">
              <div><div class="fw-700">${l(N.supplier_name||N.number)}</div><div class="text-xs muted">${l(N.number)} · ${O(N.purchase_date)}</div></div>
              <strong style="color:#dc2626">${k(N.balance??N.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(N=>{N.onclick=()=>r(N.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(N=>{N.onclick=()=>{s=N.dataset.trend,o(b,i,p)}})}c()}async function Un(e,t){let n="overview";async function s(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${Q(4)}</div>`;try{const[d,r,c,m]=await Promise.all([x("/api/payments"),x("/api/invoices"),x("/api/purchases"),x("/api/dashboard")]);a(d,r,c,m)}catch(d){_(d.message)}}function a(d,r,c,m){var L,M,E;const o=((L=t.boot)==null?void 0:L.business)||{},b=d.filter(B=>B.party_type==="customer"),i=d.filter(B=>B.party_type==="supplier"),p=r.filter(B=>Number(B.grand_total)>Number(B.paid_amount||0)&&B.status!=="Cancelled"),v=c.filter(B=>Number(B.grand_total)>Number(B.paid_amount||0)),g=b.reduce((B,j)=>B+Number(j.amount||0),0),u=i.reduce((B,j)=>B+Number(j.amount||0),0),$=Number(((M=m==null?void 0:m.kpis)==null?void 0:M.gst_payable)??((E=m==null?void 0:m.cards)==null?void 0:E.gstToPay)??0),w=[["Credit Card Bill...","Business Card Bill",H.wallet],["Mobile Prepaid","Prepaid Plans",H.billPhonePre],["Mobile Postpaid","Monthly Postpaid",H.billPhonePost],["FASTag","Fleet Tolls",H.truck],["Electricity","Office Power Utility",H.bulb],["Insurance (Health /...","Business & Health Cover",H.shield],["DTH","TV Services",H.dish],["Broadband Postpaid","Internet / Leased Line",H.router]];e.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${k(u)}</div>
              </div>
              <img src="${C.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${k($)}</div>
              </div>
              <img src="${C.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${w.map(([B,j,X])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${l(B)}" data-desc="${l(j)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${X}</svg>
                  </div>
                  <span class="tile-label">${l(B)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${k(g)} · Due: ${p.length} invoices</div>
              </div>
              <button type="button" class="section-link" id="openPayHistoryTab">History (${d.length}) ›</button>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-outline btn-sm" id="actCollectBtn">+ Customer Receipt</button>
              <button type="button" class="btn btn-primary btn-sm" id="actPayLinkBtn">Share UPI Link</button>
            </div>
          </section>

          <section class="nb-promo-card">
            <div style="background:#fff;border:4px solid #111827;border-radius:22px;padding:10px;max-width:250px;margin:0 auto 14px;box-shadow:0 8px 20px rgba(0,0,0,0.14);text-align:left">
              <div class="flex-between" style="margin-bottom:8px">
                <div><div style="font-size:11px;font-weight:800;color:#111827">${l(o.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${C.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${C.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${C.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${C.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${C.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${C.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${C.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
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
            <button type="button" class="filter-chip active" data-tab="history">History (${d.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${p.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${d.length?d.map(B=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${l(B.party_name||"-")} <span class="chip ${B.party_type==="customer"?"chip-paid":"chip-unpaid"}">${B.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${O(B.payment_date)} · ${l(B.payment_mode||B.mode||"Bank")} ${B.reference?`· Ref: ${l(B.reference)}`:""}</div>
                </div>
                <strong style="color:${B.party_type==="customer"?"#16a34a":"#dc2626"}">${k(B.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${d.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${p.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${p.length})</h2>
            ${p.length?p.map(B=>{const j=Number(B.grand_total)-Number(B.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(B.customer_name)}</div>
                    <div class="text-xs muted">${l(B.number)} · Total ${k(B.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${k(j)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${B.id}" data-cid="${B.customer_id}" data-due="${j}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${v.length})</h2>
            ${v.length?v.map(B=>{const j=Number(B.grand_total)-Number(B.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(B.supplier_name)}</div>
                    <div class="text-xs muted">${l(B.number)} · ${O(B.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${k(j)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${B.supplier_id}" data-due="${j}" data-id="${B.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>ut("customer",{},s,t);const q=document.getElementById("payProfileBtn");q&&(q.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(B=>{B.onclick=()=>{n=B.dataset.tab,a(d,r,c,m)}});const N=document.getElementById("openPayHistoryTab");N&&(N.onclick=()=>{n="history",a(d,r,c,m)});const y=document.getElementById("actBizPayBtn");y&&(y.onclick=()=>ut("supplier",{},s,t));const S=document.getElementById("actCollectBtn");S&&(S.onclick=()=>ut("customer",{},s,t));const f=document.getElementById("actPayLinkBtn");f&&(f.onclick=()=>Hn(o,p));const h=document.getElementById("actTaxBtn");h&&(h.onclick=()=>t.navigate("gst-filing"));const P=document.getElementById("promoCreateInvBtn");P&&(P.onclick=()=>t.navigate("invoice-create"));const A=(B,j)=>{T({title:`${B} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${l(B)} (${l(j)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},F=document.getElementById("bbpsFeeInfoBtn");F&&(F.onclick=()=>A("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(B=>{B.onclick=()=>A(B.dataset.service,B.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(B=>{B.onclick=()=>ut("customer",{party_id:B.dataset.cid,document_id:B.dataset.id,amount:B.dataset.due},s,t)}),e.querySelectorAll(".pay-sup-btn").forEach(B=>{B.onclick=()=>ut("supplier",{party_id:B.dataset.sid,document_id:B.dataset.id,amount:B.dataset.due},s,t)})}s()}function ut(e,t={},n,s){var d,r;const a=e==="customer"?((d=s.boot)==null?void 0:d.customers)||[]:((r=s.boot)==null?void 0:r.suppliers)||[];T({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${a.map(c=>`<option value="${c.id}" ${String(c.id)===String(t.party_id||"")?"selected":""}>${l(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${l(t.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${U()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async m=>{m.preventDefault();const o=Object.fromEntries(new FormData(c).entries());o.party_type=e,t.document_id&&(o.document_id=Number(t.document_id)),await x("/api/payments",{method:"POST",body:JSON.stringify(o)}),I(),_("Payment saved & synced"),n&&n()}}})}function Hn(e,t){const n=(e.upi_id||"").trim();T({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${l(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(s=>`<option value="${Number(s.grand_total)-Number(s.paid_amount||0)}" data-no="${l(s.number)}">${l(s.number)} · ${l(s.customer_name)} (${k(Number(s.grand_total)-Number(s.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const s=document.getElementById("closeUpiMissing");if(s){s.onclick=I;return}const a=document.getElementById("upiInvSel"),d=document.getElementById("upiAmtInput");a.onchange=()=>{a.value&&(d.value=Number(a.value).toFixed(2))};const r=()=>{const c=Number(d.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!d.value)return _("Enter amount");const c=r();At(`Hello, please pay ₹${d.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!d.value)return _("Enter amount");it(r())}}})}async function Gn(e,t){var r,c;const n=((r=t.boot)==null?void 0:r.business)||{},s=((c=t.boot)==null?void 0:c.current_user)||{},a=Ut(n.logo_url),d=[["Invoices","invoice",C.invoices,""],["Quotations","quotation",C.quotation,""],["Purchases","purchase",C.purchases,""],["E-Invoices","einvoice",C.einvoice,"Setup"],["eWay Bills","ewaybill",C.eway,"Setup"],["Debit Note","debit-note",C.debitnote,""],["Credit Note","credit-note",C.creditnote,""],["Payment Receipts","payment-receipt",C.receipts,""],["Delivery Challan","delivery-challan",C.challan,""]];e.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${l(s.name||"Owner")} · ${l(s.role||"Owner")}</div>
        </div>
        <button type="button" class="btn btn-sm" style="background:#171022;color:#fff" id="switchCompSettingsBtn">Switch Company</button>
      </div>
    </div>

    <div class="settings-float-card">
      <div class="company-profile-top" style="justify-content:space-between">
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800">${l(n.name||"My Company")}</div>
          <div class="text-xs muted">${n.gstin?`GSTIN: ${l(n.gstin)}`:"GST Unregistered"}</div>
          <div class="text-xs muted">${l(n.phone||"")} ${n.email?`· ${l(n.email)}`:""}</div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" style="background:#fef3c7;color:#92400e;min-height:30px;padding:4px 10px" id="addMoreBizBtn">+ Add More Details</button>
            <button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:4px 10px" id="editBizProfileBtn">Edit Profile</button>
          </div>
        </div>
        <button type="button" class="company-logo-box" style="border-radius:50%;width:68px;height:68px" id="uploadLogoBtn">
          ${a?`<img src="${l(a)}" alt="${l(n.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${l(n.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${l(s.email||s.mobile||"Account")})</span></span><span>›</span></button>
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
          ${d.map(([m,o,b,i])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${o}" data-label="${l(m)}">
              ${i?`<span class="badge-new">${i}</span>`:""}
              ${Ht(b,l(m))}
              <span class="tile-label">${l(m)}</span>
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
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Gt(t),document.getElementById("setCompanyBtn").onclick=()=>Gt(t),document.getElementById("editBizProfileBtn").onclick=()=>Yt(t),document.getElementById("addMoreBizBtn").onclick=()=>Yt(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const m=await ue();if(m)try{const o=await x("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:m.dataBase64,folder:"logos",filename:m.filename})});await x("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:o.url})}),_("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(o){_(o.message)}},document.getElementById("setProfileBtn").onclick=()=>T({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${l(s.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${l(s.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${l(s.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${l(s.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${l(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Yt(t)}}),document.getElementById("setPasswordBtn").onclick=()=>Wn(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>Qn(),document.getElementById("setPrefixBtn").onclick=()=>Vn(t),document.getElementById("setFyBtn").onclick=()=>Jn(),document.getElementById("setPrintBtn").onclick=()=>Yn(t),document.getElementById("setBankBtn").onclick=()=>Kn(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>Zn(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>ta(t),document.getElementById("setServerBtn").onclick=()=>Fe(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var m,o;_("Checking for latest updates..."),window.__nbOtaStatus=(b,i)=>{b==="up_to_date"?_(`Already on latest version (${i||se})`):b==="downloading"?_(`Downloading update v${i||""}...`):b==="native_apk_required"?_("New APK update available on website Settings"):b==="error"&&_(`Update check failed: ${i||"offline"}`)},(m=window.NestBooksNative)!=null&&m.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(o=window.NestBooksNative)!=null&&o.checkOtaUpdate||_("Refreshed latest data"),t.rerender()}catch(b){_((b==null?void 0:b.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(m=>{m.onclick=()=>Xn(m.dataset.key,m.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>T({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>T({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${l(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await St({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function Yt(e,t=!1){var s;const n=((s=e.boot)==null?void 0:s.business)||{};T({title:t?"Additional Business Details":"Edit Company Profile",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${l(n.name||"")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${l(n.pan||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${Ct.map(a=>`<option ${a===n.state?"selected":""}>${l(a)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${l(n.phone||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${l(n.email||"")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${l(n.website||"")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${l(n.address||"")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${l(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const a=document.getElementById("editBizSheetForm");a.onsubmit=async d=>{d.preventDefault();const r={...n,...Object.fromEntries(new FormData(a).entries())};await x("/api/business",{method:"PUT",body:JSON.stringify(r)}),I(),_("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function Wn(){T({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await x("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),I(),_("Password updated")}catch(n){_(n.message)}}}})}async function Qn(){const e=await x("/api/template-settings");let t="invoice";function n(){const s=e[t]||{},a=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];T({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([d,r])=>`<option value="${d}" ${t===d?"selected":""}>${r}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${a.map(([d,r])=>`<option value="${d}" ${(s.template_key||"classic")===d?"selected":""}>${l(r)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${l(s.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${l(s.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${s.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${s.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${s.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${s.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${s.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${l(s.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=r=>{t=r.target.value,n()};const d=document.getElementById("tplForm");d.onsubmit=async r=>{r.preventDefault();const c={doc_type:t,template_key:d.template_key.value,accent_color:d.accent_color.value,header_label:d.header_label.value,footer_note:d.footer_note.value,show_logo:d.show_logo.checked,show_hsn:d.show_hsn.checked,show_gst_breakup:d.show_gst_breakup.checked,show_bank_details:d.show_bank_details.checked,show_signature:d.show_signature.checked,show_terms:!0};await x("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),I(),_("Template saved & synced")}}})}n()}async function Vn(e){const t=await x("/api/prefix-settings");T({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([s,a,d])=>`<div class="field"><label>${l(a)}</label><input class="input" name="${s}" value="${l(t[s]??d)}" placeholder="${d}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const s=document.getElementById("pfxForm");s.onsubmit=async a=>{a.preventDefault(),await x("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(s).entries()))}),I(),_("Prefix settings synced"),await e.reloadBoot()}}})}async function Jn(){const e=await x("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");T({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async s=>{s.preventDefault(),await x("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),I(),_("Sequence reset setting saved")}}})}async function Yn(e){const t=await x("/api/format-settings");T({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${t.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${t.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async s=>{s.preventDefault(),await x("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),I(),_("Print format saved"),await e.reloadBoot()}}})}function Kn(e){var n;const t=((n=e.boot)==null?void 0:n.business)||{};T({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${l(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${l(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const s=document.getElementById("bankSetForm");s.onsubmit=async a=>{a.preventDefault(),await x("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(s).entries())})}),I(),_("Bank details synced"),await e.reloadBoot()}}})}async function Zn(){const e=await x("/api/auto-payment-reminder");T({title:"Auto Payment Reminders & Notifications",html:`
      <form id="remForm">
        <div class="list-row">
          <div><div class="fw-700">Enable Auto Payment Reminders</div><div class="text-xs muted">Remind buyers about pending invoices around due date</div></div>
          <label class="switch"><input type="checkbox" name="enabled" ${Number(e.enabled)?"checked":""}><span class="slider"></span></label>
        </div>
        <div class="row-2" style="margin-top:12px">
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="before_due_days" value="${l(e.before_due_days??3)}"></div>
          <div class="field"><label>Follow-up Overdue (Days)</label><input class="input" type="number" name="after_due_days" value="${l(e.after_due_days??7)}"></div>
        </div>
        <div class="list-row"><span>Remind on WhatsApp</span><label class="switch"><input type="checkbox" name="send_whatsapp" ${Number(e.send_whatsapp??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Email</span><label class="switch"><input type="checkbox" name="send_email" ${Number(e.send_email??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Due Date</span><label class="switch"><input type="checkbox" name="on_due_date" ${Number(e.on_due_date??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:10px"><label>Message Template</label><textarea class="textarea" name="message_template">${l(e.message_template||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async n=>{n.preventDefault(),await x("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),I(),_("Reminder settings saved")}}})}async function Xn(e,t){const s=(await x("/api/document-settings"))[e]||{};T({title:`${t} Settings`,html:`
      <form id="singleDocSetForm">
        ${e==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${s.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${s.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${s.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${s.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${s.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${s.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${l(t)} Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("singleDocSetForm");a.onsubmit=async d=>{d.preventDefault();const r={...s,cash_discount:a.cash_discount.checked,additional_charges:a.additional_charges.checked,round_off:a.round_off.checked,show_signature:a.show_signature.checked};a.receive_payment&&(r.receive_payment=a.receive_payment.checked),a.party_balance&&(r.party_balance=a.party_balance.checked),await x("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:r})}),I(),_(`${t} settings synced`)}}})}function ta(e){let t="customers";function n(){var d,r,c;const a=(t==="customers"?((d=e.boot)==null?void 0:d.customers)||[]:t==="suppliers"?((r=e.boot)==null?void 0:r.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(m=>`<option value="${m.id}">${l(m.name)}</option>`).join("");T({title:"Merge Duplicate Records",html:`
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
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(o=>{o.onclick=()=>{t=o.dataset.mt,n()}});const m=document.getElementById("mergeForm");m.onsubmit=async o=>{o.preventDefault();const b=Number(m.source_id.value),i=Number(m.target_id.value);if(!b||!i||b===i)return _("Select two different records to merge");await St({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await x(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:i,duplicate_id:b,primary_id:i})}),I(),_("Records merged & synced"),await e.reloadBoot())}}})}n()}const ea=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],na=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function me(e){T({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${pt(H.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${st.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${pt(H.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${pt(H.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${st.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>it(st.phoneHref),document.getElementById("supWaBtn").onclick=()=>it(st.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>it(`${st.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{I(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{I(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{I(),e.navigate("help-center")}}})}function aa(e,t){e.innerHTML=`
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
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${st.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${na.map(([n,s])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${l(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${l(s)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${ea.map(([n,s])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${l(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${l(s)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>me(t),document.getElementById("hcPhone").onclick=()=>it(st.phoneHref),document.getElementById("hcEmail").onclick=()=>it(st.mailtoHref),document.getElementById("hcWa").onclick=()=>it(st.whatsappUrl)}const Kt={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Se(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const n=String(e||"").replace(/\s*\(New\)$/i,"").trim();return Kt[n]||Kt[Object.keys(Kt).find(s=>s.toLowerCase()===n.toLowerCase())]||"-"}function sa(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],s=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],a=i=>i<20?n[i]:`${s[Math.floor(i/10)]}${i%10?" "+n[i%10]:""}`,d=i=>{const p=Math.floor(i/100),v=i%100;return`${p?n[p]+" Hundred":""}${p&&v?" ":""}${v?a(v):""}`.trim()};let r=[];const c=Math.floor(t/1e7),m=Math.floor(t%1e7/1e5),o=Math.floor(t%1e5/1e3),b=t%1e3;return c&&r.push(`${a(c)} Crore`),m&&r.push(`${a(m)} Lakh`),o&&r.push(`${a(o)} Thousand`),b&&r.push(d(b)),`${r.join(" ")} Rupees Only`}function Zt(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function ia(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const n=String(e),s=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),a=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),d=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),r=n.match(/Branch[:\s-]*([^\n,|]+)/i),c=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:s?s[1].trim():n.trim(),ifsc:a?a[1].trim():"-",bank:d?d[1].trim():"-",branch:r?r[1].trim():"-"}}function tt(e,t={},n="Tax Invoice",s=""){let a=s;if(!a)try{a=n==="Quotation"?localStorage.getItem("nb_quotation_template")||"Classic":localStorage.getItem("nb_invoice_template")||"Classic"}catch{a="Classic"}const d=String(a||"Classic").toLowerCase(),r=Ut(t.logo_url),c=Ut(e.signature_url||""),m=e.items||[],o=Number(e.igst_total||0)>0,b=m.reduce((B,j)=>B+Number(j.quantity||0),0),i=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),p=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},v=ia(p.bank||t.bank_details,t.name),g=t.state||"",u=e.place_of_supply||e.customer_state||g,$=Se(g,t.gstin),w=Se(u,e.customer_gstin),q=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,N=String(q).split(/\r?\n/).filter(Boolean).map(B=>`<div>${l(B)}</div>`).join(""),y=Math.max(0,6-m.length),S=m.map((B,j)=>{const X=Number(B.quantity||0),nt=Number(B.rate||0),dt=Number(B.gst_rate||0),et=Number(B.taxable_amount??X*nt),G=Number(B.cgst??(o?0:et*dt/200)),W=Number(B.sgst??(o?0:et*dt/200)),V=Number(B.igst??(o?et*dt/100:0)),K=Number(B.total??et+G+W+V);return`
      <tr>
        <td class="c">${j+1}</td>
        <td><strong>${l(B.product_name||B.description||"Item")}</strong>${B.description&&B.product_name?`<br><span class="muted">${l(B.description)}</span>`:""}</td>
        <td class="c">${l(B.hsn_sac||"-")}</td>
        <td class="r">${Zt(X)}</td>
        <td class="c">${l(B.unit||"PCS")}</td>
        <td class="r">${Zt(nt)}</td>
        <td class="r">${k(et)}</td>
        ${o?`
          <td class="r">${dt.toFixed(2)}%</td>
          <td class="r">${k(V)}</td>
        `:`
          <td class="r">${(dt/2).toFixed(2)}%</td>
          <td class="r">${k(G)}</td>
          <td class="r">${(dt/2).toFixed(2)}%</td>
          <td class="r">${k(W)}</td>
        `}
        <td class="r"><strong>${k(K)}</strong></td>
      </tr>`}).join("")+Array.from({length:y}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${o?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),f=d==="tally",h=d==="clean",P=d==="detailed"||d==="modern",A=d==="minimal",F=f?"#f8fafc":"#dbeafe",L=h||A?"#cbd5e1":"#1e293b",M=`
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
    .sheet { border: ${h||A?"none":`1.5px solid ${L}`}; width: 100%; }
    .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: ${h?"2px solid #1e3a8a":`1.5px solid ${L}`}; gap: 12px; }
    .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { flex: 1; text-align: ${h||P?"left":"center"}; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid ${L}; background: ${F}; }
    .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
    .copy-box { width: 170px; border-left: 1px solid ${L}; background: ${f?"#fff":"#eff6ff"}; font-size: 9.5px; }
    .copy-row { display: flex; align-items: center; border-bottom: 1px solid #94a3b8; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 22px; text-align: center; font-weight: 700; border-right: 1px solid #94a3b8; padding: 2px 0; }
    .copy-lbl { padding: 2px 6px; }
    .grid-2 { display: table; width: 100%; border-collapse: collapse; border-bottom: 1.5px solid ${L}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 6px 8px; }
    .col-2 + .col-2 { border-left: 1.5px solid ${L}; }
    .kv-row { display: flex; margin-bottom: 2px; }
    .kv-k { width: 112px; color: #1e293b; }
    .kv-v { flex: 1; font-weight: 600; }
    .subhead { background: ${F}; font-weight: 800; text-align: ${h?"left":"center"}; padding: 4px 6px; border-bottom: 1px solid ${L}; font-size: 11px; }
    table.items { width: 100%; border-collapse: collapse; }
    table.items th { background: ${f?"#fff":"#dbeafe"}; border: ${h?"none":`1px solid ${L}`}; border-bottom: 1.5px solid ${h?"#1e3a8a":L}; padding: 4px 5px; font-size: 10px; text-align: center; }
    table.items td { border-left: ${h?"none":`1px solid ${L}`}; border-right: ${h?"none":`1px solid ${L}`}; ${h?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 5px; vertical-align: top; }
    ${P?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #dbeafe; }":""}
    table.items tr.blank-row td { height: 18px; }
    table.items tfoot td { border-top: 1.5px solid ${L}; border-bottom: 1.5px solid ${L}; background: ${f||h?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 10px; }
    .bottom-grid { display: table; width: 100%; border-collapse: collapse; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${h?"none":`1.5px solid ${L}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .b-block { padding: 6px 8px; border-bottom: 1px solid ${L}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
    .tot-line.hi { background: ${f?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 12px; border-top: 1px solid ${L}; border-bottom: 1.5px solid ${L}; }
    .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-cell { display: table-cell; border: 1px solid ${L}; padding: 3px 6px; font-size: 10px; }
  `;let E=`
    <div class="top-banner">
      ${r?`<div class="logo-wrap"><img src="${l(r)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
        <div><strong>${l(t.address||"")}</strong></div>
        <div><strong>${l(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${l(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${l(t.gstin)}</strong></div>`:""}
      </div>
      ${h?`<div style="text-align:right"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${l(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;return f?E=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.5px">${l(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
          <div>${l(t.address||"")}</div>
          <div>${l(t.phone||"")}${t.email?` · ${l(t.email)}`:""}</div>
          ${t.gstin?`<div><strong>GSTIN: ${l(t.gstin)}</strong> &nbsp; State Code: ${l($)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${l(e.customer_name||"-")}</div>
            <div>${l(e.billing_address||e.customer_address||"-")}</div>
            <div>GSTIN: ${l(e.customer_gstin||"-")} · State: ${l(u||"-")} (${l(w)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${O(e.invoice_date||e.quotation_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br>${O(e.valid_until||e.due_date||e.invoice_date)}</div><div class="meta-cell"><strong>Place of Supply</strong><br>${l(u||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(p.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(p.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${l(p.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br>${O(p.supply_date||e.invoice_date||e.quotation_date)}</div></div>
          </div>
        </div>
      </div>`:P&&(E=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff">${l(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2" style="display:flex;gap:10px;align-items:center">
          ${r?`<div class="logo-wrap"><img src="${l(r)}" alt="Logo"></div>`:""}
          <div>
            <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
            <div>${l(t.address||"")}</div>
            <div>${l(t.phone||"")} ${t.email?`· ${l(t.email)}`:""}</div>
            ${t.gstin?`<div><strong>GSTIN: ${l(t.gstin)}</strong> (Code: ${l($)})</div>`:""}
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice Number"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${O(e.invoice_date||e.quotation_date)}</div><div class="meta-cell"><strong>Due / Valid</strong><br>${O(e.valid_until||e.due_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Place of Supply</strong><br>${l(u||"-")}</div><div class="meta-cell"><strong>Supply Date</strong><br>${O(p.supply_date||e.invoice_date)}</div><div class="meta-cell"><strong>Rev. Charge</strong><br>${l(p.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(p.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(p.vehicle_no||"-")}</div><div class="meta-cell"><strong>State Code</strong><br>${l($)}</div></div>
          </div>
        </div>
      </div>`),`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${l(n)} - ${l(e.number||"")}</title>
<style>${M}</style>
</head>
<body>
  <div class="sheet">
    ${E}

    ${!f&&!h&&!P?`
    <div class="title-strip">
      <div class="title-main">${l(n.toUpperCase())}</div>
      <div class="copy-box">
        <div class="copy-row"><div class="copy-chk">✓</div><div class="copy-lbl">Original for Recipient</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Duplicate for Transporter</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Triplicate for Supplier</div></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${l(p.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${l(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${O(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${l(g||"-")} &nbsp; State Code : ${l($)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?O(e.valid_until):l(p.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${l(p.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${O(p.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${l(u||"-")}</span></div>
      </div>
    </div>
    `:""}

    ${h?`
    <div style="display:table;width:100%;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 8px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div><strong>${l(e.customer_name||"-")}</strong></div>
        <div>${l(e.billing_address||e.customer_address||"-")}</div>
        <div>GSTIN: ${l(e.customer_gstin||"-")}</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div><strong>${l(e.customer_name||"-")}</strong></div>
        <div>${l(e.shipping_address||e.billing_address||e.customer_address||"-")}</div>
        <div>State: ${l(u||"-")} (${l(w)})</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div class="kv-row"><span class="kv-k" style="width:85px">Number</span><span class="kv-v">: ${l(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Date</span><span class="kv-v">: ${O(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Supply</span><span class="kv-v">: ${l(u||"-")}</span></div>
      </div>
    </div>
    `:f?"":`
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${l(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${l(e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${l(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${l(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${l(u||"-")} &nbsp; State Code : ${l(w)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${l(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${l(e.shipping_address||e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${l(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${l(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${l(u||"-")} &nbsp; State Code : ${l(w)}</span></div>
        </div>
      </div>
    </div>
    `}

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
          ${o?'<th colspan="2">IGST</th>':'<th colspan="2">CGST</th><th colspan="2">SGST</th>'}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${o?"<th>Rate</th><th>Amount</th>":"<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"}
        </tr>
      </thead>
      <tbody>${S}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Zt(b)}</td>
          <td colspan="2"></td>
          <td class="r">${k(e.taxable_total)}</td>
          ${o?`
            <td></td><td class="r">${k(e.igst_total)}</td>
          `:`
            <td></td><td class="r">${k(e.cgst_total)}</td>
            <td></td><td class="r">${k(e.sgst_total)}</td>
          `}
          <td class="r">${k(e.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${l(sa(e.grand_total))}</div>
        </div>
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${l(v.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${l(v.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${l(v.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${l(v.bank)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Branch Name</span><span class="kv-v">: ${l(v.branch)}</span></div>
        </div>
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${N}
          ${e.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${l(e.notes)}</div>`:""}
        </div>
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${k(e.taxable_total)}</span></div>
        ${o?`
          <div class="tot-line"><span>Add : IGST</span><span>${k(e.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${k(e.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${k(e.sgst_total)}</span></div>
        `}
        ${Number(e.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${k(e.cash_discount)}</span></div>`:""}
        ${Number(e.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${k(e.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${k(i)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${k(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${k(e.grand_total)}</span></div>
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${l(t.name||"Nest Books")}</strong></div>
          <div>${c?`<img src="${l(c)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`}const Ot=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Ie(e,t,n="all"){const s=`invoices:${n}`,a=t.getScreenState?t.getScreenState(s,{activeChip:"All",dateRange:"all",searchQ:""}):{};let d=a.activeChip||"All",r=a.dateRange||"all",c=a.searchQ||"",m=25;const o=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,s,{activeChip:d,dateRange:r,searchQ:c})};async function b(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${Q(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const g=await x(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");p(g)}catch(v){_(v.message)}}function i(v){const g=String(v||"").toLowerCase();return g==="paid"?"ref-badge-status paid":g==="partial"?"ref-badge-status partial":g==="draft"||g==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function p(v){const g=v.filter(w=>{if(d==="E-Invoices"&&!String(w.invoice_type||"").toLowerCase().includes("e-invoice")&&!w.irn||d==="Export Invoices"&&!String(w.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(d)&&String(w.status)!==d||!Nt(w.invoice_date,r))return!1;if(c.trim()){const q=c.toLowerCase();return String(w.number||"").toLowerCase().includes(q)||String(w.customer_name||"").toLowerCase().includes(q)}return!0}),u=g.slice(0,m);if(n==="retail"&&!v.length){e.innerHTML=`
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
            <input id="invSearchInput" value="${l(c)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(w=>`<button type="button" class="ref-chip ${d===w?"active":""}" data-ichip="${w}">${w}</button>`).join("")}
        </div>

        ${u.length?u.map(w=>{const q=Math.max(0,Number(w.grand_total)-Number(w.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${w.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${l(w.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(w.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${l(w.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${O(w.invoice_date)}</div>
              </div>
              <span class="${i(w.status)}">${l(w.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${w.id}" data-cid="${w.customer_id}" data-bal="${q}">
                <span>🧾</span>
                <span>${q<=0&&w.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${w.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${g.length>u.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${g.length-u.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=w=>{c=w.target.value,o(),p(v)},document.querySelectorAll("[data-ichip]").forEach(w=>{w.onclick=()=>{d=w.dataset.ichip,o(),p(v)}});const $=document.getElementById("loadMoreInvBtn");$&&($.onclick=()=>{m+=25,p(v)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{T({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Ot.map(w=>`<button type="button" class="filter-chip ${r===w.id?"active":""}" data-fdr="${w.id}">${w.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(w=>`<button type="button" class="filter-chip ${d===w?"active":""}" data-fst="${w}">${w}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(w=>{w.onclick=()=>{r=w.dataset.fdr,o(),I(),p(v)}}),document.querySelectorAll("[data-fst]").forEach(w=>{w.onclick=()=>{d=w.dataset.fst,o(),I(),p(v)}})}})},document.querySelectorAll(".ref-inv-card").forEach(w=>{w.onclick=q=>{q.target.closest(".inv-card-pay")||q.target.closest(".inv-card-more")||Wt(Number(w.dataset.id),t,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(w=>{w.onclick=q=>{q.stopPropagation();const N=Number(w.dataset.bal||0);if(N<=0){Wt(Number(w.dataset.id),t,{onDone:b});return}ut("customer",{party_id:Number(w.dataset.cid),document_id:Number(w.dataset.id),amount:N},b,t)}}),document.querySelectorAll(".inv-card-more").forEach(w=>{w.onclick=q=>{q.stopPropagation(),He(Number(w.dataset.id),b,t)}})}b()}async function Wt(e,t,{onDone:n}={}){var g;const s=document.getElementById("nbDraftOverlay");s&&s.remove();const a=await x(`/api/invoices/${e}`),d=((g=t.boot)==null?void 0:g.business)||{},r=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=tt(a,d,r);Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0));const m=document.createElement("div");m.id="nbDraftOverlay",m.className="ref-overlay-page",m.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${l(a.number)} (${l(a.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(m);const o=document.getElementById("draftPdfFrame");o.srcdoc=c;const b=()=>{m.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{m.remove(),t.navigate("invoice-create",{editId:a.id})},document.getElementById("draftPrintBtn").onclick=()=>vt(c,a.number);const i=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",p=Et(i,a.number,a.customer_name||d.name),v=Pt(a.customer_name||d.name,d.name);document.getElementById("draftSharePdfBtn").onclick=()=>ot({html:c,filename:p,title:`${r} ${a.number}`,text:v,phone:a.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>ot({html:c,filename:p,title:`${r} ${a.number}`,text:v,phone:a.customer_phone||"",preferWhatsApp:!0})}async function He(e,t,n){var m;const s=await x(`/api/invoices/${e}`),a=((m=n.boot)==null?void 0:m.business)||{},d=Math.max(0,Number(s.grand_total)-Number(s.paid_amount||0)),r=s.invoice_type==="Retail"?"Retail Invoice":s.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=s.payments||[];T({title:`${s.number} (${s.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${l(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${O(s.invoice_date)} · Due: ${O(s.due_date)} · ${l(s.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${k(s.grand_total)}</strong> · Paid: <strong>${k(s.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${k(d)}</strong></div>
      </div>

      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.slice(0,5).map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${l(o.product_name||o.description||"Item")} × ${o.quantity} ${l(o.unit||"")}</span>
              <strong>${k(o.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${O(o.payment_date)} · ${l(o.payment_mode||o.mode||"UPI")}</span>
              <strong style="color:#15803d">${k(o.amount)}</strong>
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
        <button type="button" class="btn btn-outline btn-sm" id="actInvPay" ${d<=0?"disabled":""}>${d<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvDup">Duplicate</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="actInvShareFile">Share File</button>
        <button type="button" class="btn btn-danger btn-sm" id="actInvDel">Delete</button>
      </div>
      ${s.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const o=tt(s,a,r),b=s.invoice_type==="Retail"?"retail_invoice":s.invoice_type==="Proforma"?"proforma_invoice":"invoice",i=Et(b,s.number,s.customer_name||a.name),p=Pt(s.customer_name||a.name,a.name);document.getElementById("actInvPrint").onclick=()=>vt(o,s.number),document.getElementById("actInvShareFile").onclick=()=>ot({html:o,filename:i,title:`${r} ${s.number}`,text:p,phone:s.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{I(),n.navigate("invoice-create",{editId:s.id})},document.getElementById("actInvWa").onclick=()=>ot({html:o,filename:i,title:`${r} ${s.number}`,text:p,phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{qe({to:s.customer_email||"",subject:`${r} ${s.number} - ${a.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find ${r} ${s.number} (${O(s.invoice_date)}).
Grand Total: ${k(s.grand_total)}
Balance Due: ${k(d)}

Regards,
${a.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{I(),ut("customer",{party_id:s.customer_id,document_id:s.id,amount:d||s.grand_total},t,n)},document.getElementById("actInvDup").onclick=async()=>{const g=await x(`/api/invoices/${s.id}/duplicate`,{method:"POST",body:"{}"});I(),_(`Duplicated as ${g.number}`),t()};const v=document.getElementById("actInvCancel");v&&(v.onclick=async()=>{await St({title:"Cancel Invoice",message:`Mark ${s.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await x(`/api/invoices/${s.id}/cancel`,{method:"POST",body:"{}"}),I(),_("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await St({title:"Delete Invoice",message:`Move ${s.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await x(`/api/invoices/${s.id}`,{method:"DELETE"}),I(),_("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function oa(e,t){const n=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let s=n.qSearch||"",a=n.qStatus||"All",d=n.dateRange||"all",r=!!n.showFilters;const c=()=>{var i;return(i=t.setScreenState)==null?void 0:i.call(t,"quotations",{qSearch:s,qStatus:a,dateRange:d,showFilters:r})};async function m(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const i=await x("/api/quotations");b(i)}function o(i,p){const v=String(i||"Pending");return p==="All"?!0:p==="Pending"?v==="Pending"||v==="Draft"||v==="Sent":p==="Accepted"?v==="Accepted"||v==="Converted":p==="Cancelled"?v==="Cancelled"||v==="Rejected":v===p}function b(i){const p=i.filter($=>!(!o($.status,a)||!Nt($.quotation_date,d)||s&&!String(($.number||"")+($.customer_name||"")).toLowerCase().includes(s.toLowerCase()))),v=!i.length&&!s&&a==="All"&&d==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${l(s)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${r?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ot.map($=>`<button type="button" class="filter-chip ${d===$.id?"active":""}" data-qdr="${$.id}">${$.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map($=>`<button type="button" class="ref-chip ${a===$?"active":""}" data-qst="${$}">${$}</button>`).join("")}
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
        `:p.length?p.map($=>`
          <div class="ref-inv-card q-card" data-id="${$.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l($.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l($.number)} · ${O($.quotation_date)}${$.valid_until?` · Valid till ${O($.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${k($.grand_total)}</div>
                <span class="${bt($.status)}" style="margin-top:4px;display:inline-block">${l($.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const g=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=g;const u=document.getElementById("qEmptyCreateBtn");u&&(u.onclick=g),document.getElementById("qToggleFilterBtn").onclick=()=>{r=!r,c(),b(i)},document.getElementById("qSearchInp").oninput=$=>{s=$.target.value,c(),b(i)},document.querySelectorAll("[data-qdr]").forEach($=>{$.onclick=()=>{d=$.dataset.qdr,c(),b(i)}}),document.querySelectorAll("[data-qst]").forEach($=>{$.onclick=()=>{a=$.dataset.qst,c(),b(i)}}),document.querySelectorAll(".q-card").forEach($=>{$.onclick=()=>da(Number($.dataset.id),m,t)})}m()}async function la(e,t,n={}){var p;const{onDone:s}=n,a=await x(`/api/quotations/${e}`),d=((p=t.boot)==null?void 0:p.business)||{},r=tt(a,d,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${l(a.number)}</h2>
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
    </div>`,document.body.appendChild(c);const m=document.getElementById("qDraftPdfFrame");m.srcdoc=r;const o=()=>{c.remove(),s&&s()};document.getElementById("qDraftCloseBtn").onclick=o,document.getElementById("qDraftDoneBtn").onclick=o,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:a.id})},document.getElementById("qDraftPrintBtn").onclick=()=>vt(r,a.number);const b=Et("quotation",a.number,a.customer_name||d.name),i=Pt(a.customer_name||d.name,d.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>ot({html:r,filename:b,title:`Quotation ${a.number}`,text:i,phone:a.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>ot({html:r,filename:b,title:`Quotation ${a.number}`,text:i,phone:a.customer_phone||"",preferWhatsApp:!0})}async function da(e,t,n){var d;const s=await x(`/api/quotations/${e}`),a=((d=n.boot)==null?void 0:d.business)||{};T({title:`Quotation ${s.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${l(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${O(s.quotation_date)} · Valid: ${O(s.valid_until)} · Total: <strong>${k(s.grand_total)}</strong></div>
      </div>
      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.map(r=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${l(r.product_name||"Item")} × ${r.quantity}</span><strong>${k(r.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>vt(tt(s,a,"Quotation"),s.number);const r=document.getElementById("qConvertBtn");s.converted_invoice_id&&(r.disabled=!0),r.onclick=async()=>{const c=await x(`/api/quotations/${s.id}/convert`,{method:"POST",body:"{}"});I(),_(`Converted to Invoice ${c.number}`),await n.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>ot({html:tt(s,a,"Quotation"),filename:Et("quotation",s.number,s.customer_name||a.name),title:`Quotation ${s.number}`,text:Pt(s.customer_name||a.name,a.name),phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{qe({subject:`Quotation ${s.number} - ${a.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find Quotation ${s.number} for ${k(s.grand_total)}.

Regards,
${a.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{I(),n.navigate("quotation-create",{editId:s.id})},document.getElementById("qDelBtn").onclick=async()=>{await St({title:"Delete Quotation",message:`Archive ${s.number}?`,confirmLabel:"Delete",danger:!0})&&(await x(`/api/quotations/${s.id}`,{method:"DELETE"}),I(),_("Quotation moved to Restore Deleted Docs"),t())}}})}async function ra(e,t){const n=t.getScreenState?t.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let s=n.q||"",a=n.dateRange||"all",d=!!n.showFilters;const r=()=>{var o;return(o=t.setScreenState)==null?void 0:o.call(t,"proforma",{q:s,dateRange:a,showFilters:d})};async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${Q(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const o=await x("/api/invoices?type=Proforma");m(o)}function m(o){const b=o.filter(g=>!(!Nt(g.invoice_date,a)||s&&!String((g.number||"")+(g.customer_name||"")).toLowerCase().includes(s.toLowerCase()))),i=!o.length&&!s&&a==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="pfSearchInp" value="${l(s)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${d?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ot.map(g=>`<button type="button" class="filter-chip ${a===g.id?"active":""}" data-pfdr="${g.id}">${g.label}</button>`).join("")}
          </div>
        `:""}

        ${i?`
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:38px 16px 24px;text-align:center">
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
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px;line-height:1.35">Create your first Proforma<br>Invoice</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="pfEmptyCreateBtn" style="padding:12px 22px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>Create Proforma Invoice</span>
            </button>
          </div>
        `:b.length?b.map(g=>`
          <div class="ref-inv-card pf-card" data-id="${g.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(g.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(g.number)} · ${O(g.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${k(g.grand_total)}</div>
                <span class="${bt(g.status)}" style="margin-top:4px;display:inline-block">${l(g.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const p=()=>t.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=p;const v=document.getElementById("pfEmptyCreateBtn");v&&(v.onclick=p),document.getElementById("pfFilterBtn").onclick=()=>{d=!d,r(),m(o)},document.getElementById("pfSearchInp").oninput=g=>{s=g.target.value,r(),m(o)},document.querySelectorAll("[data-pfdr]").forEach(g=>{g.onclick=()=>{a=g.dataset.pfdr,r(),m(o)}}),document.querySelectorAll(".pf-card").forEach(g=>{g.onclick=()=>He(Number(g.dataset.id),c,t)})}c()}async function ca(e,t,{moduleKey:n,title:s}){if(n==="proforma")return ra(e,t);let a="",d="all";async function r(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(s)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const o=await x(`/api/module-records?module=${encodeURIComponent(n)}`);c(o)}function c(o){const b=o.filter(i=>!(!Nt(i.record_date,d)||a&&!String((i.title||"")+(i.party_name||"")+(i.doc_number||"")).toLowerCase().includes(a.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(s)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${l(a)}" placeholder="Search ${l(s)}...">
        <div class="filter-chips">
          ${Ot.map(i=>`<button type="button" class="filter-chip ${d===i.id?"active":""}" data-mdr="${i.id}">${i.label}</button>`).join("")}
        </div>
        ${b.length?b.map(i=>{var p;return`
          <div class="doc-card mod-rec-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.title||i.doc_number||s)}</div><div class="text-xs muted">${l(i.party_name||((p=i.data)==null?void 0:p.party)||"-")} · ${O(i.record_date)}${i.doc_number?` · ${l(i.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(i.amount)}</div><span class="${bt(i.status)}">${l(i.status)}</span></div>
            </div>
            ${i.notes?`<div class="text-xs muted">${l(i.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${l(s)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=i=>{a=i.target.value,c(o)},document.querySelectorAll("[data-mdr]").forEach(i=>{i.onclick=()=>{d=i.dataset.mdr,c(o)}}),document.getElementById("modAddBtn").onclick=()=>m(null),document.querySelectorAll(".mod-rec-card").forEach(i=>{i.onclick=()=>{const p=o.find(v=>String(v.id)===i.dataset.id);p&&m(p)}})}async function m(o){var u,$;const b=((u=t.boot)==null?void 0:u.business)||{},i=typeof(o==null?void 0:o.data)=="string"?(()=>{try{return JSON.parse(o.data)}catch{return{}}})():(o==null?void 0:o.data)||{};let p=[];try{p=await x("/api/invoices")}catch{}const v=(($=t.boot)==null?void 0:$.customers)||[],g=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${l(i.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${l(i.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${l(i.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(i.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${l(i.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${l(i.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${l(i.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${l(i.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${l(i.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${l(i.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${l(i.valid_until||wt(U(),15))}"></div>`:"";T({title:o?`Edit ${s}`:`New ${s}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${l((o==null?void 0:o.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${l((o==null?void 0:o.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${l((o==null?void 0:o.record_date)||U())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${l((o==null?void 0:o.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((o==null?void 0:o.amount)||0)}"></div>
          </div>
          ${g()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(w=>`<option ${((o==null?void 0:o.status)||"Active")===w?"selected":""}>${w}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${l((o==null?void 0:o.notes)||"")}</textarea></div>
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
        </form>`,onOpen:()=>{const w=document.getElementById("modCancelBtn");if(w&&(w.onclick=I),document.getElementById("modLinkCustBtn").onclick=()=>xt({title:"Pick Customer",items:v,labelFn:y=>y.name,subFn:y=>y.gstin||y.phone||y.state||"",onSelect:y=>{document.getElementById("modPartyInp").value=y.name}}),document.getElementById("modLinkInvBtn").onclick=()=>xt({title:"Link Existing Invoice",items:p,labelFn:y=>`${y.number} · ${y.customer_name||"Customer"}`,subFn:y=>`${O(y.invoice_date)} · ${k(y.grand_total)}`,onSelect:y=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${s} - ${y.number}`),document.getElementById("modPartyInp").value=y.customer_name||"",document.getElementById("modAmtInp").value=Number(y.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=y.number);const S=document.querySelector('#modRecForm input[name="linked_invoice"]');S&&(S.value=y.number)}}),o){document.getElementById("modPrintBtn").onclick=()=>{const S={number:o.doc_number||`${n.toUpperCase()}-${o.id}`,invoice_date:o.record_date,customer_name:o.party_name||"Party",taxable_total:o.amount,grand_total:o.amount,notes:o.notes,items:[{product_name:o.title||s,quantity:1,unit:"NOS",rate:o.amount,total:o.amount}]};vt(tt(S,b,s),S.number)},document.getElementById("modWaBtn").onclick=()=>{At(`${s}: ${o.title||o.doc_number}
Party: ${o.party_name||"-"}
Date: ${O(o.record_date)}
Amount: ${k(o.amount)}
- ${b.name||"Nest Books"}`)};const y=document.getElementById("modConvertProformaBtn");y&&(y.onclick=async()=>{var P,A;const S=v.find(F=>(F.name||"").toLowerCase()===(o.party_name||"").toLowerCase())||v[0],f=(A=(P=t.boot)==null?void 0:P.products)==null?void 0:A[0];if(!S||!f)return _("Ensure at least 1 customer and 1 product exist");const h=await x("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:S.id,invoice_type:"Tax",invoice_date:U(),notes:`Converted from Proforma ${o.doc_number||o.title}`,items:[{product_id:f.id,quantity:1,rate:Number(o.amount||f.sale_price||0),gst_rate:Number(f.gst_rate??18)}]})});await x(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify({...o,status:"Completed"})}),I(),_(`Converted to Tax Invoice ${h.number}`),r()})}const q=document.getElementById("modRecForm");q.onsubmit=async y=>{y.preventDefault();const S=Object.fromEntries(new FormData(q).entries()),f=["title","doc_number","record_date","party_name","amount","status","notes"],h={};Object.entries(S).forEach(([A,F])=>{f.includes(A)||(h[A]=F)});const P={module_key:n,title:S.title,doc_number:S.doc_number,record_date:S.record_date,party_name:S.party_name,amount:Number(S.amount||0),status:S.status,notes:S.notes,data:h};o?await x(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify(P)}):await x("/api/module-records",{method:"POST",body:JSON.stringify(P)}),I(),_(`${s} saved`),r()};const N=document.getElementById("modDelBtn");N&&(N.onclick=async()=>{await x(`/api/module-records/${o.id}`,{method:"DELETE"}),I(),_("Moved to Restore Deleted Docs"),r()})}})}r()}async function Ee(e,t,n="customer",s="Payment Receipts"){let a="",d="all";async function r(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(s)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="pAddBtn">+ Record</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const m=await x(`/api/payments?party_type=${n}`);c(m)}function c(m){const o=m.filter(i=>!(!Nt(i.payment_date,d)||a&&!String((i.party_name||"")+(i.reference||"")+(i.payment_mode||i.mode||"")).toLowerCase().includes(a.toLowerCase()))),b=o.reduce((i,p)=>i+Number(p.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(s)} (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="pAddBtn">+ Record</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total ${l(s)}</span><strong style="font-size:17px;color:#f5c518">${k(b)}</strong></div>
        </section>
        <input class="input" id="paySearchInp" value="${l(a)}" placeholder="Search party, ref or payment mode...">
        <div class="filter-chips">
          ${Ot.map(i=>`<button type="button" class="filter-chip ${d===i.id?"active":""}" data-pdr="${i.id}">${i.label}</button>`).join("")}
        </div>
        ${o.length?o.map(i=>`
          <div class="doc-card pay-row-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.party_name||"-")}</div><div class="text-xs muted">${O(i.payment_date)} · ${l(i.payment_mode||i.mode||"Bank")} ${i.reference?`· ${l(i.reference)}`:""}</div></div>
              <strong style="color:${n==="customer"?"#16a34a":"#dc2626"}">${k(i.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back(),document.getElementById("pAddBtn").onclick=()=>ut(n,{},r,t),document.getElementById("paySearchInp").oninput=i=>{a=i.target.value,c(m)},document.querySelectorAll("[data-pdr]").forEach(i=>{i.onclick=()=>{d=i.dataset.pdr,c(m)}}),document.querySelectorAll(".pay-row-card").forEach(i=>{i.onclick=()=>{const p=o.find(g=>String(g.id)===i.dataset.id);if(!p)return;const v=p.payment_mode||p.mode||"Bank";T({title:`${n==="customer"?"Payment Receipt":"Payment Voucher"} #${p.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${l(p.party_name||"-")}</div>
              <div class="text-xs muted">${O(p.payment_date)} · Mode: ${l(v)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${k(p.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp Share</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>{var u;const g={number:`PAY-${p.id}`,invoice_date:p.payment_date,customer_name:p.party_name,taxable_total:p.amount,grand_total:p.amount,items:[{product_name:`${n==="customer"?"Receipt":"Payment"} (${v})${p.reference?` · ${p.reference}`:""}`,quantity:1,unit:"NOS",rate:p.amount,total:p.amount}]};vt(tt(g,(u=t.boot)==null?void 0:u.business,s),g.number)},document.getElementById("pRecWaBtn").onclick=()=>{At(`${s}
Party: ${p.party_name}
Amount: ${k(p.amount)}
Mode: ${v}
Date: ${O(p.payment_date)}${p.reference?`
Ref: ${p.reference}`:""}`)}}})}})}r()}async function pa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const s=await x("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.customer_name)}</div><div class="text-xs muted">${l(a.number)} · ${O(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(a.grand_total)}</div><span class="${bt(a.status)}">${l(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${a.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>ua(n,t),e.querySelectorAll(".so-conv").forEach(a=>{a.onclick=async()=>{await x(`/api/sales-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),_("Converted to Invoice"),await t.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(a=>{a.onclick=async()=>{await x(`/api/sales-orders/${a.dataset.id}`,{method:"DELETE"}),_("Moved to trash"),n()}})}n()}function ua(e,t){var r,c,m;const n=((r=t.boot)==null?void 0:r.customers)||[],s=((c=t.boot)==null?void 0:c.products)||[],a={customer_id:((m=n[0])==null?void 0:m.id)||"",order_date:U(),due_date:wt(U(),10),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function d(){T({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(a.customer_id)?"selected":""}>${l(o.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${a.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${a.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((o,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${l(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=o=>{a.customer_id=o.target.value},document.getElementById("soDate").onchange=o=>{a.order_date=o.target.value},document.getElementById("soDue").onchange=o=>{a.due_date=o.target.value},document.getElementById("soAddItemBtn").onclick=()=>xt({title:"Add Product",items:s,labelFn:o=>o.name,subFn:o=>`${k(o.sale_price||0)} · Stock ${Number(o.current_stock??0)}`,onSelect:o=>{a.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.sale_price||0),gst_rate:Number(o.gst_rate??18)}),d()}}),document.querySelectorAll(".so-rem").forEach(o=>{o.onclick=()=>{a.items.length>1&&(a.items.splice(Number(o.dataset.idx),1),d())}}),document.querySelectorAll(".so-qty").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".so-rate").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("soForm").onsubmit=async o=>{o.preventDefault(),await x("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(a.customer_id),order_date:a.order_date,due_date:a.due_date,items:a.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),I(),_("Sales Order saved"),e()}}})}d()}function ma(e=""){const t=String(e||"").split(",").map(a=>a.trim()).filter(Boolean);let n="",s="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const a=t[t.length-1].match(/(\d{6})/);a&&(n=a[1])}return t.length>=2&&(s=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:s,pincode:n}}async function ba(e,t,n={}){var N;const s=((N=t.boot)==null?void 0:N.business)||{},a=n.editId||null,d=n.invoiceType||"Tax";let r=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,m=!0,o=null;const b={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:U(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let i={invoice_type:d,retail_prefix:"",customer_id:"",number:"",invoice_date:U(),due_date:d==="Retail"?U():wt(U(),15),place_of_supply:s.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:d==="Retail"?"This is an electronically generated document.":s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:"",payment_status:d==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:d==="Retail"?"Cash":"UPI",extra:b,items:[]};function p(y){var f,h,P;const S=(((f=t.boot)==null?void 0:f.customers)||[]).find(A=>String(A.id)===String(y));S&&(i.customer_gstin=S.gstin||"",i.billing_address=S.billing_address||"",i.shipping_address=S.shipping_address||S.billing_address||"",i.place_of_supply=S.state||((P=(h=t.boot)==null?void 0:h.business)==null?void 0:P.state)||"Andhra Pradesh")}if(a)try{const y=await x(`/api/invoices/${a}`);i={...i,invoice_type:y.invoice_type||"Tax",customer_id:y.customer_id,number:y.number||"",invoice_date:y.invoice_date||U(),due_date:y.due_date||wt(U(),15),place_of_supply:y.place_of_supply||s.state||"Andhra Pradesh",billing_address:y.billing_address||y.customer_address||"",shipping_address:y.shipping_address||"",customer_gstin:y.customer_gstin||"",cash_discount:Number(y.cash_discount||0),additional_charges:Number(y.additional_charges||0),round_off_auto:Number(y.round_off||0)!==0,terms_conditions:y.terms_conditions||s.terms_conditions||i.terms_conditions,notes:y.notes||"",include_signature:y.include_signature!==0,attachment_url:y.attachment_url||"",payment_status:y.status||"Unpaid",items:(y.items||[]).map(S=>({product_id:S.product_id,name:S.product_name||"",hsn_sac:S.hsn_sac||"",quantity:Number(S.quantity||1),unit:S.unit||"PCS",rate:Number(S.rate||0),discount_rate:Number(S.discount_rate||0),gst_rate:Number(S.gst_rate||0)}))}}catch(y){_(y.message)}function v(){var X;const y=((X=t.boot)==null?void 0:X.business)||s,S=(i.place_of_supply||y.state)&&y.state&&i.place_of_supply!==y.state;let f=0,h=0,P=0,A=0,F=0,L=0;const M=i.items.map(nt=>{const dt=Number(nt.quantity||0),et=Number(nt.rate||0),G=Number(nt.discount_rate||0),W=Number(nt.gst_rate||0),V=i.tax_inclusive&&W>0?et/(1+W/100):et,K=dt*V,at=K*(G/100),J=Math.max(0,K-at),ct=J*(W/100),gt=S?ct:0,be=S?0:ct/2,ve=S?0:ct/2;return f+=K,h+=at,P+=J,A+=be,F+=ve,L+=gt,{...nt,effective_rate:Number(V.toFixed(4)),taxable_amount:J,cgst:be,sgst:ve,igst:gt,total:J+ct}}),E=P+A+F+L-Number(i.cash_discount||0)+Number(i.additional_charges||0),B=i.round_off_auto?Math.round(E)-E:0,j=Math.max(0,E+B);return{interState:S,subtotal:f,discountTotal:h,taxable:P,cgst:A,sgst:F,igst:L,roundOff:B,grand:j,computedItems:M}}function g(y){const S=i.items[y];S&&T({title:`Edit ${S.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${S.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${Vt.map(f=>`<option ${f===S.unit?"selected":""}>${f}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${S.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${S.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${qt.map(f=>`<option value="${f}" ${Number(S.gst_rate)===f?"selected":""}>${f}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l(S.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=f=>{f.preventDefault();const h=Object.fromEntries(new FormData(f.target).entries());i.items[y]={...S,quantity:Number(h.quantity||1),unit:h.unit,rate:Number(h.rate||0),discount_rate:Number(h.discount_rate||0),gst_rate:Number(h.gst_rate||0),hsn_sac:h.hsn_sac},I(),u()}}})}function u(){var F,L;if(i.invoice_type==="Retail"){w();return}const y=((F=t.boot)==null?void 0:F.business)||{},S=((L=t.boot)==null?void 0:L.customers)||[],f=v(),h=S.find(M=>String(M.id)===String(i.customer_id)),P=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":i.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",A=i.invoice_type==="Proforma";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${a?A?"Edit Proforma Invoice":"Edit Invoice":A?"Create Proforma Invoice":"Create Invoice"}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      <div class="ref-type-bar">
        <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
          <span>${l(P)}</span>
          <span style="font-size:13px">▾</span>
        </button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">Invoice No: <strong style="color:#31398c">${l(i.number||"Auto")}</strong></div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${O(i.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${l(y.name||"My Company")}</div>
              ${y.gstin?`<div class="text-xs muted">GSTIN: ${l(y.gstin)} · ${l(y.state||"")}</div>`:""}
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
          ${h?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${l(h.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${h.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${l(h.gstin)}</div>`:""}
              ${i.billing_address?`<div class="text-xs muted" style="margin-top:2px">${l(i.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${l(i.place_of_supply)}</div>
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

          ${f.computedItems.map((M,E)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${l(M.name)}</strong>
                <strong style="font-size:14px;color:#111827">${k(M.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${M.quantity} ${l(M.unit)} × ${k(M.rate)} · GST ${M.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${E}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${E}" style="color:#dc2626">Remove</button>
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
              ${Number(i.record_payment_amount||0)>0?`✓ Received ${k(i.record_payment_amount)} (${l(i.record_payment_mode)})`:"+ Receive Payment"}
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
              ${i.extra.additional_fields.map((M,E)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(M.label)}:</strong> ${l(M.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${E}" style="color:#dc2626">✕</button>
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
                <span style="flex:1;white-space:pre-line">${l(i.terms_conditions.split(`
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
          ${a?A?"Update Proforma Invoice":"Update Invoice":A?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,$()}function $(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{var A;const f=v(),h=(((A=t.boot)==null?void 0:A.customers)||[]).find(F=>String(F.id)===String(i.customer_id)),P={number:i.number||"INV1",invoice_date:i.invoice_date,due_date:i.due_date,invoice_type:i.invoice_type,customer_name:(h==null?void 0:h.name)||"Sample Buyer",billing_address:i.billing_address||(h==null?void 0:h.billing_address)||"",customer_gstin:i.customer_gstin||(h==null?void 0:h.gstin)||"",customer_phone:(h==null?void 0:h.phone)||"",customer_state:i.place_of_supply,taxable_total:f.taxable,cgst_total:f.cgst,sgst_total:f.sgst,igst_total:f.igst,grand_total:f.grand,terms_conditions:i.terms_conditions,include_signature:i.include_signature?1:0,items:f.computedItems.map(F=>({product_name:F.name,hsn_sac:F.hsn_sac,quantity:F.quantity,unit:F.unit,rate:F.rate,discount_rate:F.discount_rate,gst_rate:F.gst_rate,total:F.total}))};va(t,P,i,()=>u())},document.getElementById("invTypePickBtn").onclick=()=>{T({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(f=>{f.onclick=()=>{var h;if(i.invoice_type=f.dataset.picktype,i.invoice_type==="Retail"){const P=(((h=t.boot)==null?void 0:h.customers)||[]).find(A=>/cash|walk[-\s]?in/i.test(A.name||""));P&&!i.customer_id&&(i.customer_id=P.id,p(P.id)),i.payment_status="Paid"}I(),u()}})}})},document.getElementById("invMetaBlockBtn").onclick=()=>{T({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${l(i.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(f=>`<option ${i.payment_status===f?"selected":""}>${f}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${l(i.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${l(i.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${Ct.map(f=>`<option ${f===i.place_of_supply?"selected":""}>${l(f)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=f=>{f.preventDefault();const h=Object.fromEntries(new FormData(f.target).entries());i.number=h.number,i.payment_status=h.payment_status,i.invoice_date=h.invoice_date,i.due_date=h.due_date,i.place_of_supply=h.place_of_supply,I(),u()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>It(t,()=>u()),document.getElementById("invDispatchBtn").onclick=()=>{T({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${l(i.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${l(i.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=f=>{f.preventDefault(),i.billing_address=f.target.billing.value,i.shipping_address=f.target.shipping.value,I(),u()}}})},document.getElementById("selectBuyerBtn").onclick=()=>oe(t,f=>{i.customer_id=f.id,p(f.id),u()}),document.getElementById("addItemOverlayBtn").onclick=()=>le(t,i.items,f=>{i.items=f,u()});const y=document.getElementById("invTaxIncChk");y&&(y.onchange=f=>{i.tax_inclusive=f.target.checked,u()}),document.querySelectorAll(".edit-line-btn").forEach(f=>{f.onclick=()=>g(Number(f.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(f=>{f.onclick=()=>{i.items.splice(Number(f.dataset.idx),1),u()}});const S=document.getElementById("recPaySheetBtn");S&&(S.onclick=()=>{const f=v().grand;T({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${l(i.record_payment_amount||(f?f.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(h=>`<option ${i.record_payment_mode===h?"selected":""}>${h}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=h=>{h.preventDefault();const P=Number(h.target.amount.value||0);i.record_payment_amount=P>0?String(P):"",i.record_payment_mode=h.target.mode.value,P>=f&&f>0?i.payment_status="Paid":P>0&&(i.payment_status="Partial"),I(),u()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{m=!m,u()},m&&(document.getElementById("optTransportBtn").onclick=()=>{T({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${l(i.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(i.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${l(i.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${i.extra.reverse_charge==="No"?"selected":""}>No</option><option ${i.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=f=>{f.preventDefault();const h=Object.fromEntries(new FormData(f.target).entries());i.extra={...i.extra,...h},I(),u()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{T({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=f=>{f.preventDefault(),i.extra.additional_fields.push({label:f.target.label.value,value:f.target.value.value}),I(),u()}}})},document.querySelectorAll(".rem-add-field").forEach(f=>{f.onclick=()=>{i.extra.additional_fields.splice(Number(f.dataset.i),1),u()}}),document.getElementById("optOtherBtn").onclick=()=>{T({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${i.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${i.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${i.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${l(i.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=f=>{f.preventDefault(),i.cash_discount=Number(f.target.cash_discount.value||0),i.additional_charges=Number(f.target.additional_charges.value||0),i.round_off_auto=f.target.round_off.checked,i.notes=f.target.notes.value,I(),u()}}})},document.getElementById("optBankBtn").onclick=()=>{var h;const f=((h=t.boot)==null?void 0:h.business)||{};T({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${l(f.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${l(f.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async P=>{P.preventDefault(),await x("/api/business",{method:"PUT",body:JSON.stringify({...f,bank_details:P.target.bank_details.value,upi_id:P.target.upi_id.value})}),await t.reloadBoot(),I(),_("Bank details saved"),u()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{T({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${l(i.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=f=>{f.preventDefault(),i.terms_conditions=f.target.terms.value,I(),u()}}})},document.getElementById("optSigBtn").onclick=()=>{T({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${i.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=f=>{i.include_signature=f.target.checked,u()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const f=v();T({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${k(f.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${k(f.taxable)}</strong></div>
          ${f.interState?`<div class="list-row"><span>IGST</span><strong>${k(f.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${k(f.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${k(f.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${k(f.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${k(f.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>q()}function w(){var L,M;const y=((L=t.boot)==null?void 0:L.business)||{},S=((M=t.boot)==null?void 0:M.customers)||[],f=v(),h=S.find(E=>String(E.id)===String(i.customer_id)),P=Number((f.cgst+f.sgst+f.igst).toFixed(2)),A=E=>Number(E||0).toFixed(2),F=E=>Number(E||0)%1===0?String(Number(E||0)):Number(E||0).toFixed(2);if(e.innerHTML=`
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
          <input type="date" id="retDateInp" value="${l(i.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${l(i.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${l(i.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${o?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${l(y.name||"Flybirdmedia")}</div>
            ${y.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${l(y.address)}</div>`:""}
            ${y.state?`<div class="text-sm muted">${l(y.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${h?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${l(h.name)}</div>
                ${h.phone||h.email?`<div class="text-xs muted">${l(h.phone||h.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${i.items.map((E,B)=>{const j=Number(E.quantity||0)*Number(E.rate||0)*(1-Number(E.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${l(E.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${B}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${B}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${F(E.quantity)} x ${F(E.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${F(j)}</strong>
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
            <strong style="color:#111827">${A(f.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${A(f.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${A(P)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${A(P)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${A(f.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${l(i.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${l(i.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${l(i.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${l(i.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${l(i.terms_conditions)}">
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
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=E=>{i.invoice_date=E.target.value},document.getElementById("retPrefixInp").oninput=E=>{i.retail_prefix=E.target.value},document.getElementById("retNoInp").oninput=E=>{i.number=E.target.value},document.getElementById("retEditBizBtn").onclick=()=>It(t,()=>u()),document.getElementById("retAddBuyerBtn").onclick=()=>ya(t,E=>{i.customer_id=E.id,p(E.id),u()}),document.getElementById("retPickBuyerListBtn").onclick=()=>oe(t,E=>{i.customer_id=E.id,p(E.id),u()}),document.getElementById("retAddProdBtn").onclick=()=>le(t,i.items,E=>{i.items=E,u()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(E=>{E.onclick=()=>g(Number(E.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(E=>{E.onclick=()=>{i.items.splice(Number(E.dataset.idx),1),u()}}),document.getElementById("retOptF1").oninput=E=>{i.extra.opt_f1=E.target.value},document.getElementById("retOptV1").oninput=E=>{i.extra.opt_v1=E.target.value},document.getElementById("retOptF2").oninput=E=>{i.extra.opt_f2=E.target.value},document.getElementById("retOptV2").oninput=E=>{i.extra.opt_v2=E.target.value},document.getElementById("retTermsInp").oninput=E=>{i.terms_conditions=E.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>q(),o){const E=o,B=tt(E,y,"Retail Invoice"),j=Et("retail_invoice",E.number,E.customer_name||y.name),X=Pt(E.customer_name||y.name,y.name);document.getElementById("retBarPreview").onclick=()=>Wt(E.id,t),document.getElementById("retBarSend").onclick=()=>ot({html:B,filename:j,title:`Retail Invoice ${E.number}`,text:X,phone:E.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>ot({html:B,filename:j,title:`Retail Invoice ${E.number}`,text:X,phone:E.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>ot({html:B,filename:j,title:`Retail Invoice ${E.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>vt(B,E.number)}}async function q(){var S,f;if(c)return;if(!i.customer_id&&i.invoice_type==="Retail"){const h=((S=t.boot)==null?void 0:S.customers)||[],P=h.find(A=>/cash|walk[-\s]?in/i.test(A.name||""))||h[0];P&&(i.customer_id=P.id)}if(!i.customer_id){_("Select a Buyer first");return}if(!i.items.length){_("Add at least one item");return}c=!0;const y=document.getElementById("saveInvoiceBtn");y&&(y.disabled=!0,y.textContent="Saving...");try{const h=v(),P=[i.extra.opt_f1&&i.extra.opt_v1?`${i.extra.opt_f1}: ${i.extra.opt_v1}`:"",i.extra.opt_f2&&i.extra.opt_v2?`${i.extra.opt_f2}: ${i.extra.opt_v2}`:""].filter(Boolean),A=[i.notes,i.extra.vehicle_no?`Vehicle: ${i.extra.vehicle_no}`:"",i.extra.challan_no?`Challan: ${i.extra.challan_no}`:"",...P,...i.extra.additional_fields.map(B=>`${B.label}: ${B.value}`)].filter(Boolean).join(" | ");let F=i.number.trim();F&&i.retail_prefix.trim()&&!F.startsWith(i.retail_prefix.trim())&&(F=`${i.retail_prefix.trim()}${F}`);const L={customer_id:Number(i.customer_id),number:F||void 0,invoice_date:i.invoice_date,due_date:i.due_date,place_of_supply:i.place_of_supply,invoice_type:i.invoice_type,billing_address:i.billing_address,shipping_address:i.shipping_address,customer_gstin:i.customer_gstin,cash_discount:Number(i.cash_discount||0),additional_charges:Number(i.additional_charges||0),round_off:Number(h.roundOff.toFixed(2)),terms_conditions:i.terms_conditions,notes:A,attachment_url:i.attachment_url||null,include_signature:i.include_signature?1:0,status:i.payment_status,client_request_id:r,record_payment_amount:i.record_payment_amount?Number(i.record_payment_amount):0,record_payment_mode:i.record_payment_mode,items:h.computedItems.map(B=>({product_id:Number(B.product_id),hsn_sac:B.hsn_sac,quantity:Number(B.quantity||1),unit:B.unit,rate:Number(B.effective_rate||0),discount_rate:Number(B.discount_rate||0),gst_rate:Number(B.gst_rate||0)}))},M=a||(o==null?void 0:o.id)||null;let E=M;if(M)await x(`/api/invoices/${M}`,{method:"PUT",body:JSON.stringify(L)}),_("Invoice updated");else{const B=await x("/api/invoices",{method:"POST",body:JSON.stringify(L)});E=B.id,B.number&&(i.number=B.number)}if(await t.reloadBoot(),i.invoice_type==="Retail"&&E)o=await x(`/api/invoices/${E}`),u(),fa(o,((f=t.boot)==null?void 0:f.business)||{});else if(E){_("Invoice saved — opening PDF Draft");const B=i.invoice_type==="Proforma"?"module-proforma":"invoices";await Wt(E,t,{onDone:()=>t.navigate(B)})}else t.navigate(i.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(h){_(h.message)}finally{c=!1,y&&(y.disabled=!1,y.textContent=i.invoice_type==="Retail"?o?"Update":a?"Save":"Create":a?"Update Invoice":"Save Invoice")}}u()}function va(e,t,n,s){var m;const a=((m=e.boot)==null?void 0:m.business)||{};let d=localStorage.getItem("nb_invoice_template")||"Classic";const r=document.createElement("div");r.className="ref-overlay-page";function c(){const o=t.invoice_type==="Proforma"?"Proforma Invoice":t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",b=tt(t,a,o,d);r.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Invoice Settings</h2>
        </div>
        <button type="button" id="isHelpBtn" style="font-size:20px;color:#111827">📞</button>
      </div>
      <div class="ref-overlay-body" style="background:#f4f5f7;padding:68px 12px 18px">
        <div style="background:#fef3c7;border:1px solid #fde68a;border-radius:12px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="font-size:24px">🖌️</span>
            <span style="background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px">New</span>
            <div style="font-size:13px;font-weight:600;color:#111827;line-height:1.3">Customise your own<br>Invoice Format?</div>
          </div>
          <button type="button" id="isGetItBtn" class="btn btn-primary btn-sm" style="border-radius:8px;white-space:nowrap">Get it Now</button>
        </div>

        <div style="background:#fff;border-radius:10px;padding:8px;box-shadow:0 2px 10px rgba(0,0,0,0.06);margin-bottom:16px">
          <div id="isPreviewScaler" style="position:relative;width:100%;height:360px;overflow:hidden;background:#fff">
            <iframe id="isPreviewFrame" style="position:absolute;top:0;left:0;width:794px;height:1050px;border:0;background:#fff;transform-origin:top left;pointer-events:none"></iframe>
          </div>
        </div>

        <div class="flex-between" style="margin-bottom:12px">
          <button type="button" id="isCustomiseBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:700;font-size:15px">
            <span>🎨</span><span>Customise</span>
          </button>
          <strong style="font-size:16px;color:#1e293b">Invoice PDF</strong>
        </div>

        <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:8px">
          ${[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]].map(([v,g,u,$])=>`
            <button type="button" class="is-tpl-card" data-tpl="${v}" style="text-align:center;background:#fff;border:2px solid ${d===v?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
              <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                <div style="font-weight:800;color:#111827;background:${g};padding:3px 4px;border-bottom:${u==="none"?"1.5px solid #1e3a8a":u}">${$}</div>
                <div style="display:flex;gap:3px;height:40px">
                  <div style="flex:1;border:${u==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                  ${v==="Tally"||v==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${v==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                </div>
                <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${d===v?"#31398c":"#334155"}">${v}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const i=r.querySelector("#isPreviewScaler"),p=r.querySelector("#isPreviewFrame");if(p&&i){const v=i.clientWidth||window.innerWidth-40,g=Math.min(.48,v/794);p.style.transform=`scale(${g})`,i.style.height=`${Math.round(920*g)}px`,p.srcdoc=b}r.querySelector("#isBackBtn").onclick=()=>{r.remove(),s&&s()},r.querySelector("#isHelpBtn").onclick=()=>Dt(),r.querySelector("#isGetItBtn").onclick=()=>It(e,()=>c()),r.querySelector("#isCustomiseBtn").onclick=()=>{T({title:"Invoice Quick Settings",html:`
          <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" id="isRoundChk" ${n.round_off_auto?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Tax-Inclusive Pricing</span><label class="switch"><input type="checkbox" id="isTaxIncChk" ${n.tax_inclusive?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Include Signature on PDF</span><label class="switch"><input type="checkbox" id="isSigChk" ${n.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("isRoundChk").onchange=v=>{n.round_off_auto=v.target.checked,c()},document.getElementById("isTaxIncChk").onchange=v=>{n.tax_inclusive=v.target.checked,c()},document.getElementById("isSigChk").onchange=v=>{n.include_signature=v.target.checked,c()}}})},r.querySelectorAll(".is-tpl-card").forEach(v=>{v.onclick=()=>{d=v.dataset.tpl,localStorage.setItem("nb_invoice_template",d),_(`${d} Invoice template selected`),c()}})}document.body.appendChild(r),c()}function It(e,t){var m;const n={...((m=e.boot)==null?void 0:m.business)||{}},s=ma(n.address||"");let a=n.logo_url||"",d=[];const r=document.createElement("div");r.className="ref-overlay-page";function c(){const o=Ut(a);r.innerHTML=`
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:12px">
          <button type="button" id="bizOvCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Edit Business Details</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="bizOvSaveBtn" style="border-radius:8px;padding:6px 18px">Save</button>
      </div>
      <div class="ref-overlay-body">
        <div class="ref-outline-field"><label>GST Number</label><input id="bzGstin" value="${l(n.gstin||"")}" placeholder="27AABCU9603R1ZM"></div>
        <div class="ref-outline-field"><label>Firm Name</label><input id="bzName" value="${l(n.name||"")}" required></div>
        <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${l(n.phone||"")}"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${l(n.address||"")}" placeholder="Street, Building"></div>
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${l(s.city||"")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${Ct.map(b=>`<option ${b===(n.state||"Andhra Pradesh")?"selected":""}>${l(b)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${l(s.pincode||"")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${l(n.pan||"")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${l(n.email||"")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${o?`<img src="${l(o)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${d.map((b,i)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${l(b.label)}:</strong> ${l(b.value)}</span><button type="button" data-re="${i}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>r.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await ue();if(!b)return;a=(await x("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,_("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const i=window.prompt(`Value for ${b}`)||"";d.push({label:b,value:i}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),i=document.getElementById("bzCity").value.trim(),p=document.getElementById("bzPin").value.trim();let v=b;i&&!b.toLowerCase().includes(i.toLowerCase())&&(v=[v,i].filter(Boolean).join(", ")),p&&!v.includes(p)&&(v=[v,p].filter(Boolean).join(" - ")),await x("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:v,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:a})}),await e.reloadBoot(),r.remove(),_("Business details saved"),t&&t()}}document.body.appendChild(r),c()}function oe(e,t){let n="",s=!1,a="all",d=[];try{d=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{d=[]}const r=document.createElement("div");r.className="ref-overlay-page";function c(){var b;const m=((b=e.boot)==null?void 0:b.customers)||[],o=m.filter(i=>{if(s&&!d.includes(i.id)||a==="gst"&&!i.gstin||a==="unreg"&&i.gstin)return!1;if(n.trim()){const p=n.toLowerCase();return((i.name||"")+" "+(i.gstin||"")+" "+(i.phone||"")).toLowerCase().includes(p)}return!0});r.innerHTML=`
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
          <input id="plSearchInp" value="${l(n)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${s?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${a==="gst"?"GST Only":a==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${o.length?o.map(i=>{const p=d.includes(i.id),v=[i.billing_address,i.city,i.state,i.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${i.id}">
            <div class="ref-party-card-head">
              <span>${l(i.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${i.id}" style="font-size:16px">${p?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?l(v):"<span>⭐ No address available</span>"}
              ${i.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${l(i.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>r.remove(),document.getElementById("plSearchInp").oninput=i=>{n=i.target.value,c()},document.getElementById("plFavBtn").onclick=()=>{s=!s,c()},document.getElementById("plViewBtn").onclick=()=>{a=a==="all"?"gst":a==="gst"?"unreg":"all",c()},document.getElementById("plImportBtn").onclick=()=>de(e,()=>c()),document.getElementById("plNewBtn").onclick=()=>de(e,i=>{var v;const p=(((v=e.boot)==null?void 0:v.customers)||[]).find(g=>String(g.id)===String(i));p?(r.remove(),t(p)):c()}),r.querySelectorAll(".pl-star-btn").forEach(i=>{i.onclick=p=>{p.stopPropagation();const v=Number(i.dataset.cid);d=d.includes(v)?d.filter(g=>g!==v):[...d,v],localStorage.setItem("nb_fav_parties",JSON.stringify(d)),c()}}),r.querySelectorAll(".ref-party-card").forEach(i=>{i.onclick=()=>{const p=m.find(v=>String(v.id)===i.dataset.cid);r.remove(),p&&t&&t(p)}})}document.body.appendChild(r),c()}function ya(e,t){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var m,o,b;const s=document.getElementById("rabName").value.trim();if(!s)return _("Enter Buyer Name");const a=document.getElementById("rabEmail").value.trim(),d=document.getElementById("rabPhone").value.trim(),r=await x("/api/customers",{method:"POST",body:JSON.stringify({name:s,email:a,phone:d,state:((o=(m=e.boot)==null?void 0:m.business)==null?void 0:o.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),_("Buyer added");const c=(((b=e.boot)==null?void 0:b.customers)||[]).find(i=>String(i.id)===String(r.id))||{id:r.id,name:s,email:a,phone:d};t&&t(c)}}function fa(e,t={}){T({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>I(),document.getElementById("waOpenShareNowBtn").onclick=()=>{I();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",s=e.invoice_type==="Retail"?"retail_invoice":"invoice",a=tt(e,t,n);ot({html:a,filename:Et(s,e.number,e.customer_name||t.name),title:`${n} ${e.number}`,text:Pt(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function le(e,t,n,s={}){const a=s.defaultGstZero?0:null;let d="",r=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const m=t.map(i=>({...i})),o=document.createElement("div");o.className="ref-overlay-page";function b(){var g;const i=((g=e.boot)==null?void 0:g.products)||[],p=i.filter(u=>r&&!c.includes(u.id)?!1:d.trim()?((u.name||"")+" "+(u.hsn_sac||"")).toLowerCase().includes(d.toLowerCase()):!0),v=m.reduce((u,$)=>u+Number($.quantity||0)*Number($.rate||0)*(1+Number($.gst_rate||0)/100),0);o.innerHTML=`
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
          <input id="prlSearchInp" value="${l(d)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${r?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${p.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${p.length?p.map(u=>{const $=m.find(w=>String(w.product_id)===String(u.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${l(u.name)}</div>
                <div class="text-xs muted">Rate: ${k(u.sale_price||0)} · GST ${Number(u.gst_rate??18)}% · Stock ${Number(u.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${$?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${u.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${$.quantity}</strong>
                    <button type="button" class="prl-inc fw-700" data-pid="${u.id}" style="padding:2px 6px">+</button>
                  </div>
                `:`<button type="button" class="ref-add-btn prl-add-btn" data-pid="${u.id}">ADD</button>`}
                <button type="button" class="prl-more-btn" data-pid="${u.id}" style="font-size:18px;padding:4px;color:#475569">⋮</button>
              </div>
            </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No products found. Tap + Create New above.</div>'}
        </div>
      </div>
      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="prlDoneBtn" style="width:100%;font-size:15px;border-radius:10px">
          Done (${m.length} ${m.length===1?"Item":"Items"} · ${k(v)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>o.remove(),document.getElementById("prlDoneBtn").onclick=()=>{o.remove(),n(m)},document.getElementById("prlSearchInp").oninput=u=>{d=u.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{r=!r,b()},document.getElementById("prlImportBtn").onclick=()=>Qt(e,()=>b()),document.getElementById("prlNewBtn").onclick=()=>Qt(e,u=>{m.push({product_id:u.id,name:u.name,hsn_sac:u.hsn_sac||"",quantity:1,unit:u.primary_unit||"PCS",rate:Number(u.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(u.gst_rate??18)}),b()}),o.querySelectorAll(".prl-add-btn").forEach(u=>{u.onclick=()=>{const $=i.find(w=>String(w.id)===u.dataset.pid);$&&(m.push({product_id:$.id,name:$.name,hsn_sac:$.hsn_sac||"",quantity:1,unit:$.primary_unit||"PCS",rate:Number($.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number($.gst_rate??18)}),b())}}),o.querySelectorAll(".prl-inc").forEach(u=>{u.onclick=()=>{const $=m.find(w=>String(w.product_id)===u.dataset.pid);$&&($.quantity=Number($.quantity||0)+1,b())}}),o.querySelectorAll(".prl-dec").forEach(u=>{u.onclick=()=>{const $=m.findIndex(w=>String(w.product_id)===u.dataset.pid);$!==-1&&(m[$].quantity>1?m[$].quantity-=1:m.splice($,1),b())}}),o.querySelectorAll(".prl-more-btn").forEach(u=>{u.onclick=()=>{const $=Number(u.dataset.pid);c=c.includes($)?c.filter(w=>w!==$):[...c,$],localStorage.setItem("nb_fav_products",JSON.stringify(c)),_(c.includes($)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(o),b()}function de(e,t){T({title:"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>Customer / Business Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Ct.map(n=>{var s,a;return`<option ${n===(((a=(s=e.boot)==null?void 0:s.business)==null?void 0:a.state)||"Andhra Pradesh")?"selected":""}>${l(n)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="billing_address" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Customer</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qcForm");n.onsubmit=async s=>{s.preventDefault();const a=await x("/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(n).entries()))});await e.reloadBoot(),I(),_("Customer added"),t&&t(a.id)}}})}function Qt(e,t){T({title:"Add New Product / Service",html:`
      <form id="qpForm">
        <div class="field"><label>Item Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Sale Price (₹)</label><input class="input" name="sale_price" type="number" step="0.01" required></div>
          <div class="field"><label>Purchase Price (₹)</label><input class="input" name="purchase_price" type="number" step="0.01" value="0"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${qt.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${Vt.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Product</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm");n.onsubmit=async s=>{s.preventDefault();const a=Object.fromEntries(new FormData(n).entries()),d=await x("/api/products",{method:"POST",body:JSON.stringify(a)});await e.reloadBoot(),I(),_("Product added"),t&&t({id:d.id,...a})}}})}function ga(e=[]){const t=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((t.length?Math.max(...t):0)+1)}async function ha(e,t,n={}){var v,g;const s=((v=t.boot)==null?void 0:v.business)||{},a=n.editId||null;let d=null;if(a)try{d=await x(`/api/quotations/${a}`)}catch(u){_(u.message||"Could not load quotation")}let r=!0,c=!1;const o={prefix:"",number:(d==null?void 0:d.number)||ga(((g=t.boot)==null?void 0:g.quotations)||[]),quotation_date:(d==null?void 0:d.quotation_date)||U(),valid_until:(d==null?void 0:d.valid_until)||"",status:(d==null?void 0:d.status)||"Pending",customer_id:(d==null?void 0:d.customer_id)||"",place_of_supply:(d==null?void 0:d.customer_state)||s.state||"",notes:(d==null?void 0:d.notes)||"",terms_conditions:(d==null?void 0:d.terms_conditions)||s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(s.bank_name||s.upi_id),additional_fields:[],items:((d==null?void 0:d.items)||[]).map(u=>({product_id:u.product_id,name:u.product_name||u.name||"Item",hsn_sac:u.hsn_sac||"",quantity:Number(u.quantity||1),unit:u.unit||"PCS",rate:Number(u.rate||0),discount_rate:Number(u.discount_rate||0),gst_rate:Number(u.gst_rate??18)}))};function b(){var f,h;const u=(((f=t.boot)==null?void 0:f.customers)||[]).find(P=>String(P.id)===String(o.customer_id)),$=((h=t.boot)==null?void 0:h.business)||s,w=o.place_of_supply&&$.state&&o.place_of_supply!==$.state;let q=0,N=0;const y=o.items.map(P=>{const A=Number(P.quantity||0),F=Number(P.rate||0),L=Number(P.discount_rate||0),M=Math.max(0,A*F*(1-L/100)),E=M*(Number(P.gst_rate||0)/100);return q+=M,N+=E,{...P,taxable:q,gst:E,total:M+E,isInter:w}}),S=q+N;return{taxable:q,gstTotal:N,grand:S,computedItems:y,cust:u}}function i(){const{cust:u,taxable:$,gstTotal:w,grand:q}=b();return{number:o.number||"1",quotation_date:o.quotation_date,valid_until:o.valid_until,status:o.status,customer_name:(u==null?void 0:u.name)||"Sample Buyer",billing_address:(u==null?void 0:u.billing_address)||"",customer_gstin:(u==null?void 0:u.gstin)||"",customer_phone:(u==null?void 0:u.phone)||"",customer_state:o.place_of_supply||(u==null?void 0:u.state)||"",taxable_total:$,cgst_total:w/2,sgst_total:w/2,igst_total:0,grand_total:q,notes:o.notes,terms_conditions:o.terms_conditions,include_signature:o.include_signature?1:0,items:o.items.map(N=>({product_name:N.name,hsn_sac:N.hsn_sac,quantity:N.quantity,unit:N.unit,rate:N.rate,discount_rate:N.discount_rate,gst_rate:N.gst_rate,total:Number(N.quantity||0)*Number(N.rate||0)*(1-Number(N.discount_rate||0)/100)*(1+Number(N.gst_rate||0)/100)}))}}function p(){var N;const u=((N=t.boot)==null?void 0:N.business)||s,{grand:$,cust:w}=b();e.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${l((o.prefix||"")+(o.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${O(o.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${l(u.name||"Nest Books Business")}</div>
              ${u.gstin?`<div class="text-xs muted">GSTIN: ${l(u.gstin)} · ${l(u.state||"")}</div>`:""}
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
            ${w?'<button type="button" class="section-link" id="qClearBuyerBtn">Clear</button>':""}
          </div>
          ${w?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${l(w.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${w.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${l(w.gstin)}</div>`:""}
              ${w.billing_address?`<div class="text-xs muted" style="margin-top:2px">${l(w.billing_address)}</div>`:""}
              ${w.phone?`<div class="text-xs muted" style="margin-top:2px">${l(w.phone)}</div>`:""}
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
          ${o.items.map((y,S)=>{const f=Number(y.quantity||0)*Number(y.rate||0)*(1-Number(y.discount_rate||0)/100)*(1+Number(y.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${S}" style="font-size:14px;color:#111827;cursor:pointer">${l(y.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${k(f)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${y.quantity} ${l(y.unit)} × ${k(y.rate)} · GST ${y.gst_rate}%${y.discount_rate?` · Disc ${y.discount_rate}%`:""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${S}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${S}" style="color:#dc2626">Remove</button>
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
              ${o.additional_fields.map((y,S)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(y.label)}:</strong> ${l(y.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${S}" style="color:#dc2626;font-weight:700">✕</button>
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
                ${o.notes?`<div class="text-xs muted" style="margin-top:3px">${l(o.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${o.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${o.show_bank_details&&(u.bank_name||u.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${l(u.bank_name||"")}${u.upi_id?` · UPI: ${l(u.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${o.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${l(o.terms_conditions)}</textarea>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">✍</span><span style="font-size:15px">Signature and Stamp</span></div>
                <div class="text-xs muted" style="margin-top:2px">${o.include_signature?u.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
              </div>
              <button type="button" class="btn-pill-indigo" id="qSignBtn">${o.include_signature?"Change":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">👤</span><span style="font-size:15px">Contact Person</span></div>
                ${o.contact_person?`<div class="text-xs muted" style="margin-top:3px">${l(o.contact_person)}${o.contact_phone?` (${l(o.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${o.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${k($)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${a?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>xa(t,i(),()=>p()),document.getElementById("qMetaRowBtn").onclick=()=>T({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${o.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${o.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${o.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${o.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${l(o.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${l(o.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${l(o.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=y=>{y.preventDefault(),o.prefix=document.getElementById("qmPrefix").value,o.number=document.getElementById("qmNum").value.trim()||o.number,o.quotation_date=document.getElementById("qmDate").value||o.quotation_date,o.valid_until=document.getElementById("qmValid").value||"",I(),p()}}}),document.getElementById("qBizRowBtn").onclick=()=>It(t,()=>p()),document.getElementById("qSelectBuyerBtn").onclick=()=>oe(t,y=>{o.customer_id=y.id,o.place_of_supply=y.state||o.place_of_supply,p()});const q=document.getElementById("qClearBuyerBtn");q&&(q.onclick=()=>{o.customer_id="",p()}),document.getElementById("qAddItemBtn").onclick=()=>le(t,o.items,y=>{o.items=y,p()}),e.querySelectorAll(".q-rem-item").forEach(y=>{y.onclick=()=>{o.items.splice(Number(y.dataset.idx),1),p()}}),e.querySelectorAll(".q-edit-item").forEach(y=>{y.onclick=()=>{const S=Number(y.dataset.idx),f=o.items[S];T({title:`Edit ${f.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${f.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${f.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${f.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${qt.map(h=>`<option value="${h}" ${Number(f.gst_rate)===h?"selected":""}>${h}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=h=>{h.preventDefault(),f.quantity=Number(document.getElementById("qiQty").value||1),f.rate=Number(document.getElementById("qiRate").value||0),f.discount_rate=Number(document.getElementById("qiDisc").value||0),f.gst_rate=Number(document.getElementById("qiGst").value||0),I(),p()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{r=!r,p()},r&&(document.getElementById("qAddFieldBtn").onclick=()=>T({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=y=>{y.preventDefault(),o.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),I(),p()}}}),e.querySelectorAll(".q-del-af").forEach(y=>{y.onclick=()=>{o.additional_fields.splice(Number(y.dataset.idx),1),p()}}),document.getElementById("qEditNotesBtn").onclick=()=>T({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${l(o.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=y=>{y.preventDefault(),o.notes=document.getElementById("qNoteText").value.trim(),I(),p()}}}),document.getElementById("qBankBtn").onclick=()=>T({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${l(u.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${l(u.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${l(u.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${l(u.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async y=>{y.preventDefault(),await x("/api/business",{method:"PUT",body:JSON.stringify({...u,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),o.show_bank_details=!0,await t.reloadBoot(),I(),_("Bank details saved"),p()}}}),document.getElementById("qTermsInp").oninput=y=>{o.terms_conditions=y.target.value},document.getElementById("qSignBtn").onclick=()=>T({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${o.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=y=>{o.include_signature=y.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const y=await ue();if(!y)return;const S=await x("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:y.dataBase64,folder:"signatures",filename:y.filename})});await x("/api/business",{method:"PUT",body:JSON.stringify({...u,signature_url:S.url})}),await t.reloadBoot(),_("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{I(),p()}}}),document.getElementById("qContactBtn").onclick=()=>T({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${l(o.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${l(o.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=y=>{y.preventDefault(),o.contact_person=document.getElementById("qCpName").value.trim(),o.contact_phone=document.getElementById("qCpPhone").value.trim(),I(),p()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!o.customer_id)return _("Select a Buyer first");if(!o.items.length)return _("Add at least one item");c=!0;const y=document.getElementById("saveQuotationBtn");y&&(y.disabled=!0,y.textContent="Saving...");try{const S=[o.notes,o.contact_person?`Contact: ${o.contact_person}${o.contact_phone?` (${o.contact_phone})`:""}`:"",...o.additional_fields.map(A=>`${A.label}: ${A.value}`)].filter(Boolean).join(" | ");let f=o.number.trim();f&&o.prefix&&!f.startsWith(o.prefix)&&(f=`${o.prefix}${f}`);const h={customer_id:Number(o.customer_id),number:f||void 0,quotation_date:o.quotation_date,valid_until:o.valid_until||wt(o.quotation_date,15),place_of_supply:o.place_of_supply,status:o.status||"Pending",notes:S,terms_conditions:o.terms_conditions,items:o.items.map(A=>({product_id:Number(A.product_id),quantity:Number(A.quantity||1),unit:A.unit||"PCS",rate:Number(A.rate||0),discount_rate:Number(A.discount_rate||0),gst_rate:Number(A.gst_rate??18)}))};let P=a;a?(await x(`/api/quotations/${a}`,{method:"PUT",body:JSON.stringify(h)}),_("Quotation updated")):(P=(await x("/api/quotations",{method:"POST",body:JSON.stringify(h)})).id,_("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await la(P,t,{onDone:()=>t.navigate("quotations")})}catch(S){_(S.message||"Could not save quotation")}finally{c=!1,y&&(y.disabled=!1,y.textContent=a?"Update Quotation":"Save Quotation")}}}p()}function xa(e,t,n){var c;const s=((c=e.boot)==null?void 0:c.business)||{};let a=localStorage.getItem("nb_quotation_template")||"Classic";const d=document.createElement("div");d.className="ref-overlay-page";function r(){const m=tt(t,s,"Quotation",a);d.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="qsBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Quotation Settings</h2>
        </div>
        <button type="button" id="qsHelpBtn" style="font-size:20px;color:#111827">📞</button>
      </div>
      <div class="ref-overlay-body" style="background:#f4f5f7;padding:68px 12px 18px">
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
      </div>`;const o=d.querySelector("#qsPreviewScaler"),b=d.querySelector("#qsPreviewFrame");if(b&&o){const i=o.clientWidth||window.innerWidth-40,p=Math.min(.48,i/794);b.style.transform=`scale(${p})`,o.style.height=`${Math.round(920*p)}px`,b.srcdoc=m}d.querySelector("#qsBackBtn").onclick=()=>{d.remove(),n&&n()},d.querySelector("#qsHelpBtn").onclick=()=>{d.remove(),e.navigate("help-center")},d.querySelector("#qsGetItBtn").onclick=()=>It(e,()=>r()),d.querySelector("#qsCustomiseBtn").onclick=()=>It(e,()=>r()),d.querySelectorAll(".qs-tpl-card").forEach(i=>{i.onclick=()=>{a=i.dataset.tpl,localStorage.setItem("nb_quotation_template",a),_(`${a} Quotation template selected`),r()}})}document.body.appendChild(d),r()}const wa=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function $a(e,t){let n="",s="All",a="all";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div><button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const c=await x("/api/purchases");r(c)}function r(c){const m=c.filter(i=>!(s!=="All"&&String(i.status)!==s||!Nt(i.purchase_date,a)||n&&!String((i.number||"")+(i.supplier_name||"")+(i.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase()))),o=m.reduce((i,p)=>i+Number(p.grand_total||0),0),b=m.reduce((i,p)=>i+Number(p.paid_amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases (${m.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Purchases</span><span>Balance Payable</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${k(o)}</strong>
            <strong style="font-size:15px;color:#f87171">${k(Math.max(0,o-b))}</strong>
          </div>
        </section>
        <input class="input" id="purSearchInp" value="${l(n)}" placeholder="Search bill no. or supplier...">
        <div class="filter-chips">
          ${wa.map(i=>`<button type="button" class="filter-chip ${a===i.id?"active":""}" data-pudr="${i.id}">${i.label}</button>`).join("")}
        </div>
        <div class="filter-chips">
          ${["All","Unpaid","Partial","Paid"].map(i=>`<button type="button" class="filter-chip ${s===i?"active":""}" data-pust="${i}">${i}</button>`).join("")}
        </div>
        ${m.length?m.map(i=>`
          <div class="doc-card pur-row-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.supplier_name)}</div><div class="text-xs muted">${l(i.number)}${i.supplier_invoice_number?` · Ref ${l(i.supplier_invoice_number)}`:""} · ${O(i.purchase_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(i.grand_total)}</div><span class="${bt(i.status)}">${l(i.status)}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${k(i.paid_amount||0)}</span>
              <span>Due: ${k(Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=i=>{n=i.target.value,r(c)},document.querySelectorAll("[data-pudr]").forEach(i=>{i.onclick=()=>{a=i.dataset.pudr,r(c)}}),document.querySelectorAll("[data-pust]").forEach(i=>{i.onclick=()=>{s=i.dataset.pust,r(c)}}),document.getElementById("purAddBtn").onclick=()=>_a(d,t),document.querySelectorAll(".pur-row-card").forEach(i=>{i.onclick=()=>{const p=m.find(v=>String(v.id)===i.dataset.id);p&&Ba(p,d,t)}})}d()}function Ba(e,t,n){const s=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));T({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${l(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${O(e.purchase_date)} · Vendor Ref: ${l(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${k(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${k(s)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${s<=0?"disabled":""}>${s<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{I(),ut("supplier",{party_id:e.supplier_id,document_id:e.id,amount:s||e.grand_total},t,n)},document.getElementById("purDetPrint").onclick=()=>{var d;const a={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};vt(tt(a,(d=n.boot)==null?void 0:d.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await St({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await x(`/api/purchases/${e.id}`,{method:"DELETE"}),I(),_("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}function _a(e,t){var c,m,o;const n=((c=t.boot)==null?void 0:c.suppliers)||[],s=((m=t.boot)==null?void 0:m.products)||[],a={supplier_id:((o=n[0])==null?void 0:o.id)||"",purchase_date:U(),supplier_invoice_number:"",notes:"",pay_now:"",payment_mode:"Bank Transfer",items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,unit:s[0].primary_unit||"PCS",rate:Number(s[0].purchase_price||s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function d(){return a.items.reduce((b,i)=>b+Number(i.quantity||0)*Number(i.rate||0)*(1+Number(i.gst_rate||0)/100),0)}function r(){T({title:"Record Purchase Invoice",html:!n.length||!s.length?`
        <p class="text-sm muted">Add a Vendor and Product in Masters first before recording a Purchase bill.</p>
      `:`
        <form id="purForm">
          <div class="flex-between" style="margin-bottom:4px">
            <label class="text-xs fw-700 muted">Supplier / Vendor</label>
            <button type="button" class="section-link" id="purPickSupBtn">Search</button>
          </div>
          <div class="field"><select class="select" id="purSupSel">${n.map(b=>`<option value="${b.id}" ${String(b.id)===String(a.supplier_id)?"selected":""}>${l(b.name)}</option>`).join("")}</select></div>
          <div class="row-2">
            <div class="field"><label>Purchase Date</label><input class="input" type="date" id="purDateInp" value="${a.purchase_date}" required></div>
            <div class="field"><label>Vendor Inv No.</label><input class="input" id="purRefInp" value="${l(a.supplier_invoice_number)}" placeholder="Supplier bill ref"></div>
          </div>

          <div class="flex-between" style="margin:6px 0">
            <strong class="text-sm">Purchase Items (${a.items.length})</strong>
            <button type="button" class="section-link" id="purAddItemBtn">+ Add Item</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((b,i)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <button type="button" class="text-xs fw-700 pur-pick-item" data-idx="${i}">${l(b.product_name)} ▾</button>
                  <button type="button" class="text-xs fw-700 pur-rem-item" data-idx="${i}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input pur-qty" data-idx="${i}" type="number" step="0.001" min="0.001" value="${b.quantity}"></div>
                  <div class="field" style="margin:0"><label>Unit</label><select class="select pur-unit" data-idx="${i}">${Vt.map(p=>`<option ${p===b.unit?"selected":""}>${p}</option>`).join("")}</select></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Buy Rate (₹)</label><input class="input pur-rate" data-idx="${i}" type="number" step="0.01" min="0" value="${b.rate}"></div>
                  <div class="field" style="margin:0"><label>GST %</label><select class="select pur-gst" data-idx="${i}">${qt.map(p=>`<option value="${p}" ${Number(b.gst_rate)===p?"selected":""}>${p}%</option>`).join("")}</select></div>
                </div>
              </div>`).join("")}
          </div>

          <div class="row-2">
            <div class="field"><label>Pay Now (₹ Optional)</label><input class="input" type="number" step="0.01" min="0" id="purPayNow" value="${l(a.pay_now)}" placeholder="0.00"></div>
            <div class="field"><label>Payment Mode</label><select class="select" id="purPayMode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          </div>
          <div class="field"><label>Notes</label><input class="input" id="purNotesInp" value="${l(a.notes)}"></div>
          <div class="flex-between" style="margin-bottom:10px;padding:8px 12px;background:#171022;color:#fff;border-radius:10px">
            <span class="text-sm">Total Bill</span>
            <strong id="purTotalSpan" style="color:#f5c518">${k(d())}</strong>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Bill</button>
        </form>`,onOpen:()=>{const b=document.getElementById("purForm");if(!b)return;document.getElementById("purPickSupBtn").onclick=()=>xt({title:"Pick Supplier",items:n,labelFn:p=>p.name,subFn:p=>p.phone||p.state||"",onSelect:p=>{a.supplier_id=p.id,r()}}),document.getElementById("purSupSel").onchange=p=>{a.supplier_id=p.target.value},document.getElementById("purDateInp").onchange=p=>{a.purchase_date=p.target.value},document.getElementById("purRefInp").oninput=p=>{a.supplier_invoice_number=p.target.value},document.getElementById("purPayNow").oninput=p=>{a.pay_now=p.target.value},document.getElementById("purPayMode").onchange=p=>{a.payment_mode=p.target.value},document.getElementById("purNotesInp").oninput=p=>{a.notes=p.target.value},document.getElementById("purAddItemBtn").onclick=()=>xt({title:"Add Purchase Product",items:s,labelFn:p=>p.name,subFn:p=>`Buy: ${k(p.purchase_price||p.sale_price||0)} · Stock ${Number(p.current_stock??0)}`,onSelect:p=>{a.items.push({product_id:p.id,product_name:p.name,quantity:1,unit:p.primary_unit||"PCS",rate:Number(p.purchase_price||p.sale_price||100),gst_rate:Number(p.gst_rate??18)}),r()}}),document.querySelectorAll(".pur-pick-item").forEach(p=>{p.onclick=()=>{const v=Number(p.dataset.idx);xt({title:"Select Product",items:s,labelFn:g=>g.name,subFn:g=>`Buy: ${k(g.purchase_price||g.sale_price||0)}`,onSelect:g=>{a.items[v]={...a.items[v],product_id:g.id,product_name:g.name,unit:g.primary_unit||"PCS",rate:Number(g.purchase_price||g.sale_price||100),gst_rate:Number(g.gst_rate??18)},r()}})}}),document.querySelectorAll(".pur-rem-item").forEach(p=>{p.onclick=()=>{a.items.length>1&&(a.items.splice(Number(p.dataset.idx),1),r())}});const i=()=>{const p=document.getElementById("purTotalSpan");p&&(p.textContent=k(d()))};document.querySelectorAll(".pur-qty").forEach(p=>{p.oninput=()=>{a.items[Number(p.dataset.idx)].quantity=Number(p.value||0),i()}}),document.querySelectorAll(".pur-unit").forEach(p=>{p.onchange=()=>{a.items[Number(p.dataset.idx)].unit=p.value}}),document.querySelectorAll(".pur-rate").forEach(p=>{p.oninput=()=>{a.items[Number(p.dataset.idx)].rate=Number(p.value||0),i()}}),document.querySelectorAll(".pur-gst").forEach(p=>{p.onchange=()=>{a.items[Number(p.dataset.idx)].gst_rate=Number(p.value||0),i()}}),b.onsubmit=async p=>{p.preventDefault();const v=await x("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),supplier_invoice_number:a.supplier_invoice_number||void 0,purchase_date:a.purchase_date,notes:a.notes,items:a.items.map(u=>({product_id:Number(u.product_id),quantity:Number(u.quantity),unit:u.unit,rate:Number(u.rate),gst_rate:Number(u.gst_rate)}))})}),g=Number(a.pay_now||0);g>0&&(v!=null&&v.id)&&await x("/api/payments",{method:"POST",body:JSON.stringify({party_type:"supplier",party_id:Number(a.supplier_id),document_id:v.id,amount:g,payment_date:a.purchase_date,payment_mode:a.payment_mode,notes:`Paid with bill ${v.number||""}`})}),I(),_("Purchase saved & stock increased"),await t.reloadBoot(),e()}}})}r()}async function ka(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const s=await x("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.supplier_name)}</div><div class="text-xs muted">${l(a.number)} · ${O(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(a.grand_total)}</div><span class="${bt(a.status)}">${l(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${a.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>Sa(n,t),e.querySelectorAll(".po-conv").forEach(a=>{a.onclick=async()=>{await x(`/api/purchase-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),_("Converted to Purchase & stock increased"),await t.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(a=>{a.onclick=async()=>{await x(`/api/purchase-orders/${a.dataset.id}`,{method:"DELETE"}),_("Moved to trash"),n()}})}n()}function Sa(e,t){var r,c,m;const n=((r=t.boot)==null?void 0:r.suppliers)||[],s=((c=t.boot)==null?void 0:c.products)||[],a={supplier_id:((m=n[0])==null?void 0:m.id)||"",order_date:U(),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].purchase_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function d(){T({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(a.supplier_id)?"selected":""}>${l(o.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${a.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((o,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${l(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=o=>{a.supplier_id=o.target.value},document.getElementById("poDateInp").onchange=o=>{a.order_date=o.target.value},document.getElementById("poAddItemBtn").onclick=()=>xt({title:"Add PO Product",items:s,labelFn:o=>o.name,subFn:o=>`Buy: ${k(o.purchase_price||0)}`,onSelect:o=>{a.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.purchase_price||0),gst_rate:Number(o.gst_rate??18)}),d()}}),document.querySelectorAll(".po-rem").forEach(o=>{o.onclick=()=>{a.items.length>1&&(a.items.splice(Number(o.dataset.idx),1),d())}}),document.querySelectorAll(".po-qty").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".po-rate").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("poForm").onsubmit=async o=>{o.preventDefault(),await x("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),order_date:a.order_date,items:a.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),I(),_("Purchase Order saved"),e()}}})}d()}async function Ia(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${Q(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const s=await x("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.supplier_name||"-")}</div><div class="text-xs muted">${l(a.voucher_number)} · ${O(a.refund_date)} · ${l(a.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(a.amount)}</div><span class="${bt(a.status)}">${l(a.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(a.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${a.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(a=>{a.onclick=async()=>{await x(`/api/vendor-refund-vouchers/${a.dataset.id}`,{method:"DELETE"}),_("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var d;const a=((d=t.boot)==null?void 0:d.suppliers)||[];T({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${a.map(r=>`<option value="${r.id}">${l(r.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${U()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async r=>{r.preventDefault();const c=Object.fromEntries(new FormData(r.target).entries()),m=a.find(o=>String(o.id)===String(c.supplier_id));await x("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(m==null?void 0:m.name)||""})}),I(),_("Vendor refund saved"),n()}}})}}n()}async function Ea(e,t){let n="All",s=[];async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[r,c]=await Promise.all([x("/api/expenses"),x("/api/expense-categories").catch(()=>[])]);s=(c||[]).map(m=>m.name),s.length||(s=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),d(r)}function d(r){const c=r.filter(o=>n==="All"||o.category===n),m=c.reduce((o,b)=>o+Number(b.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${k(m)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...s].map(o=>`<button type="button" class="filter-chip ${n===o?"active":""}" data-ecat="${l(o)}">${l(o)}</button>`).join("")}
        </div>
        ${c.length?c.map(o=>`
          <div class="doc-card exp-row-card" data-id="${o.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(o.name||o.category)}</div><div class="text-xs muted">${l(o.category)} · ${O(o.expense_date)} ${o.vendor?`· ${l(o.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${k(o.amount)}</div><span class="${bt(o.status||"Paid")}">${l(o.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(o.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${o.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Pe(null,s,a),document.querySelectorAll("[data-ecat]").forEach(o=>{o.onclick=()=>{n=o.dataset.ecat,d(r)}}),e.querySelectorAll(".exp-row-card").forEach(o=>{o.onclick=b=>{if(b.target.closest(".exp-del-btn"))return;const i=c.find(p=>String(p.id)===o.dataset.id);i&&Pe(i,s,a)}}),e.querySelectorAll(".exp-del-btn").forEach(o=>{o.onclick=async()=>{await x(`/api/expenses/${o.dataset.id}`,{method:"DELETE"}),_("Moved to Restore Deleted Docs"),a()}})}a()}function Pe(e,t,n){const s=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];T({title:e?"Edit Business Expense":"Add Business Expense",html:`
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${l((e==null?void 0:e.name)||"")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${s.map(a=>`<option ${(e==null?void 0:e.category)===a?"selected":""}>${l(a)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${e?Number(e.amount||0):""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${l((e==null?void 0:e.expense_date)||U())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI","Bank Transfer","Cash","Card"].map(a=>`<option ${(e==null?void 0:e.payment_mode)===a?"selected":""}>${a}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${l((e==null?void 0:e.vendor)||"")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${e?"Update Expense":"Save Expense"}</button>
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async a=>{a.preventDefault();const d=JSON.stringify(Object.fromEntries(new FormData(a.target).entries()));e?await x(`/api/expenses/${e.id}`,{method:"PUT",body:d}):await x("/api/expenses",{method:"POST",body:d}),I(),_(e?"Expense updated":"Expense saved & synced"),n()}}})}async function Pa(e,t){let n="",s="items";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const[r,c]=await Promise.all([x("/api/products").catch(()=>{var m;return((m=t.boot)==null?void 0:m.products)||[]}),x("/api/inventory").catch(()=>[])]);d(Array.isArray(r)?r:[],Array.isArray(c)?c:[])}function d(r,c){const m=r.filter(p=>Number(p.current_stock||0)<=Number(p.minimum_stock||0)).length,o=r.reduce((p,v)=>p+Math.max(0,Number(v.current_stock||0))*Number(v.purchase_price||v.sale_price||0),0),b=r.filter(p=>!(s==="low"&&Number(p.current_stock||0)>Number(p.minimum_stock||0)||n&&!String((p.name||"")+(p.sku||"")+(p.hsn_sac||"")).toLowerCase().includes(n.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${r.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Stock Value</span><span>Low Stock Alerts</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${k(o)}</strong>
            <strong style="font-size:15px;color:${m?"#f87171":"#4ade80"}">${m} items</strong>
          </div>
        </section>

        <div class="filter-chips">
          <button type="button" class="filter-chip ${s==="items"?"active":""}" data-itab="items">All Items (${r.length})</button>
          <button type="button" class="filter-chip ${s==="low"?"active":""}" data-itab="low">Low Stock (${m})</button>
          <button type="button" class="filter-chip ${s==="moves"?"active":""}" data-itab="moves">Movements (${c.length})</button>
        </div>

        ${s!=="moves"?`
          <input class="input" id="invtSearch" value="${l(n)}" placeholder="Search item, SKU or HSN...">
          ${b.length?b.map(p=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(p.name)}</div><div class="text-xs muted">HSN: ${l(p.hsn_sac||"-")} · GST ${Number(p.gst_rate||0)}% · Sale ${k(p.sale_price||0)}</div></div>
                <div style="text-align:right">
                  <div class="fw-700" style="color:${Number(p.current_stock||0)<=Number(p.minimum_stock||0)?"#dc2626":"#16a34a"}">${Number(p.current_stock||0)} ${l(p.primary_unit||"PCS")}</div>
                  <button type="button" class="text-xs fw-700 adj-stock-btn" style="color:#2563eb" data-id="${p.id}" data-name="${l(p.name)}">Adjust Stock</button>
                </div>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No items match filter.</div>'}
        `:`
          ${c.length?c.slice(0,40).map(p=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(p.product_name||"Item")}</div><div class="text-xs muted">${l(p.transaction_type||"Adjustment")} · ${O(p.transaction_date)} ${p.reference_number?`· ${l(p.reference_number)}`:""}</div></div>
                <strong style="color:${Number(p.quantity_change)>=0?"#16a34a":"#dc2626"}">${Number(p.quantity_change)>=0?"+":""}${Number(p.quantity_change||0)}</strong>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No stock movements recorded yet.</div>'}
        `}
      </div>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-itab]").forEach(p=>{p.onclick=()=>{s=p.dataset.itab,d(r,c)}});const i=document.getElementById("invtSearch");i&&(i.oninput=p=>{n=p.target.value,d(r,c)}),document.getElementById("invtAddProdBtn").onclick=()=>Qt(t,a),e.querySelectorAll(".adj-stock-btn").forEach(p=>{p.onclick=()=>{T({title:`Adjust Stock — ${p.dataset.name}`,html:`<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
          </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async v=>{v.preventDefault();const g=Object.fromEntries(new FormData(v.target).entries());await x("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(p.dataset.id),quantity_change:Number(g.qty),notes:g.reason})}),I(),_("Stock updated"),await t.reloadBoot(),a()}}})}})}a()}async function Na(e,t){var r;let n="customer";const s=()=>{var c,m;return n==="customer"?((c=t.boot)==null?void 0:c.customers)||[]:((m=t.boot)==null?void 0:m.suppliers)||[]};let a=((r=s()[0])==null?void 0:r.id)||"";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back();const c=a?await x(`/api/ledger?party_type=${n}&party_id=${a}`).catch(()=>({entries:[]})):{entries:[]},m=c.entries||c.rows||(Array.isArray(c)?c:[]),o=s(),b=o.find(u=>String(u.id)===String(a)),i=m.reduce((u,$)=>u+Number($.debit_amount??$.debit??0),0),p=m.reduce((u,$)=>u+Number($.credit_amount??$.credit??0),0),v=c.closing_balance??(m.length?m[m.length-1].balance:0);e.innerHTML=`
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
          ${o.length?o.map(u=>`<option value="${u.id}" ${String(u.id)===String(a)?"selected":""}>${l(u.name)}</option>`).join(""):`<option value="">No ${n}s found</option>`}
        </select>

        ${m.length?`
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${k(i)}</strong>
              <strong>${k(p)}</strong>
              <strong style="color:#f5c518">${k(v||0)}</strong>
            </div>
          </section>`:""}

        ${m.length?m.map(u=>{const $=Number(u.debit_amount??u.debit??0),w=Number(u.credit_amount??u.credit??0),q=u.transaction_type||u.particulars||u.description||u.type||"Entry",N=u.entry_date||u.date,y=u.voucher_no||u.ref||"";return`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(q)}</div><div class="text-xs muted">${O(N)} ${y?`· ${l(y)}`:""}</div></div>
              <div style="text-align:right">
                ${$?`<div class="text-xs" style="color:#16a34a">Dr ${k($)}</div>`:""}
                ${w?`<div class="text-xs" style="color:#dc2626">Cr ${k(w)}</div>`:""}
                ${u.balance!==void 0?`<div class="fw-700 text-xs">Bal ${k(u.balance)}</div>`:""}
              </div>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>'}
      </div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-pt]").forEach(u=>{u.onclick=()=>{var $;n=u.dataset.pt,a=(($=s()[0])==null?void 0:$.id)||"",d()}}),document.getElementById("ledPartySel").onchange=u=>{a=u.target.value,d()};const g=document.getElementById("ledPrintBtn");g&&(g.onclick=()=>{var $;const u={number:`LEDGER-${a}`,invoice_date:U(),customer_name:(b==null?void 0:b.name)||"Party Ledger",taxable_total:v||0,grand_total:v||0,items:m.map(w=>({product_name:`${O(w.entry_date||w.date)} · ${w.transaction_type||w.particulars||"Entry"} (${w.voucher_no||w.ref||""})`,quantity:1,unit:"-",rate:Number(w.debit_amount??w.debit??0)||Number(w.credit_amount??w.credit??0),total:Number(w.balance??0)}))};vt(tt(u,($=t.boot)==null?void 0:$.business,"Party Ledger Statement"),`Ledger-${(b==null?void 0:b.name)||""}`)})}d()}async function Ca(e,t){let n="customers",s="";async function a(){var c,m,o,b,i,p;const d=n==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:n==="suppliers"?((m=t.boot)==null?void 0:m.suppliers)||[]:((o=t.boot)==null?void 0:o.products)||[],r=d.filter(v=>!s||String((v.name||"")+(v.phone||"")+(v.gstin||"")+(v.hsn_sac||"")).toLowerCase().includes(s.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=t.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((i=t.boot)==null?void 0:i.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((p=t.boot)==null?void 0:p.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${l(s)}" placeholder="Search ${n}...">
        ${r.length?r.map(v=>`
          <div class="doc-card mas-row-card" data-id="${v.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(v.name)}</div><div class="text-xs muted">${l(v.gstin||v.hsn_sac||v.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${k(v.sale_price)}</strong><div class="text-xs muted">Stock ${Number(v.current_stock??0)}</div></div>`:`<span class="text-xs muted">${l(v.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=v=>{s=v.target.value,a()},e.querySelectorAll("[data-mtab]").forEach(v=>{v.onclick=()=>{n=v.dataset.mtab,s="",a()}}),e.querySelectorAll(".mas-row-card").forEach(v=>{v.onclick=()=>{const g=d.find(u=>String(u.id)===v.dataset.id);g&&Ne(n,g,t,a)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return de(t,a);if(n==="products")return Qt(t,a);Ne("suppliers",null,t,a)}}a()}function Ne(e,t,n,s){if(e==="products"){T({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${l((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${qt.map(r=>`<option value="${r}" ${Number((t==null?void 0:t.gst_rate)??18)===r?"selected":""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${Vt.map(r=>`<option ${(t==null?void 0:t.primary_unit)===r?"selected":""}>${r}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=I);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await x(`/api/products/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),I(),_("Product deleted"),s()}),document.getElementById("masProdForm").onsubmit=async m=>{m.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await x(`/api/products/${t.id}`,{method:"PUT",body:o}):await x("/api/products",{method:"POST",body:o}),await n.reloadBoot(),I(),_("Product saved"),s()}}});return}const a=e==="customers"?"/api/customers":"/api/suppliers",d=e==="customers"?"Customer":"Vendor";T({title:t?`Edit ${d}`:`Add New ${d}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${l((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${l((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${l((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Ct.map(r=>{var c,m;return`<option ${r===((t==null?void 0:t.state)||((m=(c=n.boot)==null?void 0:c.business)==null?void 0:m.state)||"Maharashtra")?"selected":""}>${l(r)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${l((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=I);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await x(`${a}/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),I(),_(`${d} deleted`),s()}),document.getElementById("masPartyForm").onsubmit=async m=>{m.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await x(`${a}/${t.id}`,{method:"PUT",body:o}):await x(a,{method:"POST",body:o}),await n.reloadBoot(),I(),_(`${d} saved`),s()}}})}async function Ta(e,t){let n="sales";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const a=await x(`/api/reports/${n}`);let d=[];if(n==="gst"&&a&&!Array.isArray(a)&&(a.outward||a.inward)){const c=a.outward||{},m=a.inward||{},o=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),b=Number(m.cgst||0)+Number(m.sgst||0)+Number(m.igst||0)+Number(m.cess||0);d=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((o-b).toFixed(2))}]}else d=Array.isArray(a)?a:a.rows||[];const r=n==="gst"&&d.length?Number(d[d.length-1].amount||0):d.reduce((c,m)=>c+Number(m.grand_total??m.amount??m.balance??m.stock_value??m.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,m])=>`
            <button type="button" class="filter-chip ${n===c?"active":""}" data-rtype="${c}">${m}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${n.toUpperCase()} (${d.length} rows)</span><strong style="color:#f5c518">${k(r)}</strong></div>
        </section>
        ${d.length?d.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${l(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${k(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{n=c.dataset.rtype,s()}})}s()}async function Aa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const s=await x("/api/banking"),a=s.accounts||[],d=s.transactions||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${a.length})</h2>
          ${a.map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${l(r.account_name||r.bank_name)}</div><div class="text-xs muted">${l(r.account_type||"Bank")} ${r.ifsc?`· ${l(r.ifsc)}`:""}</div></div>
              <strong>${k(r.current_balance??r.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${d.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${d.slice(0,20).map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${l(r.party_name||r.description||r.txn_type)}</div><div class="text-xs muted">${O(r.txn_date)} · ${l(r.txn_type)}</div></div>
              <strong style="color:${r.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${k(r.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{T({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async r=>{r.preventDefault(),await x("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),I(),_("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!a.length)return _("Add an account first");T({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${a.map(r=>`<option value="${r.id}">${l(r.account_name||r.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${U()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async r=>{r.preventDefault(),await x("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),I(),_("Transaction saved"),n()}}})}}n()}async function Da(e,t){let n="coa";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[d,r,c,m]=await Promise.all([x("/api/chart-of-accounts").catch(()=>[]),x("/api/journal-entries").catch(()=>[]),x("/api/accounting-reports").catch(()=>[]),x("/api/reports/profit").catch(()=>[])]);a(Array.isArray(d)?d:d.rows||[],Array.isArray(r)?r:r.rows||[],Array.isArray(c)?c:[],Array.isArray(m)?m:[])}function a(d,r,c,m){const o=u=>d.filter($=>String($.account_type||$.type||"").toLowerCase()===u).reduce(($,w)=>$+Number(w.closing_balance??w.balance??0),0),b=o("asset"),i=o("liability")+o("equity"),p=o("income"),v=o("expense"),g=m.reduce((u,$)=>u+Number($.profit||0),0)||p-v;e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${n==="journal"?"+ Journal":n==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="coa"?"active":""}" data-at="coa">Chart of Accounts (${d.length})</button>
          <button type="button" class="filter-chip ${n==="journal"?"active":""}" data-at="journal">Journal (${r.length})</button>
          <button type="button" class="filter-chip ${n==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${n==="coa"?d.length?d.slice(0,60).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(u.account_name||u.name)}</div><div class="text-xs muted">${l(u.account_group||u.type||"")} · ${l(u.account_type||"")}</div></div><strong>${k(u.closing_balance??u.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?r.length?r.slice(0,50).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(u.entry_name||u.journal_no||u.narration||"Journal")}</div><div class="text-xs muted">${l(u.journal_no||"")} · ${O(u.entry_date)}${u.debit_account_name?` · ${l(u.debit_account_name)} → ${l(u.credit_account_name||"")}`:""}</div></div><strong>${k(u.amount||u.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${k(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${k(i)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${k(p)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${k(v)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${g>=0?"#16a34a":"#dc2626"}">${k(g)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${c.length})</h2>
            ${c.length?c.map(u=>`
              <div class="list-row">
                <div><div class="fw-700">${l(u.report_name)}</div><div class="text-xs muted">${l(u.reference_no)} · ${l(u.date_range)}</div></div>
                <span class="chip chip-paid">${l(u.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(u=>{u.onclick=()=>{n=u.dataset.at,a(d,r,c,m)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?T({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async u=>{u.preventDefault(),await x("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),I(),_("Account added"),s()}}}):n==="journal"?T({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${d.map(u=>`<option value="${u.id}">${l(u.account_name||u.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${d.map(u=>`<option value="${u.id}">${l(u.account_name||u.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${U()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async u=>{u.preventDefault(),await x("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),I(),_("Journal posted"),s()}}}):(await x("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${U()})`,date_range:`${U()} to ${U()}`,data:{assets:b,liabilities:i,income:p,expense:v,profitNet:g}})}),_("Accounting snapshot saved"),s())}}s()}async function qa(e,t){var a;const n=((a=t.boot)==null?void 0:a.business)||{},s=await x("/api/digital-signature/profile").catch(()=>({}));e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="dsBackBtn">←</button><h1>Digital Signature</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Authorised Signatory Profile</h2>
        <form id="dsForm">
          <div class="field"><label>Authorised Signatory Name</label><input class="input" name="signer_name" value="${l(s.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${l(s.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${s.id_type==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${s.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${s.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Certificate / Reference ID (Masked)</label><input class="input" name="masked_id" value="${l(s.masked_id||"")}" placeholder="e.g. XXXX-1234"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Signatory Profile</button>
        </form>
        <p class="text-xs muted" style="margin:10px 0 0;line-height:1.5">Authorised signatory details appear automatically in PDF invoice footers when signature is enabled.</p>
      </section>
    </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsForm").onsubmit=async d=>{d.preventDefault(),await x("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),_("Signatory profile saved")}}async function Fa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const a=(await x("/api/staff")).rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(r=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(r.name)}</div><div class="text-xs muted">${l(r.mobile)} ${r.email?`· ${l(r.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${l(r.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${r.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${r.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const d=(r=null)=>{T({title:r?`Edit ${r.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${l((r==null?void 0:r.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${l((r==null?void 0:r.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${l((r==null?void 0:r.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((r==null?void 0:r.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${r?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(c.target).entries());m.password||delete m.password,r?await x(`/api/staff/${r.id}`,{method:"PUT",body:JSON.stringify(m)}):await x("/api/staff",{method:"POST",body:JSON.stringify(m)}),I(),_("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>d(null),e.querySelectorAll(".stf-edit-btn").forEach(r=>{r.onclick=()=>{const c=a.find(m=>String(m.id)===r.dataset.id);c&&d(c)}}),e.querySelectorAll(".stf-del-btn").forEach(r=>{r.onclick=async()=>{await x(`/api/staff/${r.dataset.id}`,{method:"DELETE"}),_("Staff removed"),n()}})}n()}async function Oa(e,t){let n="records";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[d,r,c]=await Promise.all([x("/api/gst-filing/session").catch(()=>null),x("/api/gst-filing/records").catch(()=>[]),x("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);a(d,Array.isArray(r)?r:[],c)}function a(d,r,c){var o,b,i,p,v,g;const m=c.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${d!=null&&d.gstin?`GSTIN ${l(d.gstin)} · User: ${l(d.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${d!=null&&d.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${r.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${m.length})</button>
        </div>
        ${n==="records"?r.length?r.map(u=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(u.supplier_name||u.supplier_gstin)}</div><div class="text-xs muted">${l(u.return_type)} · ${l(u.invoice_number)} · ${O(u.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${k(u.taxable_amount??u.taxable_value??0)}</strong><div class="text-xs muted">Tax ${k(u.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${u.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((o=c.summary)==null?void 0:o.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=c.summary)==null?void 0:b.mismatch)??((i=c.summary)==null?void 0:i.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((p=c.summary)==null?void 0:p.missing)??(((v=c.summary)==null?void 0:v.missing_in_books)??0)+(((g=c.summary)==null?void 0:g.missing_in_portal)??0)}</strong></div>
          </section>
          ${m.slice(0,40).map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(u.supplier_name||u.supplier_gstin||"-")}</div><div class="text-xs muted">${l(u.invoice_number)} · Portal ${k(u.portal_tax||0)} vs Books ${k(u.books_tax||0)}</div></div>
                <span class="${bt(u.status==="Matched"?"Paid":"Cancelled")}">${l(u.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(u=>{u.onclick=()=>{n=u.dataset.gt,a(d,r,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var u,$;T({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((d==null?void 0:d.gstin)||(($=(u=t.boot)==null?void 0:u.business)==null?void 0:$.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${l((d==null?void 0:d.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async w=>{w.preventDefault(),await x("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(w.target).entries()),connected:!0})}),I(),_("GST session saved"),s()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{T({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${U().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${U()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async u=>{u.preventDefault(),await x("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),I(),_("Record added"),s()}}})},e.querySelectorAll(".gst-del-rec").forEach(u=>{u.onclick=async()=>{await x(`/api/gst-filing/records/${u.dataset.id}`,{method:"DELETE"}),_("Removed"),s()}})}s()}async function Ra(e,t){const n=await x("/api/tax-settings");e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="taxBackBtn">←</button><h1>Tax &amp; Auto-Sync Settings</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <form id="mobTaxForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${l(n.pan||"")}"></div>
          <div class="list-row"><span>Tax-Inclusive Pricing Default</span><label class="switch"><input type="checkbox" name="tax_inclusive_default" ${Number(n.tax_inclusive_default)?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Invoice Auto-Sync Enabled</span><label class="switch"><input type="checkbox" name="invoice_autosync" ${Number(n.invoice_autosync)?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:10px"><label>Default Invoice Terms</label><textarea class="textarea" name="terms_conditions">${l(n.terms_conditions||"")}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Tax Settings</button>
        </form>
      </section>
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async s=>{s.preventDefault();const a=s.target;await x("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:a.gstin.value.trim(),pan:a.pan.value.trim(),tax_inclusive_default:a.tax_inclusive_default.checked?1:0,invoice_autosync:a.invoice_autosync.checked?1:0,terms_conditions:a.terms_conditions.value})}),_("Tax settings synced"),await t.reloadBoot()}}async function La(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const s=await x("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${s.length})</h1></div>
        ${s.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${s.length?s.map(d=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(d.doc_type)} · ${l(d.doc_number)}</div><div class="text-xs muted">${l(d.party_name||"-")} · Deleted ${O(d.deleted_date)}</div></div>
              <strong>${k(d.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${d.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${d.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const a=document.getElementById("resAllBtn");a&&(a.onclick=async()=>{await x("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:s.map(d=>d.id)})}),_("All documents restored"),await t.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(d=>{d.onclick=async()=>{await x(`/api/deleted-documents/${d.dataset.id}/restore`,{method:"POST",body:"{}"}),_("Document restored & synced"),await t.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(d=>{d.onclick=async()=>{await x(`/api/deleted-documents/${d.dataset.id}`,{method:"DELETE"}),_("Removed permanently"),n()}})}n()}const Ge=document.getElementById("app"),Xt={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},$t=new Map;let Bt=null,Ce=0;function za(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],n=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #draftCloseBtn, #qDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():t.remove(),!0}const D={boot:null,activeTab:"home",screen:"home",params:{},history:[]},R={get boot(){return D.boot},getScreenState(e,t={}){return $t.has(e)||$t.set(e,{...t}),$t.get(e)},setScreenState(e,t={}){const n=$t.get(e)||{};$t.set(e,{...n,...t})},navigate(e,t={}){if(!(D.screen===e&&JSON.stringify(D.params||{})===JSON.stringify(t||{}))){const s=window.scrollY||document.documentElement.scrollTop||0;D.history.push({tab:D.activeTab,screen:D.screen,params:D.params,scrollY:s}),D.history.length>50&&D.history.shift()}["home","pay","settings"].includes(e)&&(D.activeTab=e),D.screen=e,D.params=t,Xt[D.activeTab]={screen:e,params:t},Bt=0,rt()},switchTab(e){if(e==="contact"){me(R);return}const t=Xt[e]||{screen:e,params:{}};if(e!==D.activeTab||t.screen!==D.screen){const n=window.scrollY||document.documentElement.scrollTop||0;D.history.push({tab:D.activeTab,screen:D.screen,params:D.params,scrollY:n}),D.history.length>50&&D.history.shift()}D.activeTab=e,D.screen=t.screen,D.params=t.params,Bt=0,rt()},back(e={}){if(Z){yt();return}if(document.getElementById("nbSheetBackdrop")){I();return}if(za())return;const t=D.history.pop();if(t){D.activeTab=t.tab,D.screen=t.screen,D.params=t.params||{},Xt[t.tab]={screen:t.screen,params:t.params||{}},Bt=Number(t.scrollY||0),rt();return}if(D.screen!=="home"){D.activeTab="home",D.screen="home",D.params={},Bt=0,rt();return}if(e.fromHardwareBack){const n=Date.now();n-Ce<2e3?te.exitApp():(Ce=n,_("Press back again to exit"))}},rerender(){rt()},async reloadBoot(){D.boot=await x("/api/bootstrap")},openDrawer(){Ma()},async logout(){await x("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),z.token="",await Y.clearToken(),D.boot=null,D.history=[],$t.clear(),Mt()}};function Mt(){yt(),I(),Fn(Ge,{onLoginSuccess:async()=>{await R.reloadBoot(),D.activeTab="home",D.screen="home",D.history=[],rt()}})}let Z=null;function yt(){Z&&(Z.remove(),Z=null)}function Ma(){var n,s;yt();const e=((n=D.boot)==null?void 0:n.business)||{},t=((s=D.boot)==null?void 0:s.current_user)||{};Z=document.createElement("div"),Z.className="drawer-backdrop",Z.innerHTML=`
    <aside class="drawer-panel">
      <div style="padding:18px 16px;border-bottom:1px solid rgba(255,255,255,0.12)">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:40px;height:40px;border-radius:12px;background:#f5c518;color:#171022;display:grid;place-items:center;font-weight:900">NB</div>
          <div>
            <div style="font-weight:800;font-size:15px">Nest Books</div>
            <div class="text-xs" style="color:#f5c518">${l(e.name||"GST Invoice Manager")}</div>
          </div>
        </div>
        <div class="text-xs" style="color:#cbd5e1;margin-top:8px">${l(t.name||"")} (${l(t.role||"Owner")})</div>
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
    </aside>`,Z.onclick=a=>{a.target===Z&&yt()},document.body.appendChild(Z),Z.querySelectorAll("[data-dn]").forEach(a=>{a.onclick=()=>{yt(),R.navigate(a.dataset.dn)}}),Z.querySelector("#drawerSwitchBiz").onclick=()=>{yt(),Gt(R)},Z.querySelector("#drawerSupport").onclick=()=>{yt(),me(R)},Z.querySelector("#drawerLogout").onclick=()=>{yt(),R.logout()}}function zt(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const Te={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function rt(){const e=D.screen==="invoice-create"||D.screen==="quotation-create"||D.screen==="einvoice-setup"||D.screen==="eway-setup"||D.screen==="autosync-sync"||D.screen==="autosync-integration";Ge.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${z.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${D.activeTab==="home"?"active":""}" data-tab="home">${zt(H.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${D.activeTab==="pay"?"active":""}" data-tab="pay">${zt(H.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${D.activeTab==="settings"?"active":""}" data-tab="settings">${zt(H.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${zt(H.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>R.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(r=>{r.onclick=()=>R.switchTab(r.dataset.tab)});const n=document.getElementById("screenContent"),s=D.screen,a=()=>s==="home"?ke(n,R):s==="all-modules"?Mn(n,R):s==="dashboard"?jn(n,R):s==="pay"?Un(n,R):s==="settings"?Gn(n,R):s==="help-center"?aa(n,R):s==="invoice-create"?ba(n,R,D.params):s==="invoices"?Ie(n,R,"all"):s==="retail"?Ie(n,R,"retail"):s==="quotations"?oa(n,R):s==="quotation-create"?ha(n,R,D.params):s==="einvoice-setup"?On(n,R):s==="eway-setup"?Rn(n,R):s==="autosync-sync"?Ln(n,R):s==="autosync-integration"?zn(n,R):s==="payment-receipts"?Ee(n,R,"customer","Payment Receipts"):s==="payments-made"?Ee(n,R,"supplier","Payments Made"):s==="sales-orders"?pa(n,R):s==="purchases"?$a(n,R):s==="purchase-orders"?ka(n,R):s==="vendor-refund-vouchers"?Ia(n,R):s==="expenses"?Ea(n,R):s==="inventory"?Pa(n,R):s==="ledgers"?Na(n,R):s==="masters"?Ca(n,R):s==="reports"?Ta(n,R):s==="banking"?Aa(n,R):s==="accounting"?Da(n,R):s==="digital-signature"?qa(n,R):s==="staff"?Fa(n,R):s==="gst-filing"?Oa(n,R):s==="tax-settings"?Ra(n,R):s==="restore-deleted"?La(n,R):Te[s]?ca(n,R,Te[s]):ke(n,R),d=Bt;Bt=null,Promise.resolve(a()).then(()=>{d!==null&&(window.scrollTo(0,d),setTimeout(()=>window.scrollTo(0,d),120))}).catch(r=>{if(_((r==null?void 0:r.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${l((r==null?void 0:r.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${l(z.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const c=document.getElementById("errBackBtn"),m=document.getElementById("errBack2Btn"),o=document.getElementById("errRetryBtn");c&&(c.onclick=()=>R.back()),m&&(m.onclick=()=>R.back()),o&&(o.onclick=()=>rt())})}async function ja(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function Ua(){await ja(),await ln(),/^http:\/\/192\.168\.1\.16:4173$/i.test(z.serverUrl||"")&&(z.serverUrl="https://nstbooks.flybirdmedia.online",await Y.setServerUrl(z.serverUrl)),z.onUnauthorized=()=>{_("Session expired — sign in again"),Mt()},z.onNetworkChange=()=>{D.boot&&rt()};try{await we.setStyle({style:ee.Light}),await we.setBackgroundColor({color:"#F5C518"})}catch{}try{te.addListener("appStateChange",async({isActive:e})=>{if(e&&z.token&&D.boot)try{D.boot=await x("/api/bootstrap",{timeoutMs:8e3}),rt()}catch{}}),te.addListener("backButton",()=>{R.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{he.hide().catch(()=>{})},350),z.token)try{D.boot=await x("/api/bootstrap",{timeoutMs:8e3}),rt()}catch(e){_((e==null?void 0:e.message)||"Please sign in"),Mt()}else Mt();try{await he.hide()}catch{}}Ua();export{Be as E,re as W,mt as _,an as b};
