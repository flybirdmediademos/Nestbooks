(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();const dn="modulepreload",cn=function(e,t){return new URL(e,t).href},$e={},yt=function(t,n,a){let i=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),p=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=Promise.allSettled(n.map(s=>{if(s=cn(s,a),s in $e)return;$e[s]=!0;const b=s.endsWith(".css"),m=b?'[rel="stylesheet"]':"";if(!!a)for(let y=r.length-1;y>=0;y--){const u=r[y];if(u.href===s&&(!b||u.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${m}`))return;const f=document.createElement("link");if(f.rel=b?"stylesheet":dn,b||(f.as="script"),f.crossOrigin="",f.href=s,p&&f.setAttribute("nonce",p),document.head.appendChild(f),b)return new Promise((y,u)=>{f.addEventListener("load",y),f.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${s}`)))})}))}function o(r){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=r,window.dispatchEvent(c),!c.defaultPrevented)throw r}return i.then(r=>{for(const c of r||[])c.status==="rejected"&&o(c.reason);return t().catch(o)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const pn=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},a=(o,r)=>{n.platforms.set(o,r)},i=o=>{n.platforms.has(o)&&(n.currentPlatform=n.platforms.get(o))};return n.addPlatform=a,n.setPlatform=i,n},un=e=>e.CapacitorPlatforms=pn(e),He=un(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});He.addPlatform;He.setPlatform;var At;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(At||(At={}));class Tt extends Error{constructor(t,n,a){super(t),this.message=t,this.code=n,this.data=a}}const mn=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},bn=e=>{var t,n,a,i,o;const r=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},p=c.Plugins=c.Plugins||{},s=e.CapacitorPlatforms,b=()=>r!==null?r.name:mn(e),m=((t=s==null?void 0:s.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||b,d=()=>m()!=="web",f=((n=s==null?void 0:s.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||d,y=S=>{const w=B.get(S);return!!(w!=null&&w.platforms.has(m())||x(S))},u=((a=s==null?void 0:s.currentPlatform)===null||a===void 0?void 0:a.isPluginAvailable)||y,v=S=>{var w;return(w=c.PluginHeaders)===null||w===void 0?void 0:w.find(P=>P.name===S)},x=((i=s==null?void 0:s.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||v,E=S=>e.console.error(S),N=(S,w,P)=>Promise.reject(`${P} does not have an implementation of "${w}".`),B=new Map,k=(S,w={})=>{const P=B.get(S);if(P)return console.warn(`Capacitor plugin "${S}" already registered. Cannot register plugins twice.`),P.proxy;const h=m(),A=x(S);let F;const R=async()=>(!F&&h in w?F=typeof w[h]=="function"?F=await w[h]():F=w[h]:r!==null&&!F&&"web"in w&&(F=typeof w.web=="function"?F=await w.web():F=w.web),F),g=(M,G)=>{var J,Z;if(A){const V=A==null?void 0:A.methods.find(tt=>G===tt.name);if(V)return V.rtype==="promise"?tt=>c.nativePromise(S,G.toString(),tt):(tt,lt)=>c.nativeCallback(S,G.toString(),tt,lt);if(M)return(J=M[G])===null||J===void 0?void 0:J.bind(M)}else{if(M)return(Z=M[G])===null||Z===void 0?void 0:Z.bind(M);throw new Tt(`"${S}" plugin is not implemented on ${h}`,At.Unimplemented)}},L=M=>{let G;const J=(...Z)=>{const V=R().then(tt=>{const lt=g(tt,M);if(lt){const rt=lt(...Z);return G=rt==null?void 0:rt.remove,rt}else throw new Tt(`"${S}.${M}()" is not implemented on ${h}`,At.Unimplemented)});return M==="addListener"&&(V.remove=async()=>G()),V};return J.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(J,"name",{value:M,writable:!1,configurable:!1}),J},O=L("addListener"),H=L("removeListener"),Y=(M,G)=>{const J=O({eventName:M},G),Z=async()=>{const tt=await J;H({eventName:M,callbackId:tt},G)},V=new Promise(tt=>J.then(()=>tt({remove:Z})));return V.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Z()},V},et=new Proxy({},{get(M,G){switch(G){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return A?Y:O;case"removeListener":return H;default:return L(G)}}});return p[S]=et,B.set(S,{name:S,proxy:et,platforms:new Set([...Object.keys(w),...A?[h]:[]])}),et},C=((o=s==null?void 0:s.currentPlatform)===null||o===void 0?void 0:o.registerPlugin)||k;return c.convertFileSrc||(c.convertFileSrc=S=>S),c.getPlatform=m,c.handleError=E,c.isNativePlatform=f,c.isPluginAvailable=u,c.pluginMethodNoop=N,c.registerPlugin=C,c.Exception=Tt,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},vn=e=>e.Capacitor=bn(e),Vt=vn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),pt=Vt.registerPlugin;Vt.Plugins;class ve{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let a=!1;this.listeners[t]||(this.listeners[t]=[],a=!0),this.listeners[t].push(n);const o=this.windowListeners[t];o&&!o.registered&&this.addWindowListener(o),a&&this.sendRetainedArgumentsForEvent(t);const r=async()=>this.removeListener(t,n);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,a){const i=this.listeners[t];if(!i){if(a){let o=this.retainedEventArguments[t];o||(o=[]),o.push(n),this.retainedEventArguments[t]=o}return}i.forEach(o=>o(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:a=>{this.notifyListeners(n,a)}}}unimplemented(t="not implemented"){return new Vt.Exception(t,At.Unimplemented)}unavailable(t="not available"){return new Vt.Exception(t,At.Unavailable)}async removeListener(t,n){const a=this.listeners[t];if(!a)return;const i=a.indexOf(n);this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(a=>{this.notifyListeners(t,a)}))}}const ke=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Be=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class yn extends ve{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(a=>{if(a.length<=0)return;let[i,o]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Be(i).trim(),o=Be(o).trim(),n[i]=o}),n}async setCookie(t){try{const n=ke(t.key),a=ke(t.value),i=`; expires=${(t.expires||"").replace("expires=","")}`,o=(t.path||"/").replace("path=",""),r=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${a||""}${i}; path=${o}; ${r};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}pt("CapacitorCookies",{web:()=>new yn});const fn=async e=>new Promise((t,n)=>{const a=new FileReader;a.onload=()=>{const i=a.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},a.onerror=i=>n(i),a.readAsDataURL(e)}),gn=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(i=>i.toLocaleLowerCase()).reduce((i,o,r)=>(i[o]=e[t[r]],i),{})},hn=(e,t=!0)=>e?Object.entries(e).reduce((a,i)=>{const[o,r]=i;let c,p;return Array.isArray(r)?(p="",r.forEach(s=>{c=t?encodeURIComponent(s):s,p+=`${o}=${c}&`}),p.slice(0,-1)):(c=t?encodeURIComponent(r):r,p=`${o}=${c}`),`${a}&${p}`},"").substr(1):null,xn=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),i=gn(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(i.includes("application/x-www-form-urlencoded")){const o=new URLSearchParams;for(const[r,c]of Object.entries(e.data||{}))o.set(r,c);n.body=o.toString()}else if(i.includes("multipart/form-data")||e.data instanceof FormData){const o=new FormData;if(e.data instanceof FormData)e.data.forEach((c,p)=>{o.append(p,c)});else for(const c of Object.keys(e.data))o.append(c,e.data[c]);n.body=o;const r=new Headers(n.headers);r.delete("content-type"),n.headers=r}else(i.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class wn extends ve{async request(t){const n=xn(t,t.webFetchExtra),a=hn(t.params,t.shouldEncodeUrlParams),i=a?`${t.url}?${a}`:t.url,o=await fetch(i,n),r=o.headers.get("content-type")||"";let{responseType:c="text"}=o.ok?t:{};r.includes("application/json")&&(c="json");let p,s;switch(c){case"arraybuffer":case"blob":s=await o.blob(),p=await fn(s);break;case"json":p=await o.json();break;case"document":case"text":default:p=await o.text()}const b={};return o.headers.forEach((m,d)=>{b[d]=m}),{data:p,headers:b,status:o.status,url:o.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}pt("CapacitorHttp",{web:()=>new wn});const oe=pt("App",{web:()=>yt(()=>import("./web-CudJM2iu.js"),[],import.meta.url).then(e=>new e.AppWeb)}),Se=pt("SplashScreen",{web:()=>yt(()=>import("./web-hvZVnLAC.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var le;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(le||(le={}));var Ie;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Ie||(Ie={}));const Ee=pt("StatusBar"),Pe=pt("Network",{web:()=>yt(()=>import("./web-Cfpc-uyV.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),ye=pt("Preferences",{web:()=>yt(()=>import("./web-BLNKKX-p.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function Ut(e,t){const n=t==null?"":String(t);try{await ye.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function Ht(e,t=""){try{const{value:n}=await ye.get({key:e});return n??t}catch{return localStorage.getItem(e)??t}}async function _n(e){try{await ye.remove({key:e})}catch{localStorage.removeItem(e)}}function fe(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const at={getServerUrl:()=>Ht("nb_server_url",fe()),setServerUrl:e=>Ut("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>Ht("nb_auth_token",""),setToken:e=>Ut("nb_auth_token",e),clearToken:()=>_n("nb_auth_token"),getBusinessId:()=>Ht("nb_business_id",""),setBusinessId:e=>Ut("nb_business_id",e?String(e):""),getLastIdentifier:()=>Ht("nb_last_identifier",""),setLastIdentifier:e=>Ut("nb_last_identifier",e||"")},W={serverUrl:fe(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function $n(){W.serverUrl=await at.getServerUrl(),W.token=await at.getToken(),W.businessId=await at.getBusinessId();try{const e=await Pe.getStatus();W.online=!!e.connected,Pe.addListener("networkStatusChange",t=>{W.online=!!t.connected,W.onNetworkChange&&W.onNetworkChange(W.online)})}catch{W.online=typeof navigator<"u"?navigator.onLine:!0}}function Lt(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${W.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function _(e,t={}){const n=W.serverUrl||fe(),a={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};W.token&&(a.Authorization=`Bearer ${W.token}`),W.businessId&&(a["X-Business-Id"]=String(W.businessId));const i=Number(t.timeoutMs||15e3),o=new AbortController,r=setTimeout(()=>o.abort(),i);let c;try{c=await fetch(`${n}${e}`,{cache:"no-store",...t,headers:a,signal:o.signal})}catch(s){throw(s==null?void 0:s.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(r)}const p=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw W.token="",await at.clearToken(),W.onUnauthorized&&W.onUnauthorized(),new Error(p.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(p.error||`Request failed (${c.status})`);return p}async function kn(e){const t=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,a=setTimeout(()=>n.abort(),1e4);try{const i=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.json()}catch(i){throw(i==null?void 0:i.name)==="AbortError"?new Error("Connection timed out (10s)"):i}finally{clearTimeout(a)}}const Bn=pt("Browser",{web:()=>yt(()=>import("./web-DfdbsMxo.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),Sn=pt("Share",{web:()=>yt(()=>import("./web-CHQyjC7P.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var re;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(re||(re={}));var Ne;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(Ne||(Ne={}));const In=pt("Filesystem",{web:()=>yt(()=>import("./web-Bq5R7cb8.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var _t;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(_t||(_t={}));var zt;(function(e){e.Rear="REAR",e.Front="FRONT"})(zt||(zt={}));var de;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(de||(de={}));class Ge extends ve{async getPhoto(t){return new Promise(async(n,a)=>{if(t.webUseInput||t.source===_t.Photos)this.fileInputExperience(t,n,a);else if(t.source===_t.Prompt){let i=document.querySelector("pwa-action-sheet");i||(i=document.createElement("pwa-action-sheet"),document.body.appendChild(i)),i.header=t.promptLabelHeader||"Photo",i.cancelable=!1,i.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],i.addEventListener("onSelection",async o=>{o.detail===0?this.fileInputExperience(t,n,a):this.cameraExperience(t,n,a)})}else this.cameraExperience(t,n,a)})}async pickImages(t){return new Promise(async(n,a)=>{this.multipleFileInputExperience(n,a)})}async cameraExperience(t,n,a){if(customElements.get("pwa-camera-modal")){const i=document.createElement("pwa-camera-modal");i.facingMode=t.direction===zt.Front?"user":"environment",document.body.appendChild(i);try{await i.componentOnReady(),i.addEventListener("onPhoto",async o=>{const r=o.detail;r===null?a(new Tt("User cancelled photos app")):r instanceof Error?a(r):n(await this._getCameraPhoto(r,t)),i.dismiss(),document.body.removeChild(i)}),i.present()}catch{this.fileInputExperience(t,n,a)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,n,a)}fileInputExperience(t,n,a){let i=document.querySelector("#_capacitor-camera-input");const o=()=>{var r;(r=i.parentNode)===null||r===void 0||r.removeChild(i)};i||(i=document.createElement("input"),i.id="_capacitor-camera-input",i.type="file",i.hidden=!0,document.body.appendChild(i),i.addEventListener("change",r=>{const c=i.files[0];let p="jpeg";if(c.type==="image/png"?p="png":c.type==="image/gif"&&(p="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const s=new FileReader;s.addEventListener("load",()=>{if(t.resultType==="dataUrl")n({dataUrl:s.result,format:p});else if(t.resultType==="base64"){const b=s.result.split(",")[1];n({base64String:b,format:p})}o()}),s.readAsDataURL(c)}else n({webPath:URL.createObjectURL(c),format:p}),o()}),i.addEventListener("cancel",r=>{a(new Tt("User cancelled photos app")),o()})),i.accept="image/*",i.capture=!0,t.source===_t.Photos||t.source===_t.Prompt?i.removeAttribute("capture"):t.direction===zt.Front?i.capture="user":t.direction===zt.Rear&&(i.capture="environment"),i.click()}multipleFileInputExperience(t,n){let a=document.querySelector("#_capacitor-camera-input-multiple");const i=()=>{var o;(o=a.parentNode)===null||o===void 0||o.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input-multiple",a.type="file",a.hidden=!0,a.multiple=!0,document.body.appendChild(a),a.addEventListener("change",o=>{const r=[];for(let c=0;c<a.files.length;c++){const p=a.files[c];let s="jpeg";p.type==="image/png"?s="png":p.type==="image/gif"&&(s="gif"),r.push({webPath:URL.createObjectURL(p),format:s})}t({photos:r}),i()}),a.addEventListener("cancel",o=>{n(new Tt("User cancelled photos app")),i()})),a.accept="image/*",a.click()}_getCameraPhoto(t,n){return new Promise((a,i)=>{const o=new FileReader,r=t.type.split("/")[1];n.resultType==="uri"?a({webPath:URL.createObjectURL(t),format:r,saved:!1}):(o.readAsDataURL(t),o.onloadend=()=>{const c=o.result;n.resultType==="dataUrl"?a({dataUrl:c,format:r,saved:!1}):a({base64String:c.split(",")[1],format:r,saved:!1})},o.onerror=c=>{i(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Ge;const En=pt("Camera",{web:()=>new Ge}),l=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Q=()=>new Date().toISOString().slice(0,10);function $t(e,t){const n=new Date(e||Q());return n.setDate(n.getDate()+Number(t||0)),n.toISOString().slice(0,10)}function I(e,t="₹"){const n=Number(e||0),a=n<0?"-":"",i=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${a}${t}${i}`}function ht(e,t="₹"){const n=Number(e||0);return n===0?`${t}0`:I(n,t)}function U(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function mt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let Ce;function $(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(Ce),Ce=setTimeout(()=>t.classList.remove("show"),2600))}function X(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function D({title:e="",html:t="",center:n=!1,onOpen:a=null}){T();const i=document.createElement("div");i.id="nbSheetBackdrop",i.className=`sheet-backdrop ${n?"center":""}`,i.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${l(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,i.addEventListener("click",r=>{r.target===i&&T()}),document.body.appendChild(i);const o=document.getElementById("nbSheetCloseBtn");return o&&(o.onclick=T),a&&a(i),i}function T(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function kt({title:e,message:t,confirmLabel:n="Confirm",danger:a=!1}){return new Promise(i=>{D({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${l(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${a?"btn-danger":"btn-dark"}" id="nbConfirmOk">${l(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{T(),i(!1)},document.getElementById("nbConfirmOk").onclick=()=>{T(),i(!0)}}})})}async function ct(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await Bn.open({url:e})}catch{window.open(e,"_blank")}}function bt(e,t="Nest Books Document"){var a;if((a=window.NestBooksNative)!=null&&a.printHtml){window.NestBooksNative.printHtml(e,t);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):$("Print preview opened")}function xt(e="invoice",t="",n=""){return`${([e,t,n].map(o=>String(o||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function wt(e="",t=""){const n=String(e||t||"Customer").trim(),a=String(t||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${a} - GST Invoice Manager.`}async function Pn(e){var o;const[{jsPDF:t},n]=await Promise.all([yt(()=>import("./jspdf.es.min-CN1YjXo6.js").then(r=>r.j),[],import.meta.url),yt(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),a=n.default||n,i=document.createElement("iframe");i.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(i);try{await new Promise(k=>{let C=!1;const S=()=>{C||(C=!0,k())};i.onload=S;const w=i.contentDocument;w&&(w.open(),w.write(e),w.close()),setTimeout(S,180)});const r=i.contentDocument,c=Array.from((r==null?void 0:r.images)||[]);c.length&&await Promise.race([Promise.all(c.map(k=>k.complete?Promise.resolve():new Promise(C=>{k.onload=C,k.onerror=C}))),new Promise(k=>setTimeout(k,1500))]),await new Promise(k=>setTimeout(k,60));const p=(r==null?void 0:r.querySelector(".sheet"))||(r==null?void 0:r.body),s=Math.max((p==null?void 0:p.scrollHeight)||1123,((o=r==null?void 0:r.body)==null?void 0:o.scrollHeight)||1123);i.style.height=`${s+40}px`;const b=await a(p,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:s+40}),m=new t({orientation:"portrait",unit:"pt",format:"a4"}),d=m.internal.pageSize.getWidth(),f=m.internal.pageSize.getHeight(),y=16,u=d-y*2,v=f-y*2,x=Math.floor(b.width*v/u);let E=0,N=0;for(;E<b.height;){const k=Math.min(x,b.height-E),C=document.createElement("canvas");C.width=b.width,C.height=k;const S=C.getContext("2d");S.fillStyle="#ffffff",S.fillRect(0,0,C.width,C.height),S.drawImage(b,0,E,b.width,k,0,0,b.width,k),N>0&&m.addPage();const w=k*u/b.width;m.addImage(C.toDataURL("image/jpeg",.94),"JPEG",y,y,u,w,void 0,"FAST"),E+=k,N+=1}const B=m.output("datauristring");return String(B||"").split(",")[1]||""}finally{i.remove()}}async function st({html:e,filename:t="invoice.pdf",title:n="Invoice PDF",text:a="",phone:i="",preferWhatsApp:o=!1}){var r;try{$("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),p=await Pn(e);if(!p)throw new Error("Empty PDF output");if((r=window.NestBooksNative)!=null&&r.sharePdfBase64){window.NestBooksNative.sharePdfBase64(p,c,a||"",i||"",!!o);return}try{const s=await In.writeFile({path:c,data:p,directory:re.Cache});await Sn.share({title:n,text:a,url:s.uri,dialogTitle:o?"Send PDF via WhatsApp":n});return}catch{const s=atob(p),b=new Uint8Array(s.length);for(let y=0;y<s.length;y+=1)b[y]=s.charCodeAt(y);const m=new Blob([b],{type:"application/pdf"}),d=URL.createObjectURL(m),f=document.createElement("a");f.href=d,f.download=c,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(d),5e3),o?Qt(a||n,i):$(`Saved ${c}`)}}catch(c){$((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),o&&Qt(a||n,i)}}function Qt(e,t=""){const n=String(t||"").replace(/\D/g,""),a=n.length===10?`91${n}`:n,i=a?`https://wa.me/${a}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;ct(i)}function We({to:e="",subject:t="",body:n=""}){const a=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`;ct(a)}async function Dt(){try{const e=await En.getPhoto({quality:75,allowEditing:!1,resultType:de.DataUrl,source:_t.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var i;const n=(i=t.files)==null?void 0:i[0];if(!n)return e(null);const a=new FileReader;a.onload=()=>e({dataBase64:a.result,filename:n.name}),a.readAsDataURL(n)},t.click()})}}function St(e,t){if(!t||t==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),a=Q();return t==="today"?n===a:t==="month"?n.slice(0,7)===a.slice(0,7):t==="30d"?n>=$t(a,-30):!0}function Jt({title:e="Select",items:t=[],labelFn:n=r=>r.name||"",subFn:a=()=>"",placeholder:i="Type to search...",onSelect:o}){const r=document.getElementById("nbPickerBackdrop");r&&r.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${l(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${l(i)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const p=()=>c.remove();c.addEventListener("click",d=>{d.target===c&&p()}),document.getElementById("nbPickerCloseBtn").onclick=p;const s=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function m(d=""){const f=d.trim().toLowerCase(),y=t.filter(u=>f?`${n(u)} ${a(u)}`.toLowerCase().includes(f):!0).slice(0,60);s.innerHTML=y.length?y.map((u,v)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${v}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${l(n(u))}</div>
          ${a(u)?`<div class="text-xs muted">${l(a(u))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',s.querySelectorAll(".nb-pick-item").forEach(u=>{u.onclick=()=>{const v=y[Number(u.dataset.idx)];p(),v&&o&&o(v)}})}b.oninput=d=>m(d.target.value),m(""),setTimeout(()=>b.focus(),50)}const Nn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,Cn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,Tn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,An=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,Dn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,qn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,Fn=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,zn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Ln=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,On=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,Rn=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Mn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,jn=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Un=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,Hn=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Gn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Wn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Vn=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Qn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Jn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Yn=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,q={invoices:Nn,retail:Cn,quotation:Tn,einvoice:An,eway:Dn,autosync:qn,proforma:Fn,receipts:zn,debitnote:Ln,creditnote:On,challan:Rn,purchases:Mn,paymentsMade:jn,digitalSign:Un,inventory:Hn,ledgers:Gn,reports:Wn,expenses:Vn,jobWork:Qn,payShop:Jn,payTax:Yn};function Yt(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function ne(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function vt(e,t="#EFF6FF",n="#2563EB",a=""){return`<div class="tile-icon ${a}" style="background:${t};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const K={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},ce="1.0.9",dt={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Kn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],qt=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],ee=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],Mt=[0,5,12,18,28];function Zn(e,{onLoginSuccess:t}){let n="login";async function a(){const i=await at.getLastIdentifier();e.innerHTML=`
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
                  <input class="input" name="identifier" value="${l(i||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${l(W.serverUrl)}</strong><br>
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
            Nest Books Android App v${ce} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",a()},document.getElementById("tabRegBtn").onclick=()=>{n="register",a()},document.getElementById("serverCfgBtn").onclick=()=>Ve(a);const o=document.getElementById("loginForm");o&&(o.onsubmit=async c=>{var s;c.preventDefault();const p=document.getElementById("loginSubmitBtn");p.disabled=!0,p.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(o).entries()),m=await _("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});W.token=m.token,W.businessId=String(((s=m.user)==null?void 0:s.business_id)||""),await at.setToken(m.token),await at.setBusinessId(W.businessId),await at.setLastIdentifier(b.identifier),$(`Welcome, ${m.user.name}`),await t()}catch(b){$(b.message)}finally{p.disabled=!1,p.textContent="Sign In to Nest Books"}});const r=document.getElementById("registerForm");r&&(r.onsubmit=async c=>{var s;c.preventDefault();const p=document.getElementById("regSubmitBtn");p.disabled=!0,p.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(r).entries()),m=await _("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});W.token=m.token,W.businessId=String(((s=m.user)==null?void 0:s.business_id)||""),await at.setToken(m.token),await at.setBusinessId(W.businessId),await at.setLastIdentifier(b.email||b.mobile),$("Account created"),await t()}catch(b){$(b.message)}finally{p.disabled=!1,p.textContent="Create Nest Books Account"}})}a()}function Ve(e=null){D({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${l(W.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Kn.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${l(t.url)}">${l(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(a=>{a.onclick=()=>{t.value=a.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const a=await kn(t.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${l(a.version||"1.0.0")})</span>`}catch(a){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${l(a.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const a=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(a))return $("Enter a valid http:// or https:// URL");W.serverUrl=a,await at.setServerUrl(a),T(),$("Server URL saved"),e&&e()}}})}function jt(e,t="einvoice"){var a,i;const n=((i=(a=e.boot)==null?void 0:a.business)==null?void 0:i.id)||"1";return t==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Qe(e){try{return!!localStorage.getItem(jt(e,"einvoice"))}catch{return!1}}function Je(e){try{return!!localStorage.getItem(jt(e,"eway"))}catch{return!1}}function Ot(){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{T(),ct(dt.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{T(),ct(dt.whatsappUrl)}}})}function Ye(e,{title:t,targetScreen:n}){D({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${t}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${q.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${q.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{T(),e.navigate(n)}}})}function Ke(e){Ye(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Ze(e){Ye(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function pe(e,t,n,a){return`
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
        <input class="input p-user" value="${l(a)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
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
    </form>`}function Xe(e,t,n,a,i){document.getElementById("portalBackBtn").onclick=()=>t.back(),document.getElementById("portalHelpBtn").onclick=()=>Ot(),e.querySelectorAll(".p-call-help").forEach(o=>{o.onclick=()=>Ot()}),e.querySelectorAll(".p-toggle-pass").forEach(o=>{o.onclick=()=>{const r=o.parentElement.querySelector(".p-pass");r&&(r.type=r.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(o=>{o.onsubmit=r=>{r.preventDefault();const c=o.querySelector(".p-gstin").value.trim().toUpperCase(),p=o.querySelector(".p-user").value.trim(),s=o.querySelector(".p-pass").value;if(c.length<15)return $("Enter a valid 15-character GSTIN");if(!p||!s)return $("Enter Username and Password");localStorage.setItem(jt(t,n),JSON.stringify({gstin:c,username:p,linkedAt:new Date().toISOString()})),$(i),t.navigate(a)}})}function Xn(e,t){var i;const n=((i=t.boot)==null?void 0:i.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(jt(t,"einvoice"))||"{}")}catch{a={}}e.innerHTML=`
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
        ${pe("einv","E-Invoice System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,Xe(e,t,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function ta(e,t){var o;const n=((o=t.boot)==null?void 0:o.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(jt(t,"eway"))||"{}")}catch{a={}}const i=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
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
        ${pe("ewb1","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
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
          ${i.map(([r,c,p,s])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${s?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${s}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${p};display:grid;place-items:center;font-size:28px">${r}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${c}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${pe("ewb2","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,Xe(e,t,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function tn(e=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${l(e)}</div>`:""}
      </div>
    </div>`}function ea(e,t){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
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
          ${tn()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${n.map(([a,i,o])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${a}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${i}</div>
                  <div class="text-sm muted" style="line-height:1.4">${o}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>t.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Ot(),document.getElementById("bcSetupNowBtn").onclick=()=>t.navigate("autosync-integration")}function na(e,t){var c,p;const n=((c=t.boot)==null?void 0:c.business)||{},a=((p=t.boot)==null?void 0:p.current_user)||{},i=n.phone||a.mobile||a.email||"Business Account";e.innerHTML=`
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
          ${tn("For Business")}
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
              <div style="font-size:15px;font-weight:700;color:#111827">${l(i)}</div>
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>t.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Ot(),document.getElementById("bcTermsLink").onclick=s=>{s.preventDefault(),s.stopPropagation(),D({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>T()}})};const o=document.getElementById("bcAgreeChk"),r=document.getElementById("bcProceedBtn");o.onchange=()=>{r.disabled=!o.checked,r.style.opacity=o.checked?"1":"0.55"},r.onclick=async()=>{if(o.checked){r.disabled=!0,r.textContent="Connecting...";try{await _("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await t.reloadBoot(),$("Bharat Connect Autosync enabled"),t.navigate("tax-settings")}catch(s){$(s.message||"Could not enable Autosync"),r.disabled=!1,r.textContent="Proceed"}}}}async function Te(e,t){var c,p,s,b,m;const n=((c=t.boot)==null?void 0:c.business)||{},a=!!(n.gstin||"").trim(),i=[{label:"e-Invoice",screen:"module-einvoice",img:q.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:q.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:q.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:q.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:q.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:q.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:q.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:q.challan}],o=[{label:"Purchases",screen:"purchases",img:q.purchases},{label:"Payments Made",screen:"payments-made",img:q.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:q.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:q.inventory},{label:"Ledgers",screen:"ledgers",img:q.ledgers},{label:"Reports",screen:"reports",img:q.reports},{label:"Expenses",screen:"expenses",img:q.expenses},{label:"Job Work",screen:"module-job-work",img:q.jobWork,badge:"New"}];let r=null;try{r=await _("/api/dashboard")}catch{r=null}e.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${l(n.name||"Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${a?"reg":"unreg"}">
            ${a?`GST · ${l(n.gstin)}`:"Unregistered"}
          </div>
        </button>

        <button type="button" class="header-create-link" id="topCreateInvBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${K.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${ne(q.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${ne(q.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${ne(q.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${i.map(d=>`
            <button type="button" class="action-tile" data-nav="${d.screen}">
              ${d.badge?`<span class="badge-new">${d.badge}</span>`:""}
              ${Yt(d.img,l(d.label))}
              <span class="tile-label">${l(d.label)}</span>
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
          ${o.map(d=>`
            <button type="button" class="action-tile" data-nav="${d.screen}">
              ${d.badge?`<span class="badge-new">${d.badge}</span>`:""}
              ${Yt(d.img,l(d.label))}
              <span class="tile-label">${l(d.label)}</span>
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
          <div class="kpi-pill"><span>You Will Receive</span><strong>${r?ht(((p=r.kpis)==null?void 0:p.receivables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${r?ht(((s=r.kpis)==null?void 0:s.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${r?ht(((b=r.kpis)==null?void 0:b.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${r?ht(((m=r.kpis)==null?void 0:m.gst_payable)??0):"—"}</strong></div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:15px">Workspace &amp; Compliance</h2>
        </div>
        <div class="action-grid-3">
          <button type="button" class="action-tile" data-nav="banking">${vt(K.bank,"#EFF6FF","#1D4ED8")}<span class="tile-label">Banking</span></button>
          <button type="button" class="action-tile" data-nav="accounting">${vt(K.chart,"#F5F3FF","#6D28D9")}<span class="tile-label">Accounting</span></button>
          <button type="button" class="action-tile" data-nav="masters">${vt(K.users,"#ECFEFF","#0E7490")}<span class="tile-label">Masters</span></button>
          <button type="button" class="action-tile" data-nav="staff">${vt(K.users,"#FEF3C7","#B45309")}<span class="tile-label">Manage Staff</span></button>
          <button type="button" class="action-tile" data-nav="gst-filing">${vt(K.shield,"#ECFDF5","#059669")}<span class="tile-label">GST Filing</span></button>
          <button type="button" class="action-tile" data-nav="restore-deleted">${vt(K.trashRestore,"#FEF2F2","#DC2626")}<span class="tile-label">Restore Deleted</span></button>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${K.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Kt(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(d=>{d.onclick=()=>{const f=d.dataset.nav;if(f==="module-einvoice"&&!Qe(t)){Ke(t);return}if(f==="module-eway-bill"&&!Je(t)){Ze(t);return}t.navigate(f)}})}function aa(e,t){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",q.invoices],["Retail Invoices","retail",q.retail],["Quotations","quotations",q.quotation],["Proforma Invoices","module-proforma",q.proforma],["Delivery Challans","module-delivery-challans",q.challan],["Payment Receipts","payment-receipts",q.receipts],["Credit Notes","module-credit-notes",q.creditnote],["Sales Debit Notes","module-sales-debit-note",q.debitnote],["Sales Orders","sales-orders",q.invoices],["e-Invoice","module-einvoice",q.einvoice],["e-Way Bills","module-eway-bill",q.eway],["Export Invoices","module-export-invoice",q.proforma],["Recurring Invoices","module-recurring-invoices",q.autosync],["Refund Vouchers","module-refund-vouchers",q.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",q.purchases],["Purchase Orders","purchase-orders",q.purchases],["Debit Notes","module-debit-notes",q.debitnote],["Payments Made","payments-made",q.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",q.paymentsMade],["Expenses","expenses",q.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",q.reports],["Inventory & Stock","inventory",q.inventory],["Party Ledgers","ledgers",q.ledgers],["Masters (Party & Item)","masters",q.retail],["Banking & Cash","banking",q.expenses],["Accounting","accounting",q.ledgers],["Financial Reports","reports",q.reports],["Job Work","module-job-work",q.jobWork],["Digital Signature","digital-signature",q.digitalSign],["Manage Staff","staff",q.paymentsMade],["GST Filing","gst-filing",q.einvoice],["Restore Deleted Docs","restore-deleted",q.autosync]]}];e.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${n.map(a=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${l(a.title)}</h2>
          <div class="action-grid-3">
            ${a.items.map(([i,o,r])=>`
              <button type="button" class="action-tile" data-nav="${o}">
                ${Yt(r,l(i))}
                <span class="tile-label">${l(i)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(a=>{a.onclick=()=>{const i=a.dataset.nav;if(i==="module-einvoice"&&!Qe(t)){Ke(t);return}if(i==="module-eway-bill"&&!Je(t)){Ze(t);return}t.navigate(i)}})}function Kt(e){var a,i,o;const t=((a=e.boot)==null?void 0:a.businesses)||[],n=(o=(i=e.boot)==null?void 0:i.business)==null?void 0:o.id;D({title:"Switch or Add Business",html:`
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
            <div class="field"><label>State</label><select class="select" name="state">${qt.map(r=>`<option ${r==="Maharashtra"?"selected":""}>${l(r)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const p=Number(c.dataset.id);await _("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:p})}).catch(()=>{}),W.businessId=String(p),await at.setBusinessId(W.businessId),T(),$("Switched active business"),await e.reloadBoot(),e.rerender()}});const r=document.getElementById("addCompanyForm");r&&(r.onsubmit=async c=>{c.preventDefault();const p=Object.fromEntries(new FormData(r).entries()),s=await _("/api/businesses",{method:"POST",body:JSON.stringify(p)});W.businessId=String(s.id),await at.setBusinessId(W.businessId),T(),$("New business created"),await e.reloadBoot(),e.rerender()})}})}async function ia(e,t){let n="fy",a="sales",i="2026-04-01",o=Q();function r(b){n=b;const m=Q();b==="month"?(i=`${m.slice(0,7)}-01`,o=m):b==="30d"?(i=$t(m,-30),o=m):(i="2026-04-01",o=m),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const b=await _(`/api/dashboard?from=${encodeURIComponent(i)}&to=${encodeURIComponent(o)}`),m=b.kpis||{},d=b.trend||[];s(b,m,d)}catch(b){$(b.message)}}function p(b,m){const d=b.map(E=>Number(E[m]||0)),f=Math.max(1,...d),y=320,u=130,v=Math.max(12,Math.floor((y-24)/Math.max(1,b.length))-6),x=b.map((E,N)=>{const B=14+N*((y-28)/Math.max(1,b.length)),k=Math.max(3,Number(E[m]||0)/f*86),C=98-k,S=m==="sales"?"#f5c518":m==="purchases"?"#2563eb":m==="collections"?"#16a34a":"#ea580c";return`<rect x="${B.toFixed(1)}" y="${C.toFixed(1)}" width="${v}" height="${k.toFixed(1)}" rx="4" fill="${S}" />
              <text x="${(B+v/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${l((E.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${y} ${u}" style="width:100%;height:140px;display:block">${x}</svg>`}function s(b,m,d){const f=b.outstanding_receivables||[],y=b.outstanding_payables||[],u=d.reduce((N,B)=>N+Number(B.sales||0),0),v=d.reduce((N,B)=>N+Number(B.purchases||0),0),x=d.reduce((N,B)=>N+Number(B.collections||0),0),E=d.reduce((N,B)=>N+Number(B.expenses||0),0);e.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${U(i)} → ${U(o)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${I(m.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${I(m.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${I(m.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${I(m.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${ht(m.sales??u)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${ht(m.purchases??v)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${ht(m.collections??x)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${ht(m.expenses??E)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(N=>`<button type="button" class="filter-chip ${a===N?"active":""}" data-trend="${N}">${N[0].toUpperCase()+N.slice(1)}</button>`).join("")}
          </div>
          ${d.length?p(d,a):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${f.length})</h2>
          ${f.length?f.slice(0,6).map(N=>`
            <div class="list-row">
              <div><div class="fw-700">${l(N.customer_name||N.number)}</div><div class="text-xs muted">${l(N.number)} · Due ${U(N.due_date)}</div></div>
              <strong style="color:#16a34a">${I(N.balance??N.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${y.length})</h2>
          ${y.length?y.slice(0,6).map(N=>`
            <div class="list-row">
              <div><div class="fw-700">${l(N.supplier_name||N.number)}</div><div class="text-xs muted">${l(N.number)} · ${U(N.purchase_date)}</div></div>
              <strong style="color:#dc2626">${I(N.balance??N.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(N=>{N.onclick=()=>r(N.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(N=>{N.onclick=()=>{a=N.dataset.trend,s(b,m,d)}})}c()}async function sa(e,t){let n="overview";async function a(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${X(4)}</div>`;try{const[o,r,c,p]=await Promise.all([_("/api/payments"),_("/api/invoices"),_("/api/purchases"),_("/api/dashboard")]);i(o,r,c,p)}catch(o){$(o.message)}}function i(o,r,c,p){var A,F,R;const s=((A=t.boot)==null?void 0:A.business)||{},b=o.filter(g=>g.party_type==="customer"),m=o.filter(g=>g.party_type==="supplier"),d=r.filter(g=>Number(g.grand_total)>Number(g.paid_amount||0)&&g.status!=="Cancelled"),f=c.filter(g=>Number(g.grand_total)>Number(g.paid_amount||0)),y=b.reduce((g,L)=>g+Number(L.amount||0),0),u=m.reduce((g,L)=>g+Number(L.amount||0),0),v=Number(((F=p==null?void 0:p.kpis)==null?void 0:F.gst_payable)??((R=p==null?void 0:p.cards)==null?void 0:R.gstToPay)??0),x=[["Credit Card Bill...","Business Card Bill",K.wallet],["Mobile Prepaid","Prepaid Plans",K.billPhonePre],["Mobile Postpaid","Monthly Postpaid",K.billPhonePost],["FASTag","Fleet Tolls",K.truck],["Electricity","Office Power Utility",K.bulb],["Insurance (Health /...","Business & Health Cover",K.shield],["DTH","TV Services",K.dish],["Broadband Postpaid","Internet / Leased Line",K.router]];e.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${I(u)}</div>
              </div>
              <img src="${q.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${I(v)}</div>
              </div>
              <img src="${q.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${x.map(([g,L,O])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${l(g)}" data-desc="${l(L)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${O}</svg>
                  </div>
                  <span class="tile-label">${l(g)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${I(y)} · Due: ${d.length} invoices</div>
              </div>
              <button type="button" class="section-link" id="openPayHistoryTab">History (${o.length}) ›</button>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-outline btn-sm" id="actCollectBtn">+ Customer Receipt</button>
              <button type="button" class="btn btn-primary btn-sm" id="actPayLinkBtn">Share UPI Link</button>
            </div>
          </section>

          <section class="nb-promo-card">
            <div style="background:#fff;border:4px solid #111827;border-radius:22px;padding:10px;max-width:250px;margin:0 auto 14px;box-shadow:0 8px 20px rgba(0,0,0,0.14);text-align:left">
              <div class="flex-between" style="margin-bottom:8px">
                <div><div style="font-size:11px;font-weight:800;color:#111827">${l(s.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${q.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${q.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${q.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${q.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${q.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${q.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${q.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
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
            <button type="button" class="filter-chip active" data-tab="history">History (${o.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${d.length+f.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${o.length?o.map(g=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${l(g.party_name||"-")} <span class="chip ${g.party_type==="customer"?"chip-paid":"chip-unpaid"}">${g.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${U(g.payment_date)} · ${l(g.payment_mode||g.mode||"Bank")} ${g.reference?`· Ref: ${l(g.reference)}`:""}</div>
                </div>
                <strong style="color:${g.party_type==="customer"?"#16a34a":"#dc2626"}">${I(g.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${o.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${d.length+f.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${d.length})</h2>
            ${d.length?d.map(g=>{const L=Number(g.grand_total)-Number(g.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(g.customer_name)}</div>
                    <div class="text-xs muted">${l(g.number)} · Total ${I(g.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${I(L)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${g.id}" data-cid="${g.customer_id}" data-due="${L}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${f.length})</h2>
            ${f.length?f.map(g=>{const L=Number(g.grand_total)-Number(g.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(g.supplier_name)}</div>
                    <div class="text-xs muted">${l(g.number)} · ${U(g.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${I(L)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${g.supplier_id}" data-due="${L}" data-id="${g.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>gt("customer",{},a,t);const E=document.getElementById("payProfileBtn");E&&(E.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(g=>{g.onclick=()=>{n=g.dataset.tab,i(o,r,c,p)}});const N=document.getElementById("openPayHistoryTab");N&&(N.onclick=()=>{n="history",i(o,r,c,p)});const B=document.getElementById("actBizPayBtn");B&&(B.onclick=()=>gt("supplier",{},a,t));const k=document.getElementById("actCollectBtn");k&&(k.onclick=()=>gt("customer",{},a,t));const C=document.getElementById("actPayLinkBtn");C&&(C.onclick=()=>oa(s,d));const S=document.getElementById("actTaxBtn");S&&(S.onclick=()=>t.navigate("gst-filing"));const w=document.getElementById("promoCreateInvBtn");w&&(w.onclick=()=>t.navigate("invoice-create"));const P=(g,L)=>{D({title:`${g} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${l(g)} (${l(L)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},h=document.getElementById("bbpsFeeInfoBtn");h&&(h.onclick=()=>P("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(g=>{g.onclick=()=>P(g.dataset.service,g.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(g=>{g.onclick=()=>gt("customer",{party_id:g.dataset.cid,document_id:g.dataset.id,amount:g.dataset.due},a,t)}),e.querySelectorAll(".pay-sup-btn").forEach(g=>{g.onclick=()=>gt("supplier",{party_id:g.dataset.sid,document_id:g.dataset.id,amount:g.dataset.due},a,t)})}a()}function gt(e,t={},n,a){var o,r;const i=e==="customer"?((o=a.boot)==null?void 0:o.customers)||[]:((r=a.boot)==null?void 0:r.suppliers)||[];D({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${i.map(c=>`<option value="${c.id}" ${String(c.id)===String(t.party_id||"")?"selected":""}>${l(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${l(t.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${Q()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async p=>{p.preventDefault();const s=Object.fromEntries(new FormData(c).entries());s.party_type=e,t.document_id&&(s.document_id=Number(t.document_id)),await _("/api/payments",{method:"POST",body:JSON.stringify(s)}),T(),$("Payment saved & synced"),n&&n()}}})}function oa(e,t){const n=(e.upi_id||"").trim();D({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${l(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(a=>`<option value="${Number(a.grand_total)-Number(a.paid_amount||0)}" data-no="${l(a.number)}">${l(a.number)} · ${l(a.customer_name)} (${I(Number(a.grand_total)-Number(a.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const a=document.getElementById("closeUpiMissing");if(a){a.onclick=T;return}const i=document.getElementById("upiInvSel"),o=document.getElementById("upiAmtInput");i.onchange=()=>{i.value&&(o.value=Number(i.value).toFixed(2))};const r=()=>{const c=Number(o.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!o.value)return $("Enter amount");const c=r();Qt(`Hello, please pay ₹${o.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!o.value)return $("Enter amount");ct(r())}}})}async function la(e,t){var r,c;const n=((r=t.boot)==null?void 0:r.business)||{},a=((c=t.boot)==null?void 0:c.current_user)||{},i=Lt(n.logo_url),o=[["Invoices","invoice",q.invoices,""],["Quotations","quotation",q.quotation,""],["Purchases","purchase",q.purchases,""],["E-Invoices","einvoice",q.einvoice,"Setup"],["eWay Bills","ewaybill",q.eway,"Setup"],["Debit Note","debit-note",q.debitnote,""],["Credit Note","credit-note",q.creditnote,""],["Payment Receipts","payment-receipt",q.receipts,""],["Delivery Challan","delivery-challan",q.challan,""]];e.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${l(a.name||"Owner")} · ${l(a.role||"Owner")}</div>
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
          ${i?`<img src="${l(i)}" alt="${l(n.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${l(n.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${l(a.email||a.mobile||"Account")})</span></span><span>›</span></button>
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
          ${o.map(([p,s,b,m])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${s}" data-label="${l(p)}">
              ${m?`<span class="badge-new">${m}</span>`:""}
              ${Yt(b,l(p))}
              <span class="tile-label">${l(p)}</span>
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
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${ce}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Kt(t),document.getElementById("setCompanyBtn").onclick=()=>Kt(t),document.getElementById("editBizProfileBtn").onclick=()=>ae(t),document.getElementById("addMoreBizBtn").onclick=()=>ae(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const p=await Dt();if(p)try{const s=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:p.dataBase64,folder:"logos",filename:p.filename})});await _("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:s.url})}),$("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(s){$(s.message)}},document.getElementById("setProfileBtn").onclick=()=>D({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${l(a.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${l(a.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${l(a.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${l(a.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${l(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>ae(t)}}),document.getElementById("setPasswordBtn").onclick=()=>ra(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>da(),document.getElementById("setPrefixBtn").onclick=()=>ca(t),document.getElementById("setFyBtn").onclick=()=>pa(),document.getElementById("setPrintBtn").onclick=()=>ua(t),document.getElementById("setBankBtn").onclick=()=>ma(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>ba(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>ya(t),document.getElementById("setServerBtn").onclick=()=>Ve(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var p,s;$("Checking for latest updates..."),window.__nbOtaStatus=(b,m)=>{b==="up_to_date"?$(`Already on latest version (${m||ce})`):b==="downloading"?$(`Downloading update v${m||""}...`):b==="native_apk_required"?$("New APK update available on website Settings"):b==="error"&&$(`Update check failed: ${m||"offline"}`)},(p=window.NestBooksNative)!=null&&p.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(s=window.NestBooksNative)!=null&&s.checkOtaUpdate||$("Refreshed latest data"),t.rerender()}catch(b){$((b==null?void 0:b.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(p=>{p.onclick=()=>va(p.dataset.key,p.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>D({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>D({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${l(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await kt({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function ae(e,t=!1){var a;const n=((a=e.boot)==null?void 0:a.business)||{};D({title:t?"Additional Business Details":"Edit Company Profile",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${l(n.name||"")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${l(n.pan||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${qt.map(i=>`<option ${i===n.state?"selected":""}>${l(i)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${l(n.phone||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${l(n.email||"")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${l(n.website||"")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${l(n.address||"")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${l(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const i=document.getElementById("editBizSheetForm");i.onsubmit=async o=>{o.preventDefault();const r={...n,...Object.fromEntries(new FormData(i).entries())};await _("/api/business",{method:"PUT",body:JSON.stringify(r)}),T(),$("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function ra(){D({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await _("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),T(),$("Password updated")}catch(n){$(n.message)}}}})}async function da(){const e=await _("/api/template-settings");let t="invoice";function n(){const a=e[t]||{},i=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];D({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([o,r])=>`<option value="${o}" ${t===o?"selected":""}>${r}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${i.map(([o,r])=>`<option value="${o}" ${(a.template_key||"classic")===o?"selected":""}>${l(r)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${l(a.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${l(a.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${a.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${a.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${a.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${a.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${a.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${l(a.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=r=>{t=r.target.value,n()};const o=document.getElementById("tplForm");o.onsubmit=async r=>{r.preventDefault();const c={doc_type:t,template_key:o.template_key.value,accent_color:o.accent_color.value,header_label:o.header_label.value,footer_note:o.footer_note.value,show_logo:o.show_logo.checked,show_hsn:o.show_hsn.checked,show_gst_breakup:o.show_gst_breakup.checked,show_bank_details:o.show_bank_details.checked,show_signature:o.show_signature.checked,show_terms:!0};await _("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),T(),$("Template saved & synced")}}})}n()}async function ca(e){const t=await _("/api/prefix-settings");D({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([a,i,o])=>`<div class="field"><label>${l(i)}</label><input class="input" name="${a}" value="${l(t[a]??o)}" placeholder="${o}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const a=document.getElementById("pfxForm");a.onsubmit=async i=>{i.preventDefault(),await _("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(a).entries()))}),T(),$("Prefix settings synced"),await e.reloadBoot()}}})}async function pa(){const e=await _("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");D({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async a=>{a.preventDefault(),await _("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),T(),$("Sequence reset setting saved")}}})}async function ua(e){const t=await _("/api/format-settings");D({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${t.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${t.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async a=>{a.preventDefault(),await _("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),T(),$("Print format saved"),await e.reloadBoot()}}})}function ma(e){var n;const t=((n=e.boot)==null?void 0:n.business)||{};D({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${l(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${l(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("bankSetForm");a.onsubmit=async i=>{i.preventDefault(),await _("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(a).entries())})}),T(),$("Bank details synced"),await e.reloadBoot()}}})}async function ba(){const e=await _("/api/auto-payment-reminder");D({title:"Auto Payment Reminders & Notifications",html:`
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
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async n=>{n.preventDefault(),await _("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),T(),$("Reminder settings saved")}}})}async function va(e,t){const a=(await _("/api/document-settings"))[e]||{};D({title:`${t} Settings`,html:`
      <form id="singleDocSetForm">
        ${e==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${a.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${a.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${a.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${a.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${a.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${a.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${l(t)} Settings</button>
      </form>`,onOpen:()=>{const i=document.getElementById("singleDocSetForm");i.onsubmit=async o=>{o.preventDefault();const r={...a,cash_discount:i.cash_discount.checked,additional_charges:i.additional_charges.checked,round_off:i.round_off.checked,show_signature:i.show_signature.checked};i.receive_payment&&(r.receive_payment=i.receive_payment.checked),i.party_balance&&(r.party_balance=i.party_balance.checked),await _("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:r})}),T(),$(`${t} settings synced`)}}})}function ya(e){let t="customers";function n(){var o,r,c;const i=(t==="customers"?((o=e.boot)==null?void 0:o.customers)||[]:t==="suppliers"?((r=e.boot)==null?void 0:r.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(p=>`<option value="${p.id}">${l(p.name)}</option>`).join("");D({title:"Merge Duplicate Records",html:`
        <div class="filter-chips" style="margin-bottom:12px">
          <button type="button" class="filter-chip ${t==="customers"?"active":""}" data-mt="customers">Buyers</button>
          <button type="button" class="filter-chip ${t==="suppliers"?"active":""}" data-mt="suppliers">Sellers</button>
          <button type="button" class="filter-chip ${t==="products"?"active":""}" data-mt="products">Products</button>
        </div>
        <form id="mergeForm">
          <div class="field"><label>Duplicate Record (Will be Merged &amp; Removed)</label><select class="select" name="source_id" required>${i}</select></div>
          <div class="field"><label>Primary Record (Keep &amp; Transfer Transactions)</label><select class="select" name="target_id" required>${i}</select></div>
          <p class="text-xs muted">All existing invoices/purchases linked to the duplicate record will be reassigned cleanly to the primary record.</p>
          <button type="submit" class="btn btn-danger" style="width:100%">Confirm &amp; Merge</button>
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(s=>{s.onclick=()=>{t=s.dataset.mt,n()}});const p=document.getElementById("mergeForm");p.onsubmit=async s=>{s.preventDefault();const b=Number(p.source_id.value),m=Number(p.target_id.value);if(!b||!m||b===m)return $("Select two different records to merge");await kt({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await _(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:m,duplicate_id:b,primary_id:m})}),T(),$("Records merged & synced"),await e.reloadBoot())}}})}n()}const fa=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],ga=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function ge(e){D({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${vt(K.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${dt.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${vt(K.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${vt(K.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${dt.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>ct(dt.phoneHref),document.getElementById("supWaBtn").onclick=()=>ct(dt.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>ct(`${dt.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{T(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{T(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{T(),e.navigate("help-center")}}})}function ha(e,t){e.innerHTML=`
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
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${dt.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${ga.map(([n,a])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${l(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${l(a)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${fa.map(([n,a])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${l(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${l(a)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>ge(t),document.getElementById("hcPhone").onclick=()=>ct(dt.phoneHref),document.getElementById("hcEmail").onclick=()=>ct(dt.mailtoHref),document.getElementById("hcWa").onclick=()=>ct(dt.whatsappUrl)}const ie={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Ae(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const n=String(e||"").replace(/\s*\(New\)$/i,"").trim();return ie[n]||ie[Object.keys(ie).find(a=>a.toLowerCase()===n.toLowerCase())]||"-"}function xa(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],a=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],i=m=>m<20?n[m]:`${a[Math.floor(m/10)]}${m%10?" "+n[m%10]:""}`,o=m=>{const d=Math.floor(m/100),f=m%100;return`${d?n[d]+" Hundred":""}${d&&f?" ":""}${f?i(f):""}`.trim()};let r=[];const c=Math.floor(t/1e7),p=Math.floor(t%1e7/1e5),s=Math.floor(t%1e5/1e3),b=t%1e3;return c&&r.push(`${i(c)} Crore`),p&&r.push(`${i(p)} Lakh`),s&&r.push(`${i(s)} Thousand`),b&&r.push(o(b)),`${r.join(" ")} Rupees Only`}function Pt(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function wa(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const n=String(e),a=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),i=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),o=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),r=n.match(/Branch[:\s-]*([^\n,|]+)/i),c=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:a?a[1].trim():n.trim(),ifsc:i?i[1].trim():"-",bank:o?o[1].trim():"-",branch:r?r[1].trim():"-"}}const ue={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!0,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!0,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function he(){try{const e=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...ue,...e}}catch{return{...ue}}}function De(e={}){const t={...he(),...e};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(t))}catch{}return t}function _a(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...ue}}function ot(e,t={},n="Tax Invoice",a=""){var O;const i=he();let o=a;if(!o)try{if(n==="Credit Note"||n==="Sales Return")o=localStorage.getItem("nb_cn_template")||"Classic";else if(n==="Purchase Invoice"||n==="Bill Of Supply")o=localStorage.getItem("nb_pur_template")||"Classic";else{const H=n==="Quotation"?"nb_quotation_template":n==="Debit Note"||n==="Purchase Return"?"nb_dn_template":n==="Delivery Challan"||n==="Inward Delivery Challan"?"nb_dc_template":"nb_invoice_template";o=localStorage.getItem(H)||localStorage.getItem("nb_invoice_template")||"Classic"}}catch{o="Classic"}const r=String(o||"Classic").toLowerCase(),c=Lt(t.logo_url),p=Lt(e.signature_url||""),s=e.items||[],b=Number(e.igst_total||0)>0,m=s.reduce((H,Y)=>H+Number(Y.quantity||0),0),d=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),f=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},y=wa(f.bank||t.bank_details,t.name),u=t.state||"",v=e.place_of_supply||e.customer_state||u,x=Ae(u,t.gstin),E=Ae(v,e.customer_gstin),N=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,B=String(N).split(/\r?\n/).filter(Boolean).map(H=>`<div>${l(H)}</div>`).join(""),k=Math.max(0,11-s.length),C=s.map((H,Y)=>{const et=Number(H.quantity||0),M=Number(H.rate||0),G=Number(H.gst_rate||0),J=Number(H.taxable_amount??et*M),Z=Number(H.cgst??(b?0:J*G/200)),V=Number(H.sgst??(b?0:J*G/200)),tt=Number(H.igst??(b?J*G/100:0)),lt=Number(H.total??J+Z+V+tt);return`
      <tr>
        <td class="c">${Y+1}</td>
        <td><strong>${l(H.product_name||H.description||"Item")}</strong>${H.description&&H.product_name?`<br><span class="muted">${l(H.description)}</span>`:""}</td>
        <td class="c">${l(H.hsn_sac||"-")}</td>
        <td class="r">${Pt(et)}</td>
        <td class="c">${l(H.unit||"PCS")}</td>
        <td class="r">${Pt(M)}</td>
        <td class="r">${I(J)}</td>
        ${b?`
          <td class="r">${G.toFixed(2)}%</td>
          <td class="r">${I(tt)}</td>
        `:`
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${I(Z)}</td>
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${I(V)}</td>
        `}
        <td class="r"><strong>${I(lt)}</strong></td>
      </tr>`}).join("")+Array.from({length:k}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${b?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),S=r==="tally",w=r==="clean",P=r==="detailed"||r==="modern",h=r==="minimal";if((n==="Delivery Challan"||n==="Inward Delivery Challan")&&!S&&!w&&!P&&!h){const H=nt=>new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(nt||0)),Y=s.map((nt,ln)=>{const xe=Number(nt.quantity||0),we=Number(nt.rate||0),_e=Number(nt.taxable_amount??xe*we),rn=Number(nt.total??_e);return`
        <tr>
          <td class="c">${ln+1}</td>
          <td><strong>${l(nt.product_name||nt.description||"Item")}</strong>${nt.description&&nt.product_name?`<br><span class="muted">${l(nt.description)}</span>`:""}</td>
          <td class="c">${Pt(xe)}</td>
          <td class="c">${l(nt.unit||"")}</td>
          <td class="r">${H(we)}</td>
          <td class="r">${H(_e)}</td>
          <td class="r"><strong>${H(rn)}</strong></td>
        </tr>`}).join(""),et=Math.max(0,14-s.length),M=Array.from({length:et}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),G=i.show_business_slogan?i.business_slogan||"Thank you for doing business with us":"",J=i.show_bottom_slogan?i.bottom_slogan||"Thank you for your business":"",Z=n.toUpperCase(),V=n==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",tt=n==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",lt=e.terms_conditions||t.terms_conditions||"1. This is an electronically generated document. 2. All disputes are subject to buyer city jurisdiction.",rt=String(lt).split(/\r?\n/).filter(Boolean).map(nt=>`<div>${l(nt)}</div>`).join(""),It=Number(e.taxable_total??e.grand_total??0),Et=Number(e.grand_total??It);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${l(n)} - ${l(e.number||"")}</title>
      <style>
        * { box-sizing: border-box; }
        body { font-family: Arial, Helvetica, sans-serif; color: #111827; margin: 0; padding: 16px 20px; font-size: 11.5px; line-height: 1.38; background: #fff; }
        .slogan-top { text-align: center; font-size: 10px; font-style: italic; color: #374151; margin-bottom: 6px; }
        .sheet { border: 1.5px solid #111827; width: 100%; min-height: 980px; display: flex; flex-direction: column; background: #fff; }
        .hdr { text-align: center; padding: 14px 16px 12px; border-bottom: 1px solid #111827; }
        .hdr-name { font-size: 16px; font-weight: 800; color: #111827; margin-bottom: 4px; }
        .hdr-sub { font-size: 11px; color: #1f2937; margin-bottom: 4px; }
        .hdr-contact { font-size: 11px; color: #1f2937; }
        .title-band { position: relative; background: #fdf7e7; border-bottom: 1px solid #111827; padding: 8px 12px; text-align: center; }
        .title-text { font-size: 16px; font-weight: 800; letter-spacing: 0.4px; color: #111827; }
        .orig-lbl { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); font-size: 10px; font-style: italic; color: #1f2937; }
        .meta-box { padding: 8px 12px; border-bottom: 1px solid #111827; }
        .meta-row { display: flex; justify-content: space-between; margin-bottom: 3px; font-size: 11px; }
        .meta-row:last-child { margin-bottom: 0; }
        .challan-for-band { background: #fdf7e7; border-bottom: 1px solid #111827; padding: 4px 12px; font-size: 11px; font-weight: 600; color: #111827; }
        .party-box { padding: 8px 12px 10px; border-bottom: 1.5px solid #111827; }
        .party-name { font-size: 13px; font-weight: 800; color: #111827; margin-bottom: 4px; }
        .state-pill { display: inline-block; border: 1px solid #6b7280; border-radius: 4px; padding: 1px 6px; font-size: 10.5px; color: #1f2937; }
        .items-wrap { position: relative; flex: 1; display: flex; flex-direction: column; }
        .wm-layer { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; overflow: hidden; }
        .wm-text { transform: rotate(-38deg); font-size: 30px; font-weight: 700; color: rgba(107, 114, 128, 0.25); letter-spacing: 1px; user-select: none; }
        table.dc-items { width: 100%; border-collapse: collapse; position: relative; z-index: 1; flex: 1; }
        table.dc-items th { border-bottom: 1px solid #111827; border-right: 1px solid #d1d5db; padding: 6px 6px; font-size: 11px; font-weight: 700; text-align: center; background: #fff; }
        table.dc-items th:last-child { border-right: none; }
        table.dc-items td { border-right: 1px solid #d1d5db; padding: 5px 6px; vertical-align: top; font-size: 11px; }
        table.dc-items td:last-child { border-right: none; }
        table.dc-items tr.blank-row td { height: 24px; }
        table.dc-items tfoot td { border-top: 1px solid #111827; border-bottom: 1px solid #111827; background: #fdf7e7; font-weight: 700; padding: 6px; font-size: 11px; }
        .c { text-align: center; }
        .r { text-align: right; }
        .muted { color: #4b5563; font-size: 10px; }
        .bottom-split { display: table; width: 100%; border-collapse: collapse; }
        .b-left { display: table-cell; width: 60%; vertical-align: top; border-right: 1px solid #111827; }
        .b-right { display: table-cell; width: 40%; vertical-align: top; }
        .words-box { padding: 8px 12px; border-bottom: 1px solid #111827; text-align: center; font-size: 11px; }
        .terms-box { padding: 8px 12px; font-size: 10.5px; }
        .tot-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; border-bottom: 1px solid #111827; font-size: 11px; }
        .tot-row.grand { font-size: 14px; font-weight: 800; padding: 8px 10px; }
        .sig-box { padding: 8px 12px; text-align: center; min-height: 116px; display: flex; flex-direction: column; justify-content: space-between; font-size: 10.5px; }
        .sig-line { border-top: 1px solid #111827; width: 82%; margin: 0 auto 4px; }
        .footer-note { text-align: center; font-size: 10px; font-style: italic; color: #374151; margin-top: 8px; }
        .made-pill { margin: 8px auto 0; display: table; background: #f3f4f6; border-radius: 8px; padding: 5px 12px; font-size: 10px; color: #374151; }
      </style>
    </head><body>
      ${G?`<div class="slogan-top">${l(G)}</div>`:""}
      <div class="sheet">
        <div class="hdr">
          <div class="hdr-name">${l(t.name||"Nest Books")}</div>
          <div class="hdr-sub">${l(t.address||u||"")}</div>
          <div class="hdr-contact">${t.phone?`📞 ${l(t.phone)}`:""}${t.email?` &nbsp; ✉ ${l(t.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${l(Z)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${V}</span><strong>${l(e.number||"1")}</strong></div>
          <div class="meta-row"><span>${tt}</span><strong>${U(e.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${l(u||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${l(e.customer_name||"Cash Sale")}</div>
          ${e.billing_address?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${l(e.billing_address)}</div>`:""}
          <span class="state-pill">State Code : ${l(E||"None")}</span>
        </div>
        <div class="items-wrap">
          <div class="wm-layer"><div class="wm-text">${l(t.name||"Nest Books")}</div></div>
          <table class="dc-items">
            <thead>
              <tr>
                <th style="width:42px">Sr.<br>No.</th>
                <th>Name of Product</th>
                <th style="width:52px">QTY</th>
                <th style="width:58px">Unit</th>
                <th style="width:74px">Rate</th>
                <th style="width:92px">Taxable Value</th>
                <th style="width:86px">Total</th>
              </tr>
            </thead>
            <tbody>
              ${Y}
              ${M}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${Pt(m)}</td>
                <td></td>
                <td></td>
                <td class="r">${It.toFixed(2)}</td>
                <td class="r">${H(Et)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${l(numberToWords(Et))} /-</div>
            </div>
            ${i.show_terms?`
              <div class="terms-box">
                <div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>
                ${rt}
              </div>
            `:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${H(It)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${H(Et)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${l(t.name||"Nest Books")}</div>
              </div>
              ${i.show_signature&&e.include_signature!==0&&p?`<img src="${l(p)}" alt="Signature" style="max-height:42px;margin:4px auto">`:'<div style="height:36px"></div>'}
              <div>
                <div class="sig-line"></div>
                <div>Authorised Signatory</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      ${J?`<div class="footer-note">${l(J)}</div>`:""}
      <div class="made-pill">Document Made From &nbsp;<strong>Nest Books</strong></div>
    </body></html>`}const F=S?"#f8fafc":"#dbeafe",R=w||h?"#cbd5e1":"#1e293b",g=`
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
    .sheet { border: ${w||h?"none":`1.5px solid ${R}`}; width: 100%; min-height: 1020px; display: flex; flex-direction: column; background: #fff; }
    .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: ${w?"2px solid #1e3a8a":`1.5px solid ${R}`}; gap: 12px; }
    .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { flex: 1; text-align: ${w||P?"left":"center"}; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid ${R}; background: ${F}; }
    .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
    .copy-box { width: 170px; border-left: 1px solid ${R}; background: ${S?"#fff":"#eff6ff"}; font-size: 9.5px; }
    .copy-row { display: flex; align-items: center; border-bottom: 1px solid #94a3b8; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 22px; text-align: center; font-weight: 700; border-right: 1px solid #94a3b8; padding: 2px 0; }
    .copy-lbl { padding: 2px 6px; }
    .grid-2 { display: table; width: 100%; border-collapse: collapse; border-bottom: 1.5px solid ${R}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 6px 8px; }
    .col-2 + .col-2 { border-left: 1.5px solid ${R}; }
    .kv-row { display: flex; margin-bottom: 2px; }
    .kv-k { width: 112px; color: #1e293b; }
    .kv-v { flex: 1; font-weight: 600; }
    .subhead { background: ${F}; font-weight: 800; text-align: ${w?"left":"center"}; padding: 4px 6px; border-bottom: 1px solid ${R}; font-size: 11px; }
    table.items { width: 100%; border-collapse: collapse; }
    table.items th { background: ${S?"#fff":"#dbeafe"}; border: ${w?"none":`1px solid ${R}`}; border-bottom: 1.5px solid ${w?"#1e3a8a":R}; padding: 4px 5px; font-size: 10px; text-align: center; }
    table.items td { border-left: ${w?"none":`1px solid ${R}`}; border-right: ${w?"none":`1px solid ${R}`}; ${w?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 5px; vertical-align: top; }
    ${P||!S&&!w?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #dbeafe; }":""}
    table.items tr.blank-row td { height: 22px; }
    table.items tfoot td { border-top: 1.5px solid ${R}; border-bottom: 1.5px solid ${R}; background: ${S||w?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 10px; }
    .bottom-grid { display: table; width: 100%; border-collapse: collapse; margin-top: auto; border-top: 1.5px solid ${R}; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${w?"none":`1.5px solid ${R}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .b-block { padding: 6px 8px; border-bottom: 1px solid ${R}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
    .tot-line.hi { background: ${S?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 12px; border-top: 1px solid ${R}; border-bottom: 1.5px solid ${R}; }
    .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-cell { display: table-cell; border: 1px solid ${R}; padding: 3px 6px; font-size: 10px; }
  `;let L=`
    <div class="top-banner">
      ${c?`<div class="logo-wrap"><img src="${l(c)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
        <div><strong>${l(t.address||"")}</strong></div>
        <div><strong>${l(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${l(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${l(t.gstin)}</strong></div>`:""}
      </div>
      ${w?`<div style="text-align:right"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${l(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;return S?L=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.5px">${l(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
          <div>${l(t.address||"")}</div>
          <div>${l(t.phone||"")}${t.email?` · ${l(t.email)}`:""}</div>
          ${t.gstin?`<div><strong>GSTIN: ${l(t.gstin)}</strong> &nbsp; State Code: ${l(x)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${l(e.customer_name||"-")}</div>
            <div>${l(e.billing_address||e.customer_address||"-")}</div>
            <div>GSTIN: ${l(e.customer_gstin||"-")} · State: ${l(v||"-")} (${l(E)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${U(e.invoice_date||e.quotation_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br>${U(e.valid_until||e.due_date||e.invoice_date)}</div><div class="meta-cell"><strong>Place of Supply</strong><br>${l(v||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(f.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(f.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${l(f.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br>${U(f.supply_date||e.invoice_date||e.quotation_date)}</div></div>
          </div>
        </div>
      </div>`:P&&(L=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff">${l(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2" style="display:flex;gap:10px;align-items:center">
          ${c?`<div class="logo-wrap"><img src="${l(c)}" alt="Logo"></div>`:""}
          <div>
            <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
            <div>${l(t.address||"")}</div>
            <div>${l(t.phone||"")} ${t.email?`· ${l(t.email)}`:""}</div>
            ${t.gstin?`<div><strong>GSTIN: ${l(t.gstin)}</strong> (Code: ${l(x)})</div>`:""}
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice Number"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${U(e.invoice_date||e.quotation_date)}</div><div class="meta-cell"><strong>Due / Valid</strong><br>${U(e.valid_until||e.due_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Place of Supply</strong><br>${l(v||"-")}</div><div class="meta-cell"><strong>Supply Date</strong><br>${U(f.supply_date||e.invoice_date)}</div><div class="meta-cell"><strong>Rev. Charge</strong><br>${l(f.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(f.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(f.vehicle_no||"-")}</div><div class="meta-cell"><strong>State Code</strong><br>${l(x)}</div></div>
          </div>
        </div>
      </div>
      <div style="padding:5px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
        <strong>Dispatch From (Consignor):</strong> ${l(t.name||"-")} · ${l(t.address||"-")} · State: ${l(u||"-")} (Code: ${l(x)})
      </div>`),`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${l(n)} - ${l(e.number||"")}</title>
<style>${g}</style>
</head>
<body>
  <div class="sheet" style="position:relative">
    ${i.show_watermark&&i.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${l(i.watermark)}</div>`:""}
    ${i.show_business_slogan&&i.business_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:3px 6px;border-bottom:1px solid #e2e8f0">▲ ${l(i.business_slogan)}</div>`:""}
    ${i.show_header?L:""}

    ${!S&&!w&&!P?`
    <div class="title-strip">
      <div class="title-main">${l(n.toUpperCase())}</div>
      ${i.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><div class="copy-chk">✓</div><div class="copy-lbl">Original for Recipient</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Duplicate for Transporter</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Triplicate for Supplier</div></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${l(f.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${l(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${U(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${l(u||"-")} &nbsp; State Code : ${l(x)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?U(e.valid_until):l(f.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${l(f.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${U(f.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${l(v||"-")}</span></div>
      </div>
    </div>
    <div style="padding:4px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
      <strong>Dispatch From (Consignor):</strong> ${l(t.name||"-")} · ${l(t.address||"-")} · State: ${l(u||"-")} (Code: ${l(x)})
    </div>
    `:""}

    ${w?`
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
        <div>State: ${l(v||"-")} (${l(E)})</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div class="kv-row"><span class="kv-k" style="width:85px">Number</span><span class="kv-v">: ${l(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Date</span><span class="kv-v">: ${U(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Supply</span><span class="kv-v">: ${l(v||"-")}</span></div>
      </div>
    </div>
    `:S?"":`
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${l(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${l(e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${l(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${l(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${l(v||"-")} &nbsp; State Code : ${l(E)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${l(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${l(e.shipping_address||e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${l(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${l(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${l(v||"-")} &nbsp; State Code : ${l(E)}</span></div>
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
          ${b?'<th colspan="2">IGST</th>':'<th colspan="2">CGST</th><th colspan="2">SGST</th>'}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${b?"<th>Rate</th><th>Amount</th>":"<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"}
        </tr>
      </thead>
      <tbody>${C}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Pt(m)}</td>
          <td colspan="2"></td>
          <td class="r">${I(e.taxable_total)}</td>
          ${b?`
            <td></td><td class="r">${I(e.igst_total)}</td>
          `:`
            <td></td><td class="r">${I(e.cgst_total)}</td>
            <td></td><td class="r">${I(e.sgst_total)}</td>
          `}
          <td class="r">${I(e.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    ${S?`
    <table class="items" style="margin-top:4px;border-top:1.5px solid #1e293b">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${l(((O=s[0])==null?void 0:O.hsn_sac)||"-")}</td>
          <td class="r">${Pt(m)}</td>
          <td class="r">${I(e.taxable_total)}</td>
          <td class="r">${b?`IGST ${I(e.igst_total)}`:`CGST ${I(e.cgst_total)} + SGST ${I(e.sgst_total)}`}</td>
          <td class="r"><strong>${I(d)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${l(xa(e.grand_total))}</div>
        </div>
        ${i.show_bank_upi?`
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank &amp; Payment Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${l(y.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${l(y.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${l(y.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${l(y.bank)}</span></div>
          ${t.upi_id?`<div class="kv-row"><span class="kv-k" style="width:130px">UPI ID</span><span class="kv-v">: ${l(t.upi_id)}</span></div>`:""}
        </div>`:""}
        ${i.show_terms?`
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${B}
          ${e.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${l(e.notes)}</div>`:""}
        </div>`:""}
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${I(e.taxable_total)}</span></div>
        ${b?`
          <div class="tot-line"><span>Add : IGST</span><span>${I(e.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${I(e.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${I(e.sgst_total)}</span></div>
        `}
        ${Number(e.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${I(e.cash_discount)}</span></div>`:""}
        ${Number(e.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${I(e.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${I(d)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${I(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${I(e.grand_total)}</span></div>
        ${i.show_signature?`
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${l(t.name||"Nest Books")}</strong></div>
          <div>${p?`<img src="${l(p)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory${i.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
        </div>`:""}
      </div>
    </div>
    ${i.show_bottom_slogan&&i.bottom_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:4px;border-top:1px solid #cbd5e1">${l(i.bottom_slogan)} · Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}const Ft=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function qe(e,t,n="all"){const a=`invoices:${n}`,i=t.getScreenState?t.getScreenState(a,{activeChip:"All",dateRange:"all",searchQ:""}):{};let o=i.activeChip||"All",r=i.dateRange||"all",c=i.searchQ||"",p=25;const s=()=>{var f;return(f=t.setScreenState)==null?void 0:f.call(t,a,{activeChip:o,dateRange:r,searchQ:c})};async function b(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const y=await _(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");d(y)}catch(f){$(f.message)}}function m(f){const y=String(f||"").toLowerCase();return y==="paid"?"ref-badge-status paid":y==="partial"?"ref-badge-status partial":y==="draft"||y==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function d(f){const y=f.filter(x=>{if(o==="E-Invoices"&&!String(x.invoice_type||"").toLowerCase().includes("e-invoice")&&!x.irn||o==="Export Invoices"&&!String(x.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(o)&&String(x.status)!==o||!St(x.invoice_date,r))return!1;if(c.trim()){const E=c.toLowerCase();return String(x.number||"").toLowerCase().includes(E)||String(x.customer_name||"").toLowerCase().includes(E)}return!0}),u=y.slice(0,p);if(n==="retail"&&!f.length){e.innerHTML=`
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
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(x=>`<button type="button" class="ref-chip ${o===x?"active":""}" data-ichip="${x}">${x}</button>`).join("")}
        </div>

        ${u.length?u.map(x=>{const E=Math.max(0,Number(x.grand_total)-Number(x.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${x.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${l(x.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(x.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${l(x.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${U(x.invoice_date)}</div>
              </div>
              <span class="${m(x.status)}">${l(x.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${x.id}" data-cid="${x.customer_id}" data-bal="${E}">
                <span>🧾</span>
                <span>${E<=0&&x.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${x.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${y.length>u.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${y.length-u.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=x=>{c=x.target.value,s(),d(f)},document.querySelectorAll("[data-ichip]").forEach(x=>{x.onclick=()=>{o=x.dataset.ichip,s(),d(f)}});const v=document.getElementById("loadMoreInvBtn");v&&(v.onclick=()=>{p+=25,d(f)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{D({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Ft.map(x=>`<button type="button" class="filter-chip ${r===x.id?"active":""}" data-fdr="${x.id}">${x.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(x=>`<button type="button" class="filter-chip ${o===x?"active":""}" data-fst="${x}">${x}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(x=>{x.onclick=()=>{r=x.dataset.fdr,s(),T(),d(f)}}),document.querySelectorAll("[data-fst]").forEach(x=>{x.onclick=()=>{o=x.dataset.fst,s(),T(),d(f)}})}})},document.querySelectorAll(".ref-inv-card").forEach(x=>{x.onclick=E=>{E.target.closest(".inv-card-pay")||E.target.closest(".inv-card-more")||Zt(Number(x.dataset.id),t,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(x=>{x.onclick=E=>{E.stopPropagation();const N=Number(x.dataset.bal||0);if(N<=0){Zt(Number(x.dataset.id),t,{onDone:b});return}gt("customer",{party_id:Number(x.dataset.cid),document_id:Number(x.dataset.id),amount:N},b,t)}}),document.querySelectorAll(".inv-card-more").forEach(x=>{x.onclick=E=>{E.stopPropagation(),en(Number(x.dataset.id),b,t)}})}b()}async function Zt(e,t,{onDone:n}={}){var y;const a=document.getElementById("nbDraftOverlay");a&&a.remove();const i=await _(`/api/invoices/${e}`),o=((y=t.boot)==null?void 0:y.business)||{},r=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=ot(i,o,r);Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0));const p=document.createElement("div");p.id="nbDraftOverlay",p.className="ref-overlay-page",p.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${l(i.number)} (${l(i.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(p);const s=document.getElementById("draftPdfFrame");s.srcdoc=c;const b=()=>{p.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{p.remove(),t.navigate("invoice-create",{editId:i.id})},document.getElementById("draftPrintBtn").onclick=()=>bt(c,i.number);const m=i.invoice_type==="Retail"?"retail_invoice":i.invoice_type==="Proforma"?"proforma_invoice":"invoice",d=xt(m,i.number,i.customer_name||o.name),f=wt(i.customer_name||o.name,o.name);document.getElementById("draftSharePdfBtn").onclick=()=>st({html:c,filename:d,title:`${r} ${i.number}`,text:f,phone:i.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>st({html:c,filename:d,title:`${r} ${i.number}`,text:f,phone:i.customer_phone||"",preferWhatsApp:!0})}async function en(e,t,n){var p;const a=await _(`/api/invoices/${e}`),i=((p=n.boot)==null?void 0:p.business)||{},o=Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0)),r=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=a.payments||[];D({title:`${a.number} (${a.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${l(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${U(a.invoice_date)} · Due: ${U(a.due_date)} · ${l(a.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${I(a.grand_total)}</strong> · Paid: <strong>${I(a.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${I(o)}</strong></div>
      </div>

      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.slice(0,5).map(s=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${l(s.product_name||s.description||"Item")} × ${s.quantity} ${l(s.unit||"")}</span>
              <strong>${I(s.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(s=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${U(s.payment_date)} · ${l(s.payment_mode||s.mode||"UPI")}</span>
              <strong style="color:#15803d">${I(s.amount)}</strong>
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
        <button type="button" class="btn btn-outline btn-sm" id="actInvPay" ${o<=0?"disabled":""}>${o<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvDup">Duplicate</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="actInvShareFile">Share File</button>
        <button type="button" class="btn btn-danger btn-sm" id="actInvDel">Delete</button>
      </div>
      ${a.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const s=ot(a,i,r),b=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",m=xt(b,a.number,a.customer_name||i.name),d=wt(a.customer_name||i.name,i.name);document.getElementById("actInvPrint").onclick=()=>bt(s,a.number),document.getElementById("actInvShareFile").onclick=()=>st({html:s,filename:m,title:`${r} ${a.number}`,text:d,phone:a.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{T(),n.navigate("invoice-create",{editId:a.id})},document.getElementById("actInvWa").onclick=()=>st({html:s,filename:m,title:`${r} ${a.number}`,text:d,phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{We({to:a.customer_email||"",subject:`${r} ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find ${r} ${a.number} (${U(a.invoice_date)}).
Grand Total: ${I(a.grand_total)}
Balance Due: ${I(o)}

Regards,
${i.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{T(),gt("customer",{party_id:a.customer_id,document_id:a.id,amount:o||a.grand_total},t,n)},document.getElementById("actInvDup").onclick=async()=>{const y=await _(`/api/invoices/${a.id}/duplicate`,{method:"POST",body:"{}"});T(),$(`Duplicated as ${y.number}`),t()};const f=document.getElementById("actInvCancel");f&&(f.onclick=async()=>{await kt({title:"Cancel Invoice",message:`Mark ${a.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await _(`/api/invoices/${a.id}/cancel`,{method:"POST",body:"{}"}),T(),$("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await kt({title:"Delete Invoice",message:`Move ${a.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await _(`/api/invoices/${a.id}`,{method:"DELETE"}),T(),$("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function $a(e,t){const n=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let a=n.qSearch||"",i=n.qStatus||"All",o=n.dateRange||"all",r=!!n.showFilters;const c=()=>{var m;return(m=t.setScreenState)==null?void 0:m.call(t,"quotations",{qSearch:a,qStatus:i,dateRange:o,showFilters:r})};async function p(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const m=await _("/api/quotations");b(m)}function s(m,d){const f=String(m||"Pending");return d==="All"?!0:d==="Pending"?f==="Pending"||f==="Draft"||f==="Sent":d==="Accepted"?f==="Accepted"||f==="Converted":d==="Cancelled"?f==="Cancelled"||f==="Rejected":f===d}function b(m){const d=m.filter(v=>!(!s(v.status,i)||!St(v.quotation_date,o)||a&&!String((v.number||"")+(v.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),f=!m.length&&!a&&i==="All"&&o==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${l(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${r?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(v=>`<button type="button" class="filter-chip ${o===v.id?"active":""}" data-qdr="${v.id}">${v.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(v=>`<button type="button" class="ref-chip ${i===v?"active":""}" data-qst="${v}">${v}</button>`).join("")}
        </div>

        ${f?`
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
        `:d.length?d.map(v=>`
          <div class="ref-inv-card q-card" data-id="${v.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(v.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(v.number)} · ${U(v.quotation_date)}${v.valid_until?` · Valid till ${U(v.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${I(v.grand_total)}</div>
                <span class="${mt(v.status)}" style="margin-top:4px;display:inline-block">${l(v.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const y=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=y;const u=document.getElementById("qEmptyCreateBtn");u&&(u.onclick=y),document.getElementById("qToggleFilterBtn").onclick=()=>{r=!r,c(),b(m)},document.getElementById("qSearchInp").oninput=v=>{a=v.target.value,c(),b(m)},document.querySelectorAll("[data-qdr]").forEach(v=>{v.onclick=()=>{o=v.dataset.qdr,c(),b(m)}}),document.querySelectorAll("[data-qst]").forEach(v=>{v.onclick=()=>{i=v.dataset.qst,c(),b(m)}}),document.querySelectorAll(".q-card").forEach(v=>{v.onclick=()=>Ba(Number(v.dataset.id),p,t)})}p()}async function ka(e,t,n={}){var d;const{onDone:a}=n,i=await _(`/api/quotations/${e}`),o=((d=t.boot)==null?void 0:d.business)||{},r=ot(i,o,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${l(i.number)}</h2>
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
    </div>`,document.body.appendChild(c);const p=document.getElementById("qDraftPdfFrame");p.srcdoc=r;const s=()=>{c.remove(),a&&a()};document.getElementById("qDraftCloseBtn").onclick=s,document.getElementById("qDraftDoneBtn").onclick=s,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:i.id})},document.getElementById("qDraftPrintBtn").onclick=()=>bt(r,i.number);const b=xt("quotation",i.number,i.customer_name||o.name),m=wt(i.customer_name||o.name,o.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>st({html:r,filename:b,title:`Quotation ${i.number}`,text:m,phone:i.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>st({html:r,filename:b,title:`Quotation ${i.number}`,text:m,phone:i.customer_phone||"",preferWhatsApp:!0})}async function Ba(e,t,n){var o;const a=await _(`/api/quotations/${e}`),i=((o=n.boot)==null?void 0:o.business)||{};D({title:`Quotation ${a.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${l(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${U(a.quotation_date)} · Valid: ${U(a.valid_until)} · Total: <strong>${I(a.grand_total)}</strong></div>
      </div>
      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.map(r=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${l(r.product_name||"Item")} × ${r.quantity}</span><strong>${I(r.total)}</strong></div>`).join("")}
        </div>`:""}
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="qPrintBtn">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qConvertBtn">${a.converted_invoice_id?"Converted":"Convert to Invoice"}</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="qWaBtn">WhatsApp</button>
        <button type="button" class="btn btn-outline btn-sm" id="qMailBtn">Email</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="qEditBtn">Edit</button>
        <button type="button" class="btn btn-danger btn-sm" id="qDelBtn">Delete</button>
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>bt(ot(a,i,"Quotation"),a.number);const r=document.getElementById("qConvertBtn");a.converted_invoice_id&&(r.disabled=!0),r.onclick=async()=>{const c=await _(`/api/quotations/${a.id}/convert`,{method:"POST",body:"{}"});T(),$(`Converted to Invoice ${c.number}`),await n.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>st({html:ot(a,i,"Quotation"),filename:xt("quotation",a.number,a.customer_name||i.name),title:`Quotation ${a.number}`,text:wt(a.customer_name||i.name,i.name),phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{We({subject:`Quotation ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find Quotation ${a.number} for ${I(a.grand_total)}.

Regards,
${i.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{T(),n.navigate("quotation-create",{editId:a.id})},document.getElementById("qDelBtn").onclick=async()=>{await kt({title:"Delete Quotation",message:`Archive ${a.number}?`,confirmLabel:"Delete",danger:!0})&&(await _(`/api/quotations/${a.id}`,{method:"DELETE"}),T(),$("Quotation moved to Restore Deleted Docs"),t())}}})}async function Sa(e,t){const n=t.getScreenState?t.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let a=n.q||"",i=n.dateRange||"all",o=!!n.showFilters;const r=()=>{var s;return(s=t.setScreenState)==null?void 0:s.call(t,"proforma",{q:a,dateRange:i,showFilters:o})};async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const s=await _("/api/invoices?type=Proforma");p(s)}function p(s){const b=s.filter(y=>!(!St(y.invoice_date,i)||a&&!String((y.number||"")+(y.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),m=!s.length&&!a&&i==="all";e.innerHTML=`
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
            <input id="pfSearchInp" value="${l(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${o?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(y=>`<button type="button" class="filter-chip ${i===y.id?"active":""}" data-pfdr="${y.id}">${y.label}</button>`).join("")}
          </div>
        `:""}

        ${m?`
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
        `:b.length?b.map(y=>`
          <div class="ref-inv-card pf-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(y.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(y.number)} · ${U(y.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${I(y.grand_total)}</div>
                <span class="${mt(y.status)}" style="margin-top:4px;display:inline-block">${l(y.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const d=()=>t.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=d;const f=document.getElementById("pfEmptyCreateBtn");f&&(f.onclick=d),document.getElementById("pfFilterBtn").onclick=()=>{o=!o,r(),p(s)},document.getElementById("pfSearchInp").oninput=y=>{a=y.target.value,r(),p(s)},document.querySelectorAll("[data-pfdr]").forEach(y=>{y.onclick=()=>{i=y.dataset.pfdr,r(),p(s)}}),document.querySelectorAll(".pf-card").forEach(y=>{y.onclick=()=>en(Number(y.dataset.id),c,t)})}c()}const Xt={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"}};async function Ia(e,t,n){const a=t.getScreenState?t.getScreenState(n.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let i=a.q||"",o=a.subType||"All",r=a.dateRange||"all",c=!!a.showFilters;const p=()=>{var m;return(m=t.setScreenState)==null?void 0:m.call(t,n.moduleKey,{q:i,subType:o,dateRange:r,showFilters:c})};async function s(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${l(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>t.back();const m=await _(`/api/module-records?module=${encodeURIComponent(n.moduleKey)}`);b(m)}function b(m){const d=m.filter(v=>{const E=(typeof v.data=="string"?(()=>{try{return JSON.parse(v.data)}catch{return{}}})():v.data||{}).sub_type||n.defaultSubType;return!(o!=="All"&&n.subMatch[o]&&E!==n.subMatch[o]||!St(v.record_date,r)||i&&!String((v.doc_number||"")+(v.party_name||"")+(v.title||"")).toLowerCase().includes(i.toLowerCase()))}),f=!m.length&&!i&&o==="All"&&r==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${l(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="dnSearchInp" value="${l(i)}" placeholder="${l(n.searchPlaceholder)}">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="dnFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${c?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(v=>`<button type="button" class="filter-chip ${r===v.id?"active":""}" data-dndr="${v.id}">${v.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${n.subTabs.map(v=>`<button type="button" class="ref-chip ${o===v?"active":""}" data-dnst="${v}">${v}</button>`).join("")}
        </div>

        ${f?n.emptyStyle==="challan"?`
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:56px 16px 24px;text-align:center">
            <svg width="160" height="110" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="20" y="48" width="44" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="10" y="64" width="54" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="30" y="80" width="38" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="122" y="34" width="38" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="128" y="52" width="42" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="124" y="70" width="32" height="10" rx="5" fill="#E5E7EB"/>
              <circle cx="163" cy="75" r="5" fill="#E5E7EB"/>
              <rect x="64" y="24" width="54" height="72" rx="6" fill="#F9FAFB" stroke="#D1D5DB" stroke-width="2" transform="rotate(-4 64 24)"/>
              <rect x="74" y="18" width="54" height="74" rx="6" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/>
              <path d="M112 18V32H128" fill="#E5E7EB"/>
              <rect x="82" y="36" width="34" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="48" width="36" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="60" width="36" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="72" width="26" height="5" rx="2.5" fill="#E5E7EB"/>
            </svg>
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${l(n.emptyHeading)}</div>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${l(n.ctaLabel)}</span>
            </button>
          </div>
        `:`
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
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px">${l(n.emptyHeading)}</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${l(n.ctaLabel)}</span>
            </button>
          </div>
        `:d.length?d.map(v=>`
          <div class="ref-inv-card dn-card" data-id="${v.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(v.party_name||v.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(v.doc_number||`${n.defaultDocPrefix}-${v.id}`)} · ${U(v.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${I(v.amount)}</div>
                <span class="${mt(v.status)}" style="margin-top:4px;display:inline-block">${l(v.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${l(n.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>t.back();const y=()=>t.navigate("invoice-create",{invoiceType:n.invoiceType});document.getElementById("dnCreateTopBtn").onclick=y;const u=document.getElementById("dnEmptyCreateBtn");u&&(u.onclick=y),document.getElementById("dnFilterBtn").onclick=()=>{c=!c,p(),b(m)},document.getElementById("dnSearchInp").oninput=v=>{i=v.target.value,p(),b(m)},document.querySelectorAll("[data-dndr]").forEach(v=>{v.onclick=()=>{r=v.dataset.dndr,p(),b(m)}}),document.querySelectorAll("[data-dnst]").forEach(v=>{v.onclick=()=>{o=v.dataset.dnst,p(),b(m)}}),document.querySelectorAll(".dn-card").forEach(v=>{v.onclick=()=>{const x=m.find(E=>String(E.id)===v.dataset.id);x&&nn(x,t,{moduleKey:n.moduleKey,onDone:s})}})}s()}function nn(e,t,n={}){var v;const{onDone:a}=n,i=n.moduleKey||e.module_key||"debit-notes",o=Xt[i]||Xt["debit-notes"],r=((v=t.boot)==null?void 0:v.business)||{},c=typeof e.data=="string"?(()=>{try{return JSON.parse(e.data)}catch{return{}}})():e.data||{},p=c.sub_type||o.defaultSubType,s=Array.isArray(c.items)&&c.items.length?c.items:[{product_name:e.title||p,quantity:1,unit:"NOS",rate:e.amount,total:e.amount}],b={number:e.doc_number||`${o.defaultDocPrefix}-${e.id}`,invoice_date:e.record_date,customer_name:e.party_name||"Party",billing_address:c.billing_address||"",customer_gstin:c.customer_gstin||"",customer_phone:c.customer_phone||"",taxable_total:c.taxable_total??e.amount,cgst_total:c.cgst_total||0,sgst_total:c.sgst_total||0,igst_total:c.igst_total||0,grand_total:e.amount,notes:e.notes||"",terms_conditions:c.terms_conditions||"",items:s},m=ot(b,r,p),d=document.createElement("div");d.className="ref-overlay-page",d.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${l(p)} ${l(b.number)}</h2>
      </div>
      <button type="button" id="dnDraftEditBtn" style="font-size:14px;font-weight:600;color:#111827">Edit</button>
    </div>
    <div style="flex:1;overflow:auto;background:#e5e7eb;padding:10px">
      <iframe id="dnDraftFrame" style="width:100%;height:76vh;border:0;background:#fff;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,0.08)"></iframe>
    </div>
    <div class="ref-sticky-footer">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="dnDraftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="dnDraftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="dnDraftShareBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="dnDraftDoneBtn">Done</button>
      </div>
    </div>`,document.body.appendChild(d),d.querySelector("#dnDraftFrame").srcdoc=m;const f=()=>{d.remove(),a&&a()};d.querySelector("#dnDraftCloseBtn").onclick=f,d.querySelector("#dnDraftDoneBtn").onclick=f,d.querySelector("#dnDraftEditBtn").onclick=()=>{d.remove(),t.navigate("invoice-create",{invoiceType:o.invoiceType,editModuleId:e.id})},d.querySelector("#dnDraftPrintBtn").onclick=()=>bt(m,b.number);const y=xt(o.pdfPrefix,b.number,b.customer_name||r.name),u=wt(b.customer_name||r.name,r.name);d.querySelector("#dnDraftShareBtn").onclick=()=>st({html:m,filename:y,title:`${p} ${b.number}`,text:u,phone:b.customer_phone||""}),d.querySelector("#dnDraftWaBtn").onclick=()=>st({html:m,filename:y,title:`${p} ${b.number}`,text:u,phone:b.customer_phone||"",preferWhatsApp:!0})}async function Ea(e,t,{moduleKey:n,title:a}){if(n==="proforma")return Sa(e,t);if(Xt[n])return Ia(e,t,Xt[n]);let i="",o="all";async function r(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(a)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const s=await _(`/api/module-records?module=${encodeURIComponent(n)}`);c(s)}function c(s){const b=s.filter(m=>!(!St(m.record_date,o)||i&&!String((m.title||"")+(m.party_name||"")+(m.doc_number||"")).toLowerCase().includes(i.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(a)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${l(i)}" placeholder="Search ${l(a)}...">
        <div class="filter-chips">
          ${Ft.map(m=>`<button type="button" class="filter-chip ${o===m.id?"active":""}" data-mdr="${m.id}">${m.label}</button>`).join("")}
        </div>
        ${b.length?b.map(m=>{var d;return`
          <div class="doc-card mod-rec-card" data-id="${m.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(m.title||m.doc_number||a)}</div><div class="text-xs muted">${l(m.party_name||((d=m.data)==null?void 0:d.party)||"-")} · ${U(m.record_date)}${m.doc_number?` · ${l(m.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${I(m.amount)}</div><span class="${mt(m.status)}">${l(m.status)}</span></div>
            </div>
            ${m.notes?`<div class="text-xs muted">${l(m.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${l(a)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=m=>{i=m.target.value,c(s)},document.querySelectorAll("[data-mdr]").forEach(m=>{m.onclick=()=>{o=m.dataset.mdr,c(s)}}),document.getElementById("modAddBtn").onclick=()=>p(null),document.querySelectorAll(".mod-rec-card").forEach(m=>{m.onclick=()=>{const d=s.find(f=>String(f.id)===m.dataset.id);d&&p(d)}})}async function p(s){var u,v;const b=((u=t.boot)==null?void 0:u.business)||{},m=typeof(s==null?void 0:s.data)=="string"?(()=>{try{return JSON.parse(s.data)}catch{return{}}})():(s==null?void 0:s.data)||{};let d=[];try{d=await _("/api/invoices")}catch{}const f=((v=t.boot)==null?void 0:v.customers)||[],y=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${l(m.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${l(m.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${l(m.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(m.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${l(m.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${l(m.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${l(m.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${l(m.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${l(m.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${l(m.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${l(m.valid_until||$t(Q(),15))}"></div>`:"";D({title:s?`Edit ${a}`:`New ${a}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${l((s==null?void 0:s.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${l((s==null?void 0:s.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${l((s==null?void 0:s.record_date)||Q())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${l((s==null?void 0:s.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((s==null?void 0:s.amount)||0)}"></div>
          </div>
          ${y()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(x=>`<option ${((s==null?void 0:s.status)||"Active")===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${l((s==null?void 0:s.notes)||"")}</textarea></div>
          ${s?`
            <div class="row-2" style="margin-bottom:8px">
              <button type="button" class="btn btn-outline btn-sm" id="modPrintBtn">Preview / PDF</button>
              <button type="button" class="btn btn-outline btn-sm" id="modWaBtn">WhatsApp</button>
            </div>
            ${n==="proforma-invoices"?'<button type="button" class="btn btn-dark btn-sm" style="width:100%;margin-bottom:8px" id="modConvertProformaBtn">Convert to Tax Invoice</button>':""}
          `:""}
          <div class="row-2">
            ${s?'<button type="button" class="btn btn-danger" id="modDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="modCancelBtn">Cancel</button>'}
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>`,onOpen:()=>{const x=document.getElementById("modCancelBtn");if(x&&(x.onclick=T),document.getElementById("modLinkCustBtn").onclick=()=>Jt({title:"Pick Customer",items:f,labelFn:B=>B.name,subFn:B=>B.gstin||B.phone||B.state||"",onSelect:B=>{document.getElementById("modPartyInp").value=B.name}}),document.getElementById("modLinkInvBtn").onclick=()=>Jt({title:"Link Existing Invoice",items:d,labelFn:B=>`${B.number} · ${B.customer_name||"Customer"}`,subFn:B=>`${U(B.invoice_date)} · ${I(B.grand_total)}`,onSelect:B=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${a} - ${B.number}`),document.getElementById("modPartyInp").value=B.customer_name||"",document.getElementById("modAmtInp").value=Number(B.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=B.number);const k=document.querySelector('#modRecForm input[name="linked_invoice"]');k&&(k.value=B.number)}}),s){document.getElementById("modPrintBtn").onclick=()=>{const k={number:s.doc_number||`${n.toUpperCase()}-${s.id}`,invoice_date:s.record_date,customer_name:s.party_name||"Party",taxable_total:s.amount,grand_total:s.amount,notes:s.notes,items:[{product_name:s.title||a,quantity:1,unit:"NOS",rate:s.amount,total:s.amount}]};bt(ot(k,b,a),k.number)},document.getElementById("modWaBtn").onclick=()=>{Qt(`${a}: ${s.title||s.doc_number}
Party: ${s.party_name||"-"}
Date: ${U(s.record_date)}
Amount: ${I(s.amount)}
- ${b.name||"Nest Books"}`)};const B=document.getElementById("modConvertProformaBtn");B&&(B.onclick=async()=>{var w,P;const k=f.find(h=>(h.name||"").toLowerCase()===(s.party_name||"").toLowerCase())||f[0],C=(P=(w=t.boot)==null?void 0:w.products)==null?void 0:P[0];if(!k||!C)return $("Ensure at least 1 customer and 1 product exist");const S=await _("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:k.id,invoice_type:"Tax",invoice_date:Q(),notes:`Converted from Proforma ${s.doc_number||s.title}`,items:[{product_id:C.id,quantity:1,rate:Number(s.amount||C.sale_price||0),gst_rate:Number(C.gst_rate??18)}]})});await _(`/api/module-records/${s.id}`,{method:"PUT",body:JSON.stringify({...s,status:"Completed"})}),T(),$(`Converted to Tax Invoice ${S.number}`),r()})}const E=document.getElementById("modRecForm");E.onsubmit=async B=>{B.preventDefault();const k=Object.fromEntries(new FormData(E).entries()),C=["title","doc_number","record_date","party_name","amount","status","notes"],S={};Object.entries(k).forEach(([P,h])=>{C.includes(P)||(S[P]=h)});const w={module_key:n,title:k.title,doc_number:k.doc_number,record_date:k.record_date,party_name:k.party_name,amount:Number(k.amount||0),status:k.status,notes:k.notes,data:S};s?await _(`/api/module-records/${s.id}`,{method:"PUT",body:JSON.stringify(w)}):await _("/api/module-records",{method:"POST",body:JSON.stringify(w)}),T(),$(`${a} saved`),r()};const N=document.getElementById("modDelBtn");N&&(N.onclick=async()=>{await _(`/api/module-records/${s.id}`,{method:"DELETE"}),T(),$("Moved to Restore Deleted Docs"),r()})}})}r()}async function Fe(e,t,n="customer",a="Payment Receipts"){const i=n==="customer",o=i?"Payment Receipt":"Payment Made",r=t.getScreenState?t.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let c=r.q||"",p=r.dateRange||"all",s=!!r.showFilters;const b=()=>{var f;return(f=t.setScreenState)==null?void 0:f.call(t,`pay:${n}`,{q:c,dateRange:p,showFilters:s})};async function m(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(o)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const f=await _(`/api/payments?party_type=${n}`);d(f)}function d(f){const y=f.filter(E=>!(!St(E.payment_date,p)||c&&!String((E.party_name||"")+(E.reference||"")+(E.payment_mode||E.mode||"")).toLowerCase().includes(c.toLowerCase()))),u=!f.length&&!c&&p==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(o)}</h1></div>
        <button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="paySearchInp" value="${l(c)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="payFilterToggleBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${s?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(E=>`<button type="button" class="filter-chip ${p===E.id?"active":""}" data-pdr="${E.id}">${E.label}</button>`).join("")}
          </div>
        `:""}

        ${u?`
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:74px 16px 24px;text-align:center">
            <svg width="110" height="96" viewBox="0 0 110 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M16 24C16 19.58 19.58 16 24 16H42L48 24H86C90.42 24 94 27.58 94 32V74C94 78.42 90.42 82 86 82H24C19.58 82 16 78.42 16 74V24Z" fill="#D1D5DB"/>
              <rect x="26" y="10" width="58" height="44" rx="4" fill="#F8FAFC" stroke="#CBD5E1"/>
              <line x1="36" y1="22" x2="74" y2="22" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
              <line x1="36" y1="32" x2="74" y2="32" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
              <line x1="36" y1="42" x2="62" y2="42" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
              <path d="M12 38H98L92 80C91.5 83 89 85 86 85H24C21 85 18.5 83 18 80L12 38Z" fill="#CBD5E1"/>
              <rect x="38" y="58" width="34" height="8" rx="4" fill="#9CA3AF"/>
            </svg>
            <div style="font-size:18px;font-weight:500;color:#475569;margin-top:14px">There are currently no files</div>
            <div style="font-size:14px;color:#64748b;margin-top:4px">${i?"Create New Payment Receipt":"Create New Payment Made"}</div>
            <button type="button" class="btn btn-primary" id="payEmptyCreateBtn" style="margin-top:20px;padding:12px 26px;border-radius:999px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>+</span><span>Create New Receipt</span>
            </button>
          </div>
        `:y.length?y.map(E=>`
          <div class="ref-inv-card pay-row-card" data-id="${E.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(E.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${E.reference?`#${l(E.reference)} · `:""}${U(E.payment_date)} · ${l(E.payment_mode||E.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${i?"#16a34a":"#dc2626"}">${I(E.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const v=()=>t.navigate(i?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=v;const x=document.getElementById("payEmptyCreateBtn");x&&(x.onclick=v),document.getElementById("payFilterToggleBtn").onclick=()=>{s=!s,b(),d(f)},document.getElementById("paySearchInp").oninput=E=>{c=E.target.value,b(),d(f)},document.querySelectorAll("[data-pdr]").forEach(E=>{E.onclick=()=>{p=E.dataset.pdr,b(),d(f)}}),document.querySelectorAll(".pay-row-card").forEach(E=>{E.onclick=()=>{var w;const N=y.find(P=>String(P.id)===E.dataset.id);if(!N)return;const B=N.payment_mode||N.mode||"Cash",k=((w=t.boot)==null?void 0:w.business)||{},C={number:N.reference||`REC-${N.id}`,invoice_date:N.payment_date,customer_name:N.party_name,taxable_total:N.amount,grand_total:N.amount,items:[{product_name:`${i?"Payment Receipt":"Payment"} (${B})${N.reference?` · ${N.reference}`:""}`,quantity:1,unit:"NOS",rate:N.amount,total:N.amount}]},S=ot(C,k,o);D({title:`${i?"Payment Receipt":"Payment Voucher"} #${N.reference||N.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${l(N.party_name||"-")}</div>
              <div class="text-xs muted">${U(N.payment_date)} · Mode: ${l(B)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${I(N.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>bt(S,C.number),document.getElementById("pRecWaBtn").onclick=()=>st({html:S,filename:xt("payment_receipt",C.number,N.party_name||k.name),title:`${o} ${C.number}`,text:wt(N.party_name||k.name,k.name),preferWhatsApp:!0})}})}})}m()}async function Pa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const a=await _("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.customer_name)}</div><div class="text-xs muted">${l(i.number)} · ${U(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${I(i.grand_total)}</div><span class="${mt(i.status)}">${l(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${i.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>Na(n,t),e.querySelectorAll(".so-conv").forEach(i=>{i.onclick=async()=>{await _(`/api/sales-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),$("Converted to Invoice"),await t.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(i=>{i.onclick=async()=>{await _(`/api/sales-orders/${i.dataset.id}`,{method:"DELETE"}),$("Moved to trash"),n()}})}n()}function Na(e,t){var r,c,p;const n=((r=t.boot)==null?void 0:r.customers)||[],a=((c=t.boot)==null?void 0:c.products)||[],i={customer_id:((p=n[0])==null?void 0:p.id)||"",order_date:Q(),due_date:$t(Q(),10),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].sale_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function o(){D({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(s=>`<option value="${s.id}" ${String(s.id)===String(i.customer_id)?"selected":""}>${l(s.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${i.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${i.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((s,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${l(s.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${s.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${s.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=s=>{i.customer_id=s.target.value},document.getElementById("soDate").onchange=s=>{i.order_date=s.target.value},document.getElementById("soDue").onchange=s=>{i.due_date=s.target.value},document.getElementById("soAddItemBtn").onclick=()=>Jt({title:"Add Product",items:a,labelFn:s=>s.name,subFn:s=>`${I(s.sale_price||0)} · Stock ${Number(s.current_stock??0)}`,onSelect:s=>{i.items.push({product_id:s.id,product_name:s.name,quantity:1,rate:Number(s.sale_price||0),gst_rate:Number(s.gst_rate??18)}),o()}}),document.querySelectorAll(".so-rem").forEach(s=>{s.onclick=()=>{i.items.length>1&&(i.items.splice(Number(s.dataset.idx),1),o())}}),document.querySelectorAll(".so-qty").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].quantity=Number(s.value||1)}}),document.querySelectorAll(".so-rate").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].rate=Number(s.value||0)}}),document.getElementById("soForm").onsubmit=async s=>{s.preventDefault(),await _("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(i.customer_id),order_date:i.order_date,due_date:i.due_date,items:i.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),T(),$("Sales Order saved"),e()}}})}o()}function Ca(e=""){const t=String(e||"").split(",").map(i=>i.trim()).filter(Boolean);let n="",a="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const i=t[t.length-1].match(/(\d{6})/);i&&(n=i[1])}return t.length>=2&&(a=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:a,pincode:n}}async function Ta(e,t,n={}){var B;const a=((B=t.boot)==null?void 0:B.business)||{},i=n.editId||null,o=n.editModuleId||null,r=n.invoiceType||"Tax";let c=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,p=!1,s=!0,b=null;const m={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:Q(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let d={invoice_type:r,sub_type:r==="PurchaseInvoice"?"Purchase Invoice":r==="DeliveryChallan"?"Delivery Challan":r==="CreditNote"?"Credit Note":r==="DebitNote"?"Debit Note":"",retail_prefix:"",customer_id:"",number:"",invoice_date:Q(),due_date:r==="Retail"?Q():$t(Q(),15),place_of_supply:a.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:r==="Retail"?"This is an electronically generated document.":a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:n.attachmentUrl||"",payment_status:r==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:r==="Retail"?"Cash":"UPI",extra:m,items:[]};function f(k){var w,P,h,A;const S=(d.invoice_type==="PurchaseInvoice"?((w=t.boot)==null?void 0:w.suppliers)||[]:((P=t.boot)==null?void 0:P.customers)||[]).find(F=>String(F.id)===String(k));S&&(d.customer_gstin=S.gstin||"",d.billing_address=S.billing_address||S.address||"",d.shipping_address=S.shipping_address||S.billing_address||S.address||"",d.place_of_supply=S.state||((A=(h=t.boot)==null?void 0:h.business)==null?void 0:A.state)||"Andhra Pradesh")}if(i)try{const k=await _(`/api/invoices/${i}`);d={...d,invoice_type:k.invoice_type||"Tax",customer_id:k.customer_id,number:k.number||"",invoice_date:k.invoice_date||Q(),due_date:k.due_date||$t(Q(),15),place_of_supply:k.place_of_supply||a.state||"Andhra Pradesh",billing_address:k.billing_address||k.customer_address||"",shipping_address:k.shipping_address||"",customer_gstin:k.customer_gstin||"",cash_discount:Number(k.cash_discount||0),additional_charges:Number(k.additional_charges||0),round_off_auto:Number(k.round_off||0)!==0,terms_conditions:k.terms_conditions||a.terms_conditions||d.terms_conditions,notes:k.notes||"",include_signature:k.include_signature!==0,attachment_url:k.attachment_url||"",payment_status:k.status||"Unpaid",items:(k.items||[]).map(C=>({product_id:C.product_id,name:C.product_name||"",hsn_sac:C.hsn_sac||"",quantity:Number(C.quantity||1),unit:C.unit||"PCS",rate:Number(C.rate||0),discount_rate:Number(C.discount_rate||0),gst_rate:Number(C.gst_rate||0)}))}}catch(k){$(k.message)}else if(o)try{const S=(await _(`/api/module-records?module=${encodeURIComponent(r==="DeliveryChallan"?"delivery-challans":r==="CreditNote"?"credit-notes":"debit-notes")}`)).find(w=>String(w.id)===String(o));if(S){const w=typeof S.data=="string"?(()=>{try{return JSON.parse(S.data)}catch{return{}}})():S.data||{};d={...d,sub_type:w.sub_type||d.sub_type,customer_id:w.customer_id||"",number:S.doc_number||"",invoice_date:S.record_date||Q(),billing_address:w.billing_address||"",customer_gstin:w.customer_gstin||"",notes:S.notes||"",terms_conditions:w.terms_conditions||d.terms_conditions,items:Array.isArray(w.items)?w.items.map(P=>({product_id:P.product_id,name:P.product_name||P.name||"Item",hsn_sac:P.hsn_sac||"",quantity:Number(P.quantity||1),unit:P.unit||"PCS",rate:Number(P.rate||0),discount_rate:Number(P.discount_rate||0),gst_rate:Number(P.gst_rate||0)})):[]}}}catch(k){$(k.message)}function y(){var H;const k=((H=t.boot)==null?void 0:H.business)||a,C=(d.place_of_supply||k.state)&&k.state&&d.place_of_supply!==k.state;let S=0,w=0,P=0,h=0,A=0,F=0;const R=d.items.map(Y=>{const et=Number(Y.quantity||0),M=Number(Y.rate||0),G=Number(Y.discount_rate||0),J=Number(Y.gst_rate||0),Z=d.tax_inclusive&&J>0?M/(1+J/100):M,V=et*Z,tt=V*(G/100),lt=Math.max(0,V-tt),rt=lt*(J/100),It=C?rt:0,Et=C?0:rt/2,nt=C?0:rt/2;return S+=V,w+=tt,P+=lt,h+=Et,A+=nt,F+=It,{...Y,effective_rate:Number(Z.toFixed(4)),taxable_amount:lt,cgst:Et,sgst:nt,igst:It,total:lt+rt}}),g=P+h+A+F-Number(d.cash_discount||0)+Number(d.additional_charges||0),L=d.round_off_auto?Math.round(g)-g:0,O=Math.max(0,g+L);return{interState:C,subtotal:S,discountTotal:w,taxable:P,cgst:h,sgst:A,igst:F,roundOff:L,grand:O,computedItems:R}}function u(k){const C=d.items[k];C&&D({title:`Edit ${C.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${C.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${ee.map(S=>`<option ${S===C.unit?"selected":""}>${S}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${C.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${C.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${Mt.map(S=>`<option value="${S}" ${Number(C.gst_rate)===S?"selected":""}>${S}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l(C.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=S=>{S.preventDefault();const w=Object.fromEntries(new FormData(S.target).entries());d.items[k]={...C,quantity:Number(w.quantity||1),unit:w.unit,rate:Number(w.rate||0),discount_rate:Number(w.discount_rate||0),gst_rate:Number(w.gst_rate||0),hsn_sac:w.hsn_sac},T(),v()}}})}function v(){var H,Y,et;if(d.invoice_type==="Retail"){E();return}const k=((H=t.boot)==null?void 0:H.business)||{},C=d.invoice_type==="PurchaseInvoice"?((Y=t.boot)==null?void 0:Y.suppliers)||[]:((et=t.boot)==null?void 0:et.customers)||[],S=y(),w=C.find(M=>String(M.id)===String(d.customer_id)),P=d.invoice_type==="Retail"?"Retail Invoice":d.invoice_type==="Proforma"?"Proforma Invoice":d.invoice_type==="DebitNote"?"Debit Note":d.invoice_type==="CreditNote"?d.sub_type||"Credit Note":d.invoice_type==="DeliveryChallan"?d.sub_type||"Delivery Challan":d.invoice_type==="PurchaseInvoice"?d.sub_type||"Purchase Invoice":d.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",h=d.invoice_type==="Proforma",A=d.invoice_type==="DebitNote",F=d.invoice_type==="CreditNote",R=d.invoice_type==="DeliveryChallan",g=d.invoice_type==="PurchaseInvoice",L=A||F||R,O=i||o?g?"Edit Purchase Invoice":R?`Edit ${d.sub_type||"Delivery Challan"}`:F?"Edit Credit Note":A?"Edit Debit Note":h?"Edit Proforma Invoice":"Edit Invoice":g?"Create Purchase Invoice":R?`Create ${d.sub_type||"Delivery Challan"}`:F?"Create Credit Note":A?"Create Debit Note":h?"Create Proforma Invoice":"Create Invoice";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${l(O)}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      ${F?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${M}" ${(d.sub_type||"Credit Note")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:R?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${M}" ${(d.sub_type||"Delivery Challan")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:g?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice","Bill Of Supply"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${M}" ${(d.sub_type||"Purchase Invoice")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${l(P)}</span>
            <span style="font-size:13px">▾</span>
          </button>
        </div>
      `}

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice / Voucher No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">${L||g?`<strong style="color:#31398c">${l(d.number||"1")}</strong>`:`Invoice No: <strong style="color:#31398c">${l(d.number||"Auto")}</strong>`}</div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${U(d.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${l(k.name||"My Company")}</div>
              ${k.gstin?`<div class="text-xs muted">GSTIN: ${l(k.gstin)} · ${l(k.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${d.shipping_address?F||g?"✓ Shipping Address":"✓ Dispatch Address":F||g?"+ Shipping Address":"+ Dispatch Address"}
            </button>
          </div>
        </div>

        <!-- Block 3: Buyer / Seller Details -->
        <div class="ref-block">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
            <span>👤</span><span>${g?"Seller Details":"Buyer Details"}</span>
          </div>
          ${w?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${l(w.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${w.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${l(w.gstin)}</div>`:""}
              ${d.billing_address?`<div class="text-xs muted" style="margin-top:2px">${l(d.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${l(d.place_of_supply)}</div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${g?"+ Add Seller":"+ Select Buyer"}</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${d.items.length?`(${d.items.length})`:""}</span>
            </div>
            ${d.items.length?`<label class="text-xs muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="invTaxIncChk" ${d.tax_inclusive?"checked":""}> Tax Incl.</label>`:""}
          </div>

          ${S.computedItems.map((M,G)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${l(M.name)}</strong>
                <strong style="font-size:14px;color:#111827">${I(M.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${M.quantity} ${l(M.unit)} × ${I(M.rate)} · GST ${M.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${G}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${G}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${!i&&!L&&!g?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(d.record_payment_amount||0)>0?`✓ Received ${I(d.record_payment_amount)} (${l(d.record_payment_mode)})`:"+ Receive Payment"}
            </button>
          </div>
        `:""}

        <!-- Collapsible Optional Details (Images 3, 8, 9) -->
        <div class="ref-block" style="padding-top:10px;padding-bottom:10px">
          <button type="button" id="toggleOptionalBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${s?"▾":"▸"}</span>
          </button>

          ${s?`
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🚚</span><span style="font-size:15px">Transport Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${d.extra.vehicle_no||d.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            ${R||g?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${d.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            ${g?`
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Purchase Document</span></div>
                <button type="button" id="optAttachDocBtn" style="width:104px;height:124px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden">
                  ${d.attachment_url?`<img src="${l(Lt(d.attachment_url))}" alt="Attached bill" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
                </button>
              </div>
            `:""}

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${d.extra.additional_fields.map((M,G)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(M.label)}:</strong> ${l(M.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${G}" style="color:#dc2626">✕</button>
                </div>
              `).join("")}
              <button type="button" id="optAddFieldBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:600;font-size:13px;padding-left:6px">
                <span style="background:#31398c;color:#fff;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:14px">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📄</span><span style="font-size:15px">Other Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${d.cash_discount||d.additional_charges||d.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${k.bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${l(d.terms_conditions.split(`
`).slice(0,2).join(`
`))}</span>
                <span>▾</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>✍</span><span style="font-size:15px">Signature and Stamp</span></div>
              <button type="button" class="btn-pill-indigo" id="optSigBtn">${d.include_signature?"Enabled":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <!-- Sticky Bottom Amount & Save Bar -->
      <div class="ref-sticky-footer">
        <button type="button" id="totBreakupBtn" style="width:100%;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;font-size:15px;color:#111827">
          <span>Total Invoice Amount</span>
          <span style="color:#16a34a">↙</span>
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(S.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${i||o?g?"Update Purchase Invoice":L?"Update":h?"Update Proforma Invoice":"Update Invoice":g?"Save Purchase Invoice":L?"Save":h?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,x()}function x(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{var R;const h=y(),A=(((R=t.boot)==null?void 0:R.customers)||[]).find(g=>String(g.id)===String(d.customer_id)),F={number:d.number||"INV1",invoice_date:d.invoice_date,due_date:d.due_date,invoice_type:d.invoice_type,customer_name:(A==null?void 0:A.name)||"Sample Buyer",billing_address:d.billing_address||(A==null?void 0:A.billing_address)||"",customer_gstin:d.customer_gstin||(A==null?void 0:A.gstin)||"",customer_phone:(A==null?void 0:A.phone)||"",customer_state:d.place_of_supply,taxable_total:h.taxable,cgst_total:h.cgst,sgst_total:h.sgst,igst_total:h.igst,grand_total:h.grand,terms_conditions:d.terms_conditions,include_signature:d.include_signature?1:0,items:h.computedItems.map(g=>({product_name:g.name,hsn_sac:g.hsn_sac,quantity:g.quantity,unit:g.unit,rate:g.rate,discount_rate:g.discount_rate,gst_rate:g.gst_rate,total:g.total}))};Aa(t,F,d,()=>v())},document.querySelectorAll('input[name="cnSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(d.sub_type=h.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(d.sub_type=h.value,v())}}),document.querySelectorAll('input[name="purSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(d.sub_type=h.value)}});const k=document.getElementById("optAttachDocBtn");k&&(k.onclick=async()=>{const h=await Dt();if(!h)return;const A=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:h.dataBase64,folder:"purchases",filename:h.filename})});d.attachment_url=A.url,$("Purchase document attached"),v()});const C=document.getElementById("optNotesBtn");C&&(C.onclick=()=>{D({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${l(d.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=h=>{h.preventDefault(),d.notes=h.target.notes.value.trim(),T(),v()}}})});const S=document.getElementById("invTypePickBtn");S&&(S.onclick=()=>{D({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(h=>{h.onclick=()=>{var A;if(d.invoice_type=h.dataset.picktype,d.invoice_type==="Retail"){const F=(((A=t.boot)==null?void 0:A.customers)||[]).find(R=>/cash|walk[-\s]?in/i.test(R.name||""));F&&!d.customer_id&&(d.customer_id=F.id,f(F.id)),d.payment_status="Paid"}T(),v()}})}})}),document.getElementById("invMetaBlockBtn").onclick=()=>{D({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${l(d.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(h=>`<option ${d.payment_status===h?"selected":""}>${h}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${l(d.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${l(d.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${qt.map(h=>`<option ${h===d.place_of_supply?"selected":""}>${l(h)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=h=>{h.preventDefault();const A=Object.fromEntries(new FormData(h.target).entries());d.number=A.number,d.payment_status=A.payment_status,d.invoice_date=A.invoice_date,d.due_date=A.due_date,d.place_of_supply=A.place_of_supply,T(),v()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>Bt(t,()=>v()),document.getElementById("invDispatchBtn").onclick=()=>{D({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${l(d.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${l(d.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=h=>{h.preventDefault(),d.billing_address=h.target.billing.value,d.shipping_address=h.target.shipping.value,T(),v()}}})},document.getElementById("selectBuyerBtn").onclick=()=>Rt(t,h=>{d.customer_id=h.id,f(h.id),v()},{mode:d.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>te(t,d.items,h=>{d.items=h,v()});const w=document.getElementById("invTaxIncChk");w&&(w.onchange=h=>{d.tax_inclusive=h.target.checked,v()}),document.querySelectorAll(".edit-line-btn").forEach(h=>{h.onclick=()=>u(Number(h.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(h=>{h.onclick=()=>{d.items.splice(Number(h.dataset.idx),1),v()}});const P=document.getElementById("recPaySheetBtn");P&&(P.onclick=()=>{const h=y().grand;D({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${l(d.record_payment_amount||(h?h.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(A=>`<option ${d.record_payment_mode===A?"selected":""}>${A}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=A=>{A.preventDefault();const F=Number(A.target.amount.value||0);d.record_payment_amount=F>0?String(F):"",d.record_payment_mode=A.target.mode.value,F>=h&&h>0?d.payment_status="Paid":F>0&&(d.payment_status="Partial"),T(),v()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{s=!s,v()},s&&(document.getElementById("optTransportBtn").onclick=()=>{D({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${l(d.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(d.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${l(d.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${d.extra.reverse_charge==="No"?"selected":""}>No</option><option ${d.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=h=>{h.preventDefault();const A=Object.fromEntries(new FormData(h.target).entries());d.extra={...d.extra,...A},T(),v()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{D({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=h=>{h.preventDefault(),d.extra.additional_fields.push({label:h.target.label.value,value:h.target.value.value}),T(),v()}}})},document.querySelectorAll(".rem-add-field").forEach(h=>{h.onclick=()=>{d.extra.additional_fields.splice(Number(h.dataset.i),1),v()}}),document.getElementById("optOtherBtn").onclick=()=>{D({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${d.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${d.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${d.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${l(d.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=h=>{h.preventDefault(),d.cash_discount=Number(h.target.cash_discount.value||0),d.additional_charges=Number(h.target.additional_charges.value||0),d.round_off_auto=h.target.round_off.checked,d.notes=h.target.notes.value,T(),v()}}})},document.getElementById("optBankBtn").onclick=()=>{var A;const h=((A=t.boot)==null?void 0:A.business)||{};D({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${l(h.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${l(h.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async F=>{F.preventDefault(),await _("/api/business",{method:"PUT",body:JSON.stringify({...h,bank_details:F.target.bank_details.value,upi_id:F.target.upi_id.value})}),await t.reloadBoot(),T(),$("Bank details saved"),v()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{D({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${l(d.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=h=>{h.preventDefault(),d.terms_conditions=h.target.terms.value,T(),v()}}})},document.getElementById("optSigBtn").onclick=()=>{D({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${d.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=h=>{d.include_signature=h.target.checked,v()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const h=y();D({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${I(h.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${I(h.taxable)}</strong></div>
          ${h.interState?`<div class="list-row"><span>IGST</span><strong>${I(h.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${I(h.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${I(h.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${I(h.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${I(h.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>N()}function E(){var F,R;const k=((F=t.boot)==null?void 0:F.business)||{},C=((R=t.boot)==null?void 0:R.customers)||[],S=y(),w=C.find(g=>String(g.id)===String(d.customer_id)),P=Number((S.cgst+S.sgst+S.igst).toFixed(2)),h=g=>Number(g||0).toFixed(2),A=g=>Number(g||0)%1===0?String(Number(g||0)):Number(g||0).toFixed(2);if(e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${b?"Retail Invoice":i?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${b?"Update":i?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${l(d.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${l(d.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${l(d.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${b?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${l(k.name||"Flybirdmedia")}</div>
            ${k.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${l(k.address)}</div>`:""}
            ${k.state?`<div class="text-sm muted">${l(k.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${w?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${l(w.name)}</div>
                ${w.phone||w.email?`<div class="text-xs muted">${l(w.phone||w.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${d.items.map((g,L)=>{const O=Number(g.quantity||0)*Number(g.rate||0)*(1-Number(g.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${l(g.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${L}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${L}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${A(g.quantity)} x ${A(g.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${A(O)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${d.items.length>0||b?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${h(S.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${h(S.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${h(P)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${h(P)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${h(S.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${l(d.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${l(d.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${l(d.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${l(d.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${l(d.terms_conditions)}">
        </div>
      </div>

      ${b?`
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      `:""}
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=g=>{d.invoice_date=g.target.value},document.getElementById("retPrefixInp").oninput=g=>{d.retail_prefix=g.target.value},document.getElementById("retNoInp").oninput=g=>{d.number=g.target.value},document.getElementById("retEditBizBtn").onclick=()=>Bt(t,()=>v()),document.getElementById("retAddBuyerBtn").onclick=()=>Da(t,g=>{d.customer_id=g.id,f(g.id),v()}),document.getElementById("retPickBuyerListBtn").onclick=()=>Rt(t,g=>{d.customer_id=g.id,f(g.id),v()}),document.getElementById("retAddProdBtn").onclick=()=>te(t,d.items,g=>{d.items=g,v()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(g=>{g.onclick=()=>u(Number(g.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(g=>{g.onclick=()=>{d.items.splice(Number(g.dataset.idx),1),v()}}),document.getElementById("retOptF1").oninput=g=>{d.extra.opt_f1=g.target.value},document.getElementById("retOptV1").oninput=g=>{d.extra.opt_v1=g.target.value},document.getElementById("retOptF2").oninput=g=>{d.extra.opt_f2=g.target.value},document.getElementById("retOptV2").oninput=g=>{d.extra.opt_v2=g.target.value},document.getElementById("retTermsInp").oninput=g=>{d.terms_conditions=g.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>N(),b){const g=b,L=ot(g,k,"Retail Invoice"),O=xt("retail_invoice",g.number,g.customer_name||k.name),H=wt(g.customer_name||k.name,k.name);document.getElementById("retBarPreview").onclick=()=>Zt(g.id,t),document.getElementById("retBarSend").onclick=()=>st({html:L,filename:O,title:`Retail Invoice ${g.number}`,text:H,phone:g.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>st({html:L,filename:O,title:`Retail Invoice ${g.number}`,text:H,phone:g.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>st({html:L,filename:O,title:`Retail Invoice ${g.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>bt(L,g.number)}}async function N(){var C,S,w;if(p)return;if(!d.customer_id&&d.invoice_type==="Retail"){const P=((C=t.boot)==null?void 0:C.customers)||[],h=P.find(A=>/cash|walk[-\s]?in/i.test(A.name||""))||P[0];h&&(d.customer_id=h.id)}if(!d.customer_id){$("Select a Buyer first");return}if(!d.items.length){$("Add at least one item");return}p=!0;const k=document.getElementById("saveInvoiceBtn");k&&(k.disabled=!0,k.textContent="Saving...");try{const P=y(),h=[d.extra.opt_f1&&d.extra.opt_v1?`${d.extra.opt_f1}: ${d.extra.opt_v1}`:"",d.extra.opt_f2&&d.extra.opt_v2?`${d.extra.opt_f2}: ${d.extra.opt_v2}`:""].filter(Boolean),A=[d.notes,d.extra.vehicle_no?`Vehicle: ${d.extra.vehicle_no}`:"",d.extra.challan_no?`Challan: ${d.extra.challan_no}`:"",...h,...d.extra.additional_fields.map(O=>`${O.label}: ${O.value}`)].filter(Boolean).join(" | ");let F=d.number.trim();F&&d.retail_prefix.trim()&&!F.startsWith(d.retail_prefix.trim())&&(F=`${d.retail_prefix.trim()}${F}`);const R={customer_id:Number(d.customer_id),number:F||void 0,invoice_date:d.invoice_date,due_date:d.due_date,place_of_supply:d.place_of_supply,invoice_type:d.invoice_type,billing_address:d.billing_address,shipping_address:d.shipping_address,customer_gstin:d.customer_gstin,cash_discount:Number(d.cash_discount||0),additional_charges:Number(d.additional_charges||0),round_off:Number(P.roundOff.toFixed(2)),terms_conditions:d.terms_conditions,notes:A,attachment_url:d.attachment_url||null,include_signature:d.include_signature?1:0,status:d.payment_status,client_request_id:c,record_payment_amount:d.record_payment_amount?Number(d.record_payment_amount):0,record_payment_mode:d.record_payment_mode,items:P.computedItems.map(O=>({product_id:Number(O.product_id),hsn_sac:O.hsn_sac,quantity:Number(O.quantity||1),unit:O.unit,rate:Number(O.effective_rate||0),discount_rate:Number(O.discount_rate||0),gst_rate:Number(O.gst_rate||0)}))};if(d.invoice_type==="PurchaseInvoice"){await _("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(d.customer_id),supplier_invoice_number:R.number||void 0,purchase_date:d.invoice_date,notes:A,attachment_url:d.attachment_url||null,items:P.computedItems.map(O=>({product_id:Number(O.product_id),quantity:Number(O.quantity||1),unit:O.unit,rate:Number(O.effective_rate||0),gst_rate:Number(O.gst_rate||0)}))})}),await t.reloadBoot(),$("Purchase Invoice saved & stock increased"),t.navigate("purchases");return}if(d.invoice_type==="DebitNote"||d.invoice_type==="CreditNote"||d.invoice_type==="DeliveryChallan"){const O=d.invoice_type==="CreditNote",H=d.invoice_type==="DeliveryChallan",Y=H?"delivery-challans":O?"credit-notes":"debit-notes",et=H?d.sub_type||"Delivery Challan":O?d.sub_type||"Credit Note":d.sub_type||"Debit Note",M=H?"DC":O?"CN":"DN",G=(((S=t.boot)==null?void 0:S.customers)||[]).find(V=>String(V.id)===String(d.customer_id)),J={module_key:Y,doc_number:R.number||`${M}-${Date.now().toString().slice(-4)}`,title:`${et} - ${(G==null?void 0:G.name)||"Party"}`,party_name:(G==null?void 0:G.name)||"Party",record_date:d.invoice_date,amount:Number(P.grand.toFixed(2)),status:"Active",notes:A,data:{sub_type:et,customer_id:Number(d.customer_id),customer_gstin:d.customer_gstin||(G==null?void 0:G.gstin)||"",customer_phone:(G==null?void 0:G.phone)||"",billing_address:d.billing_address,taxable_total:Number(P.taxable.toFixed(2)),cgst_total:Number(P.cgst.toFixed(2)),sgst_total:Number(P.sgst.toFixed(2)),igst_total:Number(P.igst.toFixed(2)),terms_conditions:d.terms_conditions,items:P.computedItems.map(V=>({product_id:V.product_id,product_name:V.name,hsn_sac:V.hsn_sac,quantity:V.quantity,unit:V.unit,rate:V.rate,discount_rate:V.discount_rate,gst_rate:V.gst_rate,total:V.total}))}};let Z;o?(Z=await _(`/api/module-records/${o}`,{method:"PUT",body:JSON.stringify(J)}),Z={id:o,...J,...Z},$(`${et} updated`)):(Z={id:(await _("/api/module-records",{method:"POST",body:JSON.stringify(J)})).id,...J},$(`${et} saved — opening PDF Draft`)),await nn(Z,t,{moduleKey:Y,onDone:()=>t.navigate(`module-${Y}`)});return}const g=i||(b==null?void 0:b.id)||null;let L=g;if(g)await _(`/api/invoices/${g}`,{method:"PUT",body:JSON.stringify(R)}),$("Invoice updated");else{const O=await _("/api/invoices",{method:"POST",body:JSON.stringify(R)});L=O.id,O.number&&(d.number=O.number)}if(await t.reloadBoot(),d.invoice_type==="Retail"&&L)b=await _(`/api/invoices/${L}`),v(),qa(b,((w=t.boot)==null?void 0:w.business)||{});else if(L){$("Invoice saved — opening PDF Draft");const O=d.invoice_type==="Proforma"?"module-proforma":"invoices";await Zt(L,t,{onDone:()=>t.navigate(O)})}else t.navigate(d.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(P){$(P.message)}finally{p=!1,k&&(k.disabled=!1,k.textContent=d.invoice_type==="Retail"?b?"Update":i?"Save":"Create":i?"Update Invoice":"Save Invoice")}}v()}function Aa(e,t,n,a){var u;const i=((u=e.boot)==null?void 0:u.business)||{},o=t.invoice_type==="DebitNote",r=t.invoice_type==="CreditNote",c=t.invoice_type==="DeliveryChallan",p=t.invoice_type==="PurchaseInvoice",s=p?"nb_pur_template":c?"nb_dc_template":r?"nb_cn_template":o?"nb_dn_template":"nb_invoice_template";let b=r||p?"Classic":localStorage.getItem(s)||localStorage.getItem("nb_invoice_template")||"Classic";const m={optional:!0,primary:!0,doc:!0,pdf:!0},d=document.createElement("div");d.className="ref-overlay-page";function f(v,x){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${v}" ${x?"checked":""}><span class="slider"></span></label>`}function y(){const v=he(),x=p?(n==null?void 0:n.sub_type)||"Purchase Invoice":c?(n==null?void 0:n.sub_type)||"Delivery Challan":r?(n==null?void 0:n.sub_type)||"Credit Note":o?"Debit Note":t.invoice_type==="Proforma"?"Proforma Invoice":t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",E=(t.items||[]).length>0,N={...t,number:t.number||"INV-1",customer_name:E?t.customer_name:"Sample Buyer Enterprises",billing_address:E?t.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:E?t.customer_gstin:"37AABCU9603R1ZM",taxable_total:E?t.taxable_total:2375,cgst_total:E?t.cgst_total:213.75,sgst_total:E?t.sgst_total:213.75,grand_total:E?t.grand_total:2802.5,include_signature:v.show_signature?1:0,items:E?t.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},B=ot(N,i,x,b);d.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${p?"Purchase Settings":c?"Delivery Challan Settings":r?"Credit Note Settings":o?"Debit Note Settings":"Invoice Settings"}</h2>
        </div>
        <button type="button" id="isHelpBtn" style="font-size:20px;color:#111827">📞</button>
      </div>

      <div class="ref-overlay-body" style="background:#f1f3f6;padding:68px 12px 28px">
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

        <div style="background:#fff;border-radius:12px;padding:14px 12px;margin-bottom:12px">
          <div class="flex-between" style="margin-bottom:12px">
            <span style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:700;font-size:15px"><span>🎨</span><span>Customise</span></span>
            <strong style="font-size:16px;color:#1e293b">${p?"Purchase PDF":c?"Delivery Challan PDF":r?"Credit Note PDF":o?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${(r||p?[["Classic","#dbeafe","1px solid #1e293b",p?"PURCHASE INVOICE":"CREDIT NOTE"]]:[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]]).map(([w,P,h,A])=>`
              <button type="button" class="is-tpl-card" data-tpl="${w}" style="text-align:center;background:#fff;border:2px solid ${b===w?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${P};padding:3px 4px;border-bottom:${h==="none"?"1.5px solid #1e3a8a":h}">${A}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${h==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${w==="Tally"||w==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${w==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${b===w?"#31398c":"#334155"}">${w}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${r?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(r?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([w,P,h])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${w}</span>
                ${f(h,v[h])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${P}</div>
            </div>
          `).join("")}
        </div>

        <!-- Optional Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="optional" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Optional Details</span><span>${m.optional?"⌃":"⌄"}</span>
          </button>
          ${m.optional?`
            <div style="margin-top:10px">
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([w,P,h])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${w}</span><span>${P}</span></span>
                  ${f(h,v[h])}
                </div>
              `).join("")}
              <button type="button" id="isAddFieldsBtn" style="margin-top:8px;display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
                <span style="font-size:18px">+</span><span>${p?"Add Fields to Purchase":"Add Fields to Invoice"}</span>
              </button>
            </div>
          `:""}
        </div>

        <!-- Primary Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="primary" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Primary Details</span><span>${m.primary?"⌃":"⌄"}</span>
          </button>
          ${m.primary?`
            <div style="margin-top:8px">
              <button type="button" class="list-row is-prim-row" data-act="voucher"><span class="list-row-left"><span>📋</span><span>Voucher &amp; E-Invoice Details</span></span><span>›</span></button>
              <button type="button" class="list-row is-prim-row" data-act="company"><span class="list-row-left"><span>💼</span><span>Manage Company Details</span></span><span>›</span></button>
              <button type="button" class="list-row is-prim-row" data-act="party"><span class="list-row-left"><span>👥</span><span>Manage Party Fields</span></span><span>›</span></button>
              <button type="button" class="list-row is-prim-row" data-act="items" style="border-bottom:none"><span class="list-row-left"><span>📦</span><span>Manage Item Column</span></span><span>›</span></button>
            </div>
          `:""}
        </div>

        <!-- Document Settings -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="doc" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Document Settings</span><span>${m.doc?"⌃":"⌄"}</span>
          </button>
          ${m.doc?`
            <div style="margin-top:8px">
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([w,P])=>`
                <div class="list-row" style="padding:10px 0"><span>${w}</span>${f(P,v[P])}</div>
              `).join("")}
              <button type="button" class="list-row is-prim-row" data-act="prefix" style="padding:10px 0"><span>Prefix Management</span><span>›</span></button>
              <div class="list-row" style="padding:10px 0"><span>Notes</span>${f("doc_notes",v.doc_notes)}</div>
              <div class="list-row" style="padding:10px 0;border-bottom:none"><span>Receiver Signature</span>${f("receiver_signature",v.receiver_signature)}</div>
            </div>
          `:""}
        </div>

        <!-- PDF Settings -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="pdf" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>PDF Settings</span><span>${m.pdf?"⌃":"⌄"}</span>
          </button>
          ${m.pdf?`
            <div style="margin-top:8px">
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([w,P,h])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${w}</span>
                    ${h?`<button type="button" class="is-edit-pdf-txt" data-ek="${h}" data-lbl="${w}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${f(P,v[P])}
                </div>
              `).join("")}
            </div>
          `:""}
        </div>

        <button type="button" id="isRenameLabelsBtn" style="width:100%;background:#fff;border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600;color:#111827;margin-bottom:10px">
          <span>📝</span><span>Rename Labels</span>
        </button>

        <button type="button" id="isResetDefaultBtn" style="width:100%;background:#fff;border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600;color:#dc2626">
          <span>↺</span><span>Reset to default</span>
        </button>
      </div>`;const k=d.querySelector("#isPreviewScaler"),C=d.querySelector("#isPreviewFrame");if(C&&k){const w=k.clientWidth||window.innerWidth-40,P=Math.min(.48,w/794);C.style.transform=`scale(${P})`,k.style.height=`${Math.round(1070*P)}px`,C.onload=()=>{var h,A;try{const F=(A=(h=C.contentDocument)==null?void 0:h.body)==null?void 0:A.scrollHeight;F&&(C.style.height=`${F+20}px`,k.style.height=`${Math.round((F+16)*P)}px`)}catch{}},C.srcdoc=B}d.querySelector("#isBackBtn").onclick=()=>{d.remove(),a&&a()},d.querySelector("#isHelpBtn").onclick=()=>Ot(),d.querySelector("#isGetItBtn").onclick=()=>Bt(e,()=>y()),d.querySelectorAll(".is-tpl-card").forEach(w=>{w.onclick=()=>{b=w.dataset.tpl,localStorage.setItem(s,b),$(`${b} template selected`),y()}}),d.querySelectorAll(".is-sec-toggle").forEach(w=>{w.onclick=()=>{m[w.dataset.sec]=!m[w.dataset.sec],y()}}),d.querySelectorAll(".is-cfg-chk").forEach(w=>{w.onchange=P=>{const h=w.dataset.cfg,A=P.target.checked;De({[h]:A}),h==="doc_round_off"&&(n.round_off_auto=A),h==="doc_tax_inclusive"&&(n.tax_inclusive=A),h==="show_signature"&&(n.include_signature=A),y()}});const S=d.querySelector("#isAddFieldsBtn");S&&(S.onclick=()=>{const w=window.prompt("Custom Field Name (e.g. PO Number)");if(!w)return;const P=window.prompt(`Default value for ${w}:`)||"";n.extra.additional_fields.push({label:w.trim(),value:P.trim()}),$(`Added field ${w}`)}),d.querySelectorAll(".is-prim-row").forEach(w=>{w.onclick=()=>{const P=w.dataset.act;if(P==="company")return Bt(e,()=>y());if(P==="party")return Rt(e,()=>y());if(P==="items")return te(e,n.items,h=>{n.items=h,y()});$("Configured in Invoice Form")}}),d.querySelectorAll(".is-edit-pdf-txt").forEach(w=>{w.onclick=()=>{const P=w.dataset.ek,h=v[P]||"",A=window.prompt(`Edit ${w.dataset.lbl}`,h);A!==null&&(De({[P]:A.trim()}),y())}}),d.querySelector("#isRenameLabelsBtn").onclick=()=>$("Custom labels follow active template"),d.querySelector("#isResetDefaultBtn").onclick=()=>{_a(),b="Classic",localStorage.setItem("nb_invoice_template","Classic"),$("Invoice settings reset to default"),y()}}document.body.appendChild(d),y()}function Bt(e,t){var p;const n={...((p=e.boot)==null?void 0:p.business)||{}},a=Ca(n.address||"");let i=n.logo_url||"",o=[];const r=document.createElement("div");r.className="ref-overlay-page";function c(){const s=Lt(i);r.innerHTML=`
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
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${l(a.city||"")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${qt.map(b=>`<option ${b===(n.state||"Andhra Pradesh")?"selected":""}>${l(b)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${l(a.pincode||"")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${l(n.pan||"")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${l(n.email||"")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${s?`<img src="${l(s)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${o.map((b,m)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${l(b.label)}:</strong> ${l(b.value)}</span><button type="button" data-re="${m}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>r.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await Dt();if(!b)return;i=(await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,$("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const m=window.prompt(`Value for ${b}`)||"";o.push({label:b,value:m}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),m=document.getElementById("bzCity").value.trim(),d=document.getElementById("bzPin").value.trim();let f=b;m&&!b.toLowerCase().includes(m.toLowerCase())&&(f=[f,m].filter(Boolean).join(", ")),d&&!f.includes(d)&&(f=[f,d].filter(Boolean).join(" - ")),await _("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:f,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:i})}),await e.reloadBoot(),r.remove(),$("Business details saved"),t&&t()}}document.body.appendChild(r),c()}function Rt(e,t,n={}){const a=n.mode==="seller";let i="",o=!1,r="all",c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{c=[]}const p=document.createElement("div");p.className="ref-overlay-page";function s(){var d,f;const b=a?((d=e.boot)==null?void 0:d.suppliers)||[]:((f=e.boot)==null?void 0:f.customers)||[],m=b.filter(y=>{if(o&&!c.includes(y.id)||r==="gst"&&!y.gstin||r==="unreg"&&y.gstin)return!1;if(i.trim()){const u=i.toLowerCase();return((y.name||"")+" "+(y.gstin||"")+" "+(y.phone||"")).toLowerCase().includes(u)}return!0});p.innerHTML=`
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
          <input id="plSearchInp" value="${l(i)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${o?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${r==="gst"?"GST Only":r==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${m.length?m.map(y=>{const u=c.includes(y.id),v=[y.billing_address,y.city,y.state,y.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${y.id}">
            <div class="ref-party-card-head">
              <span>${l(y.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${y.id}" style="font-size:16px">${u?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?l(v):"<span>⭐ No address available</span>"}
              ${y.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${l(y.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>p.remove(),document.getElementById("plSearchInp").oninput=y=>{i=y.target.value,s()},document.getElementById("plFavBtn").onclick=()=>{o=!o,s()},document.getElementById("plViewBtn").onclick=()=>{r=r==="all"?"gst":r==="gst"?"unreg":"all",s()},document.getElementById("plImportBtn").onclick=()=>me(e,()=>s(),{mode:n.mode}),document.getElementById("plNewBtn").onclick=()=>me(e,y=>{var x,E;const v=(a?((x=e.boot)==null?void 0:x.suppliers)||[]:((E=e.boot)==null?void 0:E.customers)||[]).find(N=>String(N.id)===String(y));v?(p.remove(),t(v)):s()},{mode:n.mode}),p.querySelectorAll(".pl-star-btn").forEach(y=>{y.onclick=u=>{u.stopPropagation();const v=Number(y.dataset.cid);c=c.includes(v)?c.filter(x=>x!==v):[...c,v],localStorage.setItem("nb_fav_parties",JSON.stringify(c)),s()}}),p.querySelectorAll(".ref-party-card").forEach(y=>{y.onclick=()=>{const u=b.find(v=>String(v.id)===y.dataset.cid);p.remove(),u&&t&&t(u)}})}document.body.appendChild(p),s()}function Da(e,t){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var p,s,b;const a=document.getElementById("rabName").value.trim();if(!a)return $("Enter Buyer Name");const i=document.getElementById("rabEmail").value.trim(),o=document.getElementById("rabPhone").value.trim(),r=await _("/api/customers",{method:"POST",body:JSON.stringify({name:a,email:i,phone:o,state:((s=(p=e.boot)==null?void 0:p.business)==null?void 0:s.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),$("Buyer added");const c=(((b=e.boot)==null?void 0:b.customers)||[]).find(m=>String(m.id)===String(r.id))||{id:r.id,name:a,email:i,phone:o};t&&t(c)}}function qa(e,t={}){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>T(),document.getElementById("waOpenShareNowBtn").onclick=()=>{T();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",a=e.invoice_type==="Retail"?"retail_invoice":"invoice",i=ot(e,t,n);st({html:i,filename:xt(a,e.number,e.customer_name||t.name),title:`${n} ${e.number}`,text:wt(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function te(e,t,n,a={}){const i=a.defaultGstZero?0:null;let o="",r=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const p=t.map(m=>({...m})),s=document.createElement("div");s.className="ref-overlay-page";function b(){var y;const m=((y=e.boot)==null?void 0:y.products)||[],d=m.filter(u=>r&&!c.includes(u.id)?!1:o.trim()?((u.name||"")+" "+(u.hsn_sac||"")).toLowerCase().includes(o.toLowerCase()):!0),f=p.reduce((u,v)=>u+Number(v.quantity||0)*Number(v.rate||0)*(1+Number(v.gst_rate||0)/100),0);s.innerHTML=`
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
          <input id="prlSearchInp" value="${l(o)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${r?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${d.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${d.length?d.map(u=>{const v=p.find(x=>String(x.product_id)===String(u.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${l(u.name)}</div>
                <div class="text-xs muted">Rate: ${I(u.sale_price||0)} · GST ${Number(u.gst_rate??18)}% · Stock ${Number(u.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${v?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${u.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${v.quantity}</strong>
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
          Done (${p.length} ${p.length===1?"Item":"Items"} · ${I(f)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>s.remove(),document.getElementById("prlDoneBtn").onclick=()=>{s.remove(),n(p)},document.getElementById("prlSearchInp").oninput=u=>{o=u.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{r=!r,b()},document.getElementById("prlImportBtn").onclick=()=>be(e,()=>b()),document.getElementById("prlNewBtn").onclick=()=>be(e,u=>{p.push({product_id:u.id,name:u.name,hsn_sac:u.hsn_sac||"",quantity:1,unit:u.primary_unit||"PCS",rate:Number(u.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(u.gst_rate??18)}),b()}),s.querySelectorAll(".prl-add-btn").forEach(u=>{u.onclick=()=>{const v=m.find(x=>String(x.id)===u.dataset.pid);v&&(p.push({product_id:v.id,name:v.name,hsn_sac:v.hsn_sac||"",quantity:1,unit:v.primary_unit||"PCS",rate:Number(v.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(v.gst_rate??18)}),b())}}),s.querySelectorAll(".prl-inc").forEach(u=>{u.onclick=()=>{const v=p.find(x=>String(x.product_id)===u.dataset.pid);v&&(v.quantity=Number(v.quantity||0)+1,b())}}),s.querySelectorAll(".prl-dec").forEach(u=>{u.onclick=()=>{const v=p.findIndex(x=>String(x.product_id)===u.dataset.pid);v!==-1&&(p[v].quantity>1?p[v].quantity-=1:p.splice(v,1),b())}}),s.querySelectorAll(".prl-more-btn").forEach(u=>{u.onclick=()=>{const v=Number(u.dataset.pid);c=c.includes(v)?c.filter(x=>x!==v):[...c,v],localStorage.setItem("nb_fav_products",JSON.stringify(c)),$(c.includes(v)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(s),b()}function me(e,t,n={}){const a=n.mode==="seller";D({title:a?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${a?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${qt.map(i=>{var o,r;return`<option ${i===(((r=(o=e.boot)==null?void 0:o.business)==null?void 0:r.state)||"Andhra Pradesh")?"selected":""}>${l(i)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${a?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${a?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const i=document.getElementById("qcForm");i.onsubmit=async o=>{o.preventDefault();const c=await _(a?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i).entries()))});await e.reloadBoot(),T(),$(a?"Seller added":"Customer added"),t&&t(c.id)}}})}function be(e,t){D({title:"Add Product",html:`
      <form id="qpForm">
        <div style="display:flex;align-items:center;gap:24px;margin-bottom:12px;padding:6px 4px;border-bottom:1px solid #eef0f3">
          <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;cursor:pointer">
            <input type="radio" name="item_kind" value="Product" checked style="width:18px;height:18px;accent-color:#31398c">
            <span>Product</span>
          </label>
          <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;cursor:pointer">
            <input type="radio" name="item_kind" value="Service" style="width:18px;height:18px;accent-color:#31398c">
            <span>Service</span>
          </label>
        </div>
        <div class="field"><label>Item Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Sale Price (₹)</label><input class="input" name="sale_price" type="number" step="0.01" required></div>
          <div class="field"><label>Purchase Price (₹)</label><input class="input" name="purchase_price" type="number" step="0.01" value="0"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${Mt.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${ee.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm"),a=document.getElementById("qpCodeLbl"),i=n.querySelector('input[name="hsn_sac"]');n.querySelectorAll('input[name="item_kind"]').forEach(o=>{o.onchange=()=>{if(o.checked){const r=o.value==="Service";a&&(a.textContent=r?"SAC":"HSN"),i&&(i.placeholder=r?"SAC code":"HSN code")}}}),n.onsubmit=async o=>{o.preventDefault();const r=Object.fromEntries(new FormData(n).entries());delete r.item_kind;const c=await _("/api/products",{method:"POST",body:JSON.stringify(r)});await e.reloadBoot(),T(),$("Product added"),t&&t({id:c.id,...r})}}})}function Fa(e=[]){const t=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((t.length?Math.max(...t):0)+1)}async function za(e,t,n={}){var f,y;const a=((f=t.boot)==null?void 0:f.business)||{},i=n.editId||null;let o=null;if(i)try{o=await _(`/api/quotations/${i}`)}catch(u){$(u.message||"Could not load quotation")}let r=!0,c=!1;const s={prefix:"",number:(o==null?void 0:o.number)||Fa(((y=t.boot)==null?void 0:y.quotations)||[]),quotation_date:(o==null?void 0:o.quotation_date)||Q(),valid_until:(o==null?void 0:o.valid_until)||"",status:(o==null?void 0:o.status)||"Pending",customer_id:(o==null?void 0:o.customer_id)||"",place_of_supply:(o==null?void 0:o.customer_state)||a.state||"",notes:(o==null?void 0:o.notes)||"",terms_conditions:(o==null?void 0:o.terms_conditions)||a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(a.bank_name||a.upi_id),additional_fields:[],items:((o==null?void 0:o.items)||[]).map(u=>({product_id:u.product_id,name:u.product_name||u.name||"Item",hsn_sac:u.hsn_sac||"",quantity:Number(u.quantity||1),unit:u.unit||"PCS",rate:Number(u.rate||0),discount_rate:Number(u.discount_rate||0),gst_rate:Number(u.gst_rate??18)}))};function b(){var C,S;const u=(((C=t.boot)==null?void 0:C.customers)||[]).find(w=>String(w.id)===String(s.customer_id)),v=((S=t.boot)==null?void 0:S.business)||a,x=s.place_of_supply&&v.state&&s.place_of_supply!==v.state;let E=0,N=0;const B=s.items.map(w=>{const P=Number(w.quantity||0),h=Number(w.rate||0),A=Number(w.discount_rate||0),F=Math.max(0,P*h*(1-A/100)),R=F*(Number(w.gst_rate||0)/100);return E+=F,N+=R,{...w,taxable:E,gst:R,total:F+R,isInter:x}}),k=E+N;return{taxable:E,gstTotal:N,grand:k,computedItems:B,cust:u}}function m(){const{cust:u,taxable:v,gstTotal:x,grand:E}=b();return{number:s.number||"1",quotation_date:s.quotation_date,valid_until:s.valid_until,status:s.status,customer_name:(u==null?void 0:u.name)||"Sample Buyer",billing_address:(u==null?void 0:u.billing_address)||"",customer_gstin:(u==null?void 0:u.gstin)||"",customer_phone:(u==null?void 0:u.phone)||"",customer_state:s.place_of_supply||(u==null?void 0:u.state)||"",taxable_total:v,cgst_total:x/2,sgst_total:x/2,igst_total:0,grand_total:E,notes:s.notes,terms_conditions:s.terms_conditions,include_signature:s.include_signature?1:0,items:s.items.map(N=>({product_name:N.name,hsn_sac:N.hsn_sac,quantity:N.quantity,unit:N.unit,rate:N.rate,discount_rate:N.discount_rate,gst_rate:N.gst_rate,total:Number(N.quantity||0)*Number(N.rate||0)*(1-Number(N.discount_rate||0)/100)*(1+Number(N.gst_rate||0)/100)}))}}function d(){var N;const u=((N=t.boot)==null?void 0:N.business)||a,{grand:v,cust:x}=b();e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="qFormBackBtn">←</button>
          <h1>${i?"Edit Quotation":"Create Quotation"}</h1>
        </div>
        <button type="button" class="icon-btn-circle" id="qSettingsGearBtn" title="Quotation Settings">⚙</button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Quotation Number & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qMetaRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${l((s.prefix||"")+(s.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${U(s.quotation_date)}</span>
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
            ${x?'<button type="button" class="section-link" id="qClearBuyerBtn">Clear</button>':""}
          </div>
          ${x?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${l(x.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${x.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${l(x.gstin)}</div>`:""}
              ${x.billing_address?`<div class="text-xs muted" style="margin-top:2px">${l(x.billing_address)}</div>`:""}
              ${x.phone?`<div class="text-xs muted" style="margin-top:2px">${l(x.phone)}</div>`:""}
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="qSelectBuyerBtn" style="width:100%">+ &nbsp; Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${s.items.length?`(${s.items.length})`:""}</span>
            </div>
          </div>
          ${s.items.map((B,k)=>{const C=Number(B.quantity||0)*Number(B.rate||0)*(1-Number(B.discount_rate||0)/100)*(1+Number(B.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${k}" style="font-size:14px;color:#111827;cursor:pointer">${l(B.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${I(C)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${B.quantity} ${l(B.unit)} × ${I(B.rate)} · GST ${B.gst_rate}%${B.discount_rate?` · Disc ${B.discount_rate}%`:""}</span>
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
              ${s.additional_fields.map((B,k)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(B.label)}:</strong> ${l(B.value)}</span>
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
                ${s.notes?`<div class="text-xs muted" style="margin-top:3px">${l(s.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${s.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${s.show_bank_details&&(u.bank_name||u.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${l(u.bank_name||"")}${u.upi_id?` · UPI: ${l(u.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${s.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${l(s.terms_conditions)}</textarea>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">✍</span><span style="font-size:15px">Signature and Stamp</span></div>
                <div class="text-xs muted" style="margin-top:2px">${s.include_signature?u.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
              </div>
              <button type="button" class="btn-pill-indigo" id="qSignBtn">${s.include_signature?"Change":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">👤</span><span style="font-size:15px">Contact Person</span></div>
                ${s.contact_person?`<div class="text-xs muted" style="margin-top:3px">${l(s.contact_person)}${s.contact_phone?` (${l(s.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${s.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${I(v)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${i?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>La(t,m(),()=>d()),document.getElementById("qMetaRowBtn").onclick=()=>D({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${s.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${s.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${s.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${s.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${l(s.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${l(s.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${l(s.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=B=>{B.preventDefault(),s.prefix=document.getElementById("qmPrefix").value,s.number=document.getElementById("qmNum").value.trim()||s.number,s.quotation_date=document.getElementById("qmDate").value||s.quotation_date,s.valid_until=document.getElementById("qmValid").value||"",T(),d()}}}),document.getElementById("qBizRowBtn").onclick=()=>Bt(t,()=>d()),document.getElementById("qSelectBuyerBtn").onclick=()=>Rt(t,B=>{s.customer_id=B.id,s.place_of_supply=B.state||s.place_of_supply,d()});const E=document.getElementById("qClearBuyerBtn");E&&(E.onclick=()=>{s.customer_id="",d()}),document.getElementById("qAddItemBtn").onclick=()=>te(t,s.items,B=>{s.items=B,d()}),e.querySelectorAll(".q-rem-item").forEach(B=>{B.onclick=()=>{s.items.splice(Number(B.dataset.idx),1),d()}}),e.querySelectorAll(".q-edit-item").forEach(B=>{B.onclick=()=>{const k=Number(B.dataset.idx),C=s.items[k];D({title:`Edit ${C.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${C.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${C.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${C.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${Mt.map(S=>`<option value="${S}" ${Number(C.gst_rate)===S?"selected":""}>${S}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=S=>{S.preventDefault(),C.quantity=Number(document.getElementById("qiQty").value||1),C.rate=Number(document.getElementById("qiRate").value||0),C.discount_rate=Number(document.getElementById("qiDisc").value||0),C.gst_rate=Number(document.getElementById("qiGst").value||0),T(),d()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{r=!r,d()},r&&(document.getElementById("qAddFieldBtn").onclick=()=>D({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=B=>{B.preventDefault(),s.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),T(),d()}}}),e.querySelectorAll(".q-del-af").forEach(B=>{B.onclick=()=>{s.additional_fields.splice(Number(B.dataset.idx),1),d()}}),document.getElementById("qEditNotesBtn").onclick=()=>D({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${l(s.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=B=>{B.preventDefault(),s.notes=document.getElementById("qNoteText").value.trim(),T(),d()}}}),document.getElementById("qBankBtn").onclick=()=>D({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${l(u.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${l(u.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${l(u.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${l(u.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async B=>{B.preventDefault(),await _("/api/business",{method:"PUT",body:JSON.stringify({...u,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),s.show_bank_details=!0,await t.reloadBoot(),T(),$("Bank details saved"),d()}}}),document.getElementById("qTermsInp").oninput=B=>{s.terms_conditions=B.target.value},document.getElementById("qSignBtn").onclick=()=>D({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${s.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=B=>{s.include_signature=B.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const B=await Dt();if(!B)return;const k=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:B.dataBase64,folder:"signatures",filename:B.filename})});await _("/api/business",{method:"PUT",body:JSON.stringify({...u,signature_url:k.url})}),await t.reloadBoot(),$("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{T(),d()}}}),document.getElementById("qContactBtn").onclick=()=>D({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${l(s.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${l(s.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=B=>{B.preventDefault(),s.contact_person=document.getElementById("qCpName").value.trim(),s.contact_phone=document.getElementById("qCpPhone").value.trim(),T(),d()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!s.customer_id)return $("Select a Buyer first");if(!s.items.length)return $("Add at least one item");c=!0;const B=document.getElementById("saveQuotationBtn");B&&(B.disabled=!0,B.textContent="Saving...");try{const k=[s.notes,s.contact_person?`Contact: ${s.contact_person}${s.contact_phone?` (${s.contact_phone})`:""}`:"",...s.additional_fields.map(P=>`${P.label}: ${P.value}`)].filter(Boolean).join(" | ");let C=s.number.trim();C&&s.prefix&&!C.startsWith(s.prefix)&&(C=`${s.prefix}${C}`);const S={customer_id:Number(s.customer_id),number:C||void 0,quotation_date:s.quotation_date,valid_until:s.valid_until||$t(s.quotation_date,15),place_of_supply:s.place_of_supply,status:s.status||"Pending",notes:k,terms_conditions:s.terms_conditions,items:s.items.map(P=>({product_id:Number(P.product_id),quantity:Number(P.quantity||1),unit:P.unit||"PCS",rate:Number(P.rate||0),discount_rate:Number(P.discount_rate||0),gst_rate:Number(P.gst_rate??18)}))};let w=i;i?(await _(`/api/quotations/${i}`,{method:"PUT",body:JSON.stringify(S)}),$("Quotation updated")):(w=(await _("/api/quotations",{method:"POST",body:JSON.stringify(S)})).id,$("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await ka(w,t,{onDone:()=>t.navigate("quotations")})}catch(k){$(k.message||"Could not save quotation")}finally{c=!1,B&&(B.disabled=!1,B.textContent=i?"Update Quotation":"Save Quotation")}}}d()}function La(e,t,n){var c;const a=((c=e.boot)==null?void 0:c.business)||{};let i=localStorage.getItem("nb_quotation_template")||"Classic";const o=document.createElement("div");o.className="ref-overlay-page";function r(){const p=ot(t,a,"Quotation",i);o.innerHTML=`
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
          ${["Classic","Modern","Minimal"].map(m=>`
            <button type="button" class="qs-tpl-card" data-tpl="${m}" style="text-align:center;background:#fff;border:2px solid ${i===m?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${i===m?"#31398c":"#334155"}">${m}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const s=o.querySelector("#qsPreviewScaler"),b=o.querySelector("#qsPreviewFrame");if(b&&s){const m=s.clientWidth||window.innerWidth-40,d=Math.min(.48,m/794);b.style.transform=`scale(${d})`,s.style.height=`${Math.round(920*d)}px`,b.srcdoc=p}o.querySelector("#qsBackBtn").onclick=()=>{o.remove(),n&&n()},o.querySelector("#qsHelpBtn").onclick=()=>{o.remove(),e.navigate("help-center")},o.querySelector("#qsGetItBtn").onclick=()=>Bt(e,()=>r()),o.querySelector("#qsCustomiseBtn").onclick=()=>Bt(e,()=>r()),o.querySelectorAll(".qs-tpl-card").forEach(m=>{m.onclick=()=>{i=m.dataset.tpl,localStorage.setItem("nb_quotation_template",i),$(`${i} Quotation template selected`),r()}})}document.body.appendChild(o),r()}function an(e={}){let t=[];try{t=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{t=[]}return!t.length&&(e.bank_name||e.bank_details||e.upi_id)&&t.push({id:"default_biz",bank_name:e.bank_name||"Primary Business Account",account_holder:e.name||"",account_no:e.bank_account||"",ifsc:e.ifsc||"",upi_id:e.upi_id||"",branch:""}),t}function Oa(e,t){const n=an(t).filter(a=>a.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...e}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function Ra(e,t){var i;const n=((i=e.boot)==null?void 0:i.business)||{},a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
    <div class="ref-overlay-header">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="abBackBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:19px;font-weight:500">Add Bank Account</h2>
      </div>
    </div>
    <div class="ref-overlay-body" style="padding:70px 16px 96px;background:#fff">
      <div style="font-size:15px;font-weight:600;color:#64748b;margin-bottom:14px">Account Details</div>
      <form id="addBankForm" style="display:flex;flex-direction:column;gap:14px">
        <input class="input" id="abIfsc" placeholder="IFSC Code" style="height:50px;border-radius:8px">
        <input class="input" id="abBankName" placeholder="Bank name *" style="height:50px;border-radius:8px" required>
        <input class="input" id="abHolder" value="${l(n.name||"")}" placeholder="Account Holder Name" style="height:50px;border-radius:8px">
        <input class="input" id="abAccNo" placeholder="Account Number" style="height:50px;border-radius:8px">
        <div>
          <input class="input" id="abUpi" placeholder="Enter UPI ID" style="height:50px;border-radius:8px">
          <div class="text-xs muted" style="margin-top:6px;line-height:1.4">
            Enter UPI ID to show UPI Payment QR Code in Invoice PDF
          </div>
        </div>
        <input class="input" id="abBranch" placeholder="Branch Name" style="height:50px;border-radius:8px">
        <div class="flex-between" style="padding:6px 0;font-size:16px;font-weight:600;color:#111827">
          <span>Additional Details</span><span>⌄</span>
        </div>
      </form>
    </div>
    <div class="ref-sticky-footer">
      <button type="button" class="btn btn-primary" id="abSaveBtn" style="width:100%;min-height:48px;font-size:16px;font-weight:700;border-radius:10px">Save</button>
    </div>`,document.body.appendChild(a),a.querySelector("#abBackBtn").onclick=()=>a.remove(),a.querySelector("#abSaveBtn").onclick=async()=>{const o=a.querySelector("#abBankName").value.trim();if(!o)return $("Bank name is required");const r={ifsc:a.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:o,account_holder:a.querySelector("#abHolder").value.trim(),account_no:a.querySelector("#abAccNo").value.trim(),upi_id:a.querySelector("#abUpi").value.trim(),branch:a.querySelector("#abBranch").value.trim()};Oa(r,n);try{const c=`Bank: ${r.bank_name}${r.account_no?` | A/C: ${r.account_no}`:""}${r.ifsc?` | IFSC: ${r.ifsc}`:""}`;await _("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:c,upi_id:r.upi_id||n.upi_id||""})}),await e.reloadBoot()}catch{}a.remove(),$("Bank account saved"),t&&t(r)}}async function ze(e,t,n={}){var f;const a=n.partyType||"customer",i=a==="supplier",o=((f=t.boot)==null?void 0:f.business)||{};let r=[],c=[];try{const[y,u]=await Promise.all([_(`/api/payments?party_type=${a}`),_(i?"/api/purchases":"/api/invoices")]);r=y||[],c=u||[]}catch{}const s={prefix:"",number:String((r.length||0)+1),payment_date:Q(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let b=!1;function m(y){return y?c.filter(u=>String(i?u.supplier_id:u.customer_id)===String(y)&&u.status!=="Cancelled").reduce((u,v)=>u+Math.max(0,Number(v.grand_total||0)-Number(v.paid_amount||0)),0):0}function d(){var A,F,R;const y=((A=t.boot)==null?void 0:A.business)||o,v=(i?((F=t.boot)==null?void 0:F.suppliers)||[]:((R=t.boot)==null?void 0:R.customers)||[]).find(g=>String(g.id)===String(s.customer_id)),x=m(s.customer_id),E=Math.max(0,Number(s.amount||0)),N=Math.max(0,E-x),B=x-E,k=an(y),C=`${s.prefix||""}${s.number||"1"}`,S=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];e.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${i?"Create Payment Made":"Create Receipt"}</h1>
        </div>
        ${v&&E>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${l(C)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${U(s.payment_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Buyer Details -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>👤</span><span>${i?"Seller Details":"Buyer Details"}</span>
            </div>
            ${v?'<button type="button" class="btn-pill-indigo" id="recPickBuyerBtn">🔄 Change</button>':""}
          </div>
          ${v?`
            <div style="margin-top:4px">
              <div class="fw-700" style="font-size:16px;color:#111827">${l(v.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${I(x)}</strong>
              </div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="recPickBuyerBtn" style="width:100%">+ &nbsp; ${i?"Add Seller":"Select Buyer"}</button>
          `}
        </div>

        <!-- Amount Collected & Mode -->
        <div class="ref-block">
          <div style="position:relative">
            <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700;color:#111827">₹</span>
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${l(s.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${S.map(([g,L])=>{const O=s.mode===g;return`
                <button type="button" class="rec-mode-pill" data-mode="${g}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${O?"#31398c":"#cbd5e1"};background:${O?"#eef2ff":"#fff"};color:#111827;font-weight:${O?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${L}</span><span>${g}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${k.map(g=>{const L=`${g.bank_name}${g.account_no?` (${g.account_no.slice(-4)})`:""}`;return`<option value="${l(L)}" ${s.account===L?"selected":""}>${l(L)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${E>0?`
            ${N>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${I(N)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${I(E)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${s.notes?`📝 ${l(s.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${v||E>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${B<0?"#dc2626":"#15803d"}">${B<0?"↗":"↙"} ${I(Math.abs(B))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${i?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>t.back(),document.getElementById("recPickBuyerBtn").onclick=()=>Rt(t,g=>{s.customer_id=g.id,d()},{mode:i?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>D({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">${i?"Payment Number":"Receipt Number"}</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${s.prefix?"":"selected"}>${i?"Ex: PM":"Ex: REC"}</option>
              <option value="${i?"PM-":"REC-"}" ${s.prefix===(i?"PM-":"REC-")?"selected":""}>${i?"PM-":"REC-"}</option>
              <option value="${i?"PV-":"PR-"}" ${s.prefix===(i?"PV-":"PR-")?"selected":""}>${i?"PV-":"PR-"}</option>
            </select>
            <input class="input" id="rmNum" value="${l(s.number)}" required>
          </div>
          <div class="field">
            <label>${i?"Payment Date":"Receipt Date"}</label>
            <input class="input" type="date" id="rmDate" value="${l(s.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=g=>{g.preventDefault(),s.prefix=document.getElementById("rmPrefix").value,s.number=document.getElementById("rmNum").value.trim()||s.number,s.payment_date=document.getElementById("rmDate").value||s.payment_date,T(),d()}}}),document.getElementById("recAmountInp").oninput=g=>{s.amount=g.target.value},document.getElementById("recAmountInp").onblur=()=>d(),e.querySelectorAll(".rec-mode-pill").forEach(g=>{g.onclick=()=>{s.mode=g.dataset.mode,d()}}),document.getElementById("recAccountSel").onchange=g=>{if(g.target.value==="__ADD_NEW__"){g.target.value=s.account,Ra(t,L=>{s.account=`${L.bank_name}${L.account_no?` (${L.account_no.slice(-4)})`:""}`,d()});return}s.account=g.target.value},document.getElementById("recAddNotesBtn").onclick=()=>D({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${l(s.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=g=>{g.preventDefault(),s.notes=document.getElementById("recNoteInp").value.trim(),T(),d()}}});const w=async()=>{var L;if(b)return;if(!s.customer_id)return $(i?"Select a Seller first":"Select a Buyer first");const g=Number(((L=document.getElementById("recAmountInp"))==null?void 0:L.value)||s.amount||0);if(!(g>0))return $("Enter Amount");b=!0;try{const O=c.find(Y=>String(i?Y.supplier_id:Y.customer_id)===String(s.customer_id)&&Number(Y.grand_total||0)-Number(Y.paid_amount||0)>0),H={party_type:a,party_id:Number(s.customer_id),amount:g,payment_date:s.payment_date,mode:s.mode,reference:`${s.prefix||""}${s.number||"1"}`,notes:[s.notes,s.account?`Account: ${s.account}`:""].filter(Boolean).join(" | "),document_id:O?Number(O.id):void 0};await _("/api/payments",{method:"POST",body:JSON.stringify(H)}),await t.reloadBoot(),$(i?"Payment Made saved":"Payment Receipt saved"),t.navigate(i?"payments-made":"payment-receipts")}catch(O){$(O.message||"Could not save receipt")}finally{b=!1}},P=document.getElementById("recTopSaveBtn");P&&(P.onclick=w);const h=document.getElementById("recSaveBtn");h&&(h.onclick=w)}d()}const Ma=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function ja(e){var a;(a=document.getElementById("purCreatePickerBd"))==null||a.remove();const t=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),n=document.createElement("div");n.id="purCreatePickerBd",n.className="sheet-backdrop center",n.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",n.innerHTML=`
    <div style="background:#fff;border-radius:16px;width:90%;max-width:340px;padding:24px 18px;box-shadow:0 20px 44px rgba(15,23,42,0.28);display:grid;grid-template-columns:1fr 1fr;gap:14px;text-align:center">
      <button type="button" id="purPickNewBtn" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:10px 6px;border-radius:12px">
        <div style="width:74px;height:74px;border-radius:50%;background:#fde68a;display:flex;align-items:center;justify-content:center;font-size:28px;color:#854d0e">📄</div>
        <span style="font-size:15px;font-weight:500;color:#111827">Create New</span>
      </button>
      <button type="button" id="purPickScanBtn" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 6px;border-radius:12px">
        <div style="width:74px;height:74px;border-radius:16px;background:#fef9e7;border:1.5px solid #f5d061;display:flex;align-items:center;justify-content:center;font-size:28px;color:#31398c">✦</div>
        <span style="font-size:15px;font-weight:500;color:#111827">Scan with Nest AI</span>
        <span style="font-size:11px;color:#b45309">${t} free scans left</span>
      </button>
    </div>`,document.body.appendChild(n),n.onclick=i=>{i.target===n&&n.remove()},n.querySelector("#purPickNewBtn").onclick=()=>{n.remove(),e.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},n.querySelector("#purPickScanBtn").onclick=async()=>{const i=await Dt();if(i)try{const o=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:i.dataBase64,folder:"purchases",filename:i.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,t-1))),n.remove(),$("Purchase bill attached — review & save"),e.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:o.url})}catch(o){$(o.message)}}}function Ua(e,t){let n="sort",a={...e};const i=document.createElement("div");i.className="ref-overlay-page";function o(){const r=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let c="";n==="sort"?c=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,s])=>`
        <button type="button" class="sf-opt-btn ${a.sortBy===p?"active":""}" data-sfval="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.sortBy===p?"#f5c518":"transparent"};background:${a.sortBy===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${a.sortBy===p?"600":"400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.sortBy===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.sortBy===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${s}</span>
        </button>`).join(""):n==="date"?c=Ma.map(p=>`
        <button type="button" class="sf-opt-btn ${a.dateRange===p.id?"active":""}" data-sfval="${p.id}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.dateRange===p.id?"#f5c518":"transparent"};background:${a.dateRange===p.id?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.dateRange===p.id?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.dateRange===p.id?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${p.label}</span>
        </button>`).join(""):n==="pay"?c=["All","Unpaid","Partial","Paid"].map(p=>`
        <button type="button" class="sf-opt-btn ${a.st===p?"active":""}" data-sfval="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.st===p?"#f5c518":"transparent"};background:${a.st===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.st===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.st===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${p}</span>
        </button>`).join(""):c=["Created","All"].map(p=>`
        <button type="button" class="sf-opt-btn ${a.docTab===p?"active":""}" data-sfval="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.docTab===p?"#f5c518":"transparent"};background:${a.docTab===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.docTab===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.docTab===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${p}</span>
        </button>`).join(""),i.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="sfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:128px;border-right:1px solid #e5e7eb;background:#fff">
          ${r.map(([p,s])=>`
            <button type="button" class="sf-cat-btn" data-cat="${p}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;font-weight:${n===p?"700":"400"};background:${n===p?"#fefce8":"#fff"};color:${n===p?"#111827":"#4b5563"}">${s}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${c}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="sfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="sfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,i.querySelector("#sfCloseBtn").onclick=()=>i.remove(),i.querySelectorAll(".sf-cat-btn").forEach(p=>{p.onclick=()=>{n=p.dataset.cat,o()}}),i.querySelectorAll(".sf-opt-btn").forEach(p=>{p.onclick=()=>{const s=p.dataset.sfval;n==="sort"?a.sortBy=s:n==="date"?a.dateRange=s:n==="pay"?a.st=s:a.docTab=s,o()}}),i.querySelector("#sfClearBtn").onclick=()=>{a={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},i.remove(),t(a)},i.querySelector("#sfApplyBtn").onclick=()=>{i.remove(),t(a)}}document.body.appendChild(i),o()}async function Ha(e,t){let n="",a="All",i="all",o="latest",r="Created";async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const s=await _("/api/purchases");p(s)}function p(s){let b=s.filter(y=>!(a!=="All"&&String(y.status)!==a||!St(y.purchase_date,i)||n&&!String((y.number||"")+(y.supplier_name||"")+(y.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase())));b=[...b].sort((y,u)=>o==="oldest"?Number(y.id)-Number(u.id):o==="high"?Number(u.grand_total||0)-Number(y.grand_total||0):o==="low"?Number(y.grand_total||0)-Number(u.grand_total||0):Number(u.id)-Number(y.id));const m=!s.length&&!n&&a==="All"&&i==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="purSearchInp" value="${l(n)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="purFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          <button type="button" class="ref-chip ${r==="Created"?"active":""}" data-putab="Created">Created</button>
        </div>

        ${m?`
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
            <div style="font-size:21px;font-weight:500;color:#475569;margin-top:8px">Nothing To Show Yet</div>
            <div style="font-size:13px;color:#64748b;margin-top:6px">Create Your first Purchase</div>
            <svg width="70" height="106" viewBox="0 0 70 110" fill="none" style="margin:6px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="purEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>Create Purchase Invoice</span>
            </button>
          </div>
        `:b.length?b.map(y=>`
          <div class="ref-inv-card pur-row-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(y.supplier_name||"Seller")}</div>
                <div class="text-xs muted" style="margin-top:3px">${l(y.number)}${y.supplier_invoice_number?` · Ref ${l(y.supplier_invoice_number)}`:""} · ${U(y.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${I(y.grand_total)}</div>
                <span class="${mt(y.status)}" style="margin-top:4px;display:inline-block">${l(y.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${I(y.paid_amount||0)}</span>
              <span>Due: ${I(Math.max(0,Number(y.grand_total)-Number(y.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=y=>{n=y.target.value,p(s)},document.getElementById("purFilterBtn").onclick=()=>{Ua({sortBy:o,dateRange:i,st:a,docTab:r},y=>{o=y.sortBy,i=y.dateRange,a=y.st,r=y.docTab,p(s)})};const d=()=>ja(t);document.getElementById("purAddBtn").onclick=d;const f=document.getElementById("purEmptyCreateBtn");f&&(f.onclick=d),document.querySelectorAll(".pur-row-card").forEach(y=>{y.onclick=()=>{const u=b.find(v=>String(v.id)===y.dataset.id);u&&Ga(u,c,t)}})}c()}function Ga(e,t,n){const a=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));D({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${l(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${U(e.purchase_date)} · Vendor Ref: ${l(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${I(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${I(a)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${a<=0?"disabled":""}>${a<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{T(),gt("supplier",{party_id:e.supplier_id,document_id:e.id,amount:a||e.grand_total},t,n)},document.getElementById("purDetPrint").onclick=()=>{var o;const i={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};bt(ot(i,(o=n.boot)==null?void 0:o.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await kt({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await _(`/api/purchases/${e.id}`,{method:"DELETE"}),T(),$("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function Wa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const a=await _("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.supplier_name)}</div><div class="text-xs muted">${l(i.number)} · ${U(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${I(i.grand_total)}</div><span class="${mt(i.status)}">${l(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${i.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>Va(n,t),e.querySelectorAll(".po-conv").forEach(i=>{i.onclick=async()=>{await _(`/api/purchase-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),$("Converted to Purchase & stock increased"),await t.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(i=>{i.onclick=async()=>{await _(`/api/purchase-orders/${i.dataset.id}`,{method:"DELETE"}),$("Moved to trash"),n()}})}n()}function Va(e,t){var r,c,p;const n=((r=t.boot)==null?void 0:r.suppliers)||[],a=((c=t.boot)==null?void 0:c.products)||[],i={supplier_id:((p=n[0])==null?void 0:p.id)||"",order_date:Q(),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].purchase_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function o(){D({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(s=>`<option value="${s.id}" ${String(s.id)===String(i.supplier_id)?"selected":""}>${l(s.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${i.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((s,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${l(s.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${s.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${s.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=s=>{i.supplier_id=s.target.value},document.getElementById("poDateInp").onchange=s=>{i.order_date=s.target.value},document.getElementById("poAddItemBtn").onclick=()=>Jt({title:"Add PO Product",items:a,labelFn:s=>s.name,subFn:s=>`Buy: ${I(s.purchase_price||0)}`,onSelect:s=>{i.items.push({product_id:s.id,product_name:s.name,quantity:1,rate:Number(s.purchase_price||0),gst_rate:Number(s.gst_rate??18)}),o()}}),document.querySelectorAll(".po-rem").forEach(s=>{s.onclick=()=>{i.items.length>1&&(i.items.splice(Number(s.dataset.idx),1),o())}}),document.querySelectorAll(".po-qty").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].quantity=Number(s.value||1)}}),document.querySelectorAll(".po-rate").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].rate=Number(s.value||0)}}),document.getElementById("poForm").onsubmit=async s=>{s.preventDefault(),await _("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(i.supplier_id),order_date:i.order_date,items:i.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),T(),$("Purchase Order saved"),e()}}})}o()}async function Qa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${X(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const a=await _("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.supplier_name||"-")}</div><div class="text-xs muted">${l(i.voucher_number)} · ${U(i.refund_date)} · ${l(i.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${I(i.amount)}</div><span class="${mt(i.status)}">${l(i.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(i.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${i.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(i=>{i.onclick=async()=>{await _(`/api/vendor-refund-vouchers/${i.dataset.id}`,{method:"DELETE"}),$("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var o;const i=((o=t.boot)==null?void 0:o.suppliers)||[];D({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${i.map(r=>`<option value="${r.id}">${l(r.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${Q()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async r=>{r.preventDefault();const c=Object.fromEntries(new FormData(r.target).entries()),p=i.find(s=>String(s.id)===String(c.supplier_id));await _("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(p==null?void 0:p.name)||""})}),T(),$("Vendor refund saved"),n()}}})}}n()}async function Ja(e,t){let n="All",a=[];async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[r,c]=await Promise.all([_("/api/expenses"),_("/api/expense-categories").catch(()=>[])]);a=(c||[]).map(p=>p.name),a.length||(a=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),o(r)}function o(r){const c=r.filter(s=>n==="All"||s.category===n),p=c.reduce((s,b)=>s+Number(b.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${I(p)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...a].map(s=>`<button type="button" class="filter-chip ${n===s?"active":""}" data-ecat="${l(s)}">${l(s)}</button>`).join("")}
        </div>
        ${c.length?c.map(s=>`
          <div class="doc-card exp-row-card" data-id="${s.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(s.name||s.category)}</div><div class="text-xs muted">${l(s.category)} · ${U(s.expense_date)} ${s.vendor?`· ${l(s.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${I(s.amount)}</div><span class="${mt(s.status||"Paid")}">${l(s.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(s.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${s.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Le(null,a,i),document.querySelectorAll("[data-ecat]").forEach(s=>{s.onclick=()=>{n=s.dataset.ecat,o(r)}}),e.querySelectorAll(".exp-row-card").forEach(s=>{s.onclick=b=>{if(b.target.closest(".exp-del-btn"))return;const m=c.find(d=>String(d.id)===s.dataset.id);m&&Le(m,a,i)}}),e.querySelectorAll(".exp-del-btn").forEach(s=>{s.onclick=async()=>{await _(`/api/expenses/${s.dataset.id}`,{method:"DELETE"}),$("Moved to Restore Deleted Docs"),i()}})}i()}function Le(e,t,n){const a=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];D({title:e?"Edit Business Expense":"Add Business Expense",html:`
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${l((e==null?void 0:e.name)||"")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${a.map(i=>`<option ${(e==null?void 0:e.category)===i?"selected":""}>${l(i)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${e?Number(e.amount||0):""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${l((e==null?void 0:e.expense_date)||Q())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI","Bank Transfer","Cash","Card"].map(i=>`<option ${(e==null?void 0:e.payment_mode)===i?"selected":""}>${i}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${l((e==null?void 0:e.vendor)||"")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${e?"Update Expense":"Save Expense"}</button>
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async i=>{i.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(i.target).entries()));e?await _(`/api/expenses/${e.id}`,{method:"PUT",body:o}):await _("/api/expenses",{method:"POST",body:o}),T(),$(e?"Expense updated":"Expense saved & synced"),n()}}})}const Oe={stock_tax:"exclusive",stock_calc:"purchase",price_mode:"last",track_from:"invoice",wholesale_price:!0,scan_barcode:!1,secondary_units:!1,item_description:!0,mrp:!0,cess:!0,show_category:!0,module_type:"latest"};function sn(){try{return{...Oe,...JSON.parse(localStorage.getItem("nb_inventory_settings")||"{}")}}catch{return{...Oe}}}function Ya(e){let t=sn();const n=document.createElement("div");n.className="ref-overlay-page";function a(r,c,p,s=""){const b=t[r]===c;return`
      <label style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;cursor:pointer">
        <input type="radio" name="is_${r}" value="${c}" ${b?"checked":""} style="width:18px;height:18px;margin-top:2px;accent-color:#111827;flex-shrink:0">
        <div>
          <div style="font-size:14.5px;color:#334155;font-weight:500">${p}</div>
          ${s?`<div style="font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.4">${s}</div>`:""}
        </div>
      </label>`}function i(r,c,p){return`
      <div style="padding:12px 0;border-bottom:1px solid #f1f5f9">
        <div class="flex-between" style="gap:12px">
          <div style="font-size:15px;font-weight:500;color:#1e293b">${c}</div>
          <label class="switch"><input type="checkbox" class="inv-set-chk" data-key="${r}" ${t[r]?"checked":""}><span class="slider"></span></label>
        </div>
        <div style="font-size:12.5px;color:#64748b;margin-top:6px;line-height:1.4">${p}</div>
      </div>`}n.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="invSetBackBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:19px;font-weight:600">Inventory Settings</h2>
      </div>
      <button type="button" id="invSetTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827">Save</button>
    </div>
    <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#fff">
      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Stock Value</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px;line-height:1.4">The stock value that you see for each product, Do you want to see it inclusive of taxes or exclusive of taxes?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${a("stock_tax","exclusive","GST Exclusive")}
          ${a("stock_tax","inclusive","GST Inclusive")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Calculation of Stock Value</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px;line-height:1.4">Do you want the Calculation of Stock value based on Purchase price or Sale Price?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${a("stock_calc","purchase","On Purchase Price")}
          ${a("stock_calc","sale","On Sale Price")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sale/Purchase Price Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">Set the configuration that works for your business use-case.</div>
        ${a("price_mode","last","Pickup price from last sale/purchase","In this case it will directly pickup the price from the last sale or purchase transaction.")}
        ${a("price_mode","fixed","Show the Rate I entered in Product details (Fixed Price)","This is suited if you want to have a fixed price for majority of your customers and if prices of your products doesn't gets changes for months.")}
        ${a("price_mode","party","Maintain Party wise Price","In this case when you're making a Invoice or Purchase entry, It will show you the price as per the last transaction with that particular party.")}
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sales Inventory Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">How do you want to track the Inventory?</div>
        ${a("track_from","invoice","Track From Invoice","Reduce stock from Inventory when I'm making a Invoice.")}
        ${a("track_from","challan","Track From Delivery Challan","Reduce stock from Inventory when I'm making a delivery challan.")}
      </div>

      <div style="background:#e2e8f0;margin:0 -16px 8px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Fields</div>
      ${i("wholesale_price","Wholesale Price","Enable this if you want to provide a wholesale price for bulk quantities.")}
      ${i("scan_barcode","Scan Barcode","If you want to do the billing via barcode scanning, Enable this option.")}
      ${i("secondary_units","Secondary Units","Do you deal with multiple units for the same product in your business?")}
      ${i("item_description","Item Description","Do you want to show a small description in the document PDF? If yes, Enable this option.")}
      ${i("mrp","MRP","Enable this if you wish to show MRP and Selling price separately to the customers. This is best suited for ready made goods or services.")}
      ${i("cess","CESS","Do you charge CESS from your customers? If yes, Enable this option.")}
      ${i("show_category","Show Category","By using this feature you can categorize product.")}

      <div style="background:#e2e8f0;margin:12px -16px 12px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Settings</div>
      <div style="font-size:14.5px;font-weight:500;color:#1e293b;margin-bottom:8px">Select Inventory module type</div>
      ${a("module_type","old","Use old Inventory module")}
      ${a("module_type","latest","Use Latest Inventory module")}
    </div>
    <div class="ref-sticky-footer">
      <button type="button" class="btn btn-primary" id="invSetFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
    </div>`,document.body.appendChild(n),n.querySelector("#invSetBackBtn").onclick=()=>n.remove();const o=()=>{["stock_tax","stock_calc","price_mode","track_from","module_type"].forEach(r=>{const c=n.querySelector(`input[name="is_${r}"]:checked`);c&&(t[r]=c.value)}),n.querySelectorAll(".inv-set-chk").forEach(r=>{t[r.dataset.key]=r.checked}),localStorage.setItem("nb_inventory_settings",JSON.stringify(t)),$("Inventory Settings saved"),n.remove(),e&&e()};n.querySelector("#invSetTopSaveBtn").onclick=o,n.querySelector("#invSetFootSaveBtn").onclick=o}function Re(e,t,n){let a="basic",i=t!=null&&t.hsn_sac&&String(t.hsn_sac).startsWith("99")?"Service":"Product";const o={name:(t==null?void 0:t.name)||"",description:(t==null?void 0:t.description)||"",hsn_sac:(t==null?void 0:t.hsn_sac)||"",sale_price:(t==null?void 0:t.sale_price)??"",primary_unit:(t==null?void 0:t.primary_unit)||"PCS",discount_rate:(t==null?void 0:t.discount_rate)??0,discount_type:"Percent",tax_inclusive:!1,gst_rate:(t==null?void 0:t.gst_rate)??18,cess_rate:(t==null?void 0:t.cess_rate)??0,purchase_price:(t==null?void 0:t.purchase_price)??0,purchase_tax_mode:"Exclusive GST",wholesale_price:(t==null?void 0:t.wholesale_price)??0,min_wholesale_qty:(t==null?void 0:t.min_wholesale_qty)??0,maintain_stock:Number((t==null?void 0:t.current_stock)||0)>0,opening_stock:(t==null?void 0:t.current_stock)??0,category:(t==null?void 0:t.category)||"",secondary_unit:!1,image_url:(t==null?void 0:t.image_url)||""},r=document.createElement("div");r.className="ref-overlay-page";function c(){const s=Number(o.sale_price||0),b=Number(o.discount_rate||0),m=o.discount_type==="Percent"?s*b/100:b,d=Math.max(0,s-m),f=Number(o.gst_rate||0),y=Number(o.cess_rate||0),u=o.tax_inclusive&&f>0?d/(1+f/100):d,v=u*(1+(f+y)/100);return{sp:s,taxable:u,total:v}}function p(){const s=c();if(r.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ipBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${t?"Edit Product":"Add Product"}</h2>
        </div>
        <button type="button" id="ipTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827">Save</button>
      </div>

      <div style="padding-top:56px;padding-bottom:76px;flex:1;overflow:auto;background:#fff">
        <div style="display:flex;align-items:center;justify-content:center;gap:32px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
          ${["Product","Service"].map(m=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;cursor:pointer">
              <input type="radio" name="ipKind" value="${m}" ${i===m?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${m}</span>
            </label>`).join("")}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
          <button type="button" class="ip-tab-btn" data-tab="basic" style="padding:12px;font-size:14px;font-weight:${a==="basic"?"700":"500"};background:${a==="basic"?"#fef9e7":"#f8fafc"};border-bottom:${a==="basic"?"2.5px solid #eab308":"none"};color:${a==="basic"?"#111827":"#64748b"}">Basic Details</button>
          <button type="button" class="ip-tab-btn" data-tab="optional" style="padding:12px;font-size:14px;font-weight:${a==="optional"?"700":"500"};background:${a==="optional"?"#fef9e7":"#f8fafc"};border-bottom:${a==="optional"?"2.5px solid #eab308":"none"};color:${a==="optional"?"#111827":"#64748b"}">Optional Details</button>
        </div>

        ${a==="basic"?`
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Name</div>
            <input id="ipName" value="${l(o.name)}" placeholder="Enter product / service name" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Description</div>
            <input id="ipDesc" value="${l(o.description)}" placeholder="Optional description" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
            <div style="flex:1">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">${i==="Service"?"SAC":"HSN"}</div>
              <input id="ipHsn" value="${l(o.hsn_sac)}" placeholder="${i==="Service"?"SAC code":"HSN code"}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <span style="font-size:18px;color:#94a3b8">🔍</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Sale Price</div>
              <input id="ipSale" type="number" step="0.01" value="${l(o.sale_price)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Unit</div>
              <select id="ipUnit" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0;background:transparent">
                ${ee.map(m=>`<option ${m===o.primary_unit?"selected":""}>${m}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total</span><span>${I(s.sp)}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Discount</div>
              <input id="ipDisc" type="number" step="0.01" value="${l(o.discount_rate)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipDiscType" style="width:100%;border:0;outline:none;font-size:15px;padding:14px 0 4px;background:transparent">
                <option value="Percent" ${o.discount_type==="Percent"?"selected":""}>Percent</option>
                <option value="Amount" ${o.discount_type==="Amount"?"selected":""}>Amount</option>
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:center;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Taxable amount</span><span>${I(s.taxable)}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
            <span style="font-size:14px;color:${o.tax_inclusive?"#31398c":"#64748b"};font-weight:${o.tax_inclusive?"700":"400"}">Tax Inclusive</span>
            <label class="switch"><input type="checkbox" id="ipTaxInc" ${o.tax_inclusive?"":"checked"}><span class="slider"></span></label>
            <span style="font-size:14px;color:${o.tax_inclusive?"#64748b":"#31398c"};font-weight:${o.tax_inclusive?"400":"700"}">Tax Exclusive</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;padding:12px 16px;align-items:center">
            <div style="font-size:14.5px;font-weight:600;color:#111827">GST (%)</div>
            <select id="ipGst" style="width:100%;border:0;outline:none;font-size:14.5px;background:transparent">
              ${Mt.map(m=>`<option value="${m}" ${Number(o.gst_rate)===m?"selected":""}>${m===0?"Not Applicable / 0%":`${m}%`}</option>`).join("")}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569">CESS (%)</div>
              <input id="ipCess" type="number" step="0.01" value="${l(o.cess_rate)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:16px;font-size:14px;color:#334155">Percent Wise</div>
          </div>
          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total Amount</span><span>${I(s.total)}</span>
          </div>
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Purchase Price</div>
              <input id="ipPurch" type="number" step="0.01" value="${l(o.purchase_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipPurchMode" style="width:100%;border:0;outline:none;font-size:14.5px;padding:14px 0 4px;background:transparent">
                <option ${o.purchase_tax_mode==="Exclusive GST"?"selected":""}>Exclusive GST</option>
                <option ${o.purchase_tax_mode==="Inclusive GST"?"selected":""}>Inclusive GST</option>
              </select>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Wholesale Price</div>
              <input id="ipWhole" type="number" step="0.01" value="${l(o.wholesale_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Min. Wholesale Qty.</div>
              <input id="ipMinWhole" type="number" step="0.01" value="${l(o.min_wholesale_qty)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Maintain Stock</strong>
            <label class="switch"><input type="checkbox" id="ipMaintStk" ${o.maintain_stock?"checked":""}><span class="slider"></span></label>
          </div>
          ${o.maintain_stock?`
            <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Opening / Current Stock</div>
              <input id="ipOpenStk" type="number" step="0.01" value="${l(o.opening_stock)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          `:""}
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Category</div>
            <input id="ipCat" value="${l(o.category)}" placeholder="e.g. Electronics, General" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Use Secondary Unit?</strong>
            <label class="switch"><input type="checkbox" id="ipSecUnit" ${o.secondary_unit?"checked":""}><span class="slider"></span></label>
          </div>
          <div style="padding:16px">
            <div style="font-size:15px;color:#475569;margin-bottom:12px">Product Photo</div>
            <button type="button" id="ipPhotoBtn" style="width:96px;height:96px;border-radius:14px;border:1px solid #cbd5e1;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;color:#475569;overflow:hidden">
              ${o.image_url?`<img src="${l(o.image_url)}" alt="Product" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:22px">🖼</span><span>Add Photo</span>'}
            </button>
          </div>
        `}
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ipFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
      </div>`,r.querySelector("#ipBackBtn").onclick=()=>r.remove(),r.querySelectorAll('input[name="ipKind"]').forEach(m=>{m.onchange=()=>{m.checked&&(i=m.value,p())}}),r.querySelectorAll(".ip-tab-btn").forEach(m=>{m.onclick=()=>{a=m.dataset.tab,p()}}),a==="basic")r.querySelector("#ipName").oninput=m=>{o.name=m.target.value},r.querySelector("#ipDesc").oninput=m=>{o.description=m.target.value},r.querySelector("#ipHsn").oninput=m=>{o.hsn_sac=m.target.value},r.querySelector("#ipSale").oninput=m=>{o.sale_price=m.target.value},r.querySelector("#ipSale").onblur=()=>p(),r.querySelector("#ipUnit").onchange=m=>{o.primary_unit=m.target.value},r.querySelector("#ipDisc").oninput=m=>{o.discount_rate=m.target.value},r.querySelector("#ipDisc").onblur=()=>p(),r.querySelector("#ipDiscType").onchange=m=>{o.discount_type=m.target.value,p()},r.querySelector("#ipTaxInc").onchange=m=>{o.tax_inclusive=!m.target.checked,p()},r.querySelector("#ipGst").onchange=m=>{o.gst_rate=m.target.value,p()},r.querySelector("#ipCess").oninput=m=>{o.cess_rate=m.target.value},r.querySelector("#ipCess").onblur=()=>p();else{r.querySelector("#ipPurch").oninput=d=>{o.purchase_price=d.target.value},r.querySelector("#ipPurchMode").onchange=d=>{o.purchase_tax_mode=d.target.value},r.querySelector("#ipWhole").oninput=d=>{o.wholesale_price=d.target.value},r.querySelector("#ipMinWhole").oninput=d=>{o.min_wholesale_qty=d.target.value},r.querySelector("#ipMaintStk").onchange=d=>{o.maintain_stock=d.target.checked,p()};const m=r.querySelector("#ipOpenStk");m&&(m.oninput=d=>{o.opening_stock=d.target.value}),r.querySelector("#ipCat").oninput=d=>{o.category=d.target.value},r.querySelector("#ipSecUnit").onchange=d=>{o.secondary_unit=d.target.checked},r.querySelector("#ipPhotoBtn").onclick=async()=>{const d=await Dt();if(!d)return;const f=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:d.dataBase64,folder:"products",filename:d.filename})});o.image_url=f.url,$("Product photo uploaded"),p()}}const b=async()=>{if(!String(o.name||"").trim())return $("Enter Item Name");const m={name:o.name.trim(),description:o.description,hsn_sac:o.hsn_sac,sale_price:Number(o.sale_price||0),purchase_price:Number(o.purchase_price||0),primary_unit:o.primary_unit||"PCS",gst_rate:Number(o.gst_rate||0),opening_stock:o.maintain_stock?Number(o.opening_stock||0):0,category:o.category||""};t?(await _(`/api/products/${t.id}`,{method:"PUT",body:JSON.stringify(m)}),$("Product updated")):(await _("/api/products",{method:"POST",body:JSON.stringify(m)}),$("Product added")),await e.reloadBoot(),r.remove(),n&&n()};r.querySelector("#ipTopSaveBtn").onclick=b,r.querySelector("#ipFootSaveBtn").onclick=b}document.body.appendChild(r),p()}async function Ka(e,t){let n="",a="all",i="az",o="all";async function r(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const m=await _("/api/products").catch(()=>{var d;return((d=t.boot)==null?void 0:d.products)||[]});b(Array.isArray(m)?m:[])}function c(m){let d=i,f=o;D({title:"",html:`
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <strong style="font-size:18px;color:#1e293b">Sort &amp; Filters</strong>
          <button type="button" id="isfClearBtn" style="font-size:14px;color:#dc2626;font-weight:500">Clear all</button>
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:8px">Sort Items by</div>
        <div style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
          ${[["az","Item name - A to Z"],["za","Item name - Z to A"],["qty_asc","Quantity - Low to High"],["qty_desc","Quantity - High to Low"]].map(([y,u])=>`
            <label style="display:flex;align-items:center;gap:12px;font-size:15px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfSort" value="${y}" ${d===y?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${u}</span>
            </label>`).join("")}
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:10px">Filter Items by</div>
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:18px">
          ${[["all","All"],["in","In Stock"],["out","Out of Stock"]].map(([y,u])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfStock" value="${y}" ${f===y?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${u}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="isfApplyBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>`,onOpen:()=>{document.querySelectorAll('input[name="isfSort"]').forEach(y=>{y.onchange=()=>{y.checked&&(d=y.value)}}),document.querySelectorAll('input[name="isfStock"]').forEach(y=>{y.onchange=()=>{y.checked&&(f=y.value)}}),document.getElementById("isfClearBtn").onclick=()=>{i="az",o="all",T(),b(m)},document.getElementById("isfApplyBtn").onclick=()=>{i=d,o=f,T(),b(m)}}})}function p(m,d){const f=Math.max(0,Number(m.current_stock||0)),y=d.stock_calc==="sale"?Number(m.sale_price||0):Number(m.purchase_price||0),u=d.stock_tax==="inclusive"?1+Number(m.gst_rate||0)/100:1;return f*y*u}function s(m,d){const f=Number(m.current_stock||0),y=p(m,d);return`
      <div style="padding:14px 4px;border-bottom:1px solid #e2e8f0">
        <div class="flex-between" style="margin-bottom:10px">
          <div style="font-size:16px;font-weight:500;color:#1e293b">${l(m.name)}</div>
          <button type="button" class="invt-more-btn" data-id="${m.id}" style="background:#f1f5f9;border-radius:8px;padding:4px 10px;font-size:16px;color:#334155">•••</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px">
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Qty</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${f.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Value</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${y===0?"0":y.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Purchase Price</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${Number(m.purchase_price||0).toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Sales Price</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${Number(m.sale_price||0).toFixed(1)}</div>
          </div>
        </div>
      </div>`}function b(m){const d=sn();let f=m.filter(u=>{const v=Number(u.current_stock||0);return!(o==="in"&&v<=0||o==="out"&&v>0||n&&!String((u.name||"")+(u.sku||"")+(u.hsn_sac||"")+(u.category||"")).toLowerCase().includes(n.toLowerCase()))});f=[...f].sort((u,v)=>i==="za"?String(v.name||"").localeCompare(String(u.name||"")):i==="qty_asc"?Number(u.current_stock||0)-Number(v.current_stock||0):i==="qty_desc"?Number(v.current_stock||0)-Number(u.current_stock||0):String(u.name||"").localeCompare(String(v.name||"")));let y="";if(!f.length)y='<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>';else if(a==="category"){const u={};f.forEach(v=>{const x=(v.category||"").trim()||"Uncategorized";u[x]||(u[x]=[]),u[x].push(v)}),y=Object.entries(u).map(([v,x])=>`
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${l(v)}</span><span>${x.length}</span>
          </div>
          ${x.map(E=>s(E,d)).join("")}
        </div>`).join("")}else y=f.map(u=>s(u,d)).join("");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding-bottom:96px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="border-radius:999px">
            <span>🔍</span>
            <input id="invtSearch" value="${l(n)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invtFilterBtn" title="Sort & Filters" style="font-size:20px;color:#334155">⏷</button>
        </div>

        <div style="display:flex;justify-content:center;margin:12px 0 6px">
          <div style="display:inline-grid;grid-template-columns:1fr 1fr;border:1px solid #334155;border-radius:4px;overflow:hidden">
            <button type="button" class="invt-seg-btn" data-vtab="all" style="padding:7px 20px;font-size:13px;font-weight:500;background:${a==="all"?"#262626":"#fff"};color:${a==="all"?"#fff":"#334155"}">All Items</button>
            <button type="button" class="invt-seg-btn" data-vtab="category" style="padding:7px 20px;font-size:13px;font-weight:500;background:${a==="category"?"#262626":"#fff"};color:${a==="category"?"#fff":"#334155"}">Category Wise</button>
          </div>
        </div>

        ${y}
      </div>
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),document.getElementById("invtGearBtn").onclick=()=>Ya(()=>b(m)),document.getElementById("invtFilterBtn").onclick=()=>c(m),document.getElementById("invtSearch").oninput=u=>{n=u.target.value,b(m)},e.querySelectorAll(".invt-seg-btn").forEach(u=>{u.onclick=()=>{a=u.dataset.vtab,b(m)}}),document.getElementById("invtFabBtn").onclick=()=>Re(t,null,r),e.querySelectorAll(".invt-more-btn").forEach(u=>{u.onclick=()=>{const v=m.find(x=>String(x.id)===u.dataset.id);v&&D({title:v.name,html:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,onOpen:()=>{document.getElementById("pmEditBtn").onclick=()=>{T(),Re(t,v,r)},document.getElementById("pmAdjBtn").onclick=()=>{T(),D({title:`Adjust Stock — ${v.name}`,html:`<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async x=>{x.preventDefault();const E=Object.fromEntries(new FormData(x.target).entries());await _("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(v.id),quantity_change:Number(E.qty),notes:E.reason})}),T(),$("Stock updated"),await t.reloadBoot(),r()}}})},document.getElementById("pmDelBtn").onclick=async()=>{await kt({title:"Delete Product",message:`Delete ${v.name}?`,confirmLabel:"Delete",danger:!0})&&(await _(`/api/products/${v.id}`,{method:"DELETE"}),T(),$("Product deleted"),await t.reloadBoot(),r())}}})}})}r()}async function Za(e,t){var r;let n="customer";const a=()=>{var c,p;return n==="customer"?((c=t.boot)==null?void 0:c.customers)||[]:((p=t.boot)==null?void 0:p.suppliers)||[]};let i=((r=a()[0])==null?void 0:r.id)||"";async function o(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back();const c=i?await _(`/api/ledger?party_type=${n}&party_id=${i}`).catch(()=>({entries:[]})):{entries:[]},p=c.entries||c.rows||(Array.isArray(c)?c:[]),s=a(),b=s.find(u=>String(u.id)===String(i)),m=p.reduce((u,v)=>u+Number(v.debit_amount??v.debit??0),0),d=p.reduce((u,v)=>u+Number(v.credit_amount??v.credit??0),0),f=c.closing_balance??(p.length?p[p.length-1].balance:0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div>
        ${p.length?'<button type="button" class="btn btn-sm btn-dark" id="ledPrintBtn">Print</button>':""}
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customer"?"active":""}" data-pt="customer">Customers</button>
          <button type="button" class="filter-chip ${n==="supplier"?"active":""}" data-pt="supplier">Suppliers</button>
        </div>
        <select class="select" id="ledPartySel">
          ${s.length?s.map(u=>`<option value="${u.id}" ${String(u.id)===String(i)?"selected":""}>${l(u.name)}</option>`).join(""):`<option value="">No ${n}s found</option>`}
        </select>

        ${p.length?`
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${I(m)}</strong>
              <strong>${I(d)}</strong>
              <strong style="color:#f5c518">${I(f||0)}</strong>
            </div>
          </section>`:""}

        ${p.length?p.map(u=>{const v=Number(u.debit_amount??u.debit??0),x=Number(u.credit_amount??u.credit??0),E=u.transaction_type||u.particulars||u.description||u.type||"Entry",N=u.entry_date||u.date,B=u.voucher_no||u.ref||"";return`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(E)}</div><div class="text-xs muted">${U(N)} ${B?`· ${l(B)}`:""}</div></div>
              <div style="text-align:right">
                ${v?`<div class="text-xs" style="color:#16a34a">Dr ${I(v)}</div>`:""}
                ${x?`<div class="text-xs" style="color:#dc2626">Cr ${I(x)}</div>`:""}
                ${u.balance!==void 0?`<div class="fw-700 text-xs">Bal ${I(u.balance)}</div>`:""}
              </div>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>'}
      </div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-pt]").forEach(u=>{u.onclick=()=>{var v;n=u.dataset.pt,i=((v=a()[0])==null?void 0:v.id)||"",o()}}),document.getElementById("ledPartySel").onchange=u=>{i=u.target.value,o()};const y=document.getElementById("ledPrintBtn");y&&(y.onclick=()=>{var v;const u={number:`LEDGER-${i}`,invoice_date:Q(),customer_name:(b==null?void 0:b.name)||"Party Ledger",taxable_total:f||0,grand_total:f||0,items:p.map(x=>({product_name:`${U(x.entry_date||x.date)} · ${x.transaction_type||x.particulars||"Entry"} (${x.voucher_no||x.ref||""})`,quantity:1,unit:"-",rate:Number(x.debit_amount??x.debit??0)||Number(x.credit_amount??x.credit??0),total:Number(x.balance??0)}))};bt(ot(u,(v=t.boot)==null?void 0:v.business,"Party Ledger Statement"),`Ledger-${(b==null?void 0:b.name)||""}`)})}o()}async function Xa(e,t){let n="customers",a="";async function i(){var c,p,s,b,m,d;const o=n==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:n==="suppliers"?((p=t.boot)==null?void 0:p.suppliers)||[]:((s=t.boot)==null?void 0:s.products)||[],r=o.filter(f=>!a||String((f.name||"")+(f.phone||"")+(f.gstin||"")+(f.hsn_sac||"")).toLowerCase().includes(a.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=t.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((m=t.boot)==null?void 0:m.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((d=t.boot)==null?void 0:d.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${l(a)}" placeholder="Search ${n}...">
        ${r.length?r.map(f=>`
          <div class="doc-card mas-row-card" data-id="${f.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(f.name)}</div><div class="text-xs muted">${l(f.gstin||f.hsn_sac||f.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${I(f.sale_price)}</strong><div class="text-xs muted">Stock ${Number(f.current_stock??0)}</div></div>`:`<span class="text-xs muted">${l(f.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=f=>{a=f.target.value,i()},e.querySelectorAll("[data-mtab]").forEach(f=>{f.onclick=()=>{n=f.dataset.mtab,a="",i()}}),e.querySelectorAll(".mas-row-card").forEach(f=>{f.onclick=()=>{const y=o.find(u=>String(u.id)===f.dataset.id);y&&Me(n,y,t,i)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return me(t,i);if(n==="products")return be(t,i);Me("suppliers",null,t,i)}}i()}function Me(e,t,n,a){if(e==="products"){D({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${l((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${Mt.map(r=>`<option value="${r}" ${Number((t==null?void 0:t.gst_rate)??18)===r?"selected":""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${ee.map(r=>`<option ${(t==null?void 0:t.primary_unit)===r?"selected":""}>${r}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=T);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await _(`/api/products/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),T(),$("Product deleted"),a()}),document.getElementById("masProdForm").onsubmit=async p=>{p.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));t?await _(`/api/products/${t.id}`,{method:"PUT",body:s}):await _("/api/products",{method:"POST",body:s}),await n.reloadBoot(),T(),$("Product saved"),a()}}});return}const i=e==="customers"?"/api/customers":"/api/suppliers",o=e==="customers"?"Customer":"Vendor";D({title:t?`Edit ${o}`:`Add New ${o}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${l((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${l((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${l((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${qt.map(r=>{var c,p;return`<option ${r===((t==null?void 0:t.state)||((p=(c=n.boot)==null?void 0:c.business)==null?void 0:p.state)||"Maharashtra")?"selected":""}>${l(r)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${l((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=T);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await _(`${i}/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),T(),$(`${o} deleted`),a()}),document.getElementById("masPartyForm").onsubmit=async p=>{p.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));t?await _(`${i}/${t.id}`,{method:"PUT",body:s}):await _(i,{method:"POST",body:s}),await n.reloadBoot(),T(),$(`${o} saved`),a()}}})}async function ti(e,t){let n="sales";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const i=await _(`/api/reports/${n}`);let o=[];if(n==="gst"&&i&&!Array.isArray(i)&&(i.outward||i.inward)){const c=i.outward||{},p=i.inward||{},s=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),b=Number(p.cgst||0)+Number(p.sgst||0)+Number(p.igst||0)+Number(p.cess||0);o=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((s-b).toFixed(2))}]}else o=Array.isArray(i)?i:i.rows||[];const r=n==="gst"&&o.length?Number(o[o.length-1].amount||0):o.reduce((c,p)=>c+Number(p.grand_total??p.amount??p.balance??p.stock_value??p.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,p])=>`
            <button type="button" class="filter-chip ${n===c?"active":""}" data-rtype="${c}">${p}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${n.toUpperCase()} (${o.length} rows)</span><strong style="color:#f5c518">${I(r)}</strong></div>
        </section>
        ${o.length?o.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${l(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${I(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{n=c.dataset.rtype,a()}})}a()}async function ei(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const a=await _("/api/banking"),i=a.accounts||[],o=a.transactions||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${i.length})</h2>
          ${i.map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${l(r.account_name||r.bank_name)}</div><div class="text-xs muted">${l(r.account_type||"Bank")} ${r.ifsc?`· ${l(r.ifsc)}`:""}</div></div>
              <strong>${I(r.current_balance??r.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${o.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${o.slice(0,20).map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${l(r.party_name||r.description||r.txn_type)}</div><div class="text-xs muted">${U(r.txn_date)} · ${l(r.txn_type)}</div></div>
              <strong style="color:${r.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${I(r.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{D({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async r=>{r.preventDefault(),await _("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),T(),$("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!i.length)return $("Add an account first");D({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${i.map(r=>`<option value="${r.id}">${l(r.account_name||r.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${Q()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async r=>{r.preventDefault(),await _("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),T(),$("Transaction saved"),n()}}})}}n()}async function ni(e,t){let n="coa";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[o,r,c,p]=await Promise.all([_("/api/chart-of-accounts").catch(()=>[]),_("/api/journal-entries").catch(()=>[]),_("/api/accounting-reports").catch(()=>[]),_("/api/reports/profit").catch(()=>[])]);i(Array.isArray(o)?o:o.rows||[],Array.isArray(r)?r:r.rows||[],Array.isArray(c)?c:[],Array.isArray(p)?p:[])}function i(o,r,c,p){const s=u=>o.filter(v=>String(v.account_type||v.type||"").toLowerCase()===u).reduce((v,x)=>v+Number(x.closing_balance??x.balance??0),0),b=s("asset"),m=s("liability")+s("equity"),d=s("income"),f=s("expense"),y=p.reduce((u,v)=>u+Number(v.profit||0),0)||d-f;e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${n==="journal"?"+ Journal":n==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="coa"?"active":""}" data-at="coa">Chart of Accounts (${o.length})</button>
          <button type="button" class="filter-chip ${n==="journal"?"active":""}" data-at="journal">Journal (${r.length})</button>
          <button type="button" class="filter-chip ${n==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${n==="coa"?o.length?o.slice(0,60).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(u.account_name||u.name)}</div><div class="text-xs muted">${l(u.account_group||u.type||"")} · ${l(u.account_type||"")}</div></div><strong>${I(u.closing_balance??u.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?r.length?r.slice(0,50).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(u.entry_name||u.journal_no||u.narration||"Journal")}</div><div class="text-xs muted">${l(u.journal_no||"")} · ${U(u.entry_date)}${u.debit_account_name?` · ${l(u.debit_account_name)} → ${l(u.credit_account_name||"")}`:""}</div></div><strong>${I(u.amount||u.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${I(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${I(m)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${I(d)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${I(f)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${y>=0?"#16a34a":"#dc2626"}">${I(y)}</strong></div>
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
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(u=>{u.onclick=()=>{n=u.dataset.at,i(o,r,c,p)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?D({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async u=>{u.preventDefault(),await _("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),T(),$("Account added"),a()}}}):n==="journal"?D({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${o.map(u=>`<option value="${u.id}">${l(u.account_name||u.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${o.map(u=>`<option value="${u.id}">${l(u.account_name||u.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${Q()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async u=>{u.preventDefault(),await _("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),T(),$("Journal posted"),a()}}}):(await _("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${Q()})`,date_range:`${Q()} to ${Q()}`,data:{assets:b,liabilities:m,income:d,expense:f,profitNet:y}})}),$("Accounting snapshot saved"),a())}}a()}async function ai(e,t){var c;const n=((c=t.boot)==null?void 0:c.business)||{};let a=await _("/api/digital-signature/profile").catch(()=>({})),i="intro";function o(){D({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${l(a.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${l(a.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(a.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${a.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${a.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${l(a.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async p=>{p.preventDefault();const s=Object.fromEntries(new FormData(p.target).entries());await _("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(s)}),a={...a,...s},T(),$("Digital Signature verified & saved"),i="intro",r()}}})}function r(){const p=a.signer_name||n.name||"Nest Books User",s=a.masked_id||"************ 1234",b=new Date().toString().replace(/\s*\(.*\)$/,"");if(i==="verify"){e.innerHTML=`
        <div style="min-height:100vh;background:#fff;display:flex;flex-direction:column">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#fff">
            <button type="button" id="dsVerBackBtn" style="font-size:22px;color:#111827;padding:4px 6px">←</button>
            <button type="button" id="dsVerHelpBtn" style="display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;font-weight:600;color:#111827">
              <span style="background:#f5d061;color:#854d0e;width:20px;height:20px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-weight:800">?</span>
              <span>Help</span>
            </button>
          </div>

          <div style="flex:1;padding:8px 20px 104px;overflow:auto">
            <h1 style="margin:0 0 10px;font-size:24px;line-height:1.25;font-weight:700;color:#111827">Verify Your Name with a Free Digital Signature</h1>
            <p style="margin:0 0 22px;font-size:14.5px;line-height:1.5;color:#4b5563">
              To ensure your Aadhaar name is captured accurately, sign a demo document digitally—quick, secure, and completely free. This helps us verify your details with confidence.
            </p>

            <div style="position:relative;max-width:270px;margin:12px auto 0">
              <div style="position:absolute;inset:6px;background:#e5e7eb;border-radius:4px;transform:rotate(-5deg);box-shadow:0 4px 12px rgba(0,0,0,0.08)"></div>
              <div style="position:absolute;inset:4px;background:#f3f4f6;border-radius:4px;transform:rotate(4deg);box-shadow:0 4px 12px rgba(0,0,0,0.08)"></div>
              <div style="position:relative;background:#fff;border:1px solid #cbd5e1;padding:10px;border-radius:3px;box-shadow:0 10px 24px rgba(15,23,42,0.12);font-size:7.5px;color:#111827;line-height:1.35">
                <div style="text-align:center;font-size:6px;color:#64748b;margin-bottom:4px">Thank you for doing business with us</div>
                <div style="border:1px solid #1e293b">
                  <div style="padding:5px 6px;border-bottom:1px solid #1e293b">
                    <div style="font-weight:800;font-size:9px">${l(n.name||"Demo")}</div>
                    <div style="color:#475569">${l(n.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;text-align:center;font-weight:800;padding:3px;border-bottom:1px solid #1e293b;font-size:8.5px">TAX INVOICE</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b;padding:4px 6px;gap:4px">
                    <div><div>Invoice Number : INV1</div><div>Invoice Date : 07-12-2026</div><div>State : ${l(n.state||"Andhra Pradesh")}</div></div>
                    <div><div>Date Of Supply : 07-12-2026</div><div>Reverse Charge : NO</div></div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b">
                    <div style="padding:4px 6px;border-right:1px solid #1e293b"><strong>Details of Receiver | Billed to:</strong><br>Name : Demo<br>State : ${l(n.state||"Andhra Pradesh")}</div>
                    <div style="padding:4px 6px"><strong>Details of Consignee | Shipped to:</strong><br>Name : Demo<br>State : ${l(n.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;font-weight:700;border-bottom:1px solid #1e293b;padding:3px 4px">
                    <span>Sr.</span><span>Name of Product</span><span>QTY</span><span>Unit</span><span>Rate</span><span style="text-align:right">Total</span>
                  </div>
                  <div style="display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;padding:4px;min-height:90px;border-bottom:1px solid #1e293b">
                    <span>1</span><span>Demo Product</span><span>1</span><span>PCS</span><span>0.00</span><span style="text-align:right">₹0.00</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1.2fr 1fr;padding:5px 6px">
                    <div><strong>Terms And Conditions</strong><br>1. Demo terms<br>2. Subject to jurisdiction</div>
                    <div style="text-align:right"><strong>Total : ₹0.00</strong><div style="margin-top:14px">For, ${l(n.name||"Nest Books")}</div><div style="margin-top:10px;color:#475569">Authorised Signatory</div></div>
                  </div>
                </div>
                <div style="text-align:center;font-size:6px;color:#475569;margin-top:4px">Document Made From <strong>Nest Books</strong></div>
              </div>
            </div>
          </div>

          <div class="ref-sticky-footer">
            <button type="button" class="btn btn-primary" id="dsPerformBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Perform Digital Signature</button>
          </div>
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{i="intro",r()},document.getElementById("dsVerHelpBtn").onclick=()=>{D({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=o;return}e.innerHTML=`
      <div style="min-height:100vh;background:#f8f7f2;display:flex;flex-direction:column">
        <div style="background:linear-gradient(180deg,#d4bc70 0%,#e9dcb3 65%,#f8f7f2 100%);padding:14px 16px 18px;position:relative">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <button type="button" id="dsBackBtn" style="font-size:22px;color:#111827;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.45);display:inline-flex;align-items:center;justify-content:center">←</button>
            ${a.signer_name?'<span style="background:#dcfce7;color:#166534;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px">✓ Verified</span>':""}
          </div>
          <div style="display:flex;justify-content:center;margin:6px 0 14px">
            <div style="width:68px;height:68px;border-radius:14px;background:#fefce8;border:1px solid rgba(255,255,255,0.8);box-shadow:0 8px 20px rgba(0,0,0,0.08);display:flex;align-items:center;justify-content:center;font-size:34px">📜</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#3f3f46;margin-bottom:8px">
            <span style="font-size:20px">🎉</span>
            <span>Enjoy 3 Free Promo Credits!</span>
          </div>
          <h1 style="margin:0;font-size:25px;font-weight:500;color:#27272a">Set Up Digital Signature</h1>
        </div>

        <div style="padding:4px 16px 132px;flex:1">
          <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 4px 16px rgba(15,23,42,0.05)">
            <div style="font-size:16px;font-weight:700;color:#111827;margin-bottom:14px">Why Digital Signature?</div>

            <div style="background:#fef3c7;border:1.5px dashed #eab308;border-radius:14px;padding:18px 16px;margin-bottom:18px;display:flex;justify-content:center">
              <div style="background:#fff;padding:14px 16px;border-radius:6px;position:relative;overflow:hidden;min-width:210px;box-shadow:0 2px 8px rgba(0,0,0,0.05)">
                <svg viewBox="0 0 100 100" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:96px;height:96px;opacity:0.85;pointer-events:none">
                  <path d="M22 54 L42 74 L78 24" fill="none" stroke="#22c55e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <div style="position:relative;z-index:1;font-family:Georgia,serif;font-style:italic;font-size:11px;line-height:1.45;color:#111827">
                  <div>Digitally Signed by</div>
                  <div>Name : ${l(p)}</div>
                  <div>Aadhaar No : ${l(s)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${l(a.signer_name?b:"Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[["Enhanced Security","They protect documents from unauthorized alterations."],["Fraud Prevention","Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],["Legal Validity","Digital signatures hold legal validity and are widely accepted."]].map(([m,d])=>`
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${m}</div>
                    <div style="font-size:13.5px;color:#64748b;margin-top:3px;line-height:1.45">${d}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="ref-sticky-footer" style="padding:12px 16px 14px">
          <button type="button" class="btn btn-primary" id="dsSetupStartBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${a.signer_name?"Update Digital Signature":"Set Up Digital Signature"}
          </button>
          <div style="display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12px;color:#475569;line-height:1.35">
            <span style="width:20px;height:20px;border-radius:50%;background:#6b7280;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">i</span>
            <span>Always use your own Aadhaar details when performing a digital signature.</span>
          </div>
        </div>
      </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{i="verify",r()}}r()}async function ii(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const i=(await _("/api/staff")).rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(r=>`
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
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const o=(r=null)=>{D({title:r?`Edit ${r.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${l((r==null?void 0:r.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${l((r==null?void 0:r.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${l((r==null?void 0:r.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((r==null?void 0:r.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${r?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const p=Object.fromEntries(new FormData(c.target).entries());p.password||delete p.password,r?await _(`/api/staff/${r.id}`,{method:"PUT",body:JSON.stringify(p)}):await _("/api/staff",{method:"POST",body:JSON.stringify(p)}),T(),$("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>o(null),e.querySelectorAll(".stf-edit-btn").forEach(r=>{r.onclick=()=>{const c=i.find(p=>String(p.id)===r.dataset.id);c&&o(c)}}),e.querySelectorAll(".stf-del-btn").forEach(r=>{r.onclick=async()=>{await _(`/api/staff/${r.dataset.id}`,{method:"DELETE"}),$("Staff removed"),n()}})}n()}async function si(e,t){let n="records";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[o,r,c]=await Promise.all([_("/api/gst-filing/session").catch(()=>null),_("/api/gst-filing/records").catch(()=>[]),_("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);i(o,Array.isArray(r)?r:[],c)}function i(o,r,c){var s,b,m,d,f,y;const p=c.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${o!=null&&o.gstin?`GSTIN ${l(o.gstin)} · User: ${l(o.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${o!=null&&o.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${r.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${p.length})</button>
        </div>
        ${n==="records"?r.length?r.map(u=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(u.supplier_name||u.supplier_gstin)}</div><div class="text-xs muted">${l(u.return_type)} · ${l(u.invoice_number)} · ${U(u.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${I(u.taxable_amount??u.taxable_value??0)}</strong><div class="text-xs muted">Tax ${I(u.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${u.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((s=c.summary)==null?void 0:s.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=c.summary)==null?void 0:b.mismatch)??((m=c.summary)==null?void 0:m.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((d=c.summary)==null?void 0:d.missing)??(((f=c.summary)==null?void 0:f.missing_in_books)??0)+(((y=c.summary)==null?void 0:y.missing_in_portal)??0)}</strong></div>
          </section>
          ${p.slice(0,40).map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(u.supplier_name||u.supplier_gstin||"-")}</div><div class="text-xs muted">${l(u.invoice_number)} · Portal ${I(u.portal_tax||0)} vs Books ${I(u.books_tax||0)}</div></div>
                <span class="${mt(u.status==="Matched"?"Paid":"Cancelled")}">${l(u.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(u=>{u.onclick=()=>{n=u.dataset.gt,i(o,r,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var u,v;D({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((o==null?void 0:o.gstin)||((v=(u=t.boot)==null?void 0:u.business)==null?void 0:v.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${l((o==null?void 0:o.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async x=>{x.preventDefault(),await _("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(x.target).entries()),connected:!0})}),T(),$("GST session saved"),a()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{D({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${Q().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${Q()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async u=>{u.preventDefault(),await _("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),T(),$("Record added"),a()}}})},e.querySelectorAll(".gst-del-rec").forEach(u=>{u.onclick=async()=>{await _(`/api/gst-filing/records/${u.dataset.id}`,{method:"DELETE"}),$("Removed"),a()}})}a()}async function oi(e,t){const n=await _("/api/tax-settings");e.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async a=>{a.preventDefault();const i=a.target;await _("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:i.gstin.value.trim(),pan:i.pan.value.trim(),tax_inclusive_default:i.tax_inclusive_default.checked?1:0,invoice_autosync:i.invoice_autosync.checked?1:0,terms_conditions:i.terms_conditions.value})}),$("Tax settings synced"),await t.reloadBoot()}}async function li(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const a=await _("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${a.length})</h1></div>
        ${a.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${a.length?a.map(o=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(o.doc_type)} · ${l(o.doc_number)}</div><div class="text-xs muted">${l(o.party_name||"-")} · Deleted ${U(o.deleted_date)}</div></div>
              <strong>${I(o.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${o.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${o.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const i=document.getElementById("resAllBtn");i&&(i.onclick=async()=>{await _("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:a.map(o=>o.id)})}),$("All documents restored"),await t.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(o=>{o.onclick=async()=>{await _(`/api/deleted-documents/${o.dataset.id}/restore`,{method:"POST",body:"{}"}),$("Document restored & synced"),await t.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(o=>{o.onclick=async()=>{await _(`/api/deleted-documents/${o.dataset.id}`,{method:"DELETE"}),$("Removed permanently"),n()}})}n()}const on=document.getElementById("app"),se={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Nt=new Map;let Ct=null,je=0;function ri(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],n=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():t.remove(),!0}const z={boot:null,activeTab:"home",screen:"home",params:{},history:[]},j={get boot(){return z.boot},getScreenState(e,t={}){return Nt.has(e)||Nt.set(e,{...t}),Nt.get(e)},setScreenState(e,t={}){const n=Nt.get(e)||{};Nt.set(e,{...n,...t})},navigate(e,t={}){if(!(z.screen===e&&JSON.stringify(z.params||{})===JSON.stringify(t||{}))){const a=window.scrollY||document.documentElement.scrollTop||0;z.history.push({tab:z.activeTab,screen:z.screen,params:z.params,scrollY:a}),z.history.length>50&&z.history.shift()}["home","pay","settings"].includes(e)&&(z.activeTab=e),z.screen=e,z.params=t,se[z.activeTab]={screen:e,params:t},Ct=0,ut()},switchTab(e){if(e==="contact"){ge(j);return}const t=se[e]||{screen:e,params:{}};if(e!==z.activeTab||t.screen!==z.screen){const n=window.scrollY||document.documentElement.scrollTop||0;z.history.push({tab:z.activeTab,screen:z.screen,params:z.params,scrollY:n}),z.history.length>50&&z.history.shift()}z.activeTab=e,z.screen=t.screen,z.params=t.params,Ct=0,ut()},back(e={}){if(it){ft();return}if(document.getElementById("nbSheetBackdrop")){T();return}if(ri())return;const t=z.history.pop();if(t){z.activeTab=t.tab,z.screen=t.screen,z.params=t.params||{},se[t.tab]={screen:t.screen,params:t.params||{}},Ct=Number(t.scrollY||0),ut();return}if(z.screen!=="home"){z.activeTab="home",z.screen="home",z.params={},Ct=0,ut();return}if(e.fromHardwareBack){const n=Date.now();n-je<2e3?oe.exitApp():(je=n,$("Press back again to exit"))}},rerender(){ut()},async reloadBoot(){z.boot=await _("/api/bootstrap")},openDrawer(){di()},async logout(){await _("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),W.token="",await at.clearToken(),z.boot=null,z.history=[],Nt.clear(),Wt()}};function Wt(){ft(),T(),Zn(on,{onLoginSuccess:async()=>{await j.reloadBoot(),z.activeTab="home",z.screen="home",z.history=[],ut()}})}let it=null;function ft(){it&&(it.remove(),it=null)}function di(){var n,a;ft();const e=((n=z.boot)==null?void 0:n.business)||{},t=((a=z.boot)==null?void 0:a.current_user)||{};it=document.createElement("div"),it.className="drawer-backdrop",it.innerHTML=`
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
    </aside>`,it.onclick=i=>{i.target===it&&ft()},document.body.appendChild(it),it.querySelectorAll("[data-dn]").forEach(i=>{i.onclick=()=>{ft(),j.navigate(i.dataset.dn)}}),it.querySelector("#drawerSwitchBiz").onclick=()=>{ft(),Kt(j)},it.querySelector("#drawerSupport").onclick=()=>{ft(),ge(j)},it.querySelector("#drawerLogout").onclick=()=>{ft(),j.logout()}}function Gt(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const Ue={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function ut(){const e=z.screen==="invoice-create"||z.screen==="quotation-create"||z.screen==="receipt-create"||z.screen==="payment-made-create"||z.screen==="digital-signature"||z.screen==="einvoice-setup"||z.screen==="eway-setup"||z.screen==="autosync-sync"||z.screen==="autosync-integration";on.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${W.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${z.activeTab==="home"?"active":""}" data-tab="home">${Gt(K.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${z.activeTab==="pay"?"active":""}" data-tab="pay">${Gt(K.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${z.activeTab==="settings"?"active":""}" data-tab="settings">${Gt(K.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Gt(K.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>j.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(r=>{r.onclick=()=>j.switchTab(r.dataset.tab)});const n=document.getElementById("screenContent"),a=z.screen,i=()=>a==="home"?Te(n,j):a==="all-modules"?aa(n,j):a==="dashboard"?ia(n,j):a==="pay"?sa(n,j):a==="settings"?la(n,j):a==="help-center"?ha(n,j):a==="invoice-create"?Ta(n,j,z.params):a==="invoices"?qe(n,j,"all"):a==="retail"?qe(n,j,"retail"):a==="quotations"?$a(n,j):a==="quotation-create"?za(n,j,z.params):a==="einvoice-setup"?Xn(n,j):a==="eway-setup"?ta(n,j):a==="autosync-sync"?ea(n,j):a==="autosync-integration"?na(n,j):a==="payment-receipts"?Fe(n,j,"customer","Payment Receipts"):a==="receipt-create"?ze(n,j):a==="payment-made-create"?ze(n,j,{partyType:"supplier"}):a==="payments-made"?Fe(n,j,"supplier","Payment Made"):a==="sales-orders"?Pa(n,j):a==="purchases"?Ha(n,j):a==="purchase-orders"?Wa(n,j):a==="vendor-refund-vouchers"?Qa(n,j):a==="expenses"?Ja(n,j):a==="inventory"?Ka(n,j):a==="ledgers"?Za(n,j):a==="masters"?Xa(n,j):a==="reports"?ti(n,j):a==="banking"?ei(n,j):a==="accounting"?ni(n,j):a==="digital-signature"?ai(n,j):a==="staff"?ii(n,j):a==="gst-filing"?si(n,j):a==="tax-settings"?oi(n,j):a==="restore-deleted"?li(n,j):Ue[a]?Ea(n,j,Ue[a]):Te(n,j),o=Ct;Ct=null,Promise.resolve(i()).then(()=>{o!==null&&(window.scrollTo(0,o),setTimeout(()=>window.scrollTo(0,o),120))}).catch(r=>{if($((r==null?void 0:r.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${l((r==null?void 0:r.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${l(W.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const c=document.getElementById("errBackBtn"),p=document.getElementById("errBack2Btn"),s=document.getElementById("errRetryBtn");c&&(c.onclick=()=>j.back()),p&&(p.onclick=()=>j.back()),s&&(s.onclick=()=>ut())})}async function ci(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function pi(){await ci(),await $n(),/^http:\/\/192\.168\.1\.16:4173$/i.test(W.serverUrl||"")&&(W.serverUrl="https://nstbooks.flybirdmedia.online",await at.setServerUrl(W.serverUrl)),W.onUnauthorized=()=>{$("Session expired — sign in again"),Wt()},W.onNetworkChange=()=>{z.boot&&ut()};try{await Ee.setStyle({style:le.Light}),await Ee.setBackgroundColor({color:"#F5C518"})}catch{}try{oe.addListener("appStateChange",async({isActive:e})=>{if(e&&W.token&&z.boot)try{z.boot=await _("/api/bootstrap",{timeoutMs:8e3}),ut()}catch{}}),oe.addListener("backButton",()=>{j.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{Se.hide().catch(()=>{})},350),W.token)try{z.boot=await _("/api/bootstrap",{timeoutMs:8e3}),ut()}catch(e){$((e==null?void 0:e.message)||"Please sign in"),Wt()}else Wt();try{await Se.hide()}catch{}}pi();export{Ne as E,ve as W,yt as _,xn as b};
