(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();const pn="modulepreload",un=function(e,t){return new URL(e,t).href},ke={},yt=function(t,n,a){let i=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),p=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=Promise.allSettled(n.map(o=>{if(o=un(o,a),o in ke)return;ke[o]=!0;const b=o.endsWith(".css"),u=b?'[rel="stylesheet"]':"";if(!!a)for(let y=r.length-1;y>=0;y--){const m=r[y];if(m.href===o&&(!b||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${u}`))return;const f=document.createElement("link");if(f.rel=b?"stylesheet":pn,b||(f.as="script"),f.crossOrigin="",f.href=o,p&&f.setAttribute("nonce",p),document.head.appendChild(f),b)return new Promise((y,m)=>{f.addEventListener("load",y),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${o}`)))})}))}function s(r){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=r,window.dispatchEvent(c),!c.defaultPrevented)throw r}return i.then(r=>{for(const c of r||[])c.status==="rejected"&&s(c.reason);return t().catch(s)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const mn=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},a=(s,r)=>{n.platforms.set(s,r)},i=s=>{n.platforms.has(s)&&(n.currentPlatform=n.platforms.get(s))};return n.addPlatform=a,n.setPlatform=i,n},bn=e=>e.CapacitorPlatforms=mn(e),We=bn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});We.addPlatform;We.setPlatform;var Tt;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Tt||(Tt={}));class At extends Error{constructor(t,n,a){super(t),this.message=t,this.code=n,this.data=a}}const vn=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},yn=e=>{var t,n,a,i,s;const r=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},p=c.Plugins=c.Plugins||{},o=e.CapacitorPlatforms,b=()=>r!==null?r.name:vn(e),u=((t=o==null?void 0:o.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||b,d=()=>u()!=="web",f=((n=o==null?void 0:o.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||d,y=k=>{const _=B.get(k);return!!(_!=null&&_.platforms.has(u())||g(k))},m=((a=o==null?void 0:o.currentPlatform)===null||a===void 0?void 0:a.isPluginAvailable)||y,v=k=>{var _;return(_=c.PluginHeaders)===null||_===void 0?void 0:_.find(w=>w.name===k)},g=((i=o==null?void 0:o.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||v,E=k=>e.console.error(k),N=(k,_,w)=>Promise.reject(`${w} does not have an implementation of "${_}".`),B=new Map,$=(k,_={})=>{const w=B.get(k);if(w)return console.warn(`Capacitor plugin "${k}" already registered. Cannot register plugins twice.`),w.proxy;const h=u(),A=g(k);let z;const L=async()=>(!z&&h in _?z=typeof _[h]=="function"?z=await _[h]():z=_[h]:r!==null&&!z&&"web"in _&&(z=typeof _.web=="function"?z=await _.web():z=_.web),z),x=(M,G)=>{var J,K;if(A){const Q=A==null?void 0:A.methods.find(tt=>G===tt.name);if(Q)return Q.rtype==="promise"?tt=>c.nativePromise(k,G.toString(),tt):(tt,lt)=>c.nativeCallback(k,G.toString(),tt,lt);if(M)return(J=M[G])===null||J===void 0?void 0:J.bind(M)}else{if(M)return(K=M[G])===null||K===void 0?void 0:K.bind(M);throw new At(`"${k}" plugin is not implemented on ${h}`,Tt.Unimplemented)}},F=M=>{let G;const J=(...K)=>{const Q=L().then(tt=>{const lt=x(tt,M);if(lt){const rt=lt(...K);return G=rt==null?void 0:rt.remove,rt}else throw new At(`"${k}.${M}()" is not implemented on ${h}`,Tt.Unimplemented)});return M==="addListener"&&(Q.remove=async()=>G()),Q};return J.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(J,"name",{value:M,writable:!1,configurable:!1}),J},R=F("addListener"),H=F("removeListener"),Y=(M,G)=>{const J=R({eventName:M},G),K=async()=>{const tt=await J;H({eventName:M,callbackId:tt},G)},Q=new Promise(tt=>J.then(()=>tt({remove:K})));return Q.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await K()},Q},et=new Proxy({},{get(M,G){switch(G){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return A?Y:R;case"removeListener":return H;default:return F(G)}}});return p[k]=et,B.set(k,{name:k,proxy:et,platforms:new Set([...Object.keys(_),...A?[h]:[]])}),et},P=((s=o==null?void 0:o.currentPlatform)===null||s===void 0?void 0:s.registerPlugin)||$;return c.convertFileSrc||(c.convertFileSrc=k=>k),c.getPlatform=u,c.handleError=E,c.isNativePlatform=f,c.isPluginAvailable=m,c.pluginMethodNoop=N,c.registerPlugin=P,c.Exception=At,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},fn=e=>e.Capacitor=yn(e),Qt=fn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),ut=Qt.registerPlugin;Qt.Plugins;class ye{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let a=!1;this.listeners[t]||(this.listeners[t]=[],a=!0),this.listeners[t].push(n);const s=this.windowListeners[t];s&&!s.registered&&this.addWindowListener(s),a&&this.sendRetainedArgumentsForEvent(t);const r=async()=>this.removeListener(t,n);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,a){const i=this.listeners[t];if(!i){if(a){let s=this.retainedEventArguments[t];s||(s=[]),s.push(n),this.retainedEventArguments[t]=s}return}i.forEach(s=>s(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:a=>{this.notifyListeners(n,a)}}}unimplemented(t="not implemented"){return new Qt.Exception(t,Tt.Unimplemented)}unavailable(t="not available"){return new Qt.Exception(t,Tt.Unavailable)}async removeListener(t,n){const a=this.listeners[t];if(!a)return;const i=a.indexOf(n);this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(a=>{this.notifyListeners(t,a)}))}}const Be=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Se=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class gn extends ye{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(a=>{if(a.length<=0)return;let[i,s]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Se(i).trim(),s=Se(s).trim(),n[i]=s}),n}async setCookie(t){try{const n=Be(t.key),a=Be(t.value),i=`; expires=${(t.expires||"").replace("expires=","")}`,s=(t.path||"/").replace("path=",""),r=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${a||""}${i}; path=${s}; ${r};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}ut("CapacitorCookies",{web:()=>new gn});const hn=async e=>new Promise((t,n)=>{const a=new FileReader;a.onload=()=>{const i=a.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},a.onerror=i=>n(i),a.readAsDataURL(e)}),xn=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(i=>i.toLocaleLowerCase()).reduce((i,s,r)=>(i[s]=e[t[r]],i),{})},wn=(e,t=!0)=>e?Object.entries(e).reduce((a,i)=>{const[s,r]=i;let c,p;return Array.isArray(r)?(p="",r.forEach(o=>{c=t?encodeURIComponent(o):o,p+=`${s}=${c}&`}),p.slice(0,-1)):(c=t?encodeURIComponent(r):r,p=`${s}=${c}`),`${a}&${p}`},"").substr(1):null,_n=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),i=xn(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(i.includes("application/x-www-form-urlencoded")){const s=new URLSearchParams;for(const[r,c]of Object.entries(e.data||{}))s.set(r,c);n.body=s.toString()}else if(i.includes("multipart/form-data")||e.data instanceof FormData){const s=new FormData;if(e.data instanceof FormData)e.data.forEach((c,p)=>{s.append(p,c)});else for(const c of Object.keys(e.data))s.append(c,e.data[c]);n.body=s;const r=new Headers(n.headers);r.delete("content-type"),n.headers=r}else(i.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class $n extends ye{async request(t){const n=_n(t,t.webFetchExtra),a=wn(t.params,t.shouldEncodeUrlParams),i=a?`${t.url}?${a}`:t.url,s=await fetch(i,n),r=s.headers.get("content-type")||"";let{responseType:c="text"}=s.ok?t:{};r.includes("application/json")&&(c="json");let p,o;switch(c){case"arraybuffer":case"blob":o=await s.blob(),p=await hn(o);break;case"json":p=await s.json();break;case"document":case"text":default:p=await s.text()}const b={};return s.headers.forEach((u,d)=>{b[d]=u}),{data:p,headers:b,status:s.status,url:s.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}ut("CapacitorHttp",{web:()=>new $n});const re=ut("App",{web:()=>yt(()=>import("./web-NXv41zBm.js"),[],import.meta.url).then(e=>new e.AppWeb)}),Ie=ut("SplashScreen",{web:()=>yt(()=>import("./web-C7ELGMXv.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var de;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(de||(de={}));var Ee;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Ee||(Ee={}));const Pe=ut("StatusBar"),Ne=ut("Network",{web:()=>yt(()=>import("./web-D48t-zlB.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),fe=ut("Preferences",{web:()=>yt(()=>import("./web-DxSsNUph.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function Ut(e,t){const n=t==null?"":String(t);try{await fe.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function Ht(e,t=""){try{const{value:n}=await fe.get({key:e});return n??t}catch{return localStorage.getItem(e)??t}}async function kn(e){try{await fe.remove({key:e})}catch{localStorage.removeItem(e)}}function ge(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const at={getServerUrl:()=>Ht("nb_server_url",ge()),setServerUrl:e=>Ut("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>Ht("nb_auth_token",""),setToken:e=>Ut("nb_auth_token",e),clearToken:()=>kn("nb_auth_token"),getBusinessId:()=>Ht("nb_business_id",""),setBusinessId:e=>Ut("nb_business_id",e?String(e):""),getLastIdentifier:()=>Ht("nb_last_identifier",""),setLastIdentifier:e=>Ut("nb_last_identifier",e||"")},W={serverUrl:ge(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function Bn(){W.serverUrl=await at.getServerUrl(),W.token=await at.getToken(),W.businessId=await at.getBusinessId();try{const e=await Ne.getStatus();W.online=!!e.connected,Ne.addListener("networkStatusChange",t=>{W.online=!!t.connected,W.onNetworkChange&&W.onNetworkChange(W.online)})}catch{W.online=typeof navigator<"u"?navigator.onLine:!0}}function Lt(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${W.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function S(e,t={}){const n=W.serverUrl||ge(),a={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};W.token&&(a.Authorization=`Bearer ${W.token}`),W.businessId&&(a["X-Business-Id"]=String(W.businessId));const i=Number(t.timeoutMs||15e3),s=new AbortController,r=setTimeout(()=>s.abort(),i);let c;try{c=await fetch(`${n}${e}`,{cache:"no-store",...t,headers:a,signal:s.signal})}catch(o){throw(o==null?void 0:o.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(r)}const p=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw W.token="",await at.clearToken(),W.onUnauthorized&&W.onUnauthorized(),new Error(p.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(p.error||`Request failed (${c.status})`);return p}async function Sn(e){const t=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,a=setTimeout(()=>n.abort(),1e4);try{const i=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.json()}catch(i){throw(i==null?void 0:i.name)==="AbortError"?new Error("Connection timed out (10s)"):i}finally{clearTimeout(a)}}const In=ut("Browser",{web:()=>yt(()=>import("./web-BRsIUrpO.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),En=ut("Share",{web:()=>yt(()=>import("./web-DvI9Cjwl.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var ce;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(ce||(ce={}));var Ce;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(Ce||(Ce={}));const Pn=ut("Filesystem",{web:()=>yt(()=>import("./web-B4xMtN5A.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var _t;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(_t||(_t={}));var Ft;(function(e){e.Rear="REAR",e.Front="FRONT"})(Ft||(Ft={}));var pe;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(pe||(pe={}));class Ve extends ye{async getPhoto(t){return new Promise(async(n,a)=>{if(t.webUseInput||t.source===_t.Photos)this.fileInputExperience(t,n,a);else if(t.source===_t.Prompt){let i=document.querySelector("pwa-action-sheet");i||(i=document.createElement("pwa-action-sheet"),document.body.appendChild(i)),i.header=t.promptLabelHeader||"Photo",i.cancelable=!1,i.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],i.addEventListener("onSelection",async s=>{s.detail===0?this.fileInputExperience(t,n,a):this.cameraExperience(t,n,a)})}else this.cameraExperience(t,n,a)})}async pickImages(t){return new Promise(async(n,a)=>{this.multipleFileInputExperience(n,a)})}async cameraExperience(t,n,a){if(customElements.get("pwa-camera-modal")){const i=document.createElement("pwa-camera-modal");i.facingMode=t.direction===Ft.Front?"user":"environment",document.body.appendChild(i);try{await i.componentOnReady(),i.addEventListener("onPhoto",async s=>{const r=s.detail;r===null?a(new At("User cancelled photos app")):r instanceof Error?a(r):n(await this._getCameraPhoto(r,t)),i.dismiss(),document.body.removeChild(i)}),i.present()}catch{this.fileInputExperience(t,n,a)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,n,a)}fileInputExperience(t,n,a){let i=document.querySelector("#_capacitor-camera-input");const s=()=>{var r;(r=i.parentNode)===null||r===void 0||r.removeChild(i)};i||(i=document.createElement("input"),i.id="_capacitor-camera-input",i.type="file",i.hidden=!0,document.body.appendChild(i),i.addEventListener("change",r=>{const c=i.files[0];let p="jpeg";if(c.type==="image/png"?p="png":c.type==="image/gif"&&(p="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const o=new FileReader;o.addEventListener("load",()=>{if(t.resultType==="dataUrl")n({dataUrl:o.result,format:p});else if(t.resultType==="base64"){const b=o.result.split(",")[1];n({base64String:b,format:p})}s()}),o.readAsDataURL(c)}else n({webPath:URL.createObjectURL(c),format:p}),s()}),i.addEventListener("cancel",r=>{a(new At("User cancelled photos app")),s()})),i.accept="image/*",i.capture=!0,t.source===_t.Photos||t.source===_t.Prompt?i.removeAttribute("capture"):t.direction===Ft.Front?i.capture="user":t.direction===Ft.Rear&&(i.capture="environment"),i.click()}multipleFileInputExperience(t,n){let a=document.querySelector("#_capacitor-camera-input-multiple");const i=()=>{var s;(s=a.parentNode)===null||s===void 0||s.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input-multiple",a.type="file",a.hidden=!0,a.multiple=!0,document.body.appendChild(a),a.addEventListener("change",s=>{const r=[];for(let c=0;c<a.files.length;c++){const p=a.files[c];let o="jpeg";p.type==="image/png"?o="png":p.type==="image/gif"&&(o="gif"),r.push({webPath:URL.createObjectURL(p),format:o})}t({photos:r}),i()}),a.addEventListener("cancel",s=>{n(new At("User cancelled photos app")),i()})),a.accept="image/*",a.click()}_getCameraPhoto(t,n){return new Promise((a,i)=>{const s=new FileReader,r=t.type.split("/")[1];n.resultType==="uri"?a({webPath:URL.createObjectURL(t),format:r,saved:!1}):(s.readAsDataURL(t),s.onloadend=()=>{const c=s.result;n.resultType==="dataUrl"?a({dataUrl:c,format:r,saved:!1}):a({base64String:c.split(",")[1],format:r,saved:!1})},s.onerror=c=>{i(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Ve;const Nn=ut("Camera",{web:()=>new Ve}),l=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),V=()=>new Date().toISOString().slice(0,10);function $t(e,t){const n=new Date(e||V());return n.setDate(n.getDate()+Number(t||0)),n.toISOString().slice(0,10)}function C(e,t="₹"){const n=Number(e||0),a=n<0?"-":"",i=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${a}${t}${i}`}function ht(e,t="₹"){const n=Number(e||0);return n===0?`${t}0`:C(n,t)}function j(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function bt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let Ae;function I(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(Ae),Ae=setTimeout(()=>t.classList.remove("show"),2600))}function X(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function D({title:e="",html:t="",center:n=!1,onOpen:a=null}){T();const i=document.createElement("div");i.id="nbSheetBackdrop",i.className=`sheet-backdrop ${n?"center":""}`,i.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${l(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,i.addEventListener("click",r=>{r.target===i&&T()}),document.body.appendChild(i);const s=document.getElementById("nbSheetCloseBtn");return s&&(s.onclick=T),a&&a(i),i}function T(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function kt({title:e,message:t,confirmLabel:n="Confirm",danger:a=!1}){return new Promise(i=>{D({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${l(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${a?"btn-danger":"btn-dark"}" id="nbConfirmOk">${l(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{T(),i(!1)},document.getElementById("nbConfirmOk").onclick=()=>{T(),i(!0)}}})})}async function ct(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await In.open({url:e})}catch{window.open(e,"_blank")}}function pt(e,t="Nest Books Document"){var a;if((a=window.NestBooksNative)!=null&&a.printHtml){window.NestBooksNative.printHtml(e,t);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):I("Print preview opened")}function xt(e="invoice",t="",n=""){return`${([e,t,n].map(s=>String(s||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function wt(e="",t=""){const n=String(e||t||"Customer").trim(),a=String(t||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${a} - GST Invoice Manager.`}async function Cn(e){var s;const[{jsPDF:t},n]=await Promise.all([yt(()=>import("./jspdf.es.min-Dje08rs6.js").then(r=>r.j),[],import.meta.url),yt(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),a=n.default||n,i=document.createElement("iframe");i.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(i);try{await new Promise($=>{let P=!1;const k=()=>{P||(P=!0,$())};i.onload=k;const _=i.contentDocument;_&&(_.open(),_.write(e),_.close()),setTimeout(k,180)});const r=i.contentDocument,c=Array.from((r==null?void 0:r.images)||[]);c.length&&await Promise.race([Promise.all(c.map($=>$.complete?Promise.resolve():new Promise(P=>{$.onload=P,$.onerror=P}))),new Promise($=>setTimeout($,1500))]),await new Promise($=>setTimeout($,60));const p=(r==null?void 0:r.querySelector(".sheet"))||(r==null?void 0:r.body),o=Math.max((p==null?void 0:p.scrollHeight)||1123,((s=r==null?void 0:r.body)==null?void 0:s.scrollHeight)||1123);i.style.height=`${o+40}px`;const b=await a(p,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:o+40}),u=new t({orientation:"portrait",unit:"pt",format:"a4"}),d=u.internal.pageSize.getWidth(),f=u.internal.pageSize.getHeight(),y=16,m=d-y*2,v=f-y*2,g=Math.floor(b.width*v/m);let E=0,N=0;for(;E<b.height;){const $=Math.min(g,b.height-E),P=document.createElement("canvas");P.width=b.width,P.height=$;const k=P.getContext("2d");k.fillStyle="#ffffff",k.fillRect(0,0,P.width,P.height),k.drawImage(b,0,E,b.width,$,0,0,b.width,$),N>0&&u.addPage();const _=$*m/b.width;u.addImage(P.toDataURL("image/jpeg",.94),"JPEG",y,y,m,_,void 0,"FAST"),E+=$,N+=1}const B=u.output("datauristring");return String(B||"").split(",")[1]||""}finally{i.remove()}}async function st({html:e,filename:t="invoice.pdf",title:n="Invoice PDF",text:a="",phone:i="",preferWhatsApp:s=!1}){var r;try{I("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),p=await Cn(e);if(!p)throw new Error("Empty PDF output");if((r=window.NestBooksNative)!=null&&r.sharePdfBase64){window.NestBooksNative.sharePdfBase64(p,c,a||"",i||"",!!s);return}try{const o=await Pn.writeFile({path:c,data:p,directory:ce.Cache});await En.share({title:n,text:a,url:o.uri,dialogTitle:s?"Send PDF via WhatsApp":n});return}catch{const o=atob(p),b=new Uint8Array(o.length);for(let y=0;y<o.length;y+=1)b[y]=o.charCodeAt(y);const u=new Blob([b],{type:"application/pdf"}),d=URL.createObjectURL(u),f=document.createElement("a");f.href=d,f.download=c,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(d),5e3),s?Jt(a||n,i):I(`Saved ${c}`)}}catch(c){I((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),s&&Jt(a||n,i)}}function Jt(e,t=""){const n=String(t||"").replace(/\D/g,""),a=n.length===10?`91${n}`:n,i=a?`https://wa.me/${a}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;ct(i)}function Qe({to:e="",subject:t="",body:n=""}){const a=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`;ct(a)}async function Dt(){try{const e=await Nn.getPhoto({quality:75,allowEditing:!1,resultType:pe.DataUrl,source:_t.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var i;const n=(i=t.files)==null?void 0:i[0];if(!n)return e(null);const a=new FileReader;a.onload=()=>e({dataBase64:a.result,filename:n.name}),a.readAsDataURL(n)},t.click()})}}function St(e,t){if(!t||t==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),a=V();return t==="today"?n===a:t==="month"?n.slice(0,7)===a.slice(0,7):t==="30d"?n>=$t(a,-30):!0}function Yt({title:e="Select",items:t=[],labelFn:n=r=>r.name||"",subFn:a=()=>"",placeholder:i="Type to search...",onSelect:s}){const r=document.getElementById("nbPickerBackdrop");r&&r.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${l(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${l(i)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const p=()=>c.remove();c.addEventListener("click",d=>{d.target===c&&p()}),document.getElementById("nbPickerCloseBtn").onclick=p;const o=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function u(d=""){const f=d.trim().toLowerCase(),y=t.filter(m=>f?`${n(m)} ${a(m)}`.toLowerCase().includes(f):!0).slice(0,60);o.innerHTML=y.length?y.map((m,v)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${v}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${l(n(m))}</div>
          ${a(m)?`<div class="text-xs muted">${l(a(m))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',o.querySelectorAll(".nb-pick-item").forEach(m=>{m.onclick=()=>{const v=y[Number(m.dataset.idx)];p(),v&&s&&s(v)}})}b.oninput=d=>u(d.target.value),u(""),setTimeout(()=>b.focus(),50)}const An=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,Tn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,Dn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,qn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,zn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,Fn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,Ln=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,On=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Rn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,Mn=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,jn=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Un=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,Hn=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Gn=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,Wn=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Vn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Qn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Jn=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Yn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Zn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Kn=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,q={invoices:An,retail:Tn,quotation:Dn,einvoice:qn,eway:zn,autosync:Fn,proforma:Ln,receipts:On,debitnote:Rn,creditnote:Mn,challan:jn,purchases:Un,paymentsMade:Hn,digitalSign:Gn,inventory:Wn,ledgers:Vn,reports:Qn,expenses:Jn,jobWork:Yn,payShop:Zn,payTax:Kn};function Zt(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function ie(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function vt(e,t="#EFF6FF",n="#2563EB",a=""){return`<div class="tile-icon ${a}" style="background:${t};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const Z={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},ue="1.0.9",dt={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Xn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],qt=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],ae=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],Mt=[0,5,12,18,28];function ta(e,{onLoginSuccess:t}){let n="login";async function a(){const i=await at.getLastIdentifier();e.innerHTML=`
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
            Nest Books Android App v${ue} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",a()},document.getElementById("tabRegBtn").onclick=()=>{n="register",a()},document.getElementById("serverCfgBtn").onclick=()=>Je(a);const s=document.getElementById("loginForm");s&&(s.onsubmit=async c=>{var o;c.preventDefault();const p=document.getElementById("loginSubmitBtn");p.disabled=!0,p.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(s).entries()),u=await S("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});W.token=u.token,W.businessId=String(((o=u.user)==null?void 0:o.business_id)||""),await at.setToken(u.token),await at.setBusinessId(W.businessId),await at.setLastIdentifier(b.identifier),I(`Welcome, ${u.user.name}`),await t()}catch(b){I(b.message)}finally{p.disabled=!1,p.textContent="Sign In to Nest Books"}});const r=document.getElementById("registerForm");r&&(r.onsubmit=async c=>{var o;c.preventDefault();const p=document.getElementById("regSubmitBtn");p.disabled=!0,p.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(r).entries()),u=await S("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});W.token=u.token,W.businessId=String(((o=u.user)==null?void 0:o.business_id)||""),await at.setToken(u.token),await at.setBusinessId(W.businessId),await at.setLastIdentifier(b.email||b.mobile),I("Account created"),await t()}catch(b){I(b.message)}finally{p.disabled=!1,p.textContent="Create Nest Books Account"}})}a()}function Je(e=null){D({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${l(W.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Xn.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${l(t.url)}">${l(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(a=>{a.onclick=()=>{t.value=a.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const a=await Sn(t.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${l(a.version||"1.0.0")})</span>`}catch(a){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${l(a.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const a=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(a))return I("Enter a valid http:// or https:// URL");W.serverUrl=a,await at.setServerUrl(a),T(),I("Server URL saved"),e&&e()}}})}function jt(e,t="einvoice"){var a,i;const n=((i=(a=e.boot)==null?void 0:a.business)==null?void 0:i.id)||"1";return t==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Ye(e){try{return!!localStorage.getItem(jt(e,"einvoice"))}catch{return!1}}function Ze(e){try{return!!localStorage.getItem(jt(e,"eway"))}catch{return!1}}function Ot(){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{T(),ct(dt.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{T(),ct(dt.whatsappUrl)}}})}function Ke(e,{title:t,targetScreen:n}){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{T(),e.navigate(n)}}})}function Xe(e){Ke(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function tn(e){Ke(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function me(e,t,n,a){return`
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
    </form>`}function en(e,t,n,a,i){document.getElementById("portalBackBtn").onclick=()=>t.back(),document.getElementById("portalHelpBtn").onclick=()=>Ot(),e.querySelectorAll(".p-call-help").forEach(s=>{s.onclick=()=>Ot()}),e.querySelectorAll(".p-toggle-pass").forEach(s=>{s.onclick=()=>{const r=s.parentElement.querySelector(".p-pass");r&&(r.type=r.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(s=>{s.onsubmit=r=>{r.preventDefault();const c=s.querySelector(".p-gstin").value.trim().toUpperCase(),p=s.querySelector(".p-user").value.trim(),o=s.querySelector(".p-pass").value;if(c.length<15)return I("Enter a valid 15-character GSTIN");if(!p||!o)return I("Enter Username and Password");localStorage.setItem(jt(t,n),JSON.stringify({gstin:c,username:p,linkedAt:new Date().toISOString()})),I(i),t.navigate(a)}})}function ea(e,t){var i;const n=((i=t.boot)==null?void 0:i.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(jt(t,"einvoice"))||"{}")}catch{a={}}e.innerHTML=`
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
        ${me("einv","E-Invoice System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,en(e,t,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function na(e,t){var s;const n=((s=t.boot)==null?void 0:s.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(jt(t,"eway"))||"{}")}catch{a={}}const i=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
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
        ${me("ewb1","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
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
          ${i.map(([r,c,p,o])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${o?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${o}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${p};display:grid;place-items:center;font-size:28px">${r}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${c}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${me("ewb2","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,en(e,t,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function nn(e=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${l(e)}</div>`:""}
      </div>
    </div>`}function aa(e,t){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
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
          ${nn()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${n.map(([a,i,s])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${a}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${i}</div>
                  <div class="text-sm muted" style="line-height:1.4">${s}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>t.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Ot(),document.getElementById("bcSetupNowBtn").onclick=()=>t.navigate("autosync-integration")}function ia(e,t){var c,p;const n=((c=t.boot)==null?void 0:c.business)||{},a=((p=t.boot)==null?void 0:p.current_user)||{},i=n.phone||a.mobile||a.email||"Business Account";e.innerHTML=`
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
          ${nn("For Business")}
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>t.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Ot(),document.getElementById("bcTermsLink").onclick=o=>{o.preventDefault(),o.stopPropagation(),D({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>T()}})};const s=document.getElementById("bcAgreeChk"),r=document.getElementById("bcProceedBtn");s.onchange=()=>{r.disabled=!s.checked,r.style.opacity=s.checked?"1":"0.55"},r.onclick=async()=>{if(s.checked){r.disabled=!0,r.textContent="Connecting...";try{await S("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await t.reloadBoot(),I("Bharat Connect Autosync enabled"),t.navigate("tax-settings")}catch(o){I(o.message||"Could not enable Autosync"),r.disabled=!1,r.textContent="Proceed"}}}}async function Te(e,t){var c,p,o,b,u;const n=((c=t.boot)==null?void 0:c.business)||{},a=!!(n.gstin||"").trim(),i=[{label:"e-Invoice",screen:"module-einvoice",img:q.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:q.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:q.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:q.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:q.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:q.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:q.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:q.challan}],s=[{label:"Purchases",screen:"purchases",img:q.purchases},{label:"Payments Made",screen:"payments-made",img:q.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:q.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:q.inventory},{label:"Ledgers",screen:"ledgers",img:q.ledgers},{label:"Reports",screen:"reports",img:q.reports},{label:"Expenses",screen:"expenses",img:q.expenses},{label:"Job Work",screen:"module-job-work",img:q.jobWork,badge:"New"}];let r=null;try{r=await S("/api/dashboard")}catch{r=null}e.innerHTML=`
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${Z.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${ie(q.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${ie(q.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${ie(q.quotation,"Quotation")}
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
              ${Zt(d.img,l(d.label))}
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
          ${s.map(d=>`
            <button type="button" class="action-tile" data-nav="${d.screen}">
              ${d.badge?`<span class="badge-new">${d.badge}</span>`:""}
              ${Zt(d.img,l(d.label))}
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
          <div class="kpi-pill"><span>You Will Pay</span><strong>${r?ht(((o=r.kpis)==null?void 0:o.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${r?ht(((b=r.kpis)==null?void 0:b.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${r?ht(((u=r.kpis)==null?void 0:u.gst_payable)??0):"—"}</strong></div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:15px">Workspace &amp; Compliance</h2>
        </div>
        <div class="action-grid-3">
          <button type="button" class="action-tile" data-nav="banking">${vt(Z.bank,"#EFF6FF","#1D4ED8")}<span class="tile-label">Banking</span></button>
          <button type="button" class="action-tile" data-nav="accounting">${vt(Z.chart,"#F5F3FF","#6D28D9")}<span class="tile-label">Accounting</span></button>
          <button type="button" class="action-tile" data-nav="masters">${vt(Z.users,"#ECFEFF","#0E7490")}<span class="tile-label">Masters</span></button>
          <button type="button" class="action-tile" data-nav="staff">${vt(Z.users,"#FEF3C7","#B45309")}<span class="tile-label">Manage Staff</span></button>
          <button type="button" class="action-tile" data-nav="gst-filing">${vt(Z.shield,"#ECFDF5","#059669")}<span class="tile-label">GST Filing</span></button>
          <button type="button" class="action-tile" data-nav="restore-deleted">${vt(Z.trashRestore,"#FEF2F2","#DC2626")}<span class="tile-label">Restore Deleted</span></button>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${Z.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Kt(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(d=>{d.onclick=()=>{const f=d.dataset.nav;if(f==="module-einvoice"&&!Ye(t)){Xe(t);return}if(f==="module-eway-bill"&&!Ze(t)){tn(t);return}t.navigate(f)}})}function oa(e,t){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",q.invoices],["Retail Invoices","retail",q.retail],["Quotations","quotations",q.quotation],["Proforma Invoices","module-proforma",q.proforma],["Delivery Challans","module-delivery-challans",q.challan],["Payment Receipts","payment-receipts",q.receipts],["Credit Notes","module-credit-notes",q.creditnote],["Sales Debit Notes","module-sales-debit-note",q.debitnote],["Sales Orders","sales-orders",q.invoices],["e-Invoice","module-einvoice",q.einvoice],["e-Way Bills","module-eway-bill",q.eway],["Export Invoices","module-export-invoice",q.proforma],["Recurring Invoices","module-recurring-invoices",q.autosync],["Refund Vouchers","module-refund-vouchers",q.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",q.purchases],["Purchase Orders","purchase-orders",q.purchases],["Debit Notes","module-debit-notes",q.debitnote],["Payments Made","payments-made",q.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",q.paymentsMade],["Expenses","expenses",q.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",q.reports],["Inventory & Stock","inventory",q.inventory],["Party Ledgers","ledgers",q.ledgers],["Masters (Party & Item)","masters",q.retail],["Banking & Cash","banking",q.expenses],["Accounting","accounting",q.ledgers],["Financial Reports","reports",q.reports],["Job Work","module-job-work",q.jobWork],["Digital Signature","digital-signature",q.digitalSign],["Manage Staff","staff",q.paymentsMade],["GST Filing","gst-filing",q.einvoice],["Restore Deleted Docs","restore-deleted",q.autosync]]}];e.innerHTML=`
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
            ${a.items.map(([i,s,r])=>`
              <button type="button" class="action-tile" data-nav="${s}">
                ${Zt(r,l(i))}
                <span class="tile-label">${l(i)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(a=>{a.onclick=()=>{const i=a.dataset.nav;if(i==="module-einvoice"&&!Ye(t)){Xe(t);return}if(i==="module-eway-bill"&&!Ze(t)){tn(t);return}t.navigate(i)}})}function Kt(e){var a,i,s;const t=((a=e.boot)==null?void 0:a.businesses)||[],n=(s=(i=e.boot)==null?void 0:i.business)==null?void 0:s.id;D({title:"Switch or Add Business",html:`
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
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const p=Number(c.dataset.id);await S("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:p})}).catch(()=>{}),W.businessId=String(p),await at.setBusinessId(W.businessId),T(),I("Switched active business"),await e.reloadBoot(),e.rerender()}});const r=document.getElementById("addCompanyForm");r&&(r.onsubmit=async c=>{c.preventDefault();const p=Object.fromEntries(new FormData(r).entries()),o=await S("/api/businesses",{method:"POST",body:JSON.stringify(p)});W.businessId=String(o.id),await at.setBusinessId(W.businessId),T(),I("New business created"),await e.reloadBoot(),e.rerender()})}})}async function sa(e,t){let n="fy",a="sales",i="2026-04-01",s=V();function r(b){n=b;const u=V();b==="month"?(i=`${u.slice(0,7)}-01`,s=u):b==="30d"?(i=$t(u,-30),s=u):(i="2026-04-01",s=u),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const b=await S(`/api/dashboard?from=${encodeURIComponent(i)}&to=${encodeURIComponent(s)}`),u=b.kpis||{},d=b.trend||[];o(b,u,d)}catch(b){I(b.message)}}function p(b,u){const d=b.map(E=>Number(E[u]||0)),f=Math.max(1,...d),y=320,m=130,v=Math.max(12,Math.floor((y-24)/Math.max(1,b.length))-6),g=b.map((E,N)=>{const B=14+N*((y-28)/Math.max(1,b.length)),$=Math.max(3,Number(E[u]||0)/f*86),P=98-$,k=u==="sales"?"#f5c518":u==="purchases"?"#2563eb":u==="collections"?"#16a34a":"#ea580c";return`<rect x="${B.toFixed(1)}" y="${P.toFixed(1)}" width="${v}" height="${$.toFixed(1)}" rx="4" fill="${k}" />
              <text x="${(B+v/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${l((E.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${y} ${m}" style="width:100%;height:140px;display:block">${g}</svg>`}function o(b,u,d){const f=b.outstanding_receivables||[],y=b.outstanding_payables||[],m=d.reduce((N,B)=>N+Number(B.sales||0),0),v=d.reduce((N,B)=>N+Number(B.purchases||0),0),g=d.reduce((N,B)=>N+Number(B.collections||0),0),E=d.reduce((N,B)=>N+Number(B.expenses||0),0);e.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${j(i)} → ${j(s)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${C(u.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${C(u.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${C(u.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${C(u.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${ht(u.sales??m)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${ht(u.purchases??v)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${ht(u.collections??g)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${ht(u.expenses??E)}</strong></div>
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
              <div><div class="fw-700">${l(N.customer_name||N.number)}</div><div class="text-xs muted">${l(N.number)} · Due ${j(N.due_date)}</div></div>
              <strong style="color:#16a34a">${C(N.balance??N.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${y.length})</h2>
          ${y.length?y.slice(0,6).map(N=>`
            <div class="list-row">
              <div><div class="fw-700">${l(N.supplier_name||N.number)}</div><div class="text-xs muted">${l(N.number)} · ${j(N.purchase_date)}</div></div>
              <strong style="color:#dc2626">${C(N.balance??N.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(N=>{N.onclick=()=>r(N.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(N=>{N.onclick=()=>{a=N.dataset.trend,o(b,u,d)}})}c()}async function la(e,t){let n="overview";async function a(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${X(4)}</div>`;try{const[s,r,c,p]=await Promise.all([S("/api/payments"),S("/api/invoices"),S("/api/purchases"),S("/api/dashboard")]);i(s,r,c,p)}catch(s){I(s.message)}}function i(s,r,c,p){var A,z,L;const o=((A=t.boot)==null?void 0:A.business)||{},b=s.filter(x=>x.party_type==="customer"),u=s.filter(x=>x.party_type==="supplier"),d=r.filter(x=>Number(x.grand_total)>Number(x.paid_amount||0)&&x.status!=="Cancelled"),f=c.filter(x=>Number(x.grand_total)>Number(x.paid_amount||0)),y=b.reduce((x,F)=>x+Number(F.amount||0),0),m=u.reduce((x,F)=>x+Number(F.amount||0),0),v=Number(((z=p==null?void 0:p.kpis)==null?void 0:z.gst_payable)??((L=p==null?void 0:p.cards)==null?void 0:L.gstToPay)??0),g=[["Credit Card Bill...","Business Card Bill",Z.wallet],["Mobile Prepaid","Prepaid Plans",Z.billPhonePre],["Mobile Postpaid","Monthly Postpaid",Z.billPhonePost],["FASTag","Fleet Tolls",Z.truck],["Electricity","Office Power Utility",Z.bulb],["Insurance (Health /...","Business & Health Cover",Z.shield],["DTH","TV Services",Z.dish],["Broadband Postpaid","Internet / Leased Line",Z.router]];e.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${C(m)}</div>
              </div>
              <img src="${q.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${C(v)}</div>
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
              ${g.map(([x,F,R])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${l(x)}" data-desc="${l(F)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${R}</svg>
                  </div>
                  <span class="tile-label">${l(x)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${C(y)} · Due: ${d.length} invoices</div>
              </div>
              <button type="button" class="section-link" id="openPayHistoryTab">History (${s.length}) ›</button>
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
            <button type="button" class="filter-chip active" data-tab="history">History (${s.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${d.length+f.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${s.length?s.map(x=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${l(x.party_name||"-")} <span class="chip ${x.party_type==="customer"?"chip-paid":"chip-unpaid"}">${x.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${j(x.payment_date)} · ${l(x.payment_mode||x.mode||"Bank")} ${x.reference?`· Ref: ${l(x.reference)}`:""}</div>
                </div>
                <strong style="color:${x.party_type==="customer"?"#16a34a":"#dc2626"}">${C(x.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${s.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${d.length+f.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${d.length})</h2>
            ${d.length?d.map(x=>{const F=Number(x.grand_total)-Number(x.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(x.customer_name)}</div>
                    <div class="text-xs muted">${l(x.number)} · Total ${C(x.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${C(F)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${x.id}" data-cid="${x.customer_id}" data-due="${F}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${f.length})</h2>
            ${f.length?f.map(x=>{const F=Number(x.grand_total)-Number(x.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(x.supplier_name)}</div>
                    <div class="text-xs muted">${l(x.number)} · ${j(x.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${C(F)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${x.supplier_id}" data-due="${F}" data-id="${x.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>gt("customer",{},a,t);const E=document.getElementById("payProfileBtn");E&&(E.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(x=>{x.onclick=()=>{n=x.dataset.tab,i(s,r,c,p)}});const N=document.getElementById("openPayHistoryTab");N&&(N.onclick=()=>{n="history",i(s,r,c,p)});const B=document.getElementById("actBizPayBtn");B&&(B.onclick=()=>gt("supplier",{},a,t));const $=document.getElementById("actCollectBtn");$&&($.onclick=()=>gt("customer",{},a,t));const P=document.getElementById("actPayLinkBtn");P&&(P.onclick=()=>ra(o,d));const k=document.getElementById("actTaxBtn");k&&(k.onclick=()=>t.navigate("gst-filing"));const _=document.getElementById("promoCreateInvBtn");_&&(_.onclick=()=>t.navigate("invoice-create"));const w=(x,F)=>{D({title:`${x} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${l(x)} (${l(F)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},h=document.getElementById("bbpsFeeInfoBtn");h&&(h.onclick=()=>w("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(x=>{x.onclick=()=>w(x.dataset.service,x.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(x=>{x.onclick=()=>gt("customer",{party_id:x.dataset.cid,document_id:x.dataset.id,amount:x.dataset.due},a,t)}),e.querySelectorAll(".pay-sup-btn").forEach(x=>{x.onclick=()=>gt("supplier",{party_id:x.dataset.sid,document_id:x.dataset.id,amount:x.dataset.due},a,t)})}a()}function gt(e,t={},n,a){var s,r;const i=e==="customer"?((s=a.boot)==null?void 0:s.customers)||[]:((r=a.boot)==null?void 0:r.suppliers)||[];D({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${i.map(c=>`<option value="${c.id}" ${String(c.id)===String(t.party_id||"")?"selected":""}>${l(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${l(t.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${V()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async p=>{p.preventDefault();const o=Object.fromEntries(new FormData(c).entries());o.party_type=e,t.document_id&&(o.document_id=Number(t.document_id)),await S("/api/payments",{method:"POST",body:JSON.stringify(o)}),T(),I("Payment saved & synced"),n&&n()}}})}function ra(e,t){const n=(e.upi_id||"").trim();D({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${l(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(a=>`<option value="${Number(a.grand_total)-Number(a.paid_amount||0)}" data-no="${l(a.number)}">${l(a.number)} · ${l(a.customer_name)} (${C(Number(a.grand_total)-Number(a.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const a=document.getElementById("closeUpiMissing");if(a){a.onclick=T;return}const i=document.getElementById("upiInvSel"),s=document.getElementById("upiAmtInput");i.onchange=()=>{i.value&&(s.value=Number(i.value).toFixed(2))};const r=()=>{const c=Number(s.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!s.value)return I("Enter amount");const c=r();Jt(`Hello, please pay ₹${s.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!s.value)return I("Enter amount");ct(r())}}})}async function da(e,t){var r,c;const n=((r=t.boot)==null?void 0:r.business)||{},a=((c=t.boot)==null?void 0:c.current_user)||{},i=Lt(n.logo_url),s=[["Invoices","invoice",q.invoices,""],["Quotations","quotation",q.quotation,""],["Purchases","purchase",q.purchases,""],["E-Invoices","einvoice",q.einvoice,"Setup"],["eWay Bills","ewaybill",q.eway,"Setup"],["Debit Note","debit-note",q.debitnote,""],["Credit Note","credit-note",q.creditnote,""],["Payment Receipts","payment-receipt",q.receipts,""],["Delivery Challan","delivery-challan",q.challan,""]];e.innerHTML=`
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
          ${s.map(([p,o,b,u])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${o}" data-label="${l(p)}">
              ${u?`<span class="badge-new">${u}</span>`:""}
              ${Zt(b,l(p))}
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
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${ue}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Kt(t),document.getElementById("setCompanyBtn").onclick=()=>Kt(t),document.getElementById("editBizProfileBtn").onclick=()=>oe(t),document.getElementById("addMoreBizBtn").onclick=()=>oe(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const p=await Dt();if(p)try{const o=await S("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:p.dataBase64,folder:"logos",filename:p.filename})});await S("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:o.url})}),I("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(o){I(o.message)}},document.getElementById("setProfileBtn").onclick=()=>D({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${l(a.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${l(a.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${l(a.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${l(a.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${l(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>oe(t)}}),document.getElementById("setPasswordBtn").onclick=()=>ca(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>pa(),document.getElementById("setPrefixBtn").onclick=()=>ua(t),document.getElementById("setFyBtn").onclick=()=>ma(),document.getElementById("setPrintBtn").onclick=()=>ba(t),document.getElementById("setBankBtn").onclick=()=>va(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>ya(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>ga(t),document.getElementById("setServerBtn").onclick=()=>Je(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var p,o;I("Checking for latest updates..."),window.__nbOtaStatus=(b,u)=>{b==="up_to_date"?I(`Already on latest version (${u||ue})`):b==="downloading"?I(`Downloading update v${u||""}...`):b==="native_apk_required"?I("New APK update available on website Settings"):b==="error"&&I(`Update check failed: ${u||"offline"}`)},(p=window.NestBooksNative)!=null&&p.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(o=window.NestBooksNative)!=null&&o.checkOtaUpdate||I("Refreshed latest data"),t.rerender()}catch(b){I((b==null?void 0:b.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(p=>{p.onclick=()=>fa(p.dataset.key,p.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>D({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>D({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${l(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await kt({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function oe(e,t=!1){var a;const n=((a=e.boot)==null?void 0:a.business)||{};D({title:t?"Additional Business Details":"Edit Company Profile",html:`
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
      </form>`,onOpen:()=>{const i=document.getElementById("editBizSheetForm");i.onsubmit=async s=>{s.preventDefault();const r={...n,...Object.fromEntries(new FormData(i).entries())};await S("/api/business",{method:"PUT",body:JSON.stringify(r)}),T(),I("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function ca(){D({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await S("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),T(),I("Password updated")}catch(n){I(n.message)}}}})}async function pa(){const e=await S("/api/template-settings");let t="invoice";function n(){const a=e[t]||{},i=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];D({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([s,r])=>`<option value="${s}" ${t===s?"selected":""}>${r}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${i.map(([s,r])=>`<option value="${s}" ${(a.template_key||"classic")===s?"selected":""}>${l(r)}</option>`).join("")}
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
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=r=>{t=r.target.value,n()};const s=document.getElementById("tplForm");s.onsubmit=async r=>{r.preventDefault();const c={doc_type:t,template_key:s.template_key.value,accent_color:s.accent_color.value,header_label:s.header_label.value,footer_note:s.footer_note.value,show_logo:s.show_logo.checked,show_hsn:s.show_hsn.checked,show_gst_breakup:s.show_gst_breakup.checked,show_bank_details:s.show_bank_details.checked,show_signature:s.show_signature.checked,show_terms:!0};await S("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),T(),I("Template saved & synced")}}})}n()}async function ua(e){const t=await S("/api/prefix-settings");D({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([a,i,s])=>`<div class="field"><label>${l(i)}</label><input class="input" name="${a}" value="${l(t[a]??s)}" placeholder="${s}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const a=document.getElementById("pfxForm");a.onsubmit=async i=>{i.preventDefault(),await S("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(a).entries()))}),T(),I("Prefix settings synced"),await e.reloadBoot()}}})}async function ma(){const e=await S("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");D({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async a=>{a.preventDefault(),await S("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),T(),I("Sequence reset setting saved")}}})}async function ba(e){const t=await S("/api/format-settings");D({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${t.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${t.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async a=>{a.preventDefault(),await S("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),T(),I("Print format saved"),await e.reloadBoot()}}})}function va(e){var n;const t=((n=e.boot)==null?void 0:n.business)||{};D({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${l(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${l(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("bankSetForm");a.onsubmit=async i=>{i.preventDefault(),await S("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(a).entries())})}),T(),I("Bank details synced"),await e.reloadBoot()}}})}async function ya(){const e=await S("/api/auto-payment-reminder");D({title:"Auto Payment Reminders & Notifications",html:`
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
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async n=>{n.preventDefault(),await S("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),T(),I("Reminder settings saved")}}})}async function fa(e,t){const a=(await S("/api/document-settings"))[e]||{};D({title:`${t} Settings`,html:`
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
      </form>`,onOpen:()=>{const i=document.getElementById("singleDocSetForm");i.onsubmit=async s=>{s.preventDefault();const r={...a,cash_discount:i.cash_discount.checked,additional_charges:i.additional_charges.checked,round_off:i.round_off.checked,show_signature:i.show_signature.checked};i.receive_payment&&(r.receive_payment=i.receive_payment.checked),i.party_balance&&(r.party_balance=i.party_balance.checked),await S("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:r})}),T(),I(`${t} settings synced`)}}})}function ga(e){let t="customers";function n(){var s,r,c;const i=(t==="customers"?((s=e.boot)==null?void 0:s.customers)||[]:t==="suppliers"?((r=e.boot)==null?void 0:r.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(p=>`<option value="${p.id}">${l(p.name)}</option>`).join("");D({title:"Merge Duplicate Records",html:`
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
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(o=>{o.onclick=()=>{t=o.dataset.mt,n()}});const p=document.getElementById("mergeForm");p.onsubmit=async o=>{o.preventDefault();const b=Number(p.source_id.value),u=Number(p.target_id.value);if(!b||!u||b===u)return I("Select two different records to merge");await kt({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await S(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:u,duplicate_id:b,primary_id:u})}),T(),I("Records merged & synced"),await e.reloadBoot())}}})}n()}const ha=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],xa=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function he(e){D({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${vt(Z.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${dt.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${vt(Z.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${vt(Z.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${dt.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>ct(dt.phoneHref),document.getElementById("supWaBtn").onclick=()=>ct(dt.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>ct(`${dt.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{T(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{T(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{T(),e.navigate("help-center")}}})}function wa(e,t){e.innerHTML=`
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
        ${xa.map(([n,a])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${l(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${l(a)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${ha.map(([n,a])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${l(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${l(a)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>he(t),document.getElementById("hcPhone").onclick=()=>ct(dt.phoneHref),document.getElementById("hcEmail").onclick=()=>ct(dt.mailtoHref),document.getElementById("hcWa").onclick=()=>ct(dt.whatsappUrl)}const se={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function De(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const n=String(e||"").replace(/\s*\(New\)$/i,"").trim();return se[n]||se[Object.keys(se).find(a=>a.toLowerCase()===n.toLowerCase())]||"-"}function _a(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],a=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],i=u=>u<20?n[u]:`${a[Math.floor(u/10)]}${u%10?" "+n[u%10]:""}`,s=u=>{const d=Math.floor(u/100),f=u%100;return`${d?n[d]+" Hundred":""}${d&&f?" ":""}${f?i(f):""}`.trim()};let r=[];const c=Math.floor(t/1e7),p=Math.floor(t%1e7/1e5),o=Math.floor(t%1e5/1e3),b=t%1e3;return c&&r.push(`${i(c)} Crore`),p&&r.push(`${i(p)} Lakh`),o&&r.push(`${i(o)} Thousand`),b&&r.push(s(b)),`${r.join(" ")} Rupees Only`}function Pt(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function $a(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const n=String(e),a=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),i=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),s=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),r=n.match(/Branch[:\s-]*([^\n,|]+)/i),c=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:a?a[1].trim():n.trim(),ifsc:i?i[1].trim():"-",bank:s?s[1].trim():"-",branch:r?r[1].trim():"-"}}const be={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!0,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!0,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function xe(){try{const e=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...be,...e}}catch{return{...be}}}function qe(e={}){const t={...xe(),...e};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(t))}catch{}return t}function ka(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...be}}function it(e,t={},n="Tax Invoice",a=""){var R;const i=xe();let s=a;if(!s)try{if(n==="Credit Note"||n==="Sales Return")s=localStorage.getItem("nb_cn_template")||"Classic";else if(n==="Purchase Invoice"||n==="Bill Of Supply")s=localStorage.getItem("nb_pur_template")||"Classic";else{const H=n==="Quotation"?"nb_quotation_template":n==="Debit Note"||n==="Purchase Return"?"nb_dn_template":n==="Delivery Challan"||n==="Inward Delivery Challan"?"nb_dc_template":"nb_invoice_template";s=localStorage.getItem(H)||localStorage.getItem("nb_invoice_template")||"Classic"}}catch{s="Classic"}const r=String(s||"Classic").toLowerCase(),c=Lt(t.logo_url),p=Lt(e.signature_url||""),o=e.items||[],b=Number(e.igst_total||0)>0,u=o.reduce((H,Y)=>H+Number(Y.quantity||0),0),d=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),f=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},y=$a(f.bank||t.bank_details,t.name),m=t.state||"",v=e.place_of_supply||e.customer_state||m,g=De(m,t.gstin),E=De(v,e.customer_gstin),N=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,B=String(N).split(/\r?\n/).filter(Boolean).map(H=>`<div>${l(H)}</div>`).join(""),$=Math.max(0,11-o.length),P=o.map((H,Y)=>{const et=Number(H.quantity||0),M=Number(H.rate||0),G=Number(H.gst_rate||0),J=Number(H.taxable_amount??et*M),K=Number(H.cgst??(b?0:J*G/200)),Q=Number(H.sgst??(b?0:J*G/200)),tt=Number(H.igst??(b?J*G/100:0)),lt=Number(H.total??J+K+Q+tt);return`
      <tr>
        <td class="c">${Y+1}</td>
        <td><strong>${l(H.product_name||H.description||"Item")}</strong>${H.description&&H.product_name?`<br><span class="muted">${l(H.description)}</span>`:""}</td>
        <td class="c">${l(H.hsn_sac||"-")}</td>
        <td class="r">${Pt(et)}</td>
        <td class="c">${l(H.unit||"PCS")}</td>
        <td class="r">${Pt(M)}</td>
        <td class="r">${C(J)}</td>
        ${b?`
          <td class="r">${G.toFixed(2)}%</td>
          <td class="r">${C(tt)}</td>
        `:`
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${C(K)}</td>
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${C(Q)}</td>
        `}
        <td class="r"><strong>${C(lt)}</strong></td>
      </tr>`}).join("")+Array.from({length:$}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${b?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),k=r==="tally",_=r==="clean",w=r==="detailed"||r==="modern",h=r==="minimal";if((n==="Delivery Challan"||n==="Inward Delivery Challan")&&!k&&!_&&!w&&!h){const H=nt=>new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(nt||0)),Y=o.map((nt,dn)=>{const we=Number(nt.quantity||0),_e=Number(nt.rate||0),$e=Number(nt.taxable_amount??we*_e),cn=Number(nt.total??$e);return`
        <tr>
          <td class="c">${dn+1}</td>
          <td><strong>${l(nt.product_name||nt.description||"Item")}</strong>${nt.description&&nt.product_name?`<br><span class="muted">${l(nt.description)}</span>`:""}</td>
          <td class="c">${Pt(we)}</td>
          <td class="c">${l(nt.unit||"")}</td>
          <td class="r">${H(_e)}</td>
          <td class="r">${H($e)}</td>
          <td class="r"><strong>${H(cn)}</strong></td>
        </tr>`}).join(""),et=Math.max(0,14-o.length),M=Array.from({length:et}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),G=i.show_business_slogan?i.business_slogan||"Thank you for doing business with us":"",J=i.show_bottom_slogan?i.bottom_slogan||"Thank you for your business":"",K=n.toUpperCase(),Q=n==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",tt=n==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",lt=e.terms_conditions||t.terms_conditions||"1. This is an electronically generated document. 2. All disputes are subject to buyer city jurisdiction.",rt=String(lt).split(/\r?\n/).filter(Boolean).map(nt=>`<div>${l(nt)}</div>`).join(""),It=Number(e.taxable_total??e.grand_total??0),Et=Number(e.grand_total??It);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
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
          <div class="hdr-sub">${l(t.address||m||"")}</div>
          <div class="hdr-contact">${t.phone?`📞 ${l(t.phone)}`:""}${t.email?` &nbsp; ✉ ${l(t.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${l(K)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${Q}</span><strong>${l(e.number||"1")}</strong></div>
          <div class="meta-row"><span>${tt}</span><strong>${j(e.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${l(m||"-")}</strong></div>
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
                <td class="c">${Pt(u)}</td>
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
    </body></html>`}const z=k?"#f8fafc":"#dbeafe",L=_||h?"#cbd5e1":"#1e293b",x=`
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
    .sheet { border: ${_||h?"none":`1.5px solid ${L}`}; width: 100%; min-height: 1020px; display: flex; flex-direction: column; background: #fff; }
    .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: ${_?"2px solid #1e3a8a":`1.5px solid ${L}`}; gap: 12px; }
    .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { flex: 1; text-align: ${_||w?"left":"center"}; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid ${L}; background: ${z}; }
    .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
    .copy-box { width: 170px; border-left: 1px solid ${L}; background: ${k?"#fff":"#eff6ff"}; font-size: 9.5px; }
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
    .subhead { background: ${z}; font-weight: 800; text-align: ${_?"left":"center"}; padding: 4px 6px; border-bottom: 1px solid ${L}; font-size: 11px; }
    table.items { width: 100%; border-collapse: collapse; }
    table.items th { background: ${k?"#fff":"#dbeafe"}; border: ${_?"none":`1px solid ${L}`}; border-bottom: 1.5px solid ${_?"#1e3a8a":L}; padding: 4px 5px; font-size: 10px; text-align: center; }
    table.items td { border-left: ${_?"none":`1px solid ${L}`}; border-right: ${_?"none":`1px solid ${L}`}; ${_?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 5px; vertical-align: top; }
    ${w||!k&&!_?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #dbeafe; }":""}
    table.items tr.blank-row td { height: 22px; }
    table.items tfoot td { border-top: 1.5px solid ${L}; border-bottom: 1.5px solid ${L}; background: ${k||_?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 10px; }
    .bottom-grid { display: table; width: 100%; border-collapse: collapse; margin-top: auto; border-top: 1.5px solid ${L}; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${_?"none":`1.5px solid ${L}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .b-block { padding: 6px 8px; border-bottom: 1px solid ${L}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
    .tot-line.hi { background: ${k?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 12px; border-top: 1px solid ${L}; border-bottom: 1.5px solid ${L}; }
    .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-cell { display: table-cell; border: 1px solid ${L}; padding: 3px 6px; font-size: 10px; }
  `;let F=`
    <div class="top-banner">
      ${c?`<div class="logo-wrap"><img src="${l(c)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
        <div><strong>${l(t.address||"")}</strong></div>
        <div><strong>${l(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${l(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${l(t.gstin)}</strong></div>`:""}
      </div>
      ${_?`<div style="text-align:right"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${l(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;return k?F=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.5px">${l(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
          <div>${l(t.address||"")}</div>
          <div>${l(t.phone||"")}${t.email?` · ${l(t.email)}`:""}</div>
          ${t.gstin?`<div><strong>GSTIN: ${l(t.gstin)}</strong> &nbsp; State Code: ${l(g)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${l(e.customer_name||"-")}</div>
            <div>${l(e.billing_address||e.customer_address||"-")}</div>
            <div>GSTIN: ${l(e.customer_gstin||"-")} · State: ${l(v||"-")} (${l(E)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${j(e.invoice_date||e.quotation_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br>${j(e.valid_until||e.due_date||e.invoice_date)}</div><div class="meta-cell"><strong>Place of Supply</strong><br>${l(v||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(f.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(f.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${l(f.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br>${j(f.supply_date||e.invoice_date||e.quotation_date)}</div></div>
          </div>
        </div>
      </div>`:w&&(F=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff">${l(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2" style="display:flex;gap:10px;align-items:center">
          ${c?`<div class="logo-wrap"><img src="${l(c)}" alt="Logo"></div>`:""}
          <div>
            <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
            <div>${l(t.address||"")}</div>
            <div>${l(t.phone||"")} ${t.email?`· ${l(t.email)}`:""}</div>
            ${t.gstin?`<div><strong>GSTIN: ${l(t.gstin)}</strong> (Code: ${l(g)})</div>`:""}
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice Number"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${j(e.invoice_date||e.quotation_date)}</div><div class="meta-cell"><strong>Due / Valid</strong><br>${j(e.valid_until||e.due_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Place of Supply</strong><br>${l(v||"-")}</div><div class="meta-cell"><strong>Supply Date</strong><br>${j(f.supply_date||e.invoice_date)}</div><div class="meta-cell"><strong>Rev. Charge</strong><br>${l(f.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(f.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(f.vehicle_no||"-")}</div><div class="meta-cell"><strong>State Code</strong><br>${l(g)}</div></div>
          </div>
        </div>
      </div>
      <div style="padding:5px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
        <strong>Dispatch From (Consignor):</strong> ${l(t.name||"-")} · ${l(t.address||"-")} · State: ${l(m||"-")} (Code: ${l(g)})
      </div>`),`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${l(n)} - ${l(e.number||"")}</title>
<style>${x}</style>
</head>
<body>
  <div class="sheet" style="position:relative">
    ${i.show_watermark&&i.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${l(i.watermark)}</div>`:""}
    ${i.show_business_slogan&&i.business_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:3px 6px;border-bottom:1px solid #e2e8f0">▲ ${l(i.business_slogan)}</div>`:""}
    ${i.show_header?F:""}

    ${!k&&!_&&!w?`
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
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${j(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${l(m||"-")} &nbsp; State Code : ${l(g)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?j(e.valid_until):l(f.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${l(f.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${j(f.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${l(v||"-")}</span></div>
      </div>
    </div>
    <div style="padding:4px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
      <strong>Dispatch From (Consignor):</strong> ${l(t.name||"-")} · ${l(t.address||"-")} · State: ${l(m||"-")} (Code: ${l(g)})
    </div>
    `:""}

    ${_?`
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
        <div class="kv-row"><span class="kv-k" style="width:85px">Date</span><span class="kv-v">: ${j(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Supply</span><span class="kv-v">: ${l(v||"-")}</span></div>
      </div>
    </div>
    `:k?"":`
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
      <tbody>${P}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Pt(u)}</td>
          <td colspan="2"></td>
          <td class="r">${C(e.taxable_total)}</td>
          ${b?`
            <td></td><td class="r">${C(e.igst_total)}</td>
          `:`
            <td></td><td class="r">${C(e.cgst_total)}</td>
            <td></td><td class="r">${C(e.sgst_total)}</td>
          `}
          <td class="r">${C(e.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    ${k?`
    <table class="items" style="margin-top:4px;border-top:1.5px solid #1e293b">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${l(((R=o[0])==null?void 0:R.hsn_sac)||"-")}</td>
          <td class="r">${Pt(u)}</td>
          <td class="r">${C(e.taxable_total)}</td>
          <td class="r">${b?`IGST ${C(e.igst_total)}`:`CGST ${C(e.cgst_total)} + SGST ${C(e.sgst_total)}`}</td>
          <td class="r"><strong>${C(d)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${l(_a(e.grand_total))}</div>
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
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${C(e.taxable_total)}</span></div>
        ${b?`
          <div class="tot-line"><span>Add : IGST</span><span>${C(e.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${C(e.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${C(e.sgst_total)}</span></div>
        `}
        ${Number(e.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${C(e.cash_discount)}</span></div>`:""}
        ${Number(e.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${C(e.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${C(d)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${C(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${C(e.grand_total)}</span></div>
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
</html>`}const zt=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function ze(e,t,n="all"){const a=`invoices:${n}`,i=t.getScreenState?t.getScreenState(a,{activeChip:"All",dateRange:"all",searchQ:""}):{};let s=i.activeChip||"All",r=i.dateRange||"all",c=i.searchQ||"",p=25;const o=()=>{var f;return(f=t.setScreenState)==null?void 0:f.call(t,a,{activeChip:s,dateRange:r,searchQ:c})};async function b(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const y=await S(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");d(y)}catch(f){I(f.message)}}function u(f){const y=String(f||"").toLowerCase();return y==="paid"?"ref-badge-status paid":y==="partial"?"ref-badge-status partial":y==="draft"||y==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function d(f){const y=f.filter(g=>{if(s==="E-Invoices"&&!String(g.invoice_type||"").toLowerCase().includes("e-invoice")&&!g.irn||s==="Export Invoices"&&!String(g.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(s)&&String(g.status)!==s||!St(g.invoice_date,r))return!1;if(c.trim()){const E=c.toLowerCase();return String(g.number||"").toLowerCase().includes(E)||String(g.customer_name||"").toLowerCase().includes(E)}return!0}),m=y.slice(0,p);if(n==="retail"&&!f.length){e.innerHTML=`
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
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(g=>`<button type="button" class="ref-chip ${s===g?"active":""}" data-ichip="${g}">${g}</button>`).join("")}
        </div>

        ${m.length?m.map(g=>{const E=Math.max(0,Number(g.grand_total)-Number(g.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${g.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${l(g.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(g.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${l(g.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${j(g.invoice_date)}</div>
              </div>
              <span class="${u(g.status)}">${l(g.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${g.id}" data-cid="${g.customer_id}" data-bal="${E}">
                <span>🧾</span>
                <span>${E<=0&&g.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${g.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${y.length>m.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${y.length-m.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=g=>{c=g.target.value,o(),d(f)},document.querySelectorAll("[data-ichip]").forEach(g=>{g.onclick=()=>{s=g.dataset.ichip,o(),d(f)}});const v=document.getElementById("loadMoreInvBtn");v&&(v.onclick=()=>{p+=25,d(f)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{D({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${zt.map(g=>`<button type="button" class="filter-chip ${r===g.id?"active":""}" data-fdr="${g.id}">${g.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(g=>`<button type="button" class="filter-chip ${s===g?"active":""}" data-fst="${g}">${g}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(g=>{g.onclick=()=>{r=g.dataset.fdr,o(),T(),d(f)}}),document.querySelectorAll("[data-fst]").forEach(g=>{g.onclick=()=>{s=g.dataset.fst,o(),T(),d(f)}})}})},document.querySelectorAll(".ref-inv-card").forEach(g=>{g.onclick=E=>{E.target.closest(".inv-card-pay")||E.target.closest(".inv-card-more")||Xt(Number(g.dataset.id),t,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(g=>{g.onclick=E=>{E.stopPropagation();const N=Number(g.dataset.bal||0);if(N<=0){Xt(Number(g.dataset.id),t,{onDone:b});return}gt("customer",{party_id:Number(g.dataset.cid),document_id:Number(g.dataset.id),amount:N},b,t)}}),document.querySelectorAll(".inv-card-more").forEach(g=>{g.onclick=E=>{E.stopPropagation(),an(Number(g.dataset.id),b,t)}})}b()}async function Xt(e,t,{onDone:n}={}){var y;const a=document.getElementById("nbDraftOverlay");a&&a.remove();const i=await S(`/api/invoices/${e}`),s=((y=t.boot)==null?void 0:y.business)||{},r=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=it(i,s,r);Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0));const p=document.createElement("div");p.id="nbDraftOverlay",p.className="ref-overlay-page",p.innerHTML=`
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
    </div>`,document.body.appendChild(p);const o=document.getElementById("draftPdfFrame");o.srcdoc=c;const b=()=>{p.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{p.remove(),t.navigate("invoice-create",{editId:i.id})},document.getElementById("draftPrintBtn").onclick=()=>pt(c,i.number);const u=i.invoice_type==="Retail"?"retail_invoice":i.invoice_type==="Proforma"?"proforma_invoice":"invoice",d=xt(u,i.number,i.customer_name||s.name),f=wt(i.customer_name||s.name,s.name);document.getElementById("draftSharePdfBtn").onclick=()=>st({html:c,filename:d,title:`${r} ${i.number}`,text:f,phone:i.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>st({html:c,filename:d,title:`${r} ${i.number}`,text:f,phone:i.customer_phone||"",preferWhatsApp:!0})}async function an(e,t,n){var p;const a=await S(`/api/invoices/${e}`),i=((p=n.boot)==null?void 0:p.business)||{},s=Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0)),r=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=a.payments||[];D({title:`${a.number} (${a.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${l(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${j(a.invoice_date)} · Due: ${j(a.due_date)} · ${l(a.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${C(a.grand_total)}</strong> · Paid: <strong>${C(a.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${C(s)}</strong></div>
      </div>

      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.slice(0,5).map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${l(o.product_name||o.description||"Item")} × ${o.quantity} ${l(o.unit||"")}</span>
              <strong>${C(o.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${j(o.payment_date)} · ${l(o.payment_mode||o.mode||"UPI")}</span>
              <strong style="color:#15803d">${C(o.amount)}</strong>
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
        <button type="button" class="btn btn-outline btn-sm" id="actInvPay" ${s<=0?"disabled":""}>${s<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvDup">Duplicate</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="actInvShareFile">Share File</button>
        <button type="button" class="btn btn-danger btn-sm" id="actInvDel">Delete</button>
      </div>
      ${a.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const o=it(a,i,r),b=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",u=xt(b,a.number,a.customer_name||i.name),d=wt(a.customer_name||i.name,i.name);document.getElementById("actInvPrint").onclick=()=>pt(o,a.number),document.getElementById("actInvShareFile").onclick=()=>st({html:o,filename:u,title:`${r} ${a.number}`,text:d,phone:a.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{T(),n.navigate("invoice-create",{editId:a.id})},document.getElementById("actInvWa").onclick=()=>st({html:o,filename:u,title:`${r} ${a.number}`,text:d,phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{Qe({to:a.customer_email||"",subject:`${r} ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find ${r} ${a.number} (${j(a.invoice_date)}).
Grand Total: ${C(a.grand_total)}
Balance Due: ${C(s)}

Regards,
${i.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{T(),gt("customer",{party_id:a.customer_id,document_id:a.id,amount:s||a.grand_total},t,n)},document.getElementById("actInvDup").onclick=async()=>{const y=await S(`/api/invoices/${a.id}/duplicate`,{method:"POST",body:"{}"});T(),I(`Duplicated as ${y.number}`),t()};const f=document.getElementById("actInvCancel");f&&(f.onclick=async()=>{await kt({title:"Cancel Invoice",message:`Mark ${a.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await S(`/api/invoices/${a.id}/cancel`,{method:"POST",body:"{}"}),T(),I("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await kt({title:"Delete Invoice",message:`Move ${a.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await S(`/api/invoices/${a.id}`,{method:"DELETE"}),T(),I("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function Ba(e,t){const n=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let a=n.qSearch||"",i=n.qStatus||"All",s=n.dateRange||"all",r=!!n.showFilters;const c=()=>{var u;return(u=t.setScreenState)==null?void 0:u.call(t,"quotations",{qSearch:a,qStatus:i,dateRange:s,showFilters:r})};async function p(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const u=await S("/api/quotations");b(u)}function o(u,d){const f=String(u||"Pending");return d==="All"?!0:d==="Pending"?f==="Pending"||f==="Draft"||f==="Sent":d==="Accepted"?f==="Accepted"||f==="Converted":d==="Cancelled"?f==="Cancelled"||f==="Rejected":f===d}function b(u){const d=u.filter(v=>!(!o(v.status,i)||!St(v.quotation_date,s)||a&&!String((v.number||"")+(v.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),f=!u.length&&!a&&i==="All"&&s==="all";e.innerHTML=`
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
            ${zt.map(v=>`<button type="button" class="filter-chip ${s===v.id?"active":""}" data-qdr="${v.id}">${v.label}</button>`).join("")}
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
                <div class="text-xs muted" style="margin-top:3px">#${l(v.number)} · ${j(v.quotation_date)}${v.valid_until?` · Valid till ${j(v.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${C(v.grand_total)}</div>
                <span class="${bt(v.status)}" style="margin-top:4px;display:inline-block">${l(v.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const y=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=y;const m=document.getElementById("qEmptyCreateBtn");m&&(m.onclick=y),document.getElementById("qToggleFilterBtn").onclick=()=>{r=!r,c(),b(u)},document.getElementById("qSearchInp").oninput=v=>{a=v.target.value,c(),b(u)},document.querySelectorAll("[data-qdr]").forEach(v=>{v.onclick=()=>{s=v.dataset.qdr,c(),b(u)}}),document.querySelectorAll("[data-qst]").forEach(v=>{v.onclick=()=>{i=v.dataset.qst,c(),b(u)}}),document.querySelectorAll(".q-card").forEach(v=>{v.onclick=()=>Ia(Number(v.dataset.id),p,t)})}p()}async function Sa(e,t,n={}){var d;const{onDone:a}=n,i=await S(`/api/quotations/${e}`),s=((d=t.boot)==null?void 0:d.business)||{},r=it(i,s,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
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
    </div>`,document.body.appendChild(c);const p=document.getElementById("qDraftPdfFrame");p.srcdoc=r;const o=()=>{c.remove(),a&&a()};document.getElementById("qDraftCloseBtn").onclick=o,document.getElementById("qDraftDoneBtn").onclick=o,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:i.id})},document.getElementById("qDraftPrintBtn").onclick=()=>pt(r,i.number);const b=xt("quotation",i.number,i.customer_name||s.name),u=wt(i.customer_name||s.name,s.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>st({html:r,filename:b,title:`Quotation ${i.number}`,text:u,phone:i.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>st({html:r,filename:b,title:`Quotation ${i.number}`,text:u,phone:i.customer_phone||"",preferWhatsApp:!0})}async function Ia(e,t,n){var s;const a=await S(`/api/quotations/${e}`),i=((s=n.boot)==null?void 0:s.business)||{};D({title:`Quotation ${a.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${l(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${j(a.quotation_date)} · Valid: ${j(a.valid_until)} · Total: <strong>${C(a.grand_total)}</strong></div>
      </div>
      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.map(r=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${l(r.product_name||"Item")} × ${r.quantity}</span><strong>${C(r.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>pt(it(a,i,"Quotation"),a.number);const r=document.getElementById("qConvertBtn");a.converted_invoice_id&&(r.disabled=!0),r.onclick=async()=>{const c=await S(`/api/quotations/${a.id}/convert`,{method:"POST",body:"{}"});T(),I(`Converted to Invoice ${c.number}`),await n.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>st({html:it(a,i,"Quotation"),filename:xt("quotation",a.number,a.customer_name||i.name),title:`Quotation ${a.number}`,text:wt(a.customer_name||i.name,i.name),phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{Qe({subject:`Quotation ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find Quotation ${a.number} for ${C(a.grand_total)}.

Regards,
${i.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{T(),n.navigate("quotation-create",{editId:a.id})},document.getElementById("qDelBtn").onclick=async()=>{await kt({title:"Delete Quotation",message:`Archive ${a.number}?`,confirmLabel:"Delete",danger:!0})&&(await S(`/api/quotations/${a.id}`,{method:"DELETE"}),T(),I("Quotation moved to Restore Deleted Docs"),t())}}})}async function Ea(e,t){const n=t.getScreenState?t.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let a=n.q||"",i=n.dateRange||"all",s=!!n.showFilters;const r=()=>{var o;return(o=t.setScreenState)==null?void 0:o.call(t,"proforma",{q:a,dateRange:i,showFilters:s})};async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const o=await S("/api/invoices?type=Proforma");p(o)}function p(o){const b=o.filter(y=>!(!St(y.invoice_date,i)||a&&!String((y.number||"")+(y.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),u=!o.length&&!a&&i==="all";e.innerHTML=`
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

        ${s?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${zt.map(y=>`<button type="button" class="filter-chip ${i===y.id?"active":""}" data-pfdr="${y.id}">${y.label}</button>`).join("")}
          </div>
        `:""}

        ${u?`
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
                <div class="text-xs muted" style="margin-top:3px">#${l(y.number)} · ${j(y.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${C(y.grand_total)}</div>
                <span class="${bt(y.status)}" style="margin-top:4px;display:inline-block">${l(y.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const d=()=>t.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=d;const f=document.getElementById("pfEmptyCreateBtn");f&&(f.onclick=d),document.getElementById("pfFilterBtn").onclick=()=>{s=!s,r(),p(o)},document.getElementById("pfSearchInp").oninput=y=>{a=y.target.value,r(),p(o)},document.querySelectorAll("[data-pfdr]").forEach(y=>{y.onclick=()=>{i=y.dataset.pfdr,r(),p(o)}}),document.querySelectorAll(".pf-card").forEach(y=>{y.onclick=()=>an(Number(y.dataset.id),c,t)})}c()}const te={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"}};async function Pa(e,t,n){const a=t.getScreenState?t.getScreenState(n.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let i=a.q||"",s=a.subType||"All",r=a.dateRange||"all",c=!!a.showFilters;const p=()=>{var u;return(u=t.setScreenState)==null?void 0:u.call(t,n.moduleKey,{q:i,subType:s,dateRange:r,showFilters:c})};async function o(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${l(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>t.back();const u=await S(`/api/module-records?module=${encodeURIComponent(n.moduleKey)}`);b(u)}function b(u){const d=u.filter(v=>{const E=(typeof v.data=="string"?(()=>{try{return JSON.parse(v.data)}catch{return{}}})():v.data||{}).sub_type||n.defaultSubType;return!(s!=="All"&&n.subMatch[s]&&E!==n.subMatch[s]||!St(v.record_date,r)||i&&!String((v.doc_number||"")+(v.party_name||"")+(v.title||"")).toLowerCase().includes(i.toLowerCase()))}),f=!u.length&&!i&&s==="All"&&r==="all";e.innerHTML=`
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
            ${zt.map(v=>`<button type="button" class="filter-chip ${r===v.id?"active":""}" data-dndr="${v.id}">${v.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${n.subTabs.map(v=>`<button type="button" class="ref-chip ${s===v?"active":""}" data-dnst="${v}">${v}</button>`).join("")}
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
                <div class="text-xs muted" style="margin-top:3px">#${l(v.doc_number||`${n.defaultDocPrefix}-${v.id}`)} · ${j(v.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${C(v.amount)}</div>
                <span class="${bt(v.status)}" style="margin-top:4px;display:inline-block">${l(v.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${l(n.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>t.back();const y=()=>t.navigate("invoice-create",{invoiceType:n.invoiceType});document.getElementById("dnCreateTopBtn").onclick=y;const m=document.getElementById("dnEmptyCreateBtn");m&&(m.onclick=y),document.getElementById("dnFilterBtn").onclick=()=>{c=!c,p(),b(u)},document.getElementById("dnSearchInp").oninput=v=>{i=v.target.value,p(),b(u)},document.querySelectorAll("[data-dndr]").forEach(v=>{v.onclick=()=>{r=v.dataset.dndr,p(),b(u)}}),document.querySelectorAll("[data-dnst]").forEach(v=>{v.onclick=()=>{s=v.dataset.dnst,p(),b(u)}}),document.querySelectorAll(".dn-card").forEach(v=>{v.onclick=()=>{const g=u.find(E=>String(E.id)===v.dataset.id);g&&on(g,t,{moduleKey:n.moduleKey,onDone:o})}})}o()}function on(e,t,n={}){var v;const{onDone:a}=n,i=n.moduleKey||e.module_key||"debit-notes",s=te[i]||te["debit-notes"],r=((v=t.boot)==null?void 0:v.business)||{},c=typeof e.data=="string"?(()=>{try{return JSON.parse(e.data)}catch{return{}}})():e.data||{},p=c.sub_type||s.defaultSubType,o=Array.isArray(c.items)&&c.items.length?c.items:[{product_name:e.title||p,quantity:1,unit:"NOS",rate:e.amount,total:e.amount}],b={number:e.doc_number||`${s.defaultDocPrefix}-${e.id}`,invoice_date:e.record_date,customer_name:e.party_name||"Party",billing_address:c.billing_address||"",customer_gstin:c.customer_gstin||"",customer_phone:c.customer_phone||"",taxable_total:c.taxable_total??e.amount,cgst_total:c.cgst_total||0,sgst_total:c.sgst_total||0,igst_total:c.igst_total||0,grand_total:e.amount,notes:e.notes||"",terms_conditions:c.terms_conditions||"",items:o},u=it(b,r,p),d=document.createElement("div");d.className="ref-overlay-page",d.innerHTML=`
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
    </div>`,document.body.appendChild(d),d.querySelector("#dnDraftFrame").srcdoc=u;const f=()=>{d.remove(),a&&a()};d.querySelector("#dnDraftCloseBtn").onclick=f,d.querySelector("#dnDraftDoneBtn").onclick=f,d.querySelector("#dnDraftEditBtn").onclick=()=>{d.remove(),t.navigate("invoice-create",{invoiceType:s.invoiceType,editModuleId:e.id})},d.querySelector("#dnDraftPrintBtn").onclick=()=>pt(u,b.number);const y=xt(s.pdfPrefix,b.number,b.customer_name||r.name),m=wt(b.customer_name||r.name,r.name);d.querySelector("#dnDraftShareBtn").onclick=()=>st({html:u,filename:y,title:`${p} ${b.number}`,text:m,phone:b.customer_phone||""}),d.querySelector("#dnDraftWaBtn").onclick=()=>st({html:u,filename:y,title:`${p} ${b.number}`,text:m,phone:b.customer_phone||"",preferWhatsApp:!0})}async function Na(e,t,{moduleKey:n,title:a}){if(n==="proforma")return Ea(e,t);if(te[n])return Pa(e,t,te[n]);let i="",s="all";async function r(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(a)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const o=await S(`/api/module-records?module=${encodeURIComponent(n)}`);c(o)}function c(o){const b=o.filter(u=>!(!St(u.record_date,s)||i&&!String((u.title||"")+(u.party_name||"")+(u.doc_number||"")).toLowerCase().includes(i.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(a)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${l(i)}" placeholder="Search ${l(a)}...">
        <div class="filter-chips">
          ${zt.map(u=>`<button type="button" class="filter-chip ${s===u.id?"active":""}" data-mdr="${u.id}">${u.label}</button>`).join("")}
        </div>
        ${b.length?b.map(u=>{var d;return`
          <div class="doc-card mod-rec-card" data-id="${u.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(u.title||u.doc_number||a)}</div><div class="text-xs muted">${l(u.party_name||((d=u.data)==null?void 0:d.party)||"-")} · ${j(u.record_date)}${u.doc_number?` · ${l(u.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${C(u.amount)}</div><span class="${bt(u.status)}">${l(u.status)}</span></div>
            </div>
            ${u.notes?`<div class="text-xs muted">${l(u.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${l(a)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=u=>{i=u.target.value,c(o)},document.querySelectorAll("[data-mdr]").forEach(u=>{u.onclick=()=>{s=u.dataset.mdr,c(o)}}),document.getElementById("modAddBtn").onclick=()=>p(null),document.querySelectorAll(".mod-rec-card").forEach(u=>{u.onclick=()=>{const d=o.find(f=>String(f.id)===u.dataset.id);d&&p(d)}})}async function p(o){var m,v;const b=((m=t.boot)==null?void 0:m.business)||{},u=typeof(o==null?void 0:o.data)=="string"?(()=>{try{return JSON.parse(o.data)}catch{return{}}})():(o==null?void 0:o.data)||{};let d=[];try{d=await S("/api/invoices")}catch{}const f=((v=t.boot)==null?void 0:v.customers)||[],y=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${l(u.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${l(u.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${l(u.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(u.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${l(u.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${l(u.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${l(u.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${l(u.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${l(u.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${l(u.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${l(u.valid_until||$t(V(),15))}"></div>`:"";D({title:o?`Edit ${a}`:`New ${a}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${l((o==null?void 0:o.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${l((o==null?void 0:o.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${l((o==null?void 0:o.record_date)||V())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${l((o==null?void 0:o.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((o==null?void 0:o.amount)||0)}"></div>
          </div>
          ${y()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(g=>`<option ${((o==null?void 0:o.status)||"Active")===g?"selected":""}>${g}</option>`).join("")}</select></div>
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
        </form>`,onOpen:()=>{const g=document.getElementById("modCancelBtn");if(g&&(g.onclick=T),document.getElementById("modLinkCustBtn").onclick=()=>Yt({title:"Pick Customer",items:f,labelFn:B=>B.name,subFn:B=>B.gstin||B.phone||B.state||"",onSelect:B=>{document.getElementById("modPartyInp").value=B.name}}),document.getElementById("modLinkInvBtn").onclick=()=>Yt({title:"Link Existing Invoice",items:d,labelFn:B=>`${B.number} · ${B.customer_name||"Customer"}`,subFn:B=>`${j(B.invoice_date)} · ${C(B.grand_total)}`,onSelect:B=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${a} - ${B.number}`),document.getElementById("modPartyInp").value=B.customer_name||"",document.getElementById("modAmtInp").value=Number(B.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=B.number);const $=document.querySelector('#modRecForm input[name="linked_invoice"]');$&&($.value=B.number)}}),o){document.getElementById("modPrintBtn").onclick=()=>{const $={number:o.doc_number||`${n.toUpperCase()}-${o.id}`,invoice_date:o.record_date,customer_name:o.party_name||"Party",taxable_total:o.amount,grand_total:o.amount,notes:o.notes,items:[{product_name:o.title||a,quantity:1,unit:"NOS",rate:o.amount,total:o.amount}]};pt(it($,b,a),$.number)},document.getElementById("modWaBtn").onclick=()=>{Jt(`${a}: ${o.title||o.doc_number}
Party: ${o.party_name||"-"}
Date: ${j(o.record_date)}
Amount: ${C(o.amount)}
- ${b.name||"Nest Books"}`)};const B=document.getElementById("modConvertProformaBtn");B&&(B.onclick=async()=>{var _,w;const $=f.find(h=>(h.name||"").toLowerCase()===(o.party_name||"").toLowerCase())||f[0],P=(w=(_=t.boot)==null?void 0:_.products)==null?void 0:w[0];if(!$||!P)return I("Ensure at least 1 customer and 1 product exist");const k=await S("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:$.id,invoice_type:"Tax",invoice_date:V(),notes:`Converted from Proforma ${o.doc_number||o.title}`,items:[{product_id:P.id,quantity:1,rate:Number(o.amount||P.sale_price||0),gst_rate:Number(P.gst_rate??18)}]})});await S(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify({...o,status:"Completed"})}),T(),I(`Converted to Tax Invoice ${k.number}`),r()})}const E=document.getElementById("modRecForm");E.onsubmit=async B=>{B.preventDefault();const $=Object.fromEntries(new FormData(E).entries()),P=["title","doc_number","record_date","party_name","amount","status","notes"],k={};Object.entries($).forEach(([w,h])=>{P.includes(w)||(k[w]=h)});const _={module_key:n,title:$.title,doc_number:$.doc_number,record_date:$.record_date,party_name:$.party_name,amount:Number($.amount||0),status:$.status,notes:$.notes,data:k};o?await S(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify(_)}):await S("/api/module-records",{method:"POST",body:JSON.stringify(_)}),T(),I(`${a} saved`),r()};const N=document.getElementById("modDelBtn");N&&(N.onclick=async()=>{await S(`/api/module-records/${o.id}`,{method:"DELETE"}),T(),I("Moved to Restore Deleted Docs"),r()})}})}r()}async function Fe(e,t,n="customer",a="Payment Receipts"){const i=n==="customer",s=i?"Payment Receipt":"Payment Made",r=t.getScreenState?t.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let c=r.q||"",p=r.dateRange||"all",o=!!r.showFilters;const b=()=>{var f;return(f=t.setScreenState)==null?void 0:f.call(t,`pay:${n}`,{q:c,dateRange:p,showFilters:o})};async function u(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(s)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const f=await S(`/api/payments?party_type=${n}`);d(f)}function d(f){const y=f.filter(E=>!(!St(E.payment_date,p)||c&&!String((E.party_name||"")+(E.reference||"")+(E.payment_mode||E.mode||"")).toLowerCase().includes(c.toLowerCase()))),m=!f.length&&!c&&p==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(s)}</h1></div>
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

        ${o?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${zt.map(E=>`<button type="button" class="filter-chip ${p===E.id?"active":""}" data-pdr="${E.id}">${E.label}</button>`).join("")}
          </div>
        `:""}

        ${m?`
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
                <div class="text-xs muted" style="margin-top:3px">${E.reference?`#${l(E.reference)} · `:""}${j(E.payment_date)} · ${l(E.payment_mode||E.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${i?"#16a34a":"#dc2626"}">${C(E.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const v=()=>t.navigate(i?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=v;const g=document.getElementById("payEmptyCreateBtn");g&&(g.onclick=v),document.getElementById("payFilterToggleBtn").onclick=()=>{o=!o,b(),d(f)},document.getElementById("paySearchInp").oninput=E=>{c=E.target.value,b(),d(f)},document.querySelectorAll("[data-pdr]").forEach(E=>{E.onclick=()=>{p=E.dataset.pdr,b(),d(f)}}),document.querySelectorAll(".pay-row-card").forEach(E=>{E.onclick=()=>{var _;const N=y.find(w=>String(w.id)===E.dataset.id);if(!N)return;const B=N.payment_mode||N.mode||"Cash",$=((_=t.boot)==null?void 0:_.business)||{},P={number:N.reference||`REC-${N.id}`,invoice_date:N.payment_date,customer_name:N.party_name,taxable_total:N.amount,grand_total:N.amount,items:[{product_name:`${i?"Payment Receipt":"Payment"} (${B})${N.reference?` · ${N.reference}`:""}`,quantity:1,unit:"NOS",rate:N.amount,total:N.amount}]},k=it(P,$,s);D({title:`${i?"Payment Receipt":"Payment Voucher"} #${N.reference||N.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${l(N.party_name||"-")}</div>
              <div class="text-xs muted">${j(N.payment_date)} · Mode: ${l(B)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${C(N.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>pt(k,P.number),document.getElementById("pRecWaBtn").onclick=()=>st({html:k,filename:xt("payment_receipt",P.number,N.party_name||$.name),title:`${s} ${P.number}`,text:wt(N.party_name||$.name,$.name),preferWhatsApp:!0})}})}})}u()}async function Ca(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const a=await S("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.customer_name)}</div><div class="text-xs muted">${l(i.number)} · ${j(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${C(i.grand_total)}</div><span class="${bt(i.status)}">${l(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${i.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>Aa(n,t),e.querySelectorAll(".so-conv").forEach(i=>{i.onclick=async()=>{await S(`/api/sales-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),I("Converted to Invoice"),await t.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(i=>{i.onclick=async()=>{await S(`/api/sales-orders/${i.dataset.id}`,{method:"DELETE"}),I("Moved to trash"),n()}})}n()}function Aa(e,t){var r,c,p;const n=((r=t.boot)==null?void 0:r.customers)||[],a=((c=t.boot)==null?void 0:c.products)||[],i={customer_id:((p=n[0])==null?void 0:p.id)||"",order_date:V(),due_date:$t(V(),10),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].sale_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function s(){D({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(i.customer_id)?"selected":""}>${l(o.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${i.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${i.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((o,b)=>`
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
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=o=>{i.customer_id=o.target.value},document.getElementById("soDate").onchange=o=>{i.order_date=o.target.value},document.getElementById("soDue").onchange=o=>{i.due_date=o.target.value},document.getElementById("soAddItemBtn").onclick=()=>Yt({title:"Add Product",items:a,labelFn:o=>o.name,subFn:o=>`${C(o.sale_price||0)} · Stock ${Number(o.current_stock??0)}`,onSelect:o=>{i.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.sale_price||0),gst_rate:Number(o.gst_rate??18)}),s()}}),document.querySelectorAll(".so-rem").forEach(o=>{o.onclick=()=>{i.items.length>1&&(i.items.splice(Number(o.dataset.idx),1),s())}}),document.querySelectorAll(".so-qty").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".so-rate").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("soForm").onsubmit=async o=>{o.preventDefault(),await S("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(i.customer_id),order_date:i.order_date,due_date:i.due_date,items:i.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),T(),I("Sales Order saved"),e()}}})}s()}function Ta(e=""){const t=String(e||"").split(",").map(i=>i.trim()).filter(Boolean);let n="",a="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const i=t[t.length-1].match(/(\d{6})/);i&&(n=i[1])}return t.length>=2&&(a=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:a,pincode:n}}async function Da(e,t,n={}){var B;const a=((B=t.boot)==null?void 0:B.business)||{},i=n.editId||null,s=n.editModuleId||null,r=n.invoiceType||"Tax";let c=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,p=!1,o=!0,b=null;const u={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:V(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let d={invoice_type:r,sub_type:r==="PurchaseInvoice"?"Purchase Invoice":r==="DeliveryChallan"?"Delivery Challan":r==="CreditNote"?"Credit Note":r==="DebitNote"?"Debit Note":"",retail_prefix:"",customer_id:"",number:"",invoice_date:V(),due_date:r==="Retail"?V():$t(V(),15),place_of_supply:a.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:r==="Retail"?"This is an electronically generated document.":a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:n.attachmentUrl||"",payment_status:r==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:r==="Retail"?"Cash":"UPI",extra:u,items:[]};function f($){var _,w,h,A;const k=(d.invoice_type==="PurchaseInvoice"?((_=t.boot)==null?void 0:_.suppliers)||[]:((w=t.boot)==null?void 0:w.customers)||[]).find(z=>String(z.id)===String($));k&&(d.customer_gstin=k.gstin||"",d.billing_address=k.billing_address||k.address||"",d.shipping_address=k.shipping_address||k.billing_address||k.address||"",d.place_of_supply=k.state||((A=(h=t.boot)==null?void 0:h.business)==null?void 0:A.state)||"Andhra Pradesh")}if(i)try{const $=await S(`/api/invoices/${i}`);d={...d,invoice_type:$.invoice_type||"Tax",customer_id:$.customer_id,number:$.number||"",invoice_date:$.invoice_date||V(),due_date:$.due_date||$t(V(),15),place_of_supply:$.place_of_supply||a.state||"Andhra Pradesh",billing_address:$.billing_address||$.customer_address||"",shipping_address:$.shipping_address||"",customer_gstin:$.customer_gstin||"",cash_discount:Number($.cash_discount||0),additional_charges:Number($.additional_charges||0),round_off_auto:Number($.round_off||0)!==0,terms_conditions:$.terms_conditions||a.terms_conditions||d.terms_conditions,notes:$.notes||"",include_signature:$.include_signature!==0,attachment_url:$.attachment_url||"",payment_status:$.status||"Unpaid",items:($.items||[]).map(P=>({product_id:P.product_id,name:P.product_name||"",hsn_sac:P.hsn_sac||"",quantity:Number(P.quantity||1),unit:P.unit||"PCS",rate:Number(P.rate||0),discount_rate:Number(P.discount_rate||0),gst_rate:Number(P.gst_rate||0)}))}}catch($){I($.message)}else if(s)try{const k=(await S(`/api/module-records?module=${encodeURIComponent(r==="DeliveryChallan"?"delivery-challans":r==="CreditNote"?"credit-notes":"debit-notes")}`)).find(_=>String(_.id)===String(s));if(k){const _=typeof k.data=="string"?(()=>{try{return JSON.parse(k.data)}catch{return{}}})():k.data||{};d={...d,sub_type:_.sub_type||d.sub_type,customer_id:_.customer_id||"",number:k.doc_number||"",invoice_date:k.record_date||V(),billing_address:_.billing_address||"",customer_gstin:_.customer_gstin||"",notes:k.notes||"",terms_conditions:_.terms_conditions||d.terms_conditions,items:Array.isArray(_.items)?_.items.map(w=>({product_id:w.product_id,name:w.product_name||w.name||"Item",hsn_sac:w.hsn_sac||"",quantity:Number(w.quantity||1),unit:w.unit||"PCS",rate:Number(w.rate||0),discount_rate:Number(w.discount_rate||0),gst_rate:Number(w.gst_rate||0)})):[]}}}catch($){I($.message)}function y(){var H;const $=((H=t.boot)==null?void 0:H.business)||a,P=(d.place_of_supply||$.state)&&$.state&&d.place_of_supply!==$.state;let k=0,_=0,w=0,h=0,A=0,z=0;const L=d.items.map(Y=>{const et=Number(Y.quantity||0),M=Number(Y.rate||0),G=Number(Y.discount_rate||0),J=Number(Y.gst_rate||0),K=d.tax_inclusive&&J>0?M/(1+J/100):M,Q=et*K,tt=Q*(G/100),lt=Math.max(0,Q-tt),rt=lt*(J/100),It=P?rt:0,Et=P?0:rt/2,nt=P?0:rt/2;return k+=Q,_+=tt,w+=lt,h+=Et,A+=nt,z+=It,{...Y,effective_rate:Number(K.toFixed(4)),taxable_amount:lt,cgst:Et,sgst:nt,igst:It,total:lt+rt}}),x=w+h+A+z-Number(d.cash_discount||0)+Number(d.additional_charges||0),F=d.round_off_auto?Math.round(x)-x:0,R=Math.max(0,x+F);return{interState:P,subtotal:k,discountTotal:_,taxable:w,cgst:h,sgst:A,igst:z,roundOff:F,grand:R,computedItems:L}}function m($){const P=d.items[$];P&&D({title:`Edit ${P.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${P.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${ae.map(k=>`<option ${k===P.unit?"selected":""}>${k}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${P.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${P.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${Mt.map(k=>`<option value="${k}" ${Number(P.gst_rate)===k?"selected":""}>${k}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l(P.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=k=>{k.preventDefault();const _=Object.fromEntries(new FormData(k.target).entries());d.items[$]={...P,quantity:Number(_.quantity||1),unit:_.unit,rate:Number(_.rate||0),discount_rate:Number(_.discount_rate||0),gst_rate:Number(_.gst_rate||0),hsn_sac:_.hsn_sac},T(),v()}}})}function v(){var H,Y,et;if(d.invoice_type==="Retail"){E();return}const $=((H=t.boot)==null?void 0:H.business)||{},P=d.invoice_type==="PurchaseInvoice"?((Y=t.boot)==null?void 0:Y.suppliers)||[]:((et=t.boot)==null?void 0:et.customers)||[],k=y(),_=P.find(M=>String(M.id)===String(d.customer_id)),w=d.invoice_type==="Retail"?"Retail Invoice":d.invoice_type==="Proforma"?"Proforma Invoice":d.invoice_type==="DebitNote"?"Debit Note":d.invoice_type==="CreditNote"?d.sub_type||"Credit Note":d.invoice_type==="DeliveryChallan"?d.sub_type||"Delivery Challan":d.invoice_type==="PurchaseInvoice"?d.sub_type||"Purchase Invoice":d.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",h=d.invoice_type==="Proforma",A=d.invoice_type==="DebitNote",z=d.invoice_type==="CreditNote",L=d.invoice_type==="DeliveryChallan",x=d.invoice_type==="PurchaseInvoice",F=A||z||L,R=i||s?x?"Edit Purchase Invoice":L?`Edit ${d.sub_type||"Delivery Challan"}`:z?"Edit Credit Note":A?"Edit Debit Note":h?"Edit Proforma Invoice":"Edit Invoice":x?"Create Purchase Invoice":L?`Create ${d.sub_type||"Delivery Challan"}`:z?"Create Credit Note":A?"Create Debit Note":h?"Create Proforma Invoice":"Create Invoice";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${l(R)}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      ${z?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${M}" ${(d.sub_type||"Credit Note")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:L?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${M}" ${(d.sub_type||"Delivery Challan")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:x?`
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
            <span>${l(w)}</span>
            <span style="font-size:13px">▾</span>
          </button>
        </div>
      `}

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice / Voucher No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">${F||x?`<strong style="color:#31398c">${l(d.number||"1")}</strong>`:`Invoice No: <strong style="color:#31398c">${l(d.number||"Auto")}</strong>`}</div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${j(d.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${l($.name||"My Company")}</div>
              ${$.gstin?`<div class="text-xs muted">GSTIN: ${l($.gstin)} · ${l($.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${d.shipping_address?z||x?"✓ Shipping Address":"✓ Dispatch Address":z||x?"+ Shipping Address":"+ Dispatch Address"}
            </button>
          </div>
        </div>

        <!-- Block 3: Buyer / Seller Details -->
        <div class="ref-block">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
            <span>👤</span><span>${x?"Seller Details":"Buyer Details"}</span>
          </div>
          ${_?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${l(_.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${_.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${l(_.gstin)}</div>`:""}
              ${d.billing_address?`<div class="text-xs muted" style="margin-top:2px">${l(d.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${l(d.place_of_supply)}</div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${x?"+ Add Seller":"+ Select Buyer"}</button>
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

          ${k.computedItems.map((M,G)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${l(M.name)}</strong>
                <strong style="font-size:14px;color:#111827">${C(M.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${M.quantity} ${l(M.unit)} × ${C(M.rate)} · GST ${M.gst_rate}%</span>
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
        ${!i&&!F&&!x?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(d.record_payment_amount||0)>0?`✓ Received ${C(d.record_payment_amount)} (${l(d.record_payment_mode)})`:"+ Receive Payment"}
            </button>
          </div>
        `:""}

        <!-- Collapsible Optional Details (Images 3, 8, 9) -->
        <div class="ref-block" style="padding-top:10px;padding-bottom:10px">
          <button type="button" id="toggleOptionalBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${o?"▾":"▸"}</span>
          </button>

          ${o?`
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🚚</span><span style="font-size:15px">Transport Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${d.extra.vehicle_no||d.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            ${L||x?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${d.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            ${x?`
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
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${$.bank_details?"Edit":"+ Add"}</button>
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
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(k.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${i||s?x?"Update Purchase Invoice":F?"Update":h?"Update Proforma Invoice":"Update Invoice":x?"Save Purchase Invoice":F?"Save":h?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,g()}function g(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{var L;const h=y(),A=(((L=t.boot)==null?void 0:L.customers)||[]).find(x=>String(x.id)===String(d.customer_id)),z={number:d.number||"INV1",invoice_date:d.invoice_date,due_date:d.due_date,invoice_type:d.invoice_type,customer_name:(A==null?void 0:A.name)||"Sample Buyer",billing_address:d.billing_address||(A==null?void 0:A.billing_address)||"",customer_gstin:d.customer_gstin||(A==null?void 0:A.gstin)||"",customer_phone:(A==null?void 0:A.phone)||"",customer_state:d.place_of_supply,taxable_total:h.taxable,cgst_total:h.cgst,sgst_total:h.sgst,igst_total:h.igst,grand_total:h.grand,terms_conditions:d.terms_conditions,include_signature:d.include_signature?1:0,items:h.computedItems.map(x=>({product_name:x.name,hsn_sac:x.hsn_sac,quantity:x.quantity,unit:x.unit,rate:x.rate,discount_rate:x.discount_rate,gst_rate:x.gst_rate,total:x.total}))};qa(t,z,d,()=>v())},document.querySelectorAll('input[name="cnSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(d.sub_type=h.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(d.sub_type=h.value,v())}}),document.querySelectorAll('input[name="purSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(d.sub_type=h.value)}});const $=document.getElementById("optAttachDocBtn");$&&($.onclick=async()=>{const h=await Dt();if(!h)return;const A=await S("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:h.dataBase64,folder:"purchases",filename:h.filename})});d.attachment_url=A.url,I("Purchase document attached"),v()});const P=document.getElementById("optNotesBtn");P&&(P.onclick=()=>{D({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${l(d.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=h=>{h.preventDefault(),d.notes=h.target.notes.value.trim(),T(),v()}}})});const k=document.getElementById("invTypePickBtn");k&&(k.onclick=()=>{D({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(h=>{h.onclick=()=>{var A;if(d.invoice_type=h.dataset.picktype,d.invoice_type==="Retail"){const z=(((A=t.boot)==null?void 0:A.customers)||[]).find(L=>/cash|walk[-\s]?in/i.test(L.name||""));z&&!d.customer_id&&(d.customer_id=z.id,f(z.id)),d.payment_status="Paid"}T(),v()}})}})}),document.getElementById("invMetaBlockBtn").onclick=()=>{D({title:"Invoice Number & Date",html:`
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
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=h=>{h.preventDefault(),d.billing_address=h.target.billing.value,d.shipping_address=h.target.shipping.value,T(),v()}}})},document.getElementById("selectBuyerBtn").onclick=()=>Rt(t,h=>{d.customer_id=h.id,f(h.id),v()},{mode:d.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>ee(t,d.items,h=>{d.items=h,v()});const _=document.getElementById("invTaxIncChk");_&&(_.onchange=h=>{d.tax_inclusive=h.target.checked,v()}),document.querySelectorAll(".edit-line-btn").forEach(h=>{h.onclick=()=>m(Number(h.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(h=>{h.onclick=()=>{d.items.splice(Number(h.dataset.idx),1),v()}});const w=document.getElementById("recPaySheetBtn");w&&(w.onclick=()=>{const h=y().grand;D({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${l(d.record_payment_amount||(h?h.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(A=>`<option ${d.record_payment_mode===A?"selected":""}>${A}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=A=>{A.preventDefault();const z=Number(A.target.amount.value||0);d.record_payment_amount=z>0?String(z):"",d.record_payment_mode=A.target.mode.value,z>=h&&h>0?d.payment_status="Paid":z>0&&(d.payment_status="Partial"),T(),v()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{o=!o,v()},o&&(document.getElementById("optTransportBtn").onclick=()=>{D({title:"Transport Details",html:`<form id="trpForm">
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
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async z=>{z.preventDefault(),await S("/api/business",{method:"PUT",body:JSON.stringify({...h,bank_details:z.target.bank_details.value,upi_id:z.target.upi_id.value})}),await t.reloadBoot(),T(),I("Bank details saved"),v()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{D({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${l(d.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=h=>{h.preventDefault(),d.terms_conditions=h.target.terms.value,T(),v()}}})},document.getElementById("optSigBtn").onclick=()=>{D({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${d.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=h=>{d.include_signature=h.target.checked,v()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const h=y();D({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${C(h.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${C(h.taxable)}</strong></div>
          ${h.interState?`<div class="list-row"><span>IGST</span><strong>${C(h.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${C(h.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${C(h.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${C(h.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${C(h.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>N()}function E(){var z,L;const $=((z=t.boot)==null?void 0:z.business)||{},P=((L=t.boot)==null?void 0:L.customers)||[],k=y(),_=P.find(x=>String(x.id)===String(d.customer_id)),w=Number((k.cgst+k.sgst+k.igst).toFixed(2)),h=x=>Number(x||0).toFixed(2),A=x=>Number(x||0)%1===0?String(Number(x||0)):Number(x||0).toFixed(2);if(e.innerHTML=`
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
            <div style="font-size:16px;color:#111827;font-weight:500">${l($.name||"Flybirdmedia")}</div>
            ${$.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${l($.address)}</div>`:""}
            ${$.state?`<div class="text-sm muted">${l($.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${_?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${l(_.name)}</div>
                ${_.phone||_.email?`<div class="text-xs muted">${l(_.phone||_.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${d.items.map((x,F)=>{const R=Number(x.quantity||0)*Number(x.rate||0)*(1-Number(x.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${l(x.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${F}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${F}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${A(x.quantity)} x ${A(x.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${A(R)}</strong>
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
            <strong style="color:#111827">${h(k.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${h(k.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${h(w)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${h(w)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${h(k.grand)}</span></div>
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
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=x=>{d.invoice_date=x.target.value},document.getElementById("retPrefixInp").oninput=x=>{d.retail_prefix=x.target.value},document.getElementById("retNoInp").oninput=x=>{d.number=x.target.value},document.getElementById("retEditBizBtn").onclick=()=>Bt(t,()=>v()),document.getElementById("retAddBuyerBtn").onclick=()=>za(t,x=>{d.customer_id=x.id,f(x.id),v()}),document.getElementById("retPickBuyerListBtn").onclick=()=>Rt(t,x=>{d.customer_id=x.id,f(x.id),v()}),document.getElementById("retAddProdBtn").onclick=()=>ee(t,d.items,x=>{d.items=x,v()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(x=>{x.onclick=()=>m(Number(x.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(x=>{x.onclick=()=>{d.items.splice(Number(x.dataset.idx),1),v()}}),document.getElementById("retOptF1").oninput=x=>{d.extra.opt_f1=x.target.value},document.getElementById("retOptV1").oninput=x=>{d.extra.opt_v1=x.target.value},document.getElementById("retOptF2").oninput=x=>{d.extra.opt_f2=x.target.value},document.getElementById("retOptV2").oninput=x=>{d.extra.opt_v2=x.target.value},document.getElementById("retTermsInp").oninput=x=>{d.terms_conditions=x.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>N(),b){const x=b,F=it(x,$,"Retail Invoice"),R=xt("retail_invoice",x.number,x.customer_name||$.name),H=wt(x.customer_name||$.name,$.name);document.getElementById("retBarPreview").onclick=()=>Xt(x.id,t),document.getElementById("retBarSend").onclick=()=>st({html:F,filename:R,title:`Retail Invoice ${x.number}`,text:H,phone:x.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>st({html:F,filename:R,title:`Retail Invoice ${x.number}`,text:H,phone:x.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>st({html:F,filename:R,title:`Retail Invoice ${x.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>pt(F,x.number)}}async function N(){var P,k,_;if(p)return;if(!d.customer_id&&d.invoice_type==="Retail"){const w=((P=t.boot)==null?void 0:P.customers)||[],h=w.find(A=>/cash|walk[-\s]?in/i.test(A.name||""))||w[0];h&&(d.customer_id=h.id)}if(!d.customer_id){I("Select a Buyer first");return}if(!d.items.length){I("Add at least one item");return}p=!0;const $=document.getElementById("saveInvoiceBtn");$&&($.disabled=!0,$.textContent="Saving...");try{const w=y(),h=[d.extra.opt_f1&&d.extra.opt_v1?`${d.extra.opt_f1}: ${d.extra.opt_v1}`:"",d.extra.opt_f2&&d.extra.opt_v2?`${d.extra.opt_f2}: ${d.extra.opt_v2}`:""].filter(Boolean),A=[d.notes,d.extra.vehicle_no?`Vehicle: ${d.extra.vehicle_no}`:"",d.extra.challan_no?`Challan: ${d.extra.challan_no}`:"",...h,...d.extra.additional_fields.map(R=>`${R.label}: ${R.value}`)].filter(Boolean).join(" | ");let z=d.number.trim();z&&d.retail_prefix.trim()&&!z.startsWith(d.retail_prefix.trim())&&(z=`${d.retail_prefix.trim()}${z}`);const L={customer_id:Number(d.customer_id),number:z||void 0,invoice_date:d.invoice_date,due_date:d.due_date,place_of_supply:d.place_of_supply,invoice_type:d.invoice_type,billing_address:d.billing_address,shipping_address:d.shipping_address,customer_gstin:d.customer_gstin,cash_discount:Number(d.cash_discount||0),additional_charges:Number(d.additional_charges||0),round_off:Number(w.roundOff.toFixed(2)),terms_conditions:d.terms_conditions,notes:A,attachment_url:d.attachment_url||null,include_signature:d.include_signature?1:0,status:d.payment_status,client_request_id:c,record_payment_amount:d.record_payment_amount?Number(d.record_payment_amount):0,record_payment_mode:d.record_payment_mode,items:w.computedItems.map(R=>({product_id:Number(R.product_id),hsn_sac:R.hsn_sac,quantity:Number(R.quantity||1),unit:R.unit,rate:Number(R.effective_rate||0),discount_rate:Number(R.discount_rate||0),gst_rate:Number(R.gst_rate||0)}))};if(d.invoice_type==="PurchaseInvoice"){await S("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(d.customer_id),supplier_invoice_number:L.number||void 0,purchase_date:d.invoice_date,notes:A,attachment_url:d.attachment_url||null,items:w.computedItems.map(R=>({product_id:Number(R.product_id),quantity:Number(R.quantity||1),unit:R.unit,rate:Number(R.effective_rate||0),gst_rate:Number(R.gst_rate||0)}))})}),await t.reloadBoot(),I("Purchase Invoice saved & stock increased"),t.navigate("purchases");return}if(d.invoice_type==="DebitNote"||d.invoice_type==="CreditNote"||d.invoice_type==="DeliveryChallan"){const R=d.invoice_type==="CreditNote",H=d.invoice_type==="DeliveryChallan",Y=H?"delivery-challans":R?"credit-notes":"debit-notes",et=H?d.sub_type||"Delivery Challan":R?d.sub_type||"Credit Note":d.sub_type||"Debit Note",M=H?"DC":R?"CN":"DN",G=(((k=t.boot)==null?void 0:k.customers)||[]).find(Q=>String(Q.id)===String(d.customer_id)),J={module_key:Y,doc_number:L.number||`${M}-${Date.now().toString().slice(-4)}`,title:`${et} - ${(G==null?void 0:G.name)||"Party"}`,party_name:(G==null?void 0:G.name)||"Party",record_date:d.invoice_date,amount:Number(w.grand.toFixed(2)),status:"Active",notes:A,data:{sub_type:et,customer_id:Number(d.customer_id),customer_gstin:d.customer_gstin||(G==null?void 0:G.gstin)||"",customer_phone:(G==null?void 0:G.phone)||"",billing_address:d.billing_address,taxable_total:Number(w.taxable.toFixed(2)),cgst_total:Number(w.cgst.toFixed(2)),sgst_total:Number(w.sgst.toFixed(2)),igst_total:Number(w.igst.toFixed(2)),terms_conditions:d.terms_conditions,items:w.computedItems.map(Q=>({product_id:Q.product_id,product_name:Q.name,hsn_sac:Q.hsn_sac,quantity:Q.quantity,unit:Q.unit,rate:Q.rate,discount_rate:Q.discount_rate,gst_rate:Q.gst_rate,total:Q.total}))}};let K;s?(K=await S(`/api/module-records/${s}`,{method:"PUT",body:JSON.stringify(J)}),K={id:s,...J,...K},I(`${et} updated`)):(K={id:(await S("/api/module-records",{method:"POST",body:JSON.stringify(J)})).id,...J},I(`${et} saved — opening PDF Draft`)),await on(K,t,{moduleKey:Y,onDone:()=>t.navigate(`module-${Y}`)});return}const x=i||(b==null?void 0:b.id)||null;let F=x;if(x)await S(`/api/invoices/${x}`,{method:"PUT",body:JSON.stringify(L)}),I("Invoice updated");else{const R=await S("/api/invoices",{method:"POST",body:JSON.stringify(L)});F=R.id,R.number&&(d.number=R.number)}if(await t.reloadBoot(),d.invoice_type==="Retail"&&F)b=await S(`/api/invoices/${F}`),v(),Fa(b,((_=t.boot)==null?void 0:_.business)||{});else if(F){I("Invoice saved — opening PDF Draft");const R=d.invoice_type==="Proforma"?"module-proforma":"invoices";await Xt(F,t,{onDone:()=>t.navigate(R)})}else t.navigate(d.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(w){I(w.message)}finally{p=!1,$&&($.disabled=!1,$.textContent=d.invoice_type==="Retail"?b?"Update":i?"Save":"Create":i?"Update Invoice":"Save Invoice")}}v()}function qa(e,t,n,a){var m;const i=((m=e.boot)==null?void 0:m.business)||{},s=t.invoice_type==="DebitNote",r=t.invoice_type==="CreditNote",c=t.invoice_type==="DeliveryChallan",p=t.invoice_type==="PurchaseInvoice",o=p?"nb_pur_template":c?"nb_dc_template":r?"nb_cn_template":s?"nb_dn_template":"nb_invoice_template";let b=r||p?"Classic":localStorage.getItem(o)||localStorage.getItem("nb_invoice_template")||"Classic";const u={optional:!0,primary:!0,doc:!0,pdf:!0},d=document.createElement("div");d.className="ref-overlay-page";function f(v,g){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${v}" ${g?"checked":""}><span class="slider"></span></label>`}function y(){const v=xe(),g=p?(n==null?void 0:n.sub_type)||"Purchase Invoice":c?(n==null?void 0:n.sub_type)||"Delivery Challan":r?(n==null?void 0:n.sub_type)||"Credit Note":s?"Debit Note":t.invoice_type==="Proforma"?"Proforma Invoice":t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",E=(t.items||[]).length>0,N={...t,number:t.number||"INV-1",customer_name:E?t.customer_name:"Sample Buyer Enterprises",billing_address:E?t.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:E?t.customer_gstin:"37AABCU9603R1ZM",taxable_total:E?t.taxable_total:2375,cgst_total:E?t.cgst_total:213.75,sgst_total:E?t.sgst_total:213.75,grand_total:E?t.grand_total:2802.5,include_signature:v.show_signature?1:0,items:E?t.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},B=it(N,i,g,b);d.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${p?"Purchase Settings":c?"Delivery Challan Settings":r?"Credit Note Settings":s?"Debit Note Settings":"Invoice Settings"}</h2>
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
            <strong style="font-size:16px;color:#1e293b">${p?"Purchase PDF":c?"Delivery Challan PDF":r?"Credit Note PDF":s?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${(r||p?[["Classic","#dbeafe","1px solid #1e293b",p?"PURCHASE INVOICE":"CREDIT NOTE"]]:[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]]).map(([_,w,h,A])=>`
              <button type="button" class="is-tpl-card" data-tpl="${_}" style="text-align:center;background:#fff;border:2px solid ${b===_?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${w};padding:3px 4px;border-bottom:${h==="none"?"1.5px solid #1e3a8a":h}">${A}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${h==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${_==="Tally"||_==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${_==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${b===_?"#31398c":"#334155"}">${_}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${r?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(r?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([_,w,h])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${_}</span>
                ${f(h,v[h])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${w}</div>
            </div>
          `).join("")}
        </div>

        <!-- Optional Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="optional" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Optional Details</span><span>${u.optional?"⌃":"⌄"}</span>
          </button>
          ${u.optional?`
            <div style="margin-top:10px">
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([_,w,h])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${_}</span><span>${w}</span></span>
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
            <span>Primary Details</span><span>${u.primary?"⌃":"⌄"}</span>
          </button>
          ${u.primary?`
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
            <span>Document Settings</span><span>${u.doc?"⌃":"⌄"}</span>
          </button>
          ${u.doc?`
            <div style="margin-top:8px">
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([_,w])=>`
                <div class="list-row" style="padding:10px 0"><span>${_}</span>${f(w,v[w])}</div>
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
            <span>PDF Settings</span><span>${u.pdf?"⌃":"⌄"}</span>
          </button>
          ${u.pdf?`
            <div style="margin-top:8px">
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([_,w,h])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${_}</span>
                    ${h?`<button type="button" class="is-edit-pdf-txt" data-ek="${h}" data-lbl="${_}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${f(w,v[w])}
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
      </div>`;const $=d.querySelector("#isPreviewScaler"),P=d.querySelector("#isPreviewFrame");if(P&&$){const _=$.clientWidth||window.innerWidth-40,w=Math.min(.48,_/794);P.style.transform=`scale(${w})`,$.style.height=`${Math.round(1070*w)}px`,P.onload=()=>{var h,A;try{const z=(A=(h=P.contentDocument)==null?void 0:h.body)==null?void 0:A.scrollHeight;z&&(P.style.height=`${z+20}px`,$.style.height=`${Math.round((z+16)*w)}px`)}catch{}},P.srcdoc=B}d.querySelector("#isBackBtn").onclick=()=>{d.remove(),a&&a()},d.querySelector("#isHelpBtn").onclick=()=>Ot(),d.querySelector("#isGetItBtn").onclick=()=>Bt(e,()=>y()),d.querySelectorAll(".is-tpl-card").forEach(_=>{_.onclick=()=>{b=_.dataset.tpl,localStorage.setItem(o,b),I(`${b} template selected`),y()}}),d.querySelectorAll(".is-sec-toggle").forEach(_=>{_.onclick=()=>{u[_.dataset.sec]=!u[_.dataset.sec],y()}}),d.querySelectorAll(".is-cfg-chk").forEach(_=>{_.onchange=w=>{const h=_.dataset.cfg,A=w.target.checked;qe({[h]:A}),h==="doc_round_off"&&(n.round_off_auto=A),h==="doc_tax_inclusive"&&(n.tax_inclusive=A),h==="show_signature"&&(n.include_signature=A),y()}});const k=d.querySelector("#isAddFieldsBtn");k&&(k.onclick=()=>{const _=window.prompt("Custom Field Name (e.g. PO Number)");if(!_)return;const w=window.prompt(`Default value for ${_}:`)||"";n.extra.additional_fields.push({label:_.trim(),value:w.trim()}),I(`Added field ${_}`)}),d.querySelectorAll(".is-prim-row").forEach(_=>{_.onclick=()=>{const w=_.dataset.act;if(w==="company")return Bt(e,()=>y());if(w==="party")return Rt(e,()=>y());if(w==="items")return ee(e,n.items,h=>{n.items=h,y()});I("Configured in Invoice Form")}}),d.querySelectorAll(".is-edit-pdf-txt").forEach(_=>{_.onclick=()=>{const w=_.dataset.ek,h=v[w]||"",A=window.prompt(`Edit ${_.dataset.lbl}`,h);A!==null&&(qe({[w]:A.trim()}),y())}}),d.querySelector("#isRenameLabelsBtn").onclick=()=>I("Custom labels follow active template"),d.querySelector("#isResetDefaultBtn").onclick=()=>{ka(),b="Classic",localStorage.setItem("nb_invoice_template","Classic"),I("Invoice settings reset to default"),y()}}document.body.appendChild(d),y()}function Bt(e,t){var p;const n={...((p=e.boot)==null?void 0:p.business)||{}},a=Ta(n.address||"");let i=n.logo_url||"",s=[];const r=document.createElement("div");r.className="ref-overlay-page";function c(){const o=Lt(i);r.innerHTML=`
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
            ${o?`<img src="${l(o)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${s.map((b,u)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${l(b.label)}:</strong> ${l(b.value)}</span><button type="button" data-re="${u}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>r.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await Dt();if(!b)return;i=(await S("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,I("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const u=window.prompt(`Value for ${b}`)||"";s.push({label:b,value:u}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),u=document.getElementById("bzCity").value.trim(),d=document.getElementById("bzPin").value.trim();let f=b;u&&!b.toLowerCase().includes(u.toLowerCase())&&(f=[f,u].filter(Boolean).join(", ")),d&&!f.includes(d)&&(f=[f,d].filter(Boolean).join(" - ")),await S("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:f,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:i})}),await e.reloadBoot(),r.remove(),I("Business details saved"),t&&t()}}document.body.appendChild(r),c()}function Rt(e,t,n={}){const a=n.mode==="seller";let i="",s=!1,r="all",c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{c=[]}const p=document.createElement("div");p.className="ref-overlay-page";function o(){var d,f;const b=a?((d=e.boot)==null?void 0:d.suppliers)||[]:((f=e.boot)==null?void 0:f.customers)||[],u=b.filter(y=>{if(s&&!c.includes(y.id)||r==="gst"&&!y.gstin||r==="unreg"&&y.gstin)return!1;if(i.trim()){const m=i.toLowerCase();return((y.name||"")+" "+(y.gstin||"")+" "+(y.phone||"")).toLowerCase().includes(m)}return!0});p.innerHTML=`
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
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${s?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${r==="gst"?"GST Only":r==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${u.length?u.map(y=>{const m=c.includes(y.id),v=[y.billing_address,y.city,y.state,y.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${y.id}">
            <div class="ref-party-card-head">
              <span>${l(y.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${y.id}" style="font-size:16px">${m?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?l(v):"<span>⭐ No address available</span>"}
              ${y.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${l(y.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>p.remove(),document.getElementById("plSearchInp").oninput=y=>{i=y.target.value,o()},document.getElementById("plFavBtn").onclick=()=>{s=!s,o()},document.getElementById("plViewBtn").onclick=()=>{r=r==="all"?"gst":r==="gst"?"unreg":"all",o()},document.getElementById("plImportBtn").onclick=()=>ne(e,()=>o(),{mode:n.mode}),document.getElementById("plNewBtn").onclick=()=>ne(e,y=>{var g,E;const v=(a?((g=e.boot)==null?void 0:g.suppliers)||[]:((E=e.boot)==null?void 0:E.customers)||[]).find(N=>String(N.id)===String(y));v?(p.remove(),t(v)):o()},{mode:n.mode}),p.querySelectorAll(".pl-star-btn").forEach(y=>{y.onclick=m=>{m.stopPropagation();const v=Number(y.dataset.cid);c=c.includes(v)?c.filter(g=>g!==v):[...c,v],localStorage.setItem("nb_fav_parties",JSON.stringify(c)),o()}}),p.querySelectorAll(".ref-party-card").forEach(y=>{y.onclick=()=>{const m=b.find(v=>String(v.id)===y.dataset.cid);p.remove(),m&&t&&t(m)}})}document.body.appendChild(p),o()}function za(e,t){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var p,o,b;const a=document.getElementById("rabName").value.trim();if(!a)return I("Enter Buyer Name");const i=document.getElementById("rabEmail").value.trim(),s=document.getElementById("rabPhone").value.trim(),r=await S("/api/customers",{method:"POST",body:JSON.stringify({name:a,email:i,phone:s,state:((o=(p=e.boot)==null?void 0:p.business)==null?void 0:o.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),I("Buyer added");const c=(((b=e.boot)==null?void 0:b.customers)||[]).find(u=>String(u.id)===String(r.id))||{id:r.id,name:a,email:i,phone:s};t&&t(c)}}function Fa(e,t={}){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>T(),document.getElementById("waOpenShareNowBtn").onclick=()=>{T();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",a=e.invoice_type==="Retail"?"retail_invoice":"invoice",i=it(e,t,n);st({html:i,filename:xt(a,e.number,e.customer_name||t.name),title:`${n} ${e.number}`,text:wt(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function ee(e,t,n,a={}){const i=a.defaultGstZero?0:null;let s="",r=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const p=t.map(u=>({...u})),o=document.createElement("div");o.className="ref-overlay-page";function b(){var y;const u=((y=e.boot)==null?void 0:y.products)||[],d=u.filter(m=>r&&!c.includes(m.id)?!1:s.trim()?((m.name||"")+" "+(m.hsn_sac||"")).toLowerCase().includes(s.toLowerCase()):!0),f=p.reduce((m,v)=>m+Number(v.quantity||0)*Number(v.rate||0)*(1+Number(v.gst_rate||0)/100),0);o.innerHTML=`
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
          <input id="prlSearchInp" value="${l(s)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${r?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${d.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${d.length?d.map(m=>{const v=p.find(g=>String(g.product_id)===String(m.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${l(m.name)}</div>
                <div class="text-xs muted">Rate: ${C(m.sale_price||0)} · GST ${Number(m.gst_rate??18)}% · Stock ${Number(m.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${v?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${m.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${v.quantity}</strong>
                    <button type="button" class="prl-inc fw-700" data-pid="${m.id}" style="padding:2px 6px">+</button>
                  </div>
                `:`<button type="button" class="ref-add-btn prl-add-btn" data-pid="${m.id}">ADD</button>`}
                <button type="button" class="prl-more-btn" data-pid="${m.id}" style="font-size:18px;padding:4px;color:#475569">⋮</button>
              </div>
            </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No products found. Tap + Create New above.</div>'}
        </div>
      </div>
      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="prlDoneBtn" style="width:100%;font-size:15px;border-radius:10px">
          Done (${p.length} ${p.length===1?"Item":"Items"} · ${C(f)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>o.remove(),document.getElementById("prlDoneBtn").onclick=()=>{o.remove(),n(p)},document.getElementById("prlSearchInp").oninput=m=>{s=m.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{r=!r,b()},document.getElementById("prlImportBtn").onclick=()=>ve(e,()=>b()),document.getElementById("prlNewBtn").onclick=()=>ve(e,m=>{p.push({product_id:m.id,name:m.name,hsn_sac:m.hsn_sac||"",quantity:1,unit:m.primary_unit||"PCS",rate:Number(m.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(m.gst_rate??18)}),b()}),o.querySelectorAll(".prl-add-btn").forEach(m=>{m.onclick=()=>{const v=u.find(g=>String(g.id)===m.dataset.pid);v&&(p.push({product_id:v.id,name:v.name,hsn_sac:v.hsn_sac||"",quantity:1,unit:v.primary_unit||"PCS",rate:Number(v.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(v.gst_rate??18)}),b())}}),o.querySelectorAll(".prl-inc").forEach(m=>{m.onclick=()=>{const v=p.find(g=>String(g.product_id)===m.dataset.pid);v&&(v.quantity=Number(v.quantity||0)+1,b())}}),o.querySelectorAll(".prl-dec").forEach(m=>{m.onclick=()=>{const v=p.findIndex(g=>String(g.product_id)===m.dataset.pid);v!==-1&&(p[v].quantity>1?p[v].quantity-=1:p.splice(v,1),b())}}),o.querySelectorAll(".prl-more-btn").forEach(m=>{m.onclick=()=>{const v=Number(m.dataset.pid);c=c.includes(v)?c.filter(g=>g!==v):[...c,v],localStorage.setItem("nb_fav_products",JSON.stringify(c)),I(c.includes(v)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(o),b()}function ne(e,t,n={}){const a=n.mode==="seller";D({title:a?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${a?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${qt.map(i=>{var s,r;return`<option ${i===(((r=(s=e.boot)==null?void 0:s.business)==null?void 0:r.state)||"Andhra Pradesh")?"selected":""}>${l(i)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${a?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${a?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const i=document.getElementById("qcForm");i.onsubmit=async s=>{s.preventDefault();const c=await S(a?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i).entries()))});await e.reloadBoot(),T(),I(a?"Seller added":"Customer added"),t&&t(c.id)}}})}function ve(e,t){D({title:"Add Product",html:`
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
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${ae.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm"),a=document.getElementById("qpCodeLbl"),i=n.querySelector('input[name="hsn_sac"]');n.querySelectorAll('input[name="item_kind"]').forEach(s=>{s.onchange=()=>{if(s.checked){const r=s.value==="Service";a&&(a.textContent=r?"SAC":"HSN"),i&&(i.placeholder=r?"SAC code":"HSN code")}}}),n.onsubmit=async s=>{s.preventDefault();const r=Object.fromEntries(new FormData(n).entries());delete r.item_kind;const c=await S("/api/products",{method:"POST",body:JSON.stringify(r)});await e.reloadBoot(),T(),I("Product added"),t&&t({id:c.id,...r})}}})}function La(e=[]){const t=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((t.length?Math.max(...t):0)+1)}async function Oa(e,t,n={}){var f,y;const a=((f=t.boot)==null?void 0:f.business)||{},i=n.editId||null;let s=null;if(i)try{s=await S(`/api/quotations/${i}`)}catch(m){I(m.message||"Could not load quotation")}let r=!0,c=!1;const o={prefix:"",number:(s==null?void 0:s.number)||La(((y=t.boot)==null?void 0:y.quotations)||[]),quotation_date:(s==null?void 0:s.quotation_date)||V(),valid_until:(s==null?void 0:s.valid_until)||"",status:(s==null?void 0:s.status)||"Pending",customer_id:(s==null?void 0:s.customer_id)||"",place_of_supply:(s==null?void 0:s.customer_state)||a.state||"",notes:(s==null?void 0:s.notes)||"",terms_conditions:(s==null?void 0:s.terms_conditions)||a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(a.bank_name||a.upi_id),additional_fields:[],items:((s==null?void 0:s.items)||[]).map(m=>({product_id:m.product_id,name:m.product_name||m.name||"Item",hsn_sac:m.hsn_sac||"",quantity:Number(m.quantity||1),unit:m.unit||"PCS",rate:Number(m.rate||0),discount_rate:Number(m.discount_rate||0),gst_rate:Number(m.gst_rate??18)}))};function b(){var P,k;const m=(((P=t.boot)==null?void 0:P.customers)||[]).find(_=>String(_.id)===String(o.customer_id)),v=((k=t.boot)==null?void 0:k.business)||a,g=o.place_of_supply&&v.state&&o.place_of_supply!==v.state;let E=0,N=0;const B=o.items.map(_=>{const w=Number(_.quantity||0),h=Number(_.rate||0),A=Number(_.discount_rate||0),z=Math.max(0,w*h*(1-A/100)),L=z*(Number(_.gst_rate||0)/100);return E+=z,N+=L,{..._,taxable:E,gst:L,total:z+L,isInter:g}}),$=E+N;return{taxable:E,gstTotal:N,grand:$,computedItems:B,cust:m}}function u(){const{cust:m,taxable:v,gstTotal:g,grand:E}=b();return{number:o.number||"1",quotation_date:o.quotation_date,valid_until:o.valid_until,status:o.status,customer_name:(m==null?void 0:m.name)||"Sample Buyer",billing_address:(m==null?void 0:m.billing_address)||"",customer_gstin:(m==null?void 0:m.gstin)||"",customer_phone:(m==null?void 0:m.phone)||"",customer_state:o.place_of_supply||(m==null?void 0:m.state)||"",taxable_total:v,cgst_total:g/2,sgst_total:g/2,igst_total:0,grand_total:E,notes:o.notes,terms_conditions:o.terms_conditions,include_signature:o.include_signature?1:0,items:o.items.map(N=>({product_name:N.name,hsn_sac:N.hsn_sac,quantity:N.quantity,unit:N.unit,rate:N.rate,discount_rate:N.discount_rate,gst_rate:N.gst_rate,total:Number(N.quantity||0)*Number(N.rate||0)*(1-Number(N.discount_rate||0)/100)*(1+Number(N.gst_rate||0)/100)}))}}function d(){var N;const m=((N=t.boot)==null?void 0:N.business)||a,{grand:v,cust:g}=b();e.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${l((o.prefix||"")+(o.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${j(o.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${l(m.name||"Nest Books Business")}</div>
              ${m.gstin?`<div class="text-xs muted">GSTIN: ${l(m.gstin)} · ${l(m.state||"")}</div>`:""}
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
            ${g?'<button type="button" class="section-link" id="qClearBuyerBtn">Clear</button>':""}
          </div>
          ${g?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${l(g.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${g.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${l(g.gstin)}</div>`:""}
              ${g.billing_address?`<div class="text-xs muted" style="margin-top:2px">${l(g.billing_address)}</div>`:""}
              ${g.phone?`<div class="text-xs muted" style="margin-top:2px">${l(g.phone)}</div>`:""}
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
          ${o.items.map((B,$)=>{const P=Number(B.quantity||0)*Number(B.rate||0)*(1-Number(B.discount_rate||0)/100)*(1+Number(B.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${$}" style="font-size:14px;color:#111827;cursor:pointer">${l(B.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${C(P)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${B.quantity} ${l(B.unit)} × ${C(B.rate)} · GST ${B.gst_rate}%${B.discount_rate?` · Disc ${B.discount_rate}%`:""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${$}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${$}" style="color:#dc2626">Remove</button>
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
              ${o.additional_fields.map((B,$)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(B.label)}:</strong> ${l(B.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${$}" style="color:#dc2626;font-weight:700">✕</button>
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
                ${o.show_bank_details&&(m.bank_name||m.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${l(m.bank_name||"")}${m.upi_id?` · UPI: ${l(m.upi_id)}`:""}</div>`:""}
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
                <div class="text-xs muted" style="margin-top:2px">${o.include_signature?m.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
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
          <strong style="color:#15803d;font-size:16px">↙ ${C(v)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${i?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>Ra(t,u(),()=>d()),document.getElementById("qMetaRowBtn").onclick=()=>D({title:"Voucher Details",html:`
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
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=B=>{B.preventDefault(),o.prefix=document.getElementById("qmPrefix").value,o.number=document.getElementById("qmNum").value.trim()||o.number,o.quotation_date=document.getElementById("qmDate").value||o.quotation_date,o.valid_until=document.getElementById("qmValid").value||"",T(),d()}}}),document.getElementById("qBizRowBtn").onclick=()=>Bt(t,()=>d()),document.getElementById("qSelectBuyerBtn").onclick=()=>Rt(t,B=>{o.customer_id=B.id,o.place_of_supply=B.state||o.place_of_supply,d()});const E=document.getElementById("qClearBuyerBtn");E&&(E.onclick=()=>{o.customer_id="",d()}),document.getElementById("qAddItemBtn").onclick=()=>ee(t,o.items,B=>{o.items=B,d()}),e.querySelectorAll(".q-rem-item").forEach(B=>{B.onclick=()=>{o.items.splice(Number(B.dataset.idx),1),d()}}),e.querySelectorAll(".q-edit-item").forEach(B=>{B.onclick=()=>{const $=Number(B.dataset.idx),P=o.items[$];D({title:`Edit ${P.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${P.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${P.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${P.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${Mt.map(k=>`<option value="${k}" ${Number(P.gst_rate)===k?"selected":""}>${k}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=k=>{k.preventDefault(),P.quantity=Number(document.getElementById("qiQty").value||1),P.rate=Number(document.getElementById("qiRate").value||0),P.discount_rate=Number(document.getElementById("qiDisc").value||0),P.gst_rate=Number(document.getElementById("qiGst").value||0),T(),d()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{r=!r,d()},r&&(document.getElementById("qAddFieldBtn").onclick=()=>D({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=B=>{B.preventDefault(),o.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),T(),d()}}}),e.querySelectorAll(".q-del-af").forEach(B=>{B.onclick=()=>{o.additional_fields.splice(Number(B.dataset.idx),1),d()}}),document.getElementById("qEditNotesBtn").onclick=()=>D({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${l(o.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=B=>{B.preventDefault(),o.notes=document.getElementById("qNoteText").value.trim(),T(),d()}}}),document.getElementById("qBankBtn").onclick=()=>D({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${l(m.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${l(m.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${l(m.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${l(m.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async B=>{B.preventDefault(),await S("/api/business",{method:"PUT",body:JSON.stringify({...m,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),o.show_bank_details=!0,await t.reloadBoot(),T(),I("Bank details saved"),d()}}}),document.getElementById("qTermsInp").oninput=B=>{o.terms_conditions=B.target.value},document.getElementById("qSignBtn").onclick=()=>D({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${o.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=B=>{o.include_signature=B.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const B=await Dt();if(!B)return;const $=await S("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:B.dataBase64,folder:"signatures",filename:B.filename})});await S("/api/business",{method:"PUT",body:JSON.stringify({...m,signature_url:$.url})}),await t.reloadBoot(),I("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{T(),d()}}}),document.getElementById("qContactBtn").onclick=()=>D({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${l(o.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${l(o.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=B=>{B.preventDefault(),o.contact_person=document.getElementById("qCpName").value.trim(),o.contact_phone=document.getElementById("qCpPhone").value.trim(),T(),d()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!o.customer_id)return I("Select a Buyer first");if(!o.items.length)return I("Add at least one item");c=!0;const B=document.getElementById("saveQuotationBtn");B&&(B.disabled=!0,B.textContent="Saving...");try{const $=[o.notes,o.contact_person?`Contact: ${o.contact_person}${o.contact_phone?` (${o.contact_phone})`:""}`:"",...o.additional_fields.map(w=>`${w.label}: ${w.value}`)].filter(Boolean).join(" | ");let P=o.number.trim();P&&o.prefix&&!P.startsWith(o.prefix)&&(P=`${o.prefix}${P}`);const k={customer_id:Number(o.customer_id),number:P||void 0,quotation_date:o.quotation_date,valid_until:o.valid_until||$t(o.quotation_date,15),place_of_supply:o.place_of_supply,status:o.status||"Pending",notes:$,terms_conditions:o.terms_conditions,items:o.items.map(w=>({product_id:Number(w.product_id),quantity:Number(w.quantity||1),unit:w.unit||"PCS",rate:Number(w.rate||0),discount_rate:Number(w.discount_rate||0),gst_rate:Number(w.gst_rate??18)}))};let _=i;i?(await S(`/api/quotations/${i}`,{method:"PUT",body:JSON.stringify(k)}),I("Quotation updated")):(_=(await S("/api/quotations",{method:"POST",body:JSON.stringify(k)})).id,I("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await Sa(_,t,{onDone:()=>t.navigate("quotations")})}catch($){I($.message||"Could not save quotation")}finally{c=!1,B&&(B.disabled=!1,B.textContent=i?"Update Quotation":"Save Quotation")}}}d()}function Ra(e,t,n){var c;const a=((c=e.boot)==null?void 0:c.business)||{};let i=localStorage.getItem("nb_quotation_template")||"Classic";const s=document.createElement("div");s.className="ref-overlay-page";function r(){const p=it(t,a,"Quotation",i);s.innerHTML=`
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
          ${["Classic","Modern","Minimal"].map(u=>`
            <button type="button" class="qs-tpl-card" data-tpl="${u}" style="text-align:center;background:#fff;border:2px solid ${i===u?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${i===u?"#31398c":"#334155"}">${u}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const o=s.querySelector("#qsPreviewScaler"),b=s.querySelector("#qsPreviewFrame");if(b&&o){const u=o.clientWidth||window.innerWidth-40,d=Math.min(.48,u/794);b.style.transform=`scale(${d})`,o.style.height=`${Math.round(920*d)}px`,b.srcdoc=p}s.querySelector("#qsBackBtn").onclick=()=>{s.remove(),n&&n()},s.querySelector("#qsHelpBtn").onclick=()=>{s.remove(),e.navigate("help-center")},s.querySelector("#qsGetItBtn").onclick=()=>Bt(e,()=>r()),s.querySelector("#qsCustomiseBtn").onclick=()=>Bt(e,()=>r()),s.querySelectorAll(".qs-tpl-card").forEach(u=>{u.onclick=()=>{i=u.dataset.tpl,localStorage.setItem("nb_quotation_template",i),I(`${i} Quotation template selected`),r()}})}document.body.appendChild(s),r()}function sn(e={}){let t=[];try{t=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{t=[]}return!t.length&&(e.bank_name||e.bank_details||e.upi_id)&&t.push({id:"default_biz",bank_name:e.bank_name||"Primary Business Account",account_holder:e.name||"",account_no:e.bank_account||"",ifsc:e.ifsc||"",upi_id:e.upi_id||"",branch:""}),t}function Ma(e,t){const n=sn(t).filter(a=>a.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...e}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function ja(e,t){var i;const n=((i=e.boot)==null?void 0:i.business)||{},a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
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
    </div>`,document.body.appendChild(a),a.querySelector("#abBackBtn").onclick=()=>a.remove(),a.querySelector("#abSaveBtn").onclick=async()=>{const s=a.querySelector("#abBankName").value.trim();if(!s)return I("Bank name is required");const r={ifsc:a.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:s,account_holder:a.querySelector("#abHolder").value.trim(),account_no:a.querySelector("#abAccNo").value.trim(),upi_id:a.querySelector("#abUpi").value.trim(),branch:a.querySelector("#abBranch").value.trim()};Ma(r,n);try{const c=`Bank: ${r.bank_name}${r.account_no?` | A/C: ${r.account_no}`:""}${r.ifsc?` | IFSC: ${r.ifsc}`:""}`;await S("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:c,upi_id:r.upi_id||n.upi_id||""})}),await e.reloadBoot()}catch{}a.remove(),I("Bank account saved"),t&&t(r)}}async function Le(e,t,n={}){var f;const a=n.partyType||"customer",i=a==="supplier",s=((f=t.boot)==null?void 0:f.business)||{};let r=[],c=[];try{const[y,m]=await Promise.all([S(`/api/payments?party_type=${a}`),S(i?"/api/purchases":"/api/invoices")]);r=y||[],c=m||[]}catch{}const o={prefix:"",number:String((r.length||0)+1),payment_date:V(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let b=!1;function u(y){return y?c.filter(m=>String(i?m.supplier_id:m.customer_id)===String(y)&&m.status!=="Cancelled").reduce((m,v)=>m+Math.max(0,Number(v.grand_total||0)-Number(v.paid_amount||0)),0):0}function d(){var A,z,L;const y=((A=t.boot)==null?void 0:A.business)||s,v=(i?((z=t.boot)==null?void 0:z.suppliers)||[]:((L=t.boot)==null?void 0:L.customers)||[]).find(x=>String(x.id)===String(o.customer_id)),g=u(o.customer_id),E=Math.max(0,Number(o.amount||0)),N=Math.max(0,E-g),B=g-E,$=sn(y),P=`${o.prefix||""}${o.number||"1"}`,k=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];e.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${l(P)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${j(o.payment_date)}</span>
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
                Party Balance: <strong style="color:#15803d">↙ ${C(g)}</strong>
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
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${l(o.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${k.map(([x,F])=>{const R=o.mode===x;return`
                <button type="button" class="rec-mode-pill" data-mode="${x}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${R?"#31398c":"#cbd5e1"};background:${R?"#eef2ff":"#fff"};color:#111827;font-weight:${R?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${F}</span><span>${x}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${$.map(x=>{const F=`${x.bank_name}${x.account_no?` (${x.account_no.slice(-4)})`:""}`;return`<option value="${l(F)}" ${o.account===F?"selected":""}>${l(F)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${E>0?`
            ${N>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${C(N)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${C(E)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${o.notes?`📝 ${l(o.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${v||E>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${B<0?"#dc2626":"#15803d"}">${B<0?"↗":"↙"} ${C(Math.abs(B))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${i?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>t.back(),document.getElementById("recPickBuyerBtn").onclick=()=>Rt(t,x=>{o.customer_id=x.id,d()},{mode:i?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>D({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">${i?"Payment Number":"Receipt Number"}</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${o.prefix?"":"selected"}>${i?"Ex: PM":"Ex: REC"}</option>
              <option value="${i?"PM-":"REC-"}" ${o.prefix===(i?"PM-":"REC-")?"selected":""}>${i?"PM-":"REC-"}</option>
              <option value="${i?"PV-":"PR-"}" ${o.prefix===(i?"PV-":"PR-")?"selected":""}>${i?"PV-":"PR-"}</option>
            </select>
            <input class="input" id="rmNum" value="${l(o.number)}" required>
          </div>
          <div class="field">
            <label>${i?"Payment Date":"Receipt Date"}</label>
            <input class="input" type="date" id="rmDate" value="${l(o.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=x=>{x.preventDefault(),o.prefix=document.getElementById("rmPrefix").value,o.number=document.getElementById("rmNum").value.trim()||o.number,o.payment_date=document.getElementById("rmDate").value||o.payment_date,T(),d()}}}),document.getElementById("recAmountInp").oninput=x=>{o.amount=x.target.value},document.getElementById("recAmountInp").onblur=()=>d(),e.querySelectorAll(".rec-mode-pill").forEach(x=>{x.onclick=()=>{o.mode=x.dataset.mode,d()}}),document.getElementById("recAccountSel").onchange=x=>{if(x.target.value==="__ADD_NEW__"){x.target.value=o.account,ja(t,F=>{o.account=`${F.bank_name}${F.account_no?` (${F.account_no.slice(-4)})`:""}`,d()});return}o.account=x.target.value},document.getElementById("recAddNotesBtn").onclick=()=>D({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${l(o.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=x=>{x.preventDefault(),o.notes=document.getElementById("recNoteInp").value.trim(),T(),d()}}});const _=async()=>{var F;if(b)return;if(!o.customer_id)return I(i?"Select a Seller first":"Select a Buyer first");const x=Number(((F=document.getElementById("recAmountInp"))==null?void 0:F.value)||o.amount||0);if(!(x>0))return I("Enter Amount");b=!0;try{const R=c.find(Y=>String(i?Y.supplier_id:Y.customer_id)===String(o.customer_id)&&Number(Y.grand_total||0)-Number(Y.paid_amount||0)>0),H={party_type:a,party_id:Number(o.customer_id),amount:x,payment_date:o.payment_date,mode:o.mode,reference:`${o.prefix||""}${o.number||"1"}`,notes:[o.notes,o.account?`Account: ${o.account}`:""].filter(Boolean).join(" | "),document_id:R?Number(R.id):void 0};await S("/api/payments",{method:"POST",body:JSON.stringify(H)}),await t.reloadBoot(),I(i?"Payment Made saved":"Payment Receipt saved"),t.navigate(i?"payments-made":"payment-receipts")}catch(R){I(R.message||"Could not save receipt")}finally{b=!1}},w=document.getElementById("recTopSaveBtn");w&&(w.onclick=_);const h=document.getElementById("recSaveBtn");h&&(h.onclick=_)}d()}const Ua=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function Ha(e){var a;(a=document.getElementById("purCreatePickerBd"))==null||a.remove();const t=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),n=document.createElement("div");n.id="purCreatePickerBd",n.className="sheet-backdrop center",n.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),n.onclick=i=>{i.target===n&&n.remove()},n.querySelector("#purPickNewBtn").onclick=()=>{n.remove(),e.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},n.querySelector("#purPickScanBtn").onclick=async()=>{const i=await Dt();if(i)try{const s=await S("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:i.dataBase64,folder:"purchases",filename:i.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,t-1))),n.remove(),I("Purchase bill attached — review & save"),e.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:s.url})}catch(s){I(s.message)}}}function Ga(e,t){let n="sort",a={...e};const i=document.createElement("div");i.className="ref-overlay-page";function s(){const r=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let c="";n==="sort"?c=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,o])=>`
        <button type="button" class="sf-opt-btn ${a.sortBy===p?"active":""}" data-sfval="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.sortBy===p?"#f5c518":"transparent"};background:${a.sortBy===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${a.sortBy===p?"600":"400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.sortBy===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.sortBy===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${o}</span>
        </button>`).join(""):n==="date"?c=Ua.map(p=>`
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
          ${r.map(([p,o])=>`
            <button type="button" class="sf-cat-btn" data-cat="${p}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;font-weight:${n===p?"700":"400"};background:${n===p?"#fefce8":"#fff"};color:${n===p?"#111827":"#4b5563"}">${o}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${c}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="sfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="sfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,i.querySelector("#sfCloseBtn").onclick=()=>i.remove(),i.querySelectorAll(".sf-cat-btn").forEach(p=>{p.onclick=()=>{n=p.dataset.cat,s()}}),i.querySelectorAll(".sf-opt-btn").forEach(p=>{p.onclick=()=>{const o=p.dataset.sfval;n==="sort"?a.sortBy=o:n==="date"?a.dateRange=o:n==="pay"?a.st=o:a.docTab=o,s()}}),i.querySelector("#sfClearBtn").onclick=()=>{a={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},i.remove(),t(a)},i.querySelector("#sfApplyBtn").onclick=()=>{i.remove(),t(a)}}document.body.appendChild(i),s()}async function Wa(e,t){let n="",a="All",i="all",s="latest",r="Created";async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const o=await S("/api/purchases");p(o)}function p(o){let b=o.filter(y=>!(a!=="All"&&String(y.status)!==a||!St(y.purchase_date,i)||n&&!String((y.number||"")+(y.supplier_name||"")+(y.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase())));b=[...b].sort((y,m)=>s==="oldest"?Number(y.id)-Number(m.id):s==="high"?Number(m.grand_total||0)-Number(y.grand_total||0):s==="low"?Number(y.grand_total||0)-Number(m.grand_total||0):Number(m.id)-Number(y.id));const u=!o.length&&!n&&a==="All"&&i==="all";e.innerHTML=`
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

        ${u?`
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
                <div class="text-xs muted" style="margin-top:3px">${l(y.number)}${y.supplier_invoice_number?` · Ref ${l(y.supplier_invoice_number)}`:""} · ${j(y.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${C(y.grand_total)}</div>
                <span class="${bt(y.status)}" style="margin-top:4px;display:inline-block">${l(y.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${C(y.paid_amount||0)}</span>
              <span>Due: ${C(Math.max(0,Number(y.grand_total)-Number(y.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=y=>{n=y.target.value,p(o)},document.getElementById("purFilterBtn").onclick=()=>{Ga({sortBy:s,dateRange:i,st:a,docTab:r},y=>{s=y.sortBy,i=y.dateRange,a=y.st,r=y.docTab,p(o)})};const d=()=>Ha(t);document.getElementById("purAddBtn").onclick=d;const f=document.getElementById("purEmptyCreateBtn");f&&(f.onclick=d),document.querySelectorAll(".pur-row-card").forEach(y=>{y.onclick=()=>{const m=b.find(v=>String(v.id)===y.dataset.id);m&&Va(m,c,t)}})}c()}function Va(e,t,n){const a=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));D({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${l(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${j(e.purchase_date)} · Vendor Ref: ${l(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${C(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${C(a)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${a<=0?"disabled":""}>${a<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{T(),gt("supplier",{party_id:e.supplier_id,document_id:e.id,amount:a||e.grand_total},t,n)},document.getElementById("purDetPrint").onclick=()=>{var s;const i={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};pt(it(i,(s=n.boot)==null?void 0:s.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await kt({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await S(`/api/purchases/${e.id}`,{method:"DELETE"}),T(),I("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function Qa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const a=await S("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.supplier_name)}</div><div class="text-xs muted">${l(i.number)} · ${j(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${C(i.grand_total)}</div><span class="${bt(i.status)}">${l(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${i.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>Ja(n,t),e.querySelectorAll(".po-conv").forEach(i=>{i.onclick=async()=>{await S(`/api/purchase-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),I("Converted to Purchase & stock increased"),await t.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(i=>{i.onclick=async()=>{await S(`/api/purchase-orders/${i.dataset.id}`,{method:"DELETE"}),I("Moved to trash"),n()}})}n()}function Ja(e,t){var r,c,p;const n=((r=t.boot)==null?void 0:r.suppliers)||[],a=((c=t.boot)==null?void 0:c.products)||[],i={supplier_id:((p=n[0])==null?void 0:p.id)||"",order_date:V(),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].purchase_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function s(){D({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(i.supplier_id)?"selected":""}>${l(o.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${i.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((o,b)=>`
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
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=o=>{i.supplier_id=o.target.value},document.getElementById("poDateInp").onchange=o=>{i.order_date=o.target.value},document.getElementById("poAddItemBtn").onclick=()=>Yt({title:"Add PO Product",items:a,labelFn:o=>o.name,subFn:o=>`Buy: ${C(o.purchase_price||0)}`,onSelect:o=>{i.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.purchase_price||0),gst_rate:Number(o.gst_rate??18)}),s()}}),document.querySelectorAll(".po-rem").forEach(o=>{o.onclick=()=>{i.items.length>1&&(i.items.splice(Number(o.dataset.idx),1),s())}}),document.querySelectorAll(".po-qty").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".po-rate").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("poForm").onsubmit=async o=>{o.preventDefault(),await S("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(i.supplier_id),order_date:i.order_date,items:i.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),T(),I("Purchase Order saved"),e()}}})}s()}async function Ya(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${X(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const a=await S("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.supplier_name||"-")}</div><div class="text-xs muted">${l(i.voucher_number)} · ${j(i.refund_date)} · ${l(i.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${C(i.amount)}</div><span class="${bt(i.status)}">${l(i.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(i.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${i.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(i=>{i.onclick=async()=>{await S(`/api/vendor-refund-vouchers/${i.dataset.id}`,{method:"DELETE"}),I("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var s;const i=((s=t.boot)==null?void 0:s.suppliers)||[];D({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${i.map(r=>`<option value="${r.id}">${l(r.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${V()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async r=>{r.preventDefault();const c=Object.fromEntries(new FormData(r.target).entries()),p=i.find(o=>String(o.id)===String(c.supplier_id));await S("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(p==null?void 0:p.name)||""})}),T(),I("Vendor refund saved"),n()}}})}}n()}async function Za(e,t){let n="All",a=[];async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[r,c]=await Promise.all([S("/api/expenses"),S("/api/expense-categories").catch(()=>[])]);a=(c||[]).map(p=>p.name),a.length||(a=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),s(r)}function s(r){const c=r.filter(o=>n==="All"||o.category===n),p=c.reduce((o,b)=>o+Number(b.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${C(p)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...a].map(o=>`<button type="button" class="filter-chip ${n===o?"active":""}" data-ecat="${l(o)}">${l(o)}</button>`).join("")}
        </div>
        ${c.length?c.map(o=>`
          <div class="doc-card exp-row-card" data-id="${o.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(o.name||o.category)}</div><div class="text-xs muted">${l(o.category)} · ${j(o.expense_date)} ${o.vendor?`· ${l(o.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${C(o.amount)}</div><span class="${bt(o.status||"Paid")}">${l(o.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(o.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${o.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Oe(null,a,i),document.querySelectorAll("[data-ecat]").forEach(o=>{o.onclick=()=>{n=o.dataset.ecat,s(r)}}),e.querySelectorAll(".exp-row-card").forEach(o=>{o.onclick=b=>{if(b.target.closest(".exp-del-btn"))return;const u=c.find(d=>String(d.id)===o.dataset.id);u&&Oe(u,a,i)}}),e.querySelectorAll(".exp-del-btn").forEach(o=>{o.onclick=async()=>{await S(`/api/expenses/${o.dataset.id}`,{method:"DELETE"}),I("Moved to Restore Deleted Docs"),i()}})}i()}function Oe(e,t,n){const a=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];D({title:e?"Edit Business Expense":"Add Business Expense",html:`
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${l((e==null?void 0:e.name)||"")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${a.map(i=>`<option ${(e==null?void 0:e.category)===i?"selected":""}>${l(i)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${e?Number(e.amount||0):""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${l((e==null?void 0:e.expense_date)||V())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI","Bank Transfer","Cash","Card"].map(i=>`<option ${(e==null?void 0:e.payment_mode)===i?"selected":""}>${i}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${l((e==null?void 0:e.vendor)||"")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${e?"Update Expense":"Save Expense"}</button>
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async i=>{i.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(i.target).entries()));e?await S(`/api/expenses/${e.id}`,{method:"PUT",body:s}):await S("/api/expenses",{method:"POST",body:s}),T(),I(e?"Expense updated":"Expense saved & synced"),n()}}})}const Re={stock_tax:"exclusive",stock_calc:"purchase",price_mode:"last",track_from:"invoice",wholesale_price:!0,scan_barcode:!1,secondary_units:!1,item_description:!0,mrp:!0,cess:!0,show_category:!0,module_type:"latest"};function ln(){try{return{...Re,...JSON.parse(localStorage.getItem("nb_inventory_settings")||"{}")}}catch{return{...Re}}}function Ka(e){let t=ln();const n=document.createElement("div");n.className="ref-overlay-page";function a(r,c,p,o=""){const b=t[r]===c;return`
      <label style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;cursor:pointer">
        <input type="radio" name="is_${r}" value="${c}" ${b?"checked":""} style="width:18px;height:18px;margin-top:2px;accent-color:#111827;flex-shrink:0">
        <div>
          <div style="font-size:14.5px;color:#334155;font-weight:500">${p}</div>
          ${o?`<div style="font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.4">${o}</div>`:""}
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
    </div>`,document.body.appendChild(n),n.querySelector("#invSetBackBtn").onclick=()=>n.remove();const s=()=>{["stock_tax","stock_calc","price_mode","track_from","module_type"].forEach(r=>{const c=n.querySelector(`input[name="is_${r}"]:checked`);c&&(t[r]=c.value)}),n.querySelectorAll(".inv-set-chk").forEach(r=>{t[r.dataset.key]=r.checked}),localStorage.setItem("nb_inventory_settings",JSON.stringify(t)),I("Inventory Settings saved"),n.remove(),e&&e()};n.querySelector("#invSetTopSaveBtn").onclick=s,n.querySelector("#invSetFootSaveBtn").onclick=s}function Me(e,t,n){let a="basic",i=t!=null&&t.hsn_sac&&String(t.hsn_sac).startsWith("99")?"Service":"Product";const s={name:(t==null?void 0:t.name)||"",description:(t==null?void 0:t.description)||"",hsn_sac:(t==null?void 0:t.hsn_sac)||"",sale_price:(t==null?void 0:t.sale_price)??"",primary_unit:(t==null?void 0:t.primary_unit)||"PCS",discount_rate:(t==null?void 0:t.discount_rate)??0,discount_type:"Percent",tax_inclusive:!1,gst_rate:(t==null?void 0:t.gst_rate)??18,cess_rate:(t==null?void 0:t.cess_rate)??0,purchase_price:(t==null?void 0:t.purchase_price)??0,purchase_tax_mode:"Exclusive GST",wholesale_price:(t==null?void 0:t.wholesale_price)??0,min_wholesale_qty:(t==null?void 0:t.min_wholesale_qty)??0,maintain_stock:Number((t==null?void 0:t.current_stock)||0)>0,opening_stock:(t==null?void 0:t.current_stock)??0,category:(t==null?void 0:t.category)||"",secondary_unit:!1,image_url:(t==null?void 0:t.image_url)||""},r=document.createElement("div");r.className="ref-overlay-page";function c(){const o=Number(s.sale_price||0),b=Number(s.discount_rate||0),u=s.discount_type==="Percent"?o*b/100:b,d=Math.max(0,o-u),f=Number(s.gst_rate||0),y=Number(s.cess_rate||0),m=s.tax_inclusive&&f>0?d/(1+f/100):d,v=m*(1+(f+y)/100);return{sp:o,taxable:m,total:v}}function p(){const o=c();if(r.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ipBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${t?"Edit Product":"Add Product"}</h2>
        </div>
        <button type="button" id="ipTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827">Save</button>
      </div>

      <div style="padding-top:56px;padding-bottom:76px;flex:1;overflow:auto;background:#fff">
        <div style="display:flex;align-items:center;justify-content:center;gap:32px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
          ${["Product","Service"].map(u=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;cursor:pointer">
              <input type="radio" name="ipKind" value="${u}" ${i===u?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${u}</span>
            </label>`).join("")}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
          <button type="button" class="ip-tab-btn" data-tab="basic" style="padding:12px;font-size:14px;font-weight:${a==="basic"?"700":"500"};background:${a==="basic"?"#fef9e7":"#f8fafc"};border-bottom:${a==="basic"?"2.5px solid #eab308":"none"};color:${a==="basic"?"#111827":"#64748b"}">Basic Details</button>
          <button type="button" class="ip-tab-btn" data-tab="optional" style="padding:12px;font-size:14px;font-weight:${a==="optional"?"700":"500"};background:${a==="optional"?"#fef9e7":"#f8fafc"};border-bottom:${a==="optional"?"2.5px solid #eab308":"none"};color:${a==="optional"?"#111827":"#64748b"}">Optional Details</button>
        </div>

        ${a==="basic"?`
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Name</div>
            <input id="ipName" value="${l(s.name)}" placeholder="Enter product / service name" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Description</div>
            <input id="ipDesc" value="${l(s.description)}" placeholder="Optional description" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
            <div style="flex:1">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">${i==="Service"?"SAC":"HSN"}</div>
              <input id="ipHsn" value="${l(s.hsn_sac)}" placeholder="${i==="Service"?"SAC code":"HSN code"}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <span style="font-size:18px;color:#94a3b8">🔍</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Sale Price</div>
              <input id="ipSale" type="number" step="0.01" value="${l(s.sale_price)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Unit</div>
              <select id="ipUnit" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0;background:transparent">
                ${ae.map(u=>`<option ${u===s.primary_unit?"selected":""}>${u}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total</span><span>${C(o.sp)}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Discount</div>
              <input id="ipDisc" type="number" step="0.01" value="${l(s.discount_rate)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipDiscType" style="width:100%;border:0;outline:none;font-size:15px;padding:14px 0 4px;background:transparent">
                <option value="Percent" ${s.discount_type==="Percent"?"selected":""}>Percent</option>
                <option value="Amount" ${s.discount_type==="Amount"?"selected":""}>Amount</option>
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:center;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Taxable amount</span><span>${C(o.taxable)}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
            <span style="font-size:14px;color:${s.tax_inclusive?"#31398c":"#64748b"};font-weight:${s.tax_inclusive?"700":"400"}">Tax Inclusive</span>
            <label class="switch"><input type="checkbox" id="ipTaxInc" ${s.tax_inclusive?"":"checked"}><span class="slider"></span></label>
            <span style="font-size:14px;color:${s.tax_inclusive?"#64748b":"#31398c"};font-weight:${s.tax_inclusive?"400":"700"}">Tax Exclusive</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;padding:12px 16px;align-items:center">
            <div style="font-size:14.5px;font-weight:600;color:#111827">GST (%)</div>
            <select id="ipGst" style="width:100%;border:0;outline:none;font-size:14.5px;background:transparent">
              ${Mt.map(u=>`<option value="${u}" ${Number(s.gst_rate)===u?"selected":""}>${u===0?"Not Applicable / 0%":`${u}%`}</option>`).join("")}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569">CESS (%)</div>
              <input id="ipCess" type="number" step="0.01" value="${l(s.cess_rate)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:16px;font-size:14px;color:#334155">Percent Wise</div>
          </div>
          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total Amount</span><span>${C(o.total)}</span>
          </div>
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Purchase Price</div>
              <input id="ipPurch" type="number" step="0.01" value="${l(s.purchase_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipPurchMode" style="width:100%;border:0;outline:none;font-size:14.5px;padding:14px 0 4px;background:transparent">
                <option ${s.purchase_tax_mode==="Exclusive GST"?"selected":""}>Exclusive GST</option>
                <option ${s.purchase_tax_mode==="Inclusive GST"?"selected":""}>Inclusive GST</option>
              </select>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Wholesale Price</div>
              <input id="ipWhole" type="number" step="0.01" value="${l(s.wholesale_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Min. Wholesale Qty.</div>
              <input id="ipMinWhole" type="number" step="0.01" value="${l(s.min_wholesale_qty)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Maintain Stock</strong>
            <label class="switch"><input type="checkbox" id="ipMaintStk" ${s.maintain_stock?"checked":""}><span class="slider"></span></label>
          </div>
          ${s.maintain_stock?`
            <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Opening / Current Stock</div>
              <input id="ipOpenStk" type="number" step="0.01" value="${l(s.opening_stock)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          `:""}
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Category</div>
            <input id="ipCat" value="${l(s.category)}" placeholder="e.g. Electronics, General" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Use Secondary Unit?</strong>
            <label class="switch"><input type="checkbox" id="ipSecUnit" ${s.secondary_unit?"checked":""}><span class="slider"></span></label>
          </div>
          <div style="padding:16px">
            <div style="font-size:15px;color:#475569;margin-bottom:12px">Product Photo</div>
            <button type="button" id="ipPhotoBtn" style="width:96px;height:96px;border-radius:14px;border:1px solid #cbd5e1;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;color:#475569;overflow:hidden">
              ${s.image_url?`<img src="${l(s.image_url)}" alt="Product" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:22px">🖼</span><span>Add Photo</span>'}
            </button>
          </div>
        `}
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ipFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
      </div>`,r.querySelector("#ipBackBtn").onclick=()=>r.remove(),r.querySelectorAll('input[name="ipKind"]').forEach(u=>{u.onchange=()=>{u.checked&&(i=u.value,p())}}),r.querySelectorAll(".ip-tab-btn").forEach(u=>{u.onclick=()=>{a=u.dataset.tab,p()}}),a==="basic")r.querySelector("#ipName").oninput=u=>{s.name=u.target.value},r.querySelector("#ipDesc").oninput=u=>{s.description=u.target.value},r.querySelector("#ipHsn").oninput=u=>{s.hsn_sac=u.target.value},r.querySelector("#ipSale").oninput=u=>{s.sale_price=u.target.value},r.querySelector("#ipSale").onblur=()=>p(),r.querySelector("#ipUnit").onchange=u=>{s.primary_unit=u.target.value},r.querySelector("#ipDisc").oninput=u=>{s.discount_rate=u.target.value},r.querySelector("#ipDisc").onblur=()=>p(),r.querySelector("#ipDiscType").onchange=u=>{s.discount_type=u.target.value,p()},r.querySelector("#ipTaxInc").onchange=u=>{s.tax_inclusive=!u.target.checked,p()},r.querySelector("#ipGst").onchange=u=>{s.gst_rate=u.target.value,p()},r.querySelector("#ipCess").oninput=u=>{s.cess_rate=u.target.value},r.querySelector("#ipCess").onblur=()=>p();else{r.querySelector("#ipPurch").oninput=d=>{s.purchase_price=d.target.value},r.querySelector("#ipPurchMode").onchange=d=>{s.purchase_tax_mode=d.target.value},r.querySelector("#ipWhole").oninput=d=>{s.wholesale_price=d.target.value},r.querySelector("#ipMinWhole").oninput=d=>{s.min_wholesale_qty=d.target.value},r.querySelector("#ipMaintStk").onchange=d=>{s.maintain_stock=d.target.checked,p()};const u=r.querySelector("#ipOpenStk");u&&(u.oninput=d=>{s.opening_stock=d.target.value}),r.querySelector("#ipCat").oninput=d=>{s.category=d.target.value},r.querySelector("#ipSecUnit").onchange=d=>{s.secondary_unit=d.target.checked},r.querySelector("#ipPhotoBtn").onclick=async()=>{const d=await Dt();if(!d)return;const f=await S("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:d.dataBase64,folder:"products",filename:d.filename})});s.image_url=f.url,I("Product photo uploaded"),p()}}const b=async()=>{if(!String(s.name||"").trim())return I("Enter Item Name");const u={name:s.name.trim(),description:s.description,hsn_sac:s.hsn_sac,sale_price:Number(s.sale_price||0),purchase_price:Number(s.purchase_price||0),primary_unit:s.primary_unit||"PCS",gst_rate:Number(s.gst_rate||0),opening_stock:s.maintain_stock?Number(s.opening_stock||0):0,category:s.category||""};t?(await S(`/api/products/${t.id}`,{method:"PUT",body:JSON.stringify(u)}),I("Product updated")):(await S("/api/products",{method:"POST",body:JSON.stringify(u)}),I("Product added")),await e.reloadBoot(),r.remove(),n&&n()};r.querySelector("#ipTopSaveBtn").onclick=b,r.querySelector("#ipFootSaveBtn").onclick=b}document.body.appendChild(r),p()}async function Xa(e,t){let n="",a="all",i="az",s="all";async function r(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const u=await S("/api/products").catch(()=>{var d;return((d=t.boot)==null?void 0:d.products)||[]});b(Array.isArray(u)?u:[])}function c(u){let d=i,f=s;D({title:"",html:`
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <strong style="font-size:18px;color:#1e293b">Sort &amp; Filters</strong>
          <button type="button" id="isfClearBtn" style="font-size:14px;color:#dc2626;font-weight:500">Clear all</button>
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:8px">Sort Items by</div>
        <div style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
          ${[["az","Item name - A to Z"],["za","Item name - Z to A"],["qty_asc","Quantity - Low to High"],["qty_desc","Quantity - High to Low"]].map(([y,m])=>`
            <label style="display:flex;align-items:center;gap:12px;font-size:15px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfSort" value="${y}" ${d===y?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${m}</span>
            </label>`).join("")}
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:10px">Filter Items by</div>
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:18px">
          ${[["all","All"],["in","In Stock"],["out","Out of Stock"]].map(([y,m])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfStock" value="${y}" ${f===y?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${m}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="isfApplyBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>`,onOpen:()=>{document.querySelectorAll('input[name="isfSort"]').forEach(y=>{y.onchange=()=>{y.checked&&(d=y.value)}}),document.querySelectorAll('input[name="isfStock"]').forEach(y=>{y.onchange=()=>{y.checked&&(f=y.value)}}),document.getElementById("isfClearBtn").onclick=()=>{i="az",s="all",T(),b(u)},document.getElementById("isfApplyBtn").onclick=()=>{i=d,s=f,T(),b(u)}}})}function p(u,d){const f=Math.max(0,Number(u.current_stock||0)),y=d.stock_calc==="sale"?Number(u.sale_price||0):Number(u.purchase_price||0),m=d.stock_tax==="inclusive"?1+Number(u.gst_rate||0)/100:1;return f*y*m}function o(u,d){const f=Number(u.current_stock||0),y=p(u,d);return`
      <div style="padding:14px 4px;border-bottom:1px solid #e2e8f0">
        <div class="flex-between" style="margin-bottom:10px">
          <div style="font-size:16px;font-weight:500;color:#1e293b">${l(u.name)}</div>
          <button type="button" class="invt-more-btn" data-id="${u.id}" style="background:#f1f5f9;border-radius:8px;padding:4px 10px;font-size:16px;color:#334155">•••</button>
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
            <div style="font-size:15px;color:#111827;margin-top:2px">${Number(u.purchase_price||0).toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Sales Price</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${Number(u.sale_price||0).toFixed(1)}</div>
          </div>
        </div>
      </div>`}function b(u){const d=ln();let f=u.filter(m=>{const v=Number(m.current_stock||0);return!(s==="in"&&v<=0||s==="out"&&v>0||n&&!String((m.name||"")+(m.sku||"")+(m.hsn_sac||"")+(m.category||"")).toLowerCase().includes(n.toLowerCase()))});f=[...f].sort((m,v)=>i==="za"?String(v.name||"").localeCompare(String(m.name||"")):i==="qty_asc"?Number(m.current_stock||0)-Number(v.current_stock||0):i==="qty_desc"?Number(v.current_stock||0)-Number(m.current_stock||0):String(m.name||"").localeCompare(String(v.name||"")));let y="";if(!f.length)y='<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>';else if(a==="category"){const m={};f.forEach(v=>{const g=(v.category||"").trim()||"Uncategorized";m[g]||(m[g]=[]),m[g].push(v)}),y=Object.entries(m).map(([v,g])=>`
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${l(v)}</span><span>${g.length}</span>
          </div>
          ${g.map(E=>o(E,d)).join("")}
        </div>`).join("")}else y=f.map(m=>o(m,d)).join("");e.innerHTML=`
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
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),document.getElementById("invtGearBtn").onclick=()=>Ka(()=>b(u)),document.getElementById("invtFilterBtn").onclick=()=>c(u),document.getElementById("invtSearch").oninput=m=>{n=m.target.value,b(u)},e.querySelectorAll(".invt-seg-btn").forEach(m=>{m.onclick=()=>{a=m.dataset.vtab,b(u)}}),document.getElementById("invtFabBtn").onclick=()=>Me(t,null,r),e.querySelectorAll(".invt-more-btn").forEach(m=>{m.onclick=()=>{const v=u.find(g=>String(g.id)===m.dataset.id);v&&D({title:v.name,html:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,onOpen:()=>{document.getElementById("pmEditBtn").onclick=()=>{T(),Me(t,v,r)},document.getElementById("pmAdjBtn").onclick=()=>{T(),D({title:`Adjust Stock — ${v.name}`,html:`<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async g=>{g.preventDefault();const E=Object.fromEntries(new FormData(g.target).entries());await S("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(v.id),quantity_change:Number(E.qty),notes:E.reason})}),T(),I("Stock updated"),await t.reloadBoot(),r()}}})},document.getElementById("pmDelBtn").onclick=async()=>{await kt({title:"Delete Product",message:`Delete ${v.name}?`,confirmLabel:"Delete",danger:!0})&&(await S(`/api/products/${v.id}`,{method:"DELETE"}),T(),I("Product deleted"),await t.reloadBoot(),r())}}})}})}r()}function Gt(e){let t=[];try{t=JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{t=[]}if(!Array.isArray(t)||!t.length){t=[{id:"cash_default",name:"Cash",type:"CASH",group:"cash_bank",balance:0}];try{JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]").forEach((a,i)=>{t.push({id:`bank_${i}_${a.account_no||i}`,name:a.bank_name||"Bank Account",type:a.account_no?`A/C ••••${String(a.account_no).slice(-4)}`:"BANK",group:"cash_bank",balance:0})})}catch{}e!=null&&e.bank_details&&t.length===1&&t.push({id:"bank_biz",name:String(e.bank_details).split(`
`)[0].slice(0,28)||"Bank Account",type:"BANK",group:"cash_bank",balance:0}),localStorage.setItem("nb_ledger_accounts",JSON.stringify(t))}return t}function je(e){localStorage.setItem("nb_ledger_accounts",JSON.stringify(e))}async function ti(e,t){let n="parties",a="debtors",i="cash_bank",s="",r=[],c=[],p=Number(localStorage.getItem("nb_ledger_vseq")||"1");async function o(){const[g,E]=await Promise.all([S("/api/invoices").catch(()=>[]),S("/api/purchases").catch(()=>[])]);r=Array.isArray(g)?g:[],c=Array.isArray(E)?E:[]}function b(){var B,$;const g=(((B=t.boot)==null?void 0:B.customers)||[]).map(P=>{const k=r.filter(_=>String(_.customer_id)===String(P.id)&&_.status!=="Cancelled").reduce((_,w)=>_+Math.max(0,Number(w.grand_total||0)-Number(w.paid_amount||0)),0);return{id:P.id,partyType:"customer",name:P.name,roleLabel:"Receivable",balance:k}}),E=((($=t.boot)==null?void 0:$.suppliers)||[]).map(P=>{const k=c.filter(_=>String(_.supplier_id)===String(P.id)&&_.status!=="Cancelled").reduce((_,w)=>_+Math.max(0,Number(w.grand_total||0)-Number(w.paid_amount||0)),0);return{id:P.id,partyType:"supplier",name:P.name,roleLabel:"Payable",balance:k}});return(a==="debtors"?g:a==="creditors"?E:[...g,...E]).filter(P=>!s||String(P.name||"").toLowerCase().includes(s.toLowerCase()))}function u(g){const E=document.createElement("div");E.className="ref-overlay-page",E.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="pldBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">${l(g.name)}</h2>
        </div>
        <button type="button" id="pldPrintBtn" class="btn btn-sm btn-dark">Print</button>
      </div>
      <div id="pldBody" class="ref-overlay-body" style="padding:68px 14px 24px">${X(2)}</div>`,document.body.appendChild(E),E.querySelector("#pldBackBtn").onclick=()=>E.remove(),S(`/api/ledger?party_type=${g.partyType}&party_id=${g.id}`).catch(()=>({entries:[]})).then(N=>{const B=N.entries||N.rows||(Array.isArray(N)?N:[]),$=B.reduce((w,h)=>w+Number(h.debit_amount??h.debit??0),0),P=B.reduce((w,h)=>w+Number(h.credit_amount??h.credit??0),0),k=N.closing_balance??g.balance??0,_=E.querySelector("#pldBody");_.innerHTML=`
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px;margin-bottom:12px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>${g.roleLabel}</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong>${C($)}</strong>
            <strong>${C(P)}</strong>
            <strong style="color:#f5c518">${C(k)}</strong>
          </div>
        </section>
        ${B.length?B.map(w=>{const h=Number(w.debit_amount??w.debit??0),A=Number(w.credit_amount??w.credit??0);return`
            <div class="doc-card" style="margin-bottom:8px">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(w.transaction_type||w.particulars||"Entry")}</div><div class="text-xs muted">${j(w.entry_date||w.date)} ${w.voucher_no?`· ${l(w.voucher_no)}`:""}</div></div>
                <div style="text-align:right">
                  ${h?`<div class="text-xs" style="color:#16a34a">Dr ${C(h)}</div>`:""}
                  ${A?`<div class="text-xs" style="color:#dc2626">Cr ${C(A)}</div>`:""}
                  ${w.balance!==void 0?`<div class="fw-700 text-xs">Bal ${C(w.balance)}</div>`:""}
                </div>
              </div>
            </div>`}).join(""):`<div class="section-card muted" style="text-align:center">No ledger entries yet for ${l(g.name)}.</div>`}`,E.querySelector("#pldPrintBtn").onclick=()=>{var h;const w={number:`LEDGER-${g.id}`,invoice_date:V(),customer_name:g.name,taxable_total:k,grand_total:k,items:B.length?B.map(A=>({product_name:`${j(A.entry_date||A.date)} · ${A.transaction_type||A.particulars||"Entry"}`,quantity:1,unit:"-",rate:Number(A.debit_amount??A.debit??0)||Number(A.credit_amount??A.credit??0),total:Number(A.balance??0)})):[{product_name:`${g.roleLabel} Balance`,quantity:1,unit:"-",rate:k,total:k}]};pt(it(w,(h=t.boot)==null?void 0:h.business,"Party Ledger Statement"),`Ledger-${g.name}`)}})}function d(g){var _;const E=Gt((_=t.boot)==null?void 0:_.business),N=g==="add"?"Add Money":g==="withdraw"?"Withdraw Money":"Contra Entry (Bank/Cash Transfer)",B=g==="add"?"Add Money":g==="withdraw"?"Withdraw Money":"Transfer",$=g==="add"?"₹↙":g==="withdraw"?"₹↗":"⇄",P=String(p),k=document.createElement("div");k.className="ref-overlay-page",k.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" id="atCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:18px;font-weight:500">${N}</h2>
        </div>
      </div>
      <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#f1f3f6">
        <div style="background:#fff;border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;margin-bottom:12px">
          <div><div style="font-size:12px;color:#64748b">Voucher Number</div><div style="font-size:15px;font-weight:600;margin-top:4px">${P}</div></div>
          <div style="text-align:right"><div style="font-size:12px;color:#64748b">Date</div><div style="font-size:15px;font-weight:600;margin-top:4px">📅 ${j(V())}</div></div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;margin-bottom:12px">
          <div class="ref-outline-field">
            <label>${g==="add"?"Add Money In":g==="withdraw"?"Withdraw Money From":"Transfer Money from"}</label>
            <select id="atAccFrom"><option value="">Select Account</option>${E.map(w=>`<option value="${w.id}">${l(w.name)} (${C(w.balance)})</option>`).join("")}</select>
          </div>
          ${g==="contra"?`
            <div class="ref-outline-field">
              <label>Transfer Money to</label>
              <select id="atAccTo"><option value="">Select Account</option>${E.map(w=>`<option value="${w.id}">${l(w.name)} (${C(w.balance)})</option>`).join("")}</select>
            </div>`:""}
          <div class="ref-outline-field">
            <label>${g==="add"?"Add Amount":g==="withdraw"?"Withdrawal Amount":"Transfer Amount"}</label>
            <input id="atAmt" type="number" step="0.01" min="0" placeholder="Enter Amount">
          </div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px">
          <div class="ref-outline-field">
            <label>Remark</label>
            <input id="atRemark" placeholder="Add Remarks">
          </div>
        </div>
      </div>
      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="atSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;gap:8px">
          <span>${$}</span><span>${B}</span>
        </button>
      </div>`,document.body.appendChild(k),k.querySelector("#atCloseBtn").onclick=()=>k.remove(),k.querySelector("#atSaveBtn").onclick=()=>{var x;const w=k.querySelector("#atAccFrom").value,h=g==="contra"?k.querySelector("#atAccTo").value:"",A=Number(k.querySelector("#atAmt").value||0);if(!w)return I("Select an account");if(g==="contra"&&(!h||h===w))return I("Select a different destination account");if(!(A>0))return I("Enter valid amount");const z=Gt((x=t.boot)==null?void 0:x.business),L=z.find(F=>F.id===w);if(L){if(g==="add")L.balance=Number(L.balance||0)+A;else if(g==="withdraw")L.balance=Number(L.balance||0)-A;else{const F=z.find(R=>R.id===h);if(!F)return;L.balance=Number(L.balance||0)-A,F.balance=Number(F.balance||0)+A}je(z),p+=1,localStorage.setItem("nb_ledger_vseq",String(p)),k.remove(),I(`${B} recorded`),v()}}}function f(){D({title:"",html:`
        <div style="text-align:center;font-size:15px;color:#475569;margin-bottom:14px">Select the Account Type you want to add</div>
        <button type="button" id="addBankAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;margin-bottom:10px">
          <span>🏛</span><span>Add Bank Account</span>
        </button>
        <button type="button" id="addCashAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500">
          <span>💵</span><span>Add Cash Account</span>
        </button>`,onOpen:()=>{const g=E=>{D({title:E==="bank"?"Add Bank Account":"Add Cash Account",html:`<form id="newAccForm">
              <div class="field"><label>${E==="bank"?"Bank Name":"Cash Account Name"}</label><input class="input" name="name" required placeholder="${E==="bank"?"e.g. HDFC Bank":"e.g. Petty Cash"}"></div>
              ${E==="bank"?'<div class="field"><label>Account Number</label><input class="input" name="acc_no" placeholder="Optional"></div>':""}
              <div class="field"><label>Opening Balance (₹)</label><input class="input" name="balance" type="number" step="0.01" value="0"></div>
              <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
            </form>`,onOpen:()=>{document.getElementById("newAccForm").onsubmit=N=>{var P;N.preventDefault();const B=Object.fromEntries(new FormData(N.target).entries()),$=Gt((P=t.boot)==null?void 0:P.business);$.push({id:`${E}_${Date.now()}`,name:B.name.trim(),type:E==="bank"?B.acc_no?`A/C ••••${B.acc_no.slice(-4)}`:"BANK":"CASH",group:i,balance:Number(B.balance||0)}),je($),T(),I("Account added"),v()}}})};document.getElementById("addBankAccOptBtn").onclick=()=>{T(),g("bank")},document.getElementById("addCashAccOptBtn").onclick=()=>{T(),g("cash")}}})}function y(g,E,N=""){var P;const B=b().filter(k=>E||k.balance!==0);if(g==="csv"){const k=["Party Name,Type,Balance",...B.map(h=>`"${String(h.name).replace(/"/g,'""')}",${h.roleLabel},${h.balance.toFixed(2)}`)].join(`
`),_=new Blob([k],{type:"text/csv;charset=utf-8;"}),w=document.createElement("a");w.href=URL.createObjectURL(_),w.download=`nestbooks_ledger_${V()}.csv`,w.click(),I(N?`CSV ready for ${N}`:"Ledger CSV downloaded");return}const $={number:`LEDGER-${V()}`,invoice_date:V(),customer_name:N?`Ledger Report (${N})`:"Party Ledger Summary",taxable_total:B.reduce((k,_)=>k+_.balance,0),grand_total:B.reduce((k,_)=>k+_.balance,0),items:B.length?B.map(k=>({product_name:`${k.name} (${k.roleLabel})`,quantity:1,unit:"-",rate:k.balance,total:k.balance})):[{product_name:"No parties",quantity:1,unit:"-",rate:0,total:0}]};pt(it($,(P=t.boot)==null?void 0:P.business,"Ledger Summary"),`Ledger_${V()}`)}function m(g){let E="pdf";D({title:"",html:`
        <div class="flex-between" style="margin-bottom:14px">
          <strong style="font-size:19px;color:#111827">${g==="send"?"Send Ledger":"Download Ledger"}</strong>
          <button type="button" id="ldShCloseBtn" style="background:#f1f5f9;width:30px;height:30px;border-radius:50%;font-size:16px">✕</button>
        </div>
        ${g==="send"?`
          <div style="margin-bottom:14px">
            <div style="font-size:14px;font-weight:600;color:#1e293b;margin-bottom:6px">Recipient email</div>
            <input class="input" id="ldRecEmail" type="email" placeholder="Enter email address">
          </div>`:""}
        <div style="font-size:11.5px;font-weight:700;letter-spacing:0.5px;color:#64748b;margin-bottom:8px">FILE FORMAT</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px">
          <button type="button" class="ld-fmt-card" data-fmt="pdf" style="border:1.5px solid #31398c;border-radius:12px;padding:12px;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
            <div style="display:flex;align-items:center;gap:12px">
              <span style="background:#ef4444;color:#fff;font-size:11px;font-weight:800;width:40px;height:40px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center">PDF</span>
              <div><div style="font-weight:700;font-size:15px">PDF</div><div class="text-xs muted">Best for printing and sharing</div></div>
            </div>
            <span class="ld-fmt-dot" style="width:18px;height:18px;border-radius:50%;border:2px solid #31398c;display:inline-flex;align-items:center;justify-content:center"><span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span></span>
          </button>
          <button type="button" class="ld-fmt-card" data-fmt="csv" style="border:1px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
            <div style="display:flex;align-items:center;gap:12px">
              <span style="background:#16a34a;color:#fff;font-size:11px;font-weight:800;width:40px;height:40px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center">CSV</span>
              <div><div style="font-weight:700;font-size:15px">CSV</div><div class="text-xs muted">Best for spreadsheets and imports</div></div>
            </div>
            <span class="ld-fmt-dot" style="width:18px;height:18px;border-radius:50%;border:2px solid #94a3b8;display:inline-flex;align-items:center;justify-content:center"></span>
          </button>
        </div>
        ${g==="download"?`
          <div class="flex-between" style="margin-bottom:16px;gap:12px">
            <div>
              <div style="font-size:14.5px;font-weight:600;color:#111827">Include zero balance parties</div>
              <div class="text-xs muted">Parties with no outstanding amount will be added</div>
            </div>
            <label class="switch"><input type="checkbox" id="ldZeroChk" checked><span class="slider"></span></label>
          </div>`:""}
        <button type="button" class="btn btn-primary" id="ldGoBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">${g==="send"?"Send":"Download"}</button>`,onOpen:()=>{document.getElementById("ldShCloseBtn").onclick=()=>T(),document.querySelectorAll(".ld-fmt-card").forEach(N=>{N.onclick=()=>{E=N.dataset.fmt,document.querySelectorAll(".ld-fmt-card").forEach(B=>{const $=B.dataset.fmt===E;B.style.border=$?"1.5px solid #31398c":"1px solid #e2e8f0";const P=B.querySelector(".ld-fmt-dot");P.style.borderColor=$?"#31398c":"#94a3b8",P.innerHTML=$?'<span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span>':""})}}),document.getElementById("ldGoBtn").onclick=()=>{var $,P;const N=((P=($=document.getElementById("ldRecEmail"))==null?void 0:$.value)==null?void 0:P.trim())||"",B=document.getElementById("ldZeroChk")?document.getElementById("ldZeroChk").checked:!0;T(),y(E,B,N)}}})}function v(){var _;const g=b(),E=Gt((_=t.boot)==null?void 0:_.business).filter(w=>w.group===i&&(!s||String(w.name).toLowerCase().includes(s.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div>
        <button type="button" id="ledMenuBtn" style="font-size:22px;color:#111827;padding:4px 8px" aria-label="Ledger options">⋮</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding:12px 0 96px">
        <div style="padding:0 16px 12px">
          <div class="ref-search-box" style="width:100%">
            <span>🔍</span>
            <input id="ledSearchInp" value="${l(s)}" placeholder="Search">
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px 12px">
          <button type="button" class="led-main-tab" data-mtab="parties" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${n==="parties"?"#31398c":"#e2e8f0"};color:${n==="parties"?"#fff":"#111827"}">Parties</button>
          <button type="button" class="led-main-tab" data-mtab="account" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${n==="account"?"#31398c":"#e2e8f0"};color:${n==="account"?"#fff":"#111827"}">Account</button>
        </div>

        ${n==="parties"?`
          <div style="display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["debtors","Debtors"],["creditors","Creditors"],["both","Both"]].map(([w,h])=>`
              <button type="button" class="led-psub-btn" data-psub="${w}" style="padding:12px 6px;font-size:14.5px;font-weight:${a===w?"700":"500"};color:${a===w?"#111827":"#64748b"};border-bottom:${a===w?"3px solid #eab308":"3px solid transparent"}">${h}</button>
            `).join("")}
          </div>
          ${g.length?g.map(w=>`
            <button type="button" class="led-party-row" data-id="${w.id}" data-ptype="${w.partyType}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff;text-align:left">
              <div style="font-size:15px;font-weight:500;color:#111827">${l(w.name)}</div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">${w.roleLabel}</div>
                <div style="font-size:14.5px;font-weight:600;color:${w.roleLabel==="Receivable"?"#22c55e":"#dc2626"};margin-top:2px">${C(w.balance)}</div>
              </div>
            </button>
          `).join(""):`
            <div style="padding:120px 16px;text-align:center;color:#475569;font-size:15px">
              ${a==="creditors"?"No Creditors created":a==="debtors"?"No Debtors created":"No Parties created"}
            </div>
          `}
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["cash_bank","Cash And Bank"],["other","Other Accounts"]].map(([w,h])=>`
              <button type="button" class="led-asub-btn" data-asub="${w}" style="padding:12px 6px;font-size:14.5px;font-weight:${i===w?"700":"500"};color:${i===w?"#111827":"#64748b"};border-bottom:${i===w?"3px solid #eab308":"3px solid transparent"}">${h}</button>
            `).join("")}
          </div>
          ${E.length?E.map(w=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff">
              <div>
                <div style="font-size:15.5px;font-weight:500;color:#111827">${l(w.name)}</div>
                <div style="font-size:12px;color:#22c55e;font-weight:600;margin-top:3px">${l(w.type)}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">Balance</div>
                <div style="font-size:15px;font-weight:600;color:#111827;margin-top:2px">${C(w.balance)}</div>
              </div>
            </div>
          `).join(""):'<div style="padding:90px 16px;text-align:center;color:#475569;font-size:15px">No accounts in this tab yet.</div>'}
        `}
      </div>

      ${n==="parties"?`
        <button type="button" id="ledAddPartyFab" style="position:fixed;right:18px;bottom:20px;background:#f5d04c;color:#111827;padding:12px 20px;border-radius:999px;font-size:14.5px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:inline-flex;align-items:center;gap:8px;z-index:20">
          <span style="font-size:18px">+</span><span>Add New Party</span>
        </button>
      `:`
        <div class="ref-sticky-footer" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:10px 8px;text-align:center">
          <button type="button" id="ledAddMoneyBtn" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:#111827">
            <span style="width:42px;height:42px;border-radius:50%;border:1px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:15px;color:#16a34a">₹↙</span>
            <span>Add Money</span>
          </button>
          <button type="button" id="ledWithMoneyBtn" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:#111827">
            <span style="width:42px;height:42px;border-radius:50%;border:1px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:15px;color:#dc2626">₹↗</span>
            <span>Withdraw Money</span>
          </button>
          <button type="button" id="ledContraBtn" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:#111827">
            <span style="width:42px;height:42px;border-radius:50%;border:1px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:16px">↗</span>
            <span>Contra Entry<br><span style="font-size:10px;color:#64748b">(Bank/Cash Transfer)</span></span>
          </button>
          <button type="button" id="ledAddAccBtn" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:#111827">
            <span style="width:42px;height:42px;border-radius:50%;background:#f5d04c;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:500">+</span>
            <span>Add Account</span>
          </button>
        </div>
      `}`,document.getElementById("ledBackBtn").onclick=()=>t.back(),document.getElementById("ledMenuBtn").onclick=()=>{D({title:"Ledger Options",html:`
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn btn-outline" id="ledOptSendBtn">Send Ledger</button>
            <button type="button" class="btn btn-outline" id="ledOptDownBtn">Download Ledger</button>
          </div>`,onOpen:()=>{document.getElementById("ledOptSendBtn").onclick=()=>{T(),m("send")},document.getElementById("ledOptDownBtn").onclick=()=>{T(),m("download")}}})},document.getElementById("ledSearchInp").oninput=w=>{s=w.target.value,v()},e.querySelectorAll(".led-main-tab").forEach(w=>{w.onclick=()=>{n=w.dataset.mtab,v()}}),e.querySelectorAll(".led-psub-btn").forEach(w=>{w.onclick=()=>{a=w.dataset.psub,v()}}),e.querySelectorAll(".led-asub-btn").forEach(w=>{w.onclick=()=>{i=w.dataset.asub,v()}}),e.querySelectorAll(".led-party-row").forEach(w=>{w.onclick=()=>{const h=g.find(A=>String(A.id)===w.dataset.id&&A.partyType===w.dataset.ptype);h&&u(h)}});const N=document.getElementById("ledAddPartyFab");N&&(N.onclick=()=>ne(t,()=>v(),{mode:a==="creditors"?"seller":"buyer"}));const B=document.getElementById("ledAddMoneyBtn");B&&(B.onclick=()=>d("add"));const $=document.getElementById("ledWithMoneyBtn");$&&($.onclick=()=>d("withdraw"));const P=document.getElementById("ledContraBtn");P&&(P.onclick=()=>d("contra"));const k=document.getElementById("ledAddAccBtn");k&&(k.onclick=f)}e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),await o(),v()}async function ei(e,t){let n="customers",a="";async function i(){var c,p,o,b,u,d;const s=n==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:n==="suppliers"?((p=t.boot)==null?void 0:p.suppliers)||[]:((o=t.boot)==null?void 0:o.products)||[],r=s.filter(f=>!a||String((f.name||"")+(f.phone||"")+(f.gstin||"")+(f.hsn_sac||"")).toLowerCase().includes(a.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=t.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((u=t.boot)==null?void 0:u.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((d=t.boot)==null?void 0:d.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${l(a)}" placeholder="Search ${n}...">
        ${r.length?r.map(f=>`
          <div class="doc-card mas-row-card" data-id="${f.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(f.name)}</div><div class="text-xs muted">${l(f.gstin||f.hsn_sac||f.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${C(f.sale_price)}</strong><div class="text-xs muted">Stock ${Number(f.current_stock??0)}</div></div>`:`<span class="text-xs muted">${l(f.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=f=>{a=f.target.value,i()},e.querySelectorAll("[data-mtab]").forEach(f=>{f.onclick=()=>{n=f.dataset.mtab,a="",i()}}),e.querySelectorAll(".mas-row-card").forEach(f=>{f.onclick=()=>{const y=s.find(m=>String(m.id)===f.dataset.id);y&&Ue(n,y,t,i)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return ne(t,i);if(n==="products")return ve(t,i);Ue("suppliers",null,t,i)}}i()}function Ue(e,t,n,a){if(e==="products"){D({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${l((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${Mt.map(r=>`<option value="${r}" ${Number((t==null?void 0:t.gst_rate)??18)===r?"selected":""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${ae.map(r=>`<option ${(t==null?void 0:t.primary_unit)===r?"selected":""}>${r}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=T);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await S(`/api/products/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),T(),I("Product deleted"),a()}),document.getElementById("masProdForm").onsubmit=async p=>{p.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));t?await S(`/api/products/${t.id}`,{method:"PUT",body:o}):await S("/api/products",{method:"POST",body:o}),await n.reloadBoot(),T(),I("Product saved"),a()}}});return}const i=e==="customers"?"/api/customers":"/api/suppliers",s=e==="customers"?"Customer":"Vendor";D({title:t?`Edit ${s}`:`Add New ${s}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${l((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${l((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${l((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${qt.map(r=>{var c,p;return`<option ${r===((t==null?void 0:t.state)||((p=(c=n.boot)==null?void 0:c.business)==null?void 0:p.state)||"Maharashtra")?"selected":""}>${l(r)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${l((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=T);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await S(`${i}/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),T(),I(`${s} deleted`),a()}),document.getElementById("masPartyForm").onsubmit=async p=>{p.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));t?await S(`${i}/${t.id}`,{method:"PUT",body:o}):await S(i,{method:"POST",body:o}),await n.reloadBoot(),T(),I(`${s} saved`),a()}}})}async function ni(e,t){let n="sales";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const i=await S(`/api/reports/${n}`);let s=[];if(n==="gst"&&i&&!Array.isArray(i)&&(i.outward||i.inward)){const c=i.outward||{},p=i.inward||{},o=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),b=Number(p.cgst||0)+Number(p.sgst||0)+Number(p.igst||0)+Number(p.cess||0);s=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((o-b).toFixed(2))}]}else s=Array.isArray(i)?i:i.rows||[];const r=n==="gst"&&s.length?Number(s[s.length-1].amount||0):s.reduce((c,p)=>c+Number(p.grand_total??p.amount??p.balance??p.stock_value??p.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,p])=>`
            <button type="button" class="filter-chip ${n===c?"active":""}" data-rtype="${c}">${p}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${n.toUpperCase()} (${s.length} rows)</span><strong style="color:#f5c518">${C(r)}</strong></div>
        </section>
        ${s.length?s.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${l(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${C(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{n=c.dataset.rtype,a()}})}a()}async function ai(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const a=await S("/api/banking"),i=a.accounts||[],s=a.transactions||[];e.innerHTML=`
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
              <strong>${C(r.current_balance??r.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${s.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${s.slice(0,20).map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${l(r.party_name||r.description||r.txn_type)}</div><div class="text-xs muted">${j(r.txn_date)} · ${l(r.txn_type)}</div></div>
              <strong style="color:${r.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${C(r.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{D({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async r=>{r.preventDefault(),await S("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),T(),I("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!i.length)return I("Add an account first");D({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${i.map(r=>`<option value="${r.id}">${l(r.account_name||r.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${V()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async r=>{r.preventDefault(),await S("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),T(),I("Transaction saved"),n()}}})}}n()}async function ii(e,t){let n="coa";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[s,r,c,p]=await Promise.all([S("/api/chart-of-accounts").catch(()=>[]),S("/api/journal-entries").catch(()=>[]),S("/api/accounting-reports").catch(()=>[]),S("/api/reports/profit").catch(()=>[])]);i(Array.isArray(s)?s:s.rows||[],Array.isArray(r)?r:r.rows||[],Array.isArray(c)?c:[],Array.isArray(p)?p:[])}function i(s,r,c,p){const o=m=>s.filter(v=>String(v.account_type||v.type||"").toLowerCase()===m).reduce((v,g)=>v+Number(g.closing_balance??g.balance??0),0),b=o("asset"),u=o("liability")+o("equity"),d=o("income"),f=o("expense"),y=p.reduce((m,v)=>m+Number(v.profit||0),0)||d-f;e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${n==="journal"?"+ Journal":n==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="coa"?"active":""}" data-at="coa">Chart of Accounts (${s.length})</button>
          <button type="button" class="filter-chip ${n==="journal"?"active":""}" data-at="journal">Journal (${r.length})</button>
          <button type="button" class="filter-chip ${n==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${n==="coa"?s.length?s.slice(0,60).map(m=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(m.account_name||m.name)}</div><div class="text-xs muted">${l(m.account_group||m.type||"")} · ${l(m.account_type||"")}</div></div><strong>${C(m.closing_balance??m.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?r.length?r.slice(0,50).map(m=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(m.entry_name||m.journal_no||m.narration||"Journal")}</div><div class="text-xs muted">${l(m.journal_no||"")} · ${j(m.entry_date)}${m.debit_account_name?` · ${l(m.debit_account_name)} → ${l(m.credit_account_name||"")}`:""}</div></div><strong>${C(m.amount||m.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${C(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${C(u)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${C(d)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${C(f)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${y>=0?"#16a34a":"#dc2626"}">${C(y)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${c.length})</h2>
            ${c.length?c.map(m=>`
              <div class="list-row">
                <div><div class="fw-700">${l(m.report_name)}</div><div class="text-xs muted">${l(m.reference_no)} · ${l(m.date_range)}</div></div>
                <span class="chip chip-paid">${l(m.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(m=>{m.onclick=()=>{n=m.dataset.at,i(s,r,c,p)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?D({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async m=>{m.preventDefault(),await S("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),T(),I("Account added"),a()}}}):n==="journal"?D({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${s.map(m=>`<option value="${m.id}">${l(m.account_name||m.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${s.map(m=>`<option value="${m.id}">${l(m.account_name||m.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${V()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async m=>{m.preventDefault(),await S("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),T(),I("Journal posted"),a()}}}):(await S("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${V()})`,date_range:`${V()} to ${V()}`,data:{assets:b,liabilities:u,income:d,expense:f,profitNet:y}})}),I("Accounting snapshot saved"),a())}}a()}async function oi(e,t){var c;const n=((c=t.boot)==null?void 0:c.business)||{};let a=await S("/api/digital-signature/profile").catch(()=>({})),i="intro";function s(){D({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${l(a.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${l(a.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(a.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${a.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${a.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${l(a.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async p=>{p.preventDefault();const o=Object.fromEntries(new FormData(p.target).entries());await S("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(o)}),a={...a,...o},T(),I("Digital Signature verified & saved"),i="intro",r()}}})}function r(){const p=a.signer_name||n.name||"Nest Books User",o=a.masked_id||"************ 1234",b=new Date().toString().replace(/\s*\(.*\)$/,"");if(i==="verify"){e.innerHTML=`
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
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{i="intro",r()},document.getElementById("dsVerHelpBtn").onclick=()=>{D({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=s;return}e.innerHTML=`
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
                  <div>Aadhaar No : ${l(o)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${l(a.signer_name?b:"Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[["Enhanced Security","They protect documents from unauthorized alterations."],["Fraud Prevention","Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],["Legal Validity","Digital signatures hold legal validity and are widely accepted."]].map(([u,d])=>`
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${u}</div>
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
      </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{i="verify",r()}}r()}async function si(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const i=(await S("/api/staff")).rows||[];e.innerHTML=`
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
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const s=(r=null)=>{D({title:r?`Edit ${r.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${l((r==null?void 0:r.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${l((r==null?void 0:r.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${l((r==null?void 0:r.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((r==null?void 0:r.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${r?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const p=Object.fromEntries(new FormData(c.target).entries());p.password||delete p.password,r?await S(`/api/staff/${r.id}`,{method:"PUT",body:JSON.stringify(p)}):await S("/api/staff",{method:"POST",body:JSON.stringify(p)}),T(),I("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>s(null),e.querySelectorAll(".stf-edit-btn").forEach(r=>{r.onclick=()=>{const c=i.find(p=>String(p.id)===r.dataset.id);c&&s(c)}}),e.querySelectorAll(".stf-del-btn").forEach(r=>{r.onclick=async()=>{await S(`/api/staff/${r.dataset.id}`,{method:"DELETE"}),I("Staff removed"),n()}})}n()}async function li(e,t){let n="records";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[s,r,c]=await Promise.all([S("/api/gst-filing/session").catch(()=>null),S("/api/gst-filing/records").catch(()=>[]),S("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);i(s,Array.isArray(r)?r:[],c)}function i(s,r,c){var o,b,u,d,f,y;const p=c.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${s!=null&&s.gstin?`GSTIN ${l(s.gstin)} · User: ${l(s.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${s!=null&&s.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${r.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${p.length})</button>
        </div>
        ${n==="records"?r.length?r.map(m=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(m.supplier_name||m.supplier_gstin)}</div><div class="text-xs muted">${l(m.return_type)} · ${l(m.invoice_number)} · ${j(m.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${C(m.taxable_amount??m.taxable_value??0)}</strong><div class="text-xs muted">Tax ${C(m.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${m.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((o=c.summary)==null?void 0:o.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=c.summary)==null?void 0:b.mismatch)??((u=c.summary)==null?void 0:u.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((d=c.summary)==null?void 0:d.missing)??(((f=c.summary)==null?void 0:f.missing_in_books)??0)+(((y=c.summary)==null?void 0:y.missing_in_portal)??0)}</strong></div>
          </section>
          ${p.slice(0,40).map(m=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(m.supplier_name||m.supplier_gstin||"-")}</div><div class="text-xs muted">${l(m.invoice_number)} · Portal ${C(m.portal_tax||0)} vs Books ${C(m.books_tax||0)}</div></div>
                <span class="${bt(m.status==="Matched"?"Paid":"Cancelled")}">${l(m.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(m=>{m.onclick=()=>{n=m.dataset.gt,i(s,r,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var m,v;D({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((s==null?void 0:s.gstin)||((v=(m=t.boot)==null?void 0:m.business)==null?void 0:v.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${l((s==null?void 0:s.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async g=>{g.preventDefault(),await S("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(g.target).entries()),connected:!0})}),T(),I("GST session saved"),a()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{D({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${V().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${V()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async m=>{m.preventDefault(),await S("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),T(),I("Record added"),a()}}})},e.querySelectorAll(".gst-del-rec").forEach(m=>{m.onclick=async()=>{await S(`/api/gst-filing/records/${m.dataset.id}`,{method:"DELETE"}),I("Removed"),a()}})}a()}async function ri(e,t){const n=await S("/api/tax-settings");e.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async a=>{a.preventDefault();const i=a.target;await S("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:i.gstin.value.trim(),pan:i.pan.value.trim(),tax_inclusive_default:i.tax_inclusive_default.checked?1:0,invoice_autosync:i.invoice_autosync.checked?1:0,terms_conditions:i.terms_conditions.value})}),I("Tax settings synced"),await t.reloadBoot()}}async function di(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const a=await S("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${a.length})</h1></div>
        ${a.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${a.length?a.map(s=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(s.doc_type)} · ${l(s.doc_number)}</div><div class="text-xs muted">${l(s.party_name||"-")} · Deleted ${j(s.deleted_date)}</div></div>
              <strong>${C(s.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${s.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${s.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const i=document.getElementById("resAllBtn");i&&(i.onclick=async()=>{await S("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:a.map(s=>s.id)})}),I("All documents restored"),await t.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(s=>{s.onclick=async()=>{await S(`/api/deleted-documents/${s.dataset.id}/restore`,{method:"POST",body:"{}"}),I("Document restored & synced"),await t.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(s=>{s.onclick=async()=>{await S(`/api/deleted-documents/${s.dataset.id}`,{method:"DELETE"}),I("Removed permanently"),n()}})}n()}const rn=document.getElementById("app"),le={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Nt=new Map;let Ct=null,He=0;function ci(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],n=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():t.remove(),!0}const O={boot:null,activeTab:"home",screen:"home",params:{},history:[]},U={get boot(){return O.boot},getScreenState(e,t={}){return Nt.has(e)||Nt.set(e,{...t}),Nt.get(e)},setScreenState(e,t={}){const n=Nt.get(e)||{};Nt.set(e,{...n,...t})},navigate(e,t={}){if(!(O.screen===e&&JSON.stringify(O.params||{})===JSON.stringify(t||{}))){const a=window.scrollY||document.documentElement.scrollTop||0;O.history.push({tab:O.activeTab,screen:O.screen,params:O.params,scrollY:a}),O.history.length>50&&O.history.shift()}["home","pay","settings"].includes(e)&&(O.activeTab=e),O.screen=e,O.params=t,le[O.activeTab]={screen:e,params:t},Ct=0,mt()},switchTab(e){if(e==="contact"){he(U);return}const t=le[e]||{screen:e,params:{}};if(e!==O.activeTab||t.screen!==O.screen){const n=window.scrollY||document.documentElement.scrollTop||0;O.history.push({tab:O.activeTab,screen:O.screen,params:O.params,scrollY:n}),O.history.length>50&&O.history.shift()}O.activeTab=e,O.screen=t.screen,O.params=t.params,Ct=0,mt()},back(e={}){if(ot){ft();return}if(document.getElementById("nbSheetBackdrop")){T();return}if(ci())return;const t=O.history.pop();if(t){O.activeTab=t.tab,O.screen=t.screen,O.params=t.params||{},le[t.tab]={screen:t.screen,params:t.params||{}},Ct=Number(t.scrollY||0),mt();return}if(O.screen!=="home"){O.activeTab="home",O.screen="home",O.params={},Ct=0,mt();return}if(e.fromHardwareBack){const n=Date.now();n-He<2e3?re.exitApp():(He=n,I("Press back again to exit"))}},rerender(){mt()},async reloadBoot(){O.boot=await S("/api/bootstrap")},openDrawer(){pi()},async logout(){await S("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),W.token="",await at.clearToken(),O.boot=null,O.history=[],Nt.clear(),Vt()}};function Vt(){ft(),T(),ta(rn,{onLoginSuccess:async()=>{await U.reloadBoot(),O.activeTab="home",O.screen="home",O.history=[],mt()}})}let ot=null;function ft(){ot&&(ot.remove(),ot=null)}function pi(){var n,a;ft();const e=((n=O.boot)==null?void 0:n.business)||{},t=((a=O.boot)==null?void 0:a.current_user)||{};ot=document.createElement("div"),ot.className="drawer-backdrop",ot.innerHTML=`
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
    </aside>`,ot.onclick=i=>{i.target===ot&&ft()},document.body.appendChild(ot),ot.querySelectorAll("[data-dn]").forEach(i=>{i.onclick=()=>{ft(),U.navigate(i.dataset.dn)}}),ot.querySelector("#drawerSwitchBiz").onclick=()=>{ft(),Kt(U)},ot.querySelector("#drawerSupport").onclick=()=>{ft(),he(U)},ot.querySelector("#drawerLogout").onclick=()=>{ft(),U.logout()}}function Wt(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const Ge={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function mt(){const e=O.screen==="invoice-create"||O.screen==="quotation-create"||O.screen==="receipt-create"||O.screen==="payment-made-create"||O.screen==="digital-signature"||O.screen==="ledgers"||O.screen==="einvoice-setup"||O.screen==="eway-setup"||O.screen==="autosync-sync"||O.screen==="autosync-integration";rn.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${W.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${O.activeTab==="home"?"active":""}" data-tab="home">${Wt(Z.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${O.activeTab==="pay"?"active":""}" data-tab="pay">${Wt(Z.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${O.activeTab==="settings"?"active":""}" data-tab="settings">${Wt(Z.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Wt(Z.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>U.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(r=>{r.onclick=()=>U.switchTab(r.dataset.tab)});const n=document.getElementById("screenContent"),a=O.screen,i=()=>a==="home"?Te(n,U):a==="all-modules"?oa(n,U):a==="dashboard"?sa(n,U):a==="pay"?la(n,U):a==="settings"?da(n,U):a==="help-center"?wa(n,U):a==="invoice-create"?Da(n,U,O.params):a==="invoices"?ze(n,U,"all"):a==="retail"?ze(n,U,"retail"):a==="quotations"?Ba(n,U):a==="quotation-create"?Oa(n,U,O.params):a==="einvoice-setup"?ea(n,U):a==="eway-setup"?na(n,U):a==="autosync-sync"?aa(n,U):a==="autosync-integration"?ia(n,U):a==="payment-receipts"?Fe(n,U,"customer","Payment Receipts"):a==="receipt-create"?Le(n,U):a==="payment-made-create"?Le(n,U,{partyType:"supplier"}):a==="payments-made"?Fe(n,U,"supplier","Payment Made"):a==="sales-orders"?Ca(n,U):a==="purchases"?Wa(n,U):a==="purchase-orders"?Qa(n,U):a==="vendor-refund-vouchers"?Ya(n,U):a==="expenses"?Za(n,U):a==="inventory"?Xa(n,U):a==="ledgers"?ti(n,U):a==="masters"?ei(n,U):a==="reports"?ni(n,U):a==="banking"?ai(n,U):a==="accounting"?ii(n,U):a==="digital-signature"?oi(n,U):a==="staff"?si(n,U):a==="gst-filing"?li(n,U):a==="tax-settings"?ri(n,U):a==="restore-deleted"?di(n,U):Ge[a]?Na(n,U,Ge[a]):Te(n,U),s=Ct;Ct=null,Promise.resolve(i()).then(()=>{s!==null&&(window.scrollTo(0,s),setTimeout(()=>window.scrollTo(0,s),120))}).catch(r=>{if(I((r==null?void 0:r.message)||"Failed to load screen"),!n)return;n.innerHTML=`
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
      </div>`;const c=document.getElementById("errBackBtn"),p=document.getElementById("errBack2Btn"),o=document.getElementById("errRetryBtn");c&&(c.onclick=()=>U.back()),p&&(p.onclick=()=>U.back()),o&&(o.onclick=()=>mt())})}async function ui(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function mi(){await ui(),await Bn(),/^http:\/\/192\.168\.1\.16:4173$/i.test(W.serverUrl||"")&&(W.serverUrl="https://nstbooks.flybirdmedia.online",await at.setServerUrl(W.serverUrl)),W.onUnauthorized=()=>{I("Session expired — sign in again"),Vt()},W.onNetworkChange=()=>{O.boot&&mt()};try{await Pe.setStyle({style:de.Light}),await Pe.setBackgroundColor({color:"#F5C518"})}catch{}try{re.addListener("appStateChange",async({isActive:e})=>{if(e&&W.token&&O.boot)try{O.boot=await S("/api/bootstrap",{timeoutMs:8e3}),mt()}catch{}}),re.addListener("backButton",()=>{U.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{Ie.hide().catch(()=>{})},350),W.token)try{O.boot=await S("/api/bootstrap",{timeoutMs:8e3}),mt()}catch(e){I((e==null?void 0:e.message)||"Please sign in"),Vt()}else Vt();try{await Ie.hide()}catch{}}mi();export{Ce as E,ye as W,yt as _,_n as b};
