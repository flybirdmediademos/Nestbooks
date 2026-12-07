(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function n(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(i){if(i.ep)return;i.ep=!0;const l=n(i);fetch(i.href,l)}})();const on="modulepreload",ln=function(e,t){return new URL(e,t).href},$e={},yt=function(t,n,a){let i=Promise.resolve();if(n&&n.length>0){const d=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),p=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=Promise.allSettled(n.map(s=>{if(s=ln(s,a),s in $e)return;$e[s]=!0;const m=s.endsWith(".css"),b=m?'[rel="stylesheet"]':"";if(!!a)for(let y=d.length-1;y>=0;y--){const u=d[y];if(u.href===s&&(!m||u.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${b}`))return;const f=document.createElement("link");if(f.rel=m?"stylesheet":on,m||(f.as="script"),f.crossOrigin="",f.href=s,p&&f.setAttribute("nonce",p),document.head.appendChild(f),m)return new Promise((y,u)=>{f.addEventListener("load",y),f.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${s}`)))})}))}function l(d){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=d,window.dispatchEvent(c),!c.defaultPrevented)throw d}return i.then(d=>{for(const c of d||[])c.status==="rejected"&&l(c.reason);return t().catch(l)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const rn=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},a=(l,d)=>{n.platforms.set(l,d)},i=l=>{n.platforms.has(l)&&(n.currentPlatform=n.platforms.get(l))};return n.addPlatform=a,n.setPlatform=i,n},dn=e=>e.CapacitorPlatforms=rn(e),je=dn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});je.addPlatform;je.setPlatform;var Tt;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Tt||(Tt={}));class Ct extends Error{constructor(t,n,a){super(t),this.message=t,this.code=n,this.data=a}}const cn=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},pn=e=>{var t,n,a,i,l;const d=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},p=c.Plugins=c.Plugins||{},s=e.CapacitorPlatforms,m=()=>d!==null?d.name:cn(e),b=((t=s==null?void 0:s.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||m,r=()=>b()!=="web",f=((n=s==null?void 0:s.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||r,y=S=>{const x=k.get(S);return!!(x!=null&&x.platforms.has(b())||w(S))},u=((a=s==null?void 0:s.currentPlatform)===null||a===void 0?void 0:a.isPluginAvailable)||y,v=S=>{var x;return(x=c.PluginHeaders)===null||x===void 0?void 0:x.find(E=>E.name===S)},w=((i=s==null?void 0:s.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||v,P=S=>e.console.error(S),N=(S,x,E)=>Promise.reject(`${E} does not have an implementation of "${x}".`),k=new Map,$=(S,x={})=>{const E=k.get(S);if(E)return console.warn(`Capacitor plugin "${S}" already registered. Cannot register plugins twice.`),E.proxy;const h=b(),A=w(S);let q;const O=async()=>(!q&&h in x?q=typeof x[h]=="function"?q=await x[h]():q=x[h]:d!==null&&!q&&"web"in x&&(q=typeof x.web=="function"?q=await x.web():q=x.web),q),g=(M,G)=>{var J,Z;if(A){const V=A==null?void 0:A.methods.find(tt=>G===tt.name);if(V)return V.rtype==="promise"?tt=>c.nativePromise(S,G.toString(),tt):(tt,lt)=>c.nativeCallback(S,G.toString(),tt,lt);if(M)return(J=M[G])===null||J===void 0?void 0:J.bind(M)}else{if(M)return(Z=M[G])===null||Z===void 0?void 0:Z.bind(M);throw new Ct(`"${S}" plugin is not implemented on ${h}`,Tt.Unimplemented)}},R=M=>{let G;const J=(...Z)=>{const V=O().then(tt=>{const lt=g(tt,M);if(lt){const rt=lt(...Z);return G=rt==null?void 0:rt.remove,rt}else throw new Ct(`"${S}.${M}()" is not implemented on ${h}`,Tt.Unimplemented)});return M==="addListener"&&(V.remove=async()=>G()),V};return J.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(J,"name",{value:M,writable:!1,configurable:!1}),J},z=R("addListener"),H=R("removeListener"),Y=(M,G)=>{const J=z({eventName:M},G),Z=async()=>{const tt=await J;H({eventName:M,callbackId:tt},G)},V=new Promise(tt=>J.then(()=>tt({remove:Z})));return V.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Z()},V},et=new Proxy({},{get(M,G){switch(G){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return A?Y:z;case"removeListener":return H;default:return R(G)}}});return p[S]=et,k.set(S,{name:S,proxy:et,platforms:new Set([...Object.keys(x),...A?[h]:[]])}),et},C=((l=s==null?void 0:s.currentPlatform)===null||l===void 0?void 0:l.registerPlugin)||$;return c.convertFileSrc||(c.convertFileSrc=S=>S),c.getPlatform=b,c.handleError=P,c.isNativePlatform=f,c.isPluginAvailable=u,c.pluginMethodNoop=N,c.registerPlugin=C,c.Exception=Ct,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},un=e=>e.Capacitor=pn(e),Wt=un(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),pt=Wt.registerPlugin;Wt.Plugins;class be{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let a=!1;this.listeners[t]||(this.listeners[t]=[],a=!0),this.listeners[t].push(n);const l=this.windowListeners[t];l&&!l.registered&&this.addWindowListener(l),a&&this.sendRetainedArgumentsForEvent(t);const d=async()=>this.removeListener(t,n);return Promise.resolve({remove:d})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,a){const i=this.listeners[t];if(!i){if(a){let l=this.retainedEventArguments[t];l||(l=[]),l.push(n),this.retainedEventArguments[t]=l}return}i.forEach(l=>l(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:a=>{this.notifyListeners(n,a)}}}unimplemented(t="not implemented"){return new Wt.Exception(t,Tt.Unimplemented)}unavailable(t="not available"){return new Wt.Exception(t,Tt.Unavailable)}async removeListener(t,n){const a=this.listeners[t];if(!a)return;const i=a.indexOf(n);this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(a=>{this.notifyListeners(t,a)}))}}const Be=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ke=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class mn extends be{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(a=>{if(a.length<=0)return;let[i,l]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=ke(i).trim(),l=ke(l).trim(),n[i]=l}),n}async setCookie(t){try{const n=Be(t.key),a=Be(t.value),i=`; expires=${(t.expires||"").replace("expires=","")}`,l=(t.path||"/").replace("path=",""),d=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${a||""}${i}; path=${l}; ${d};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}pt("CapacitorCookies",{web:()=>new mn});const bn=async e=>new Promise((t,n)=>{const a=new FileReader;a.onload=()=>{const i=a.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},a.onerror=i=>n(i),a.readAsDataURL(e)}),vn=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(i=>i.toLocaleLowerCase()).reduce((i,l,d)=>(i[l]=e[t[d]],i),{})},yn=(e,t=!0)=>e?Object.entries(e).reduce((a,i)=>{const[l,d]=i;let c,p;return Array.isArray(d)?(p="",d.forEach(s=>{c=t?encodeURIComponent(s):s,p+=`${l}=${c}&`}),p.slice(0,-1)):(c=t?encodeURIComponent(d):d,p=`${l}=${c}`),`${a}&${p}`},"").substr(1):null,fn=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),i=vn(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(i.includes("application/x-www-form-urlencoded")){const l=new URLSearchParams;for(const[d,c]of Object.entries(e.data||{}))l.set(d,c);n.body=l.toString()}else if(i.includes("multipart/form-data")||e.data instanceof FormData){const l=new FormData;if(e.data instanceof FormData)e.data.forEach((c,p)=>{l.append(p,c)});else for(const c of Object.keys(e.data))l.append(c,e.data[c]);n.body=l;const d=new Headers(n.headers);d.delete("content-type"),n.headers=d}else(i.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class gn extends be{async request(t){const n=fn(t,t.webFetchExtra),a=yn(t.params,t.shouldEncodeUrlParams),i=a?`${t.url}?${a}`:t.url,l=await fetch(i,n),d=l.headers.get("content-type")||"";let{responseType:c="text"}=l.ok?t:{};d.includes("application/json")&&(c="json");let p,s;switch(c){case"arraybuffer":case"blob":s=await l.blob(),p=await bn(s);break;case"json":p=await l.json();break;case"document":case"text":default:p=await l.text()}const m={};return l.headers.forEach((b,r)=>{m[r]=b}),{data:p,headers:m,status:l.status,url:l.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}pt("CapacitorHttp",{web:()=>new gn});const oe=pt("App",{web:()=>yt(()=>import("./web-bNFOFZnQ.js"),[],import.meta.url).then(e=>new e.AppWeb)}),Se=pt("SplashScreen",{web:()=>yt(()=>import("./web-DKi5UJDQ.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var le;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(le||(le={}));var Ie;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Ie||(Ie={}));const Ee=pt("StatusBar"),Pe=pt("Network",{web:()=>yt(()=>import("./web-Hz9pRA-x.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),ve=pt("Preferences",{web:()=>yt(()=>import("./web-CQV3jLrQ.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function jt(e,t){const n=t==null?"":String(t);try{await ve.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function Ut(e,t=""){try{const{value:n}=await ve.get({key:e});return n??t}catch{return localStorage.getItem(e)??t}}async function hn(e){try{await ve.remove({key:e})}catch{localStorage.removeItem(e)}}function ye(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const at={getServerUrl:()=>Ut("nb_server_url",ye()),setServerUrl:e=>jt("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>Ut("nb_auth_token",""),setToken:e=>jt("nb_auth_token",e),clearToken:()=>hn("nb_auth_token"),getBusinessId:()=>Ut("nb_business_id",""),setBusinessId:e=>jt("nb_business_id",e?String(e):""),getLastIdentifier:()=>Ut("nb_last_identifier",""),setLastIdentifier:e=>jt("nb_last_identifier",e||"")},W={serverUrl:ye(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function xn(){W.serverUrl=await at.getServerUrl(),W.token=await at.getToken(),W.businessId=await at.getBusinessId();try{const e=await Pe.getStatus();W.online=!!e.connected,Pe.addListener("networkStatusChange",t=>{W.online=!!t.connected,W.onNetworkChange&&W.onNetworkChange(W.online)})}catch{W.online=typeof navigator<"u"?navigator.onLine:!0}}function Lt(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${W.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function _(e,t={}){const n=W.serverUrl||ye(),a={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};W.token&&(a.Authorization=`Bearer ${W.token}`),W.businessId&&(a["X-Business-Id"]=String(W.businessId));const i=Number(t.timeoutMs||15e3),l=new AbortController,d=setTimeout(()=>l.abort(),i);let c;try{c=await fetch(`${n}${e}`,{cache:"no-store",...t,headers:a,signal:l.signal})}catch(s){throw(s==null?void 0:s.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(d)}const p=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw W.token="",await at.clearToken(),W.onUnauthorized&&W.onUnauthorized(),new Error(p.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(p.error||`Request failed (${c.status})`);return p}async function wn(e){const t=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,a=setTimeout(()=>n.abort(),1e4);try{const i=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.json()}catch(i){throw(i==null?void 0:i.name)==="AbortError"?new Error("Connection timed out (10s)"):i}finally{clearTimeout(a)}}const _n=pt("Browser",{web:()=>yt(()=>import("./web-BBpJvGQH.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),$n=pt("Share",{web:()=>yt(()=>import("./web-DkyYIwUF.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var re;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(re||(re={}));var Ne;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(Ne||(Ne={}));const Bn=pt("Filesystem",{web:()=>yt(()=>import("./web-Cd_7UQ7Z.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var _t;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(_t||(_t={}));var qt;(function(e){e.Rear="REAR",e.Front="FRONT"})(qt||(qt={}));var de;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(de||(de={}));class Ue extends be{async getPhoto(t){return new Promise(async(n,a)=>{if(t.webUseInput||t.source===_t.Photos)this.fileInputExperience(t,n,a);else if(t.source===_t.Prompt){let i=document.querySelector("pwa-action-sheet");i||(i=document.createElement("pwa-action-sheet"),document.body.appendChild(i)),i.header=t.promptLabelHeader||"Photo",i.cancelable=!1,i.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],i.addEventListener("onSelection",async l=>{l.detail===0?this.fileInputExperience(t,n,a):this.cameraExperience(t,n,a)})}else this.cameraExperience(t,n,a)})}async pickImages(t){return new Promise(async(n,a)=>{this.multipleFileInputExperience(n,a)})}async cameraExperience(t,n,a){if(customElements.get("pwa-camera-modal")){const i=document.createElement("pwa-camera-modal");i.facingMode=t.direction===qt.Front?"user":"environment",document.body.appendChild(i);try{await i.componentOnReady(),i.addEventListener("onPhoto",async l=>{const d=l.detail;d===null?a(new Ct("User cancelled photos app")):d instanceof Error?a(d):n(await this._getCameraPhoto(d,t)),i.dismiss(),document.body.removeChild(i)}),i.present()}catch{this.fileInputExperience(t,n,a)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,n,a)}fileInputExperience(t,n,a){let i=document.querySelector("#_capacitor-camera-input");const l=()=>{var d;(d=i.parentNode)===null||d===void 0||d.removeChild(i)};i||(i=document.createElement("input"),i.id="_capacitor-camera-input",i.type="file",i.hidden=!0,document.body.appendChild(i),i.addEventListener("change",d=>{const c=i.files[0];let p="jpeg";if(c.type==="image/png"?p="png":c.type==="image/gif"&&(p="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const s=new FileReader;s.addEventListener("load",()=>{if(t.resultType==="dataUrl")n({dataUrl:s.result,format:p});else if(t.resultType==="base64"){const m=s.result.split(",")[1];n({base64String:m,format:p})}l()}),s.readAsDataURL(c)}else n({webPath:URL.createObjectURL(c),format:p}),l()}),i.addEventListener("cancel",d=>{a(new Ct("User cancelled photos app")),l()})),i.accept="image/*",i.capture=!0,t.source===_t.Photos||t.source===_t.Prompt?i.removeAttribute("capture"):t.direction===qt.Front?i.capture="user":t.direction===qt.Rear&&(i.capture="environment"),i.click()}multipleFileInputExperience(t,n){let a=document.querySelector("#_capacitor-camera-input-multiple");const i=()=>{var l;(l=a.parentNode)===null||l===void 0||l.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input-multiple",a.type="file",a.hidden=!0,a.multiple=!0,document.body.appendChild(a),a.addEventListener("change",l=>{const d=[];for(let c=0;c<a.files.length;c++){const p=a.files[c];let s="jpeg";p.type==="image/png"?s="png":p.type==="image/gif"&&(s="gif"),d.push({webPath:URL.createObjectURL(p),format:s})}t({photos:d}),i()}),a.addEventListener("cancel",l=>{n(new Ct("User cancelled photos app")),i()})),a.accept="image/*",a.click()}_getCameraPhoto(t,n){return new Promise((a,i)=>{const l=new FileReader,d=t.type.split("/")[1];n.resultType==="uri"?a({webPath:URL.createObjectURL(t),format:d,saved:!1}):(l.readAsDataURL(t),l.onloadend=()=>{const c=l.result;n.resultType==="dataUrl"?a({dataUrl:c,format:d,saved:!1}):a({base64String:c.split(",")[1],format:d,saved:!1})},l.onerror=c=>{i(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Ue;const kn=pt("Camera",{web:()=>new Ue}),o=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Q=()=>new Date().toISOString().slice(0,10);function $t(e,t){const n=new Date(e||Q());return n.setDate(n.getDate()+Number(t||0)),n.toISOString().slice(0,10)}function I(e,t="₹"){const n=Number(e||0),a=n<0?"-":"",i=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${a}${t}${i}`}function ht(e,t="₹"){const n=Number(e||0);return n===0?`${t}0`:I(n,t)}function j(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function mt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let Ce;function B(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(Ce),Ce=setTimeout(()=>t.classList.remove("show"),2600))}function X(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function F({title:e="",html:t="",center:n=!1,onOpen:a=null}){T();const i=document.createElement("div");i.id="nbSheetBackdrop",i.className=`sheet-backdrop ${n?"center":""}`,i.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${o(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,i.addEventListener("click",d=>{d.target===i&&T()}),document.body.appendChild(i);const l=document.getElementById("nbSheetCloseBtn");return l&&(l.onclick=T),a&&a(i),i}function T(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function At({title:e,message:t,confirmLabel:n="Confirm",danger:a=!1}){return new Promise(i=>{F({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${o(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${a?"btn-danger":"btn-dark"}" id="nbConfirmOk">${o(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{T(),i(!1)},document.getElementById("nbConfirmOk").onclick=()=>{T(),i(!0)}}})})}async function ct(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await _n.open({url:e})}catch{window.open(e,"_blank")}}function bt(e,t="Nest Books Document"){var a;if((a=window.NestBooksNative)!=null&&a.printHtml){window.NestBooksNative.printHtml(e,t);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):B("Print preview opened")}function xt(e="invoice",t="",n=""){return`${([e,t,n].map(l=>String(l||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function wt(e="",t=""){const n=String(e||t||"Customer").trim(),a=String(t||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${a} - GST Invoice Manager.`}async function Sn(e){var l;const[{jsPDF:t},n]=await Promise.all([yt(()=>import("./jspdf.es.min-BQkgRMPR.js").then(d=>d.j),[],import.meta.url),yt(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),a=n.default||n,i=document.createElement("iframe");i.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(i);try{await new Promise($=>{let C=!1;const S=()=>{C||(C=!0,$())};i.onload=S;const x=i.contentDocument;x&&(x.open(),x.write(e),x.close()),setTimeout(S,180)});const d=i.contentDocument,c=Array.from((d==null?void 0:d.images)||[]);c.length&&await Promise.race([Promise.all(c.map($=>$.complete?Promise.resolve():new Promise(C=>{$.onload=C,$.onerror=C}))),new Promise($=>setTimeout($,1500))]),await new Promise($=>setTimeout($,60));const p=(d==null?void 0:d.querySelector(".sheet"))||(d==null?void 0:d.body),s=Math.max((p==null?void 0:p.scrollHeight)||1123,((l=d==null?void 0:d.body)==null?void 0:l.scrollHeight)||1123);i.style.height=`${s+40}px`;const m=await a(p,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:s+40}),b=new t({orientation:"portrait",unit:"pt",format:"a4"}),r=b.internal.pageSize.getWidth(),f=b.internal.pageSize.getHeight(),y=16,u=r-y*2,v=f-y*2,w=Math.floor(m.width*v/u);let P=0,N=0;for(;P<m.height;){const $=Math.min(w,m.height-P),C=document.createElement("canvas");C.width=m.width,C.height=$;const S=C.getContext("2d");S.fillStyle="#ffffff",S.fillRect(0,0,C.width,C.height),S.drawImage(m,0,P,m.width,$,0,0,m.width,$),N>0&&b.addPage();const x=$*u/m.width;b.addImage(C.toDataURL("image/jpeg",.94),"JPEG",y,y,u,x,void 0,"FAST"),P+=$,N+=1}const k=b.output("datauristring");return String(k||"").split(",")[1]||""}finally{i.remove()}}async function st({html:e,filename:t="invoice.pdf",title:n="Invoice PDF",text:a="",phone:i="",preferWhatsApp:l=!1}){var d;try{B("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),p=await Sn(e);if(!p)throw new Error("Empty PDF output");if((d=window.NestBooksNative)!=null&&d.sharePdfBase64){window.NestBooksNative.sharePdfBase64(p,c,a||"",i||"",!!l);return}try{const s=await Bn.writeFile({path:c,data:p,directory:re.Cache});await $n.share({title:n,text:a,url:s.uri,dialogTitle:l?"Send PDF via WhatsApp":n});return}catch{const s=atob(p),m=new Uint8Array(s.length);for(let y=0;y<s.length;y+=1)m[y]=s.charCodeAt(y);const b=new Blob([m],{type:"application/pdf"}),r=URL.createObjectURL(b),f=document.createElement("a");f.href=r,f.download=c,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(r),5e3),l?Vt(a||n,i):B(`Saved ${c}`)}}catch(c){B((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),l&&Vt(a||n,i)}}function Vt(e,t=""){const n=String(t||"").replace(/\D/g,""),a=n.length===10?`91${n}`:n,i=a?`https://wa.me/${a}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;ct(i)}function He({to:e="",subject:t="",body:n=""}){const a=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`;ct(a)}async function Ot(){try{const e=await kn.getPhoto({quality:75,allowEditing:!1,resultType:de.DataUrl,source:_t.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var i;const n=(i=t.files)==null?void 0:i[0];if(!n)return e(null);const a=new FileReader;a.onload=()=>e({dataBase64:a.result,filename:n.name}),a.readAsDataURL(n)},t.click()})}}function kt(e,t){if(!t||t==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),a=Q();return t==="today"?n===a:t==="month"?n.slice(0,7)===a.slice(0,7):t==="30d"?n>=$t(a,-30):!0}function Qt({title:e="Select",items:t=[],labelFn:n=d=>d.name||"",subFn:a=()=>"",placeholder:i="Type to search...",onSelect:l}){const d=document.getElementById("nbPickerBackdrop");d&&d.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${o(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${o(i)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const p=()=>c.remove();c.addEventListener("click",r=>{r.target===c&&p()}),document.getElementById("nbPickerCloseBtn").onclick=p;const s=document.getElementById("nbPickerList"),m=document.getElementById("nbPickerQuery");function b(r=""){const f=r.trim().toLowerCase(),y=t.filter(u=>f?`${n(u)} ${a(u)}`.toLowerCase().includes(f):!0).slice(0,60);s.innerHTML=y.length?y.map((u,v)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${v}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${o(n(u))}</div>
          ${a(u)?`<div class="text-xs muted">${o(a(u))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',s.querySelectorAll(".nb-pick-item").forEach(u=>{u.onclick=()=>{const v=y[Number(u.dataset.idx)];p(),v&&l&&l(v)}})}m.oninput=r=>b(r.target.value),b(""),setTimeout(()=>m.focus(),50)}const In=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,En=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,Pn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,Nn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,Cn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,Tn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,An=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,Dn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Fn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,qn=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,Ln=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Rn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,zn=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,On=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,Mn=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,jn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Un=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Hn=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Gn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Wn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Vn=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,D={invoices:In,retail:En,quotation:Pn,einvoice:Nn,eway:Cn,autosync:Tn,proforma:An,receipts:Dn,debitnote:Fn,creditnote:qn,challan:Ln,purchases:Rn,paymentsMade:zn,digitalSign:On,inventory:Mn,ledgers:jn,reports:Un,expenses:Hn,jobWork:Gn,payShop:Wn,payTax:Vn};function Jt(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function ne(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function vt(e,t="#EFF6FF",n="#2563EB",a=""){return`<div class="tile-icon ${a}" style="background:${t};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const K={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},ce="1.0.9",dt={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Qn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Dt=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],fe=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],ee=[0,5,12,18,28];function Jn(e,{onLoginSuccess:t}){let n="login";async function a(){const i=await at.getLastIdentifier();e.innerHTML=`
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
                  <input class="input" name="identifier" value="${o(i||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${o(W.serverUrl)}</strong><br>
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
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",a()},document.getElementById("tabRegBtn").onclick=()=>{n="register",a()},document.getElementById("serverCfgBtn").onclick=()=>Ge(a);const l=document.getElementById("loginForm");l&&(l.onsubmit=async c=>{var s;c.preventDefault();const p=document.getElementById("loginSubmitBtn");p.disabled=!0,p.textContent="Signing in...";try{const m=Object.fromEntries(new FormData(l).entries()),b=await _("/api/auth/login",{method:"POST",body:JSON.stringify(m),skipAuthRedirect:!0});W.token=b.token,W.businessId=String(((s=b.user)==null?void 0:s.business_id)||""),await at.setToken(b.token),await at.setBusinessId(W.businessId),await at.setLastIdentifier(m.identifier),B(`Welcome, ${b.user.name}`),await t()}catch(m){B(m.message)}finally{p.disabled=!1,p.textContent="Sign In to Nest Books"}});const d=document.getElementById("registerForm");d&&(d.onsubmit=async c=>{var s;c.preventDefault();const p=document.getElementById("regSubmitBtn");p.disabled=!0,p.textContent="Creating account...";try{const m=Object.fromEntries(new FormData(d).entries()),b=await _("/api/auth/register",{method:"POST",body:JSON.stringify(m),skipAuthRedirect:!0});W.token=b.token,W.businessId=String(((s=b.user)==null?void 0:s.business_id)||""),await at.setToken(b.token),await at.setBusinessId(W.businessId),await at.setLastIdentifier(m.email||m.mobile),B("Account created"),await t()}catch(m){B(m.message)}finally{p.disabled=!1,p.textContent="Create Nest Books Account"}})}a()}function Ge(e=null){F({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${o(W.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Qn.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${o(t.url)}">${o(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(a=>{a.onclick=()=>{t.value=a.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const a=await wn(t.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${o(a.version||"1.0.0")})</span>`}catch(a){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${o(a.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const a=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(a))return B("Enter a valid http:// or https:// URL");W.serverUrl=a,await at.setServerUrl(a),T(),B("Server URL saved"),e&&e()}}})}function Mt(e,t="einvoice"){var a,i;const n=((i=(a=e.boot)==null?void 0:a.business)==null?void 0:i.id)||"1";return t==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function We(e){try{return!!localStorage.getItem(Mt(e,"einvoice"))}catch{return!1}}function Ve(e){try{return!!localStorage.getItem(Mt(e,"eway"))}catch{return!1}}function Rt(){F({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{T(),ct(dt.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{T(),ct(dt.whatsappUrl)}}})}function Qe(e,{title:t,targetScreen:n}){F({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${t}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${D.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${D.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{T(),e.navigate(n)}}})}function Je(e){Qe(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Ye(e){Qe(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function pe(e,t,n,a){return`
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

      <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">${o(t)}</h2>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-gstin" value="${o(n)}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-user" value="${o(a)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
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
    </form>`}function Ke(e,t,n,a,i){document.getElementById("portalBackBtn").onclick=()=>t.back(),document.getElementById("portalHelpBtn").onclick=()=>Rt(),e.querySelectorAll(".p-call-help").forEach(l=>{l.onclick=()=>Rt()}),e.querySelectorAll(".p-toggle-pass").forEach(l=>{l.onclick=()=>{const d=l.parentElement.querySelector(".p-pass");d&&(d.type=d.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(l=>{l.onsubmit=d=>{d.preventDefault();const c=l.querySelector(".p-gstin").value.trim().toUpperCase(),p=l.querySelector(".p-user").value.trim(),s=l.querySelector(".p-pass").value;if(c.length<15)return B("Enter a valid 15-character GSTIN");if(!p||!s)return B("Enter Username and Password");localStorage.setItem(Mt(t,n),JSON.stringify({gstin:c,username:p,linkedAt:new Date().toISOString()})),B(i),t.navigate(a)}})}function Yn(e,t){var i;const n=((i=t.boot)==null?void 0:i.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(Mt(t,"einvoice"))||"{}")}catch{a={}}e.innerHTML=`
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
    </div>`,Ke(e,t,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function Kn(e,t){var l;const n=((l=t.boot)==null?void 0:l.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(Mt(t,"eway"))||"{}")}catch{a={}}const i=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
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
              <div style="font-weight:800">${o(n.gstin||"22AQRPA5730G1Z4")}</div>
              <div style="font-weight:700">${o(n.name||"NEST BOOKS ENTERPRISES")}</div>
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
          ${i.map(([d,c,p,s])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${s?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${s}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${p};display:grid;place-items:center;font-size:28px">${d}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${c}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${pe("ewb2","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,Ke(e,t,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function Ze(e=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${o(e)}</div>`:""}
      </div>
    </div>`}function Zn(e,t){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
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
          ${Ze()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${n.map(([a,i,l])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${a}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${i}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>t.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Rt(),document.getElementById("bcSetupNowBtn").onclick=()=>t.navigate("autosync-integration")}function Xn(e,t){var c,p;const n=((c=t.boot)==null?void 0:c.business)||{},a=((p=t.boot)==null?void 0:p.current_user)||{},i=n.phone||a.mobile||a.email||"Business Account";e.innerHTML=`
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
          ${Ze("For Business")}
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
              ${o((n.name||"NB").slice(0,2).toUpperCase())}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:#111827">${o(i)}</div>
              <div class="text-sm muted">${o(n.name||"Nest Books Business")}</div>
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>t.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Rt(),document.getElementById("bcTermsLink").onclick=s=>{s.preventDefault(),s.stopPropagation(),F({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>T()}})};const l=document.getElementById("bcAgreeChk"),d=document.getElementById("bcProceedBtn");l.onchange=()=>{d.disabled=!l.checked,d.style.opacity=l.checked?"1":"0.55"},d.onclick=async()=>{if(l.checked){d.disabled=!0,d.textContent="Connecting...";try{await _("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await t.reloadBoot(),B("Bharat Connect Autosync enabled"),t.navigate("tax-settings")}catch(s){B(s.message||"Could not enable Autosync"),d.disabled=!1,d.textContent="Proceed"}}}}async function Te(e,t){var c,p,s,m,b;const n=((c=t.boot)==null?void 0:c.business)||{},a=!!(n.gstin||"").trim(),i=[{label:"e-Invoice",screen:"module-einvoice",img:D.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:D.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:D.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:D.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:D.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:D.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:D.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:D.challan}],l=[{label:"Purchases",screen:"purchases",img:D.purchases},{label:"Payments Made",screen:"payments-made",img:D.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:D.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:D.inventory},{label:"Ledgers",screen:"ledgers",img:D.ledgers},{label:"Reports",screen:"reports",img:D.reports},{label:"Expenses",screen:"expenses",img:D.expenses},{label:"Job Work",screen:"module-job-work",img:D.jobWork,badge:"New"}];let d=null;try{d=await _("/api/dashboard")}catch{d=null}e.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${o(n.name||"Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${a?"reg":"unreg"}">
            ${a?`GST · ${o(n.gstin)}`:"Unregistered"}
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
          ${ne(D.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${ne(D.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${ne(D.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${i.map(r=>`
            <button type="button" class="action-tile" data-nav="${r.screen}">
              ${r.badge?`<span class="badge-new">${r.badge}</span>`:""}
              ${Jt(r.img,o(r.label))}
              <span class="tile-label">${o(r.label)}</span>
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
          ${l.map(r=>`
            <button type="button" class="action-tile" data-nav="${r.screen}">
              ${r.badge?`<span class="badge-new">${r.badge}</span>`:""}
              ${Jt(r.img,o(r.label))}
              <span class="tile-label">${o(r.label)}</span>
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
          <div class="kpi-pill"><span>You Will Receive</span><strong>${d?ht(((p=d.kpis)==null?void 0:p.receivables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${d?ht(((s=d.kpis)==null?void 0:s.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${d?ht(((m=d.kpis)==null?void 0:m.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${d?ht(((b=d.kpis)==null?void 0:b.gst_payable)??0):"—"}</strong></div>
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
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Yt(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(r=>{r.onclick=()=>{const f=r.dataset.nav;if(f==="module-einvoice"&&!We(t)){Je(t);return}if(f==="module-eway-bill"&&!Ve(t)){Ye(t);return}t.navigate(f)}})}function ta(e,t){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",D.invoices],["Retail Invoices","retail",D.retail],["Quotations","quotations",D.quotation],["Proforma Invoices","module-proforma",D.proforma],["Delivery Challans","module-delivery-challans",D.challan],["Payment Receipts","payment-receipts",D.receipts],["Credit Notes","module-credit-notes",D.creditnote],["Sales Debit Notes","module-sales-debit-note",D.debitnote],["Sales Orders","sales-orders",D.invoices],["e-Invoice","module-einvoice",D.einvoice],["e-Way Bills","module-eway-bill",D.eway],["Export Invoices","module-export-invoice",D.proforma],["Recurring Invoices","module-recurring-invoices",D.autosync],["Refund Vouchers","module-refund-vouchers",D.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",D.purchases],["Purchase Orders","purchase-orders",D.purchases],["Debit Notes","module-debit-notes",D.debitnote],["Payments Made","payments-made",D.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",D.paymentsMade],["Expenses","expenses",D.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",D.reports],["Inventory & Stock","inventory",D.inventory],["Party Ledgers","ledgers",D.ledgers],["Masters (Party & Item)","masters",D.retail],["Banking & Cash","banking",D.expenses],["Accounting","accounting",D.ledgers],["Financial Reports","reports",D.reports],["Job Work","module-job-work",D.jobWork],["Digital Signature","digital-signature",D.digitalSign],["Manage Staff","staff",D.paymentsMade],["GST Filing","gst-filing",D.einvoice],["Restore Deleted Docs","restore-deleted",D.autosync]]}];e.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${n.map(a=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${o(a.title)}</h2>
          <div class="action-grid-3">
            ${a.items.map(([i,l,d])=>`
              <button type="button" class="action-tile" data-nav="${l}">
                ${Jt(d,o(i))}
                <span class="tile-label">${o(i)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(a=>{a.onclick=()=>{const i=a.dataset.nav;if(i==="module-einvoice"&&!We(t)){Je(t);return}if(i==="module-eway-bill"&&!Ve(t)){Ye(t);return}t.navigate(i)}})}function Yt(e){var a,i,l;const t=((a=e.boot)==null?void 0:a.businesses)||[],n=(l=(i=e.boot)==null?void 0:i.business)==null?void 0:l.id;F({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${t.map(d=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${d.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${d.id===n?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${o(d.name)}</div>
              <div class="text-xs muted">${o(d.state||"India")} · ${d.gstin?o(d.gstin):"Unregistered"}</div>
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
            <div class="field"><label>State</label><select class="select" name="state">${Dt.map(d=>`<option ${d==="Maharashtra"?"selected":""}>${o(d)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const p=Number(c.dataset.id);await _("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:p})}).catch(()=>{}),W.businessId=String(p),await at.setBusinessId(W.businessId),T(),B("Switched active business"),await e.reloadBoot(),e.rerender()}});const d=document.getElementById("addCompanyForm");d&&(d.onsubmit=async c=>{c.preventDefault();const p=Object.fromEntries(new FormData(d).entries()),s=await _("/api/businesses",{method:"POST",body:JSON.stringify(p)});W.businessId=String(s.id),await at.setBusinessId(W.businessId),T(),B("New business created"),await e.reloadBoot(),e.rerender()})}})}async function ea(e,t){let n="fy",a="sales",i="2026-04-01",l=Q();function d(m){n=m;const b=Q();m==="month"?(i=`${b.slice(0,7)}-01`,l=b):m==="30d"?(i=$t(b,-30),l=b):(i="2026-04-01",l=b),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const m=await _(`/api/dashboard?from=${encodeURIComponent(i)}&to=${encodeURIComponent(l)}`),b=m.kpis||{},r=m.trend||[];s(m,b,r)}catch(m){B(m.message)}}function p(m,b){const r=m.map(P=>Number(P[b]||0)),f=Math.max(1,...r),y=320,u=130,v=Math.max(12,Math.floor((y-24)/Math.max(1,m.length))-6),w=m.map((P,N)=>{const k=14+N*((y-28)/Math.max(1,m.length)),$=Math.max(3,Number(P[b]||0)/f*86),C=98-$,S=b==="sales"?"#f5c518":b==="purchases"?"#2563eb":b==="collections"?"#16a34a":"#ea580c";return`<rect x="${k.toFixed(1)}" y="${C.toFixed(1)}" width="${v}" height="${$.toFixed(1)}" rx="4" fill="${S}" />
              <text x="${(k+v/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${o((P.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${y} ${u}" style="width:100%;height:140px;display:block">${w}</svg>`}function s(m,b,r){const f=m.outstanding_receivables||[],y=m.outstanding_payables||[],u=r.reduce((N,k)=>N+Number(k.sales||0),0),v=r.reduce((N,k)=>N+Number(k.purchases||0),0),w=r.reduce((N,k)=>N+Number(k.collections||0),0),P=r.reduce((N,k)=>N+Number(k.expenses||0),0);e.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${j(i)} → ${j(l)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${I(b.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${I(b.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${I(b.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${I(b.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${ht(b.sales??u)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${ht(b.purchases??v)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${ht(b.collections??w)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${ht(b.expenses??P)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(N=>`<button type="button" class="filter-chip ${a===N?"active":""}" data-trend="${N}">${N[0].toUpperCase()+N.slice(1)}</button>`).join("")}
          </div>
          ${r.length?p(r,a):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${f.length})</h2>
          ${f.length?f.slice(0,6).map(N=>`
            <div class="list-row">
              <div><div class="fw-700">${o(N.customer_name||N.number)}</div><div class="text-xs muted">${o(N.number)} · Due ${j(N.due_date)}</div></div>
              <strong style="color:#16a34a">${I(N.balance??N.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${y.length})</h2>
          ${y.length?y.slice(0,6).map(N=>`
            <div class="list-row">
              <div><div class="fw-700">${o(N.supplier_name||N.number)}</div><div class="text-xs muted">${o(N.number)} · ${j(N.purchase_date)}</div></div>
              <strong style="color:#dc2626">${I(N.balance??N.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(N=>{N.onclick=()=>d(N.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(N=>{N.onclick=()=>{a=N.dataset.trend,s(m,b,r)}})}c()}async function na(e,t){let n="overview";async function a(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${X(4)}</div>`;try{const[l,d,c,p]=await Promise.all([_("/api/payments"),_("/api/invoices"),_("/api/purchases"),_("/api/dashboard")]);i(l,d,c,p)}catch(l){B(l.message)}}function i(l,d,c,p){var A,q,O;const s=((A=t.boot)==null?void 0:A.business)||{},m=l.filter(g=>g.party_type==="customer"),b=l.filter(g=>g.party_type==="supplier"),r=d.filter(g=>Number(g.grand_total)>Number(g.paid_amount||0)&&g.status!=="Cancelled"),f=c.filter(g=>Number(g.grand_total)>Number(g.paid_amount||0)),y=m.reduce((g,R)=>g+Number(R.amount||0),0),u=b.reduce((g,R)=>g+Number(R.amount||0),0),v=Number(((q=p==null?void 0:p.kpis)==null?void 0:q.gst_payable)??((O=p==null?void 0:p.cards)==null?void 0:O.gstToPay)??0),w=[["Credit Card Bill...","Business Card Bill",K.wallet],["Mobile Prepaid","Prepaid Plans",K.billPhonePre],["Mobile Postpaid","Monthly Postpaid",K.billPhonePost],["FASTag","Fleet Tolls",K.truck],["Electricity","Office Power Utility",K.bulb],["Insurance (Health /...","Business & Health Cover",K.shield],["DTH","TV Services",K.dish],["Broadband Postpaid","Internet / Leased Line",K.router]];e.innerHTML=`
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
              <img src="${D.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${I(v)}</div>
              </div>
              <img src="${D.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${w.map(([g,R,z])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${o(g)}" data-desc="${o(R)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${z}</svg>
                  </div>
                  <span class="tile-label">${o(g)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${I(y)} · Due: ${r.length} invoices</div>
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
                <div><div style="font-size:11px;font-weight:800;color:#111827">${o(s.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${D.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${D.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${D.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${D.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${D.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${D.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${D.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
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
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${r.length+f.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${l.length?l.map(g=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${o(g.party_name||"-")} <span class="chip ${g.party_type==="customer"?"chip-paid":"chip-unpaid"}">${g.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${j(g.payment_date)} · ${o(g.payment_mode||g.mode||"Bank")} ${g.reference?`· Ref: ${o(g.reference)}`:""}</div>
                </div>
                <strong style="color:${g.party_type==="customer"?"#16a34a":"#dc2626"}">${I(g.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${l.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${r.length+f.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${r.length})</h2>
            ${r.length?r.map(g=>{const R=Number(g.grand_total)-Number(g.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${o(g.customer_name)}</div>
                    <div class="text-xs muted">${o(g.number)} · Total ${I(g.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${I(R)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${g.id}" data-cid="${g.customer_id}" data-due="${R}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${f.length})</h2>
            ${f.length?f.map(g=>{const R=Number(g.grand_total)-Number(g.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${o(g.supplier_name)}</div>
                    <div class="text-xs muted">${o(g.number)} · ${j(g.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${I(R)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${g.supplier_id}" data-due="${R}" data-id="${g.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>gt("customer",{},a,t);const P=document.getElementById("payProfileBtn");P&&(P.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(g=>{g.onclick=()=>{n=g.dataset.tab,i(l,d,c,p)}});const N=document.getElementById("openPayHistoryTab");N&&(N.onclick=()=>{n="history",i(l,d,c,p)});const k=document.getElementById("actBizPayBtn");k&&(k.onclick=()=>gt("supplier",{},a,t));const $=document.getElementById("actCollectBtn");$&&($.onclick=()=>gt("customer",{},a,t));const C=document.getElementById("actPayLinkBtn");C&&(C.onclick=()=>aa(s,r));const S=document.getElementById("actTaxBtn");S&&(S.onclick=()=>t.navigate("gst-filing"));const x=document.getElementById("promoCreateInvBtn");x&&(x.onclick=()=>t.navigate("invoice-create"));const E=(g,R)=>{F({title:`${g} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${o(g)} (${o(R)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},h=document.getElementById("bbpsFeeInfoBtn");h&&(h.onclick=()=>E("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(g=>{g.onclick=()=>E(g.dataset.service,g.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(g=>{g.onclick=()=>gt("customer",{party_id:g.dataset.cid,document_id:g.dataset.id,amount:g.dataset.due},a,t)}),e.querySelectorAll(".pay-sup-btn").forEach(g=>{g.onclick=()=>gt("supplier",{party_id:g.dataset.sid,document_id:g.dataset.id,amount:g.dataset.due},a,t)})}a()}function gt(e,t={},n,a){var l,d;const i=e==="customer"?((l=a.boot)==null?void 0:l.customers)||[]:((d=a.boot)==null?void 0:d.suppliers)||[];F({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${i.map(c=>`<option value="${c.id}" ${String(c.id)===String(t.party_id||"")?"selected":""}>${o(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${o(t.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${Q()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async p=>{p.preventDefault();const s=Object.fromEntries(new FormData(c).entries());s.party_type=e,t.document_id&&(s.document_id=Number(t.document_id)),await _("/api/payments",{method:"POST",body:JSON.stringify(s)}),T(),B("Payment saved & synced"),n&&n()}}})}function aa(e,t){const n=(e.upi_id||"").trim();F({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${o(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(a=>`<option value="${Number(a.grand_total)-Number(a.paid_amount||0)}" data-no="${o(a.number)}">${o(a.number)} · ${o(a.customer_name)} (${I(Number(a.grand_total)-Number(a.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const a=document.getElementById("closeUpiMissing");if(a){a.onclick=T;return}const i=document.getElementById("upiInvSel"),l=document.getElementById("upiAmtInput");i.onchange=()=>{i.value&&(l.value=Number(i.value).toFixed(2))};const d=()=>{const c=Number(l.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!l.value)return B("Enter amount");const c=d();Vt(`Hello, please pay ₹${l.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!l.value)return B("Enter amount");ct(d())}}})}async function ia(e,t){var d,c;const n=((d=t.boot)==null?void 0:d.business)||{},a=((c=t.boot)==null?void 0:c.current_user)||{},i=Lt(n.logo_url),l=[["Invoices","invoice",D.invoices,""],["Quotations","quotation",D.quotation,""],["Purchases","purchase",D.purchases,""],["E-Invoices","einvoice",D.einvoice,"Setup"],["eWay Bills","ewaybill",D.eway,"Setup"],["Debit Note","debit-note",D.debitnote,""],["Credit Note","credit-note",D.creditnote,""],["Payment Receipts","payment-receipt",D.receipts,""],["Delivery Challan","delivery-challan",D.challan,""]];e.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${o(a.name||"Owner")} · ${o(a.role||"Owner")}</div>
        </div>
        <button type="button" class="btn btn-sm" style="background:#171022;color:#fff" id="switchCompSettingsBtn">Switch Company</button>
      </div>
    </div>

    <div class="settings-float-card">
      <div class="company-profile-top" style="justify-content:space-between">
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800">${o(n.name||"My Company")}</div>
          <div class="text-xs muted">${n.gstin?`GSTIN: ${o(n.gstin)}`:"GST Unregistered"}</div>
          <div class="text-xs muted">${o(n.phone||"")} ${n.email?`· ${o(n.email)}`:""}</div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" style="background:#fef3c7;color:#92400e;min-height:30px;padding:4px 10px" id="addMoreBizBtn">+ Add More Details</button>
            <button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:4px 10px" id="editBizProfileBtn">Edit Profile</button>
          </div>
        </div>
        <button type="button" class="company-logo-box" style="border-radius:50%;width:68px;height:68px" id="uploadLogoBtn">
          ${i?`<img src="${o(i)}" alt="${o(n.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${o(n.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${o(a.email||a.mobile||"Account")})</span></span><span>›</span></button>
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
          ${l.map(([p,s,m,b])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${s}" data-label="${o(p)}">
              ${b?`<span class="badge-new">${b}</span>`:""}
              ${Jt(m,o(p))}
              <span class="tile-label">${o(p)}</span>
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
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Yt(t),document.getElementById("setCompanyBtn").onclick=()=>Yt(t),document.getElementById("editBizProfileBtn").onclick=()=>ae(t),document.getElementById("addMoreBizBtn").onclick=()=>ae(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const p=await Ot();if(p)try{const s=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:p.dataBase64,folder:"logos",filename:p.filename})});await _("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:s.url})}),B("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(s){B(s.message)}},document.getElementById("setProfileBtn").onclick=()=>F({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${o(a.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${o(a.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${o(a.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${o(a.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${o(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>ae(t)}}),document.getElementById("setPasswordBtn").onclick=()=>sa(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>oa(),document.getElementById("setPrefixBtn").onclick=()=>la(t),document.getElementById("setFyBtn").onclick=()=>ra(),document.getElementById("setPrintBtn").onclick=()=>da(t),document.getElementById("setBankBtn").onclick=()=>ca(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>pa(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>ma(t),document.getElementById("setServerBtn").onclick=()=>Ge(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var p,s;B("Checking for latest updates..."),window.__nbOtaStatus=(m,b)=>{m==="up_to_date"?B(`Already on latest version (${b||ce})`):m==="downloading"?B(`Downloading update v${b||""}...`):m==="native_apk_required"?B("New APK update available on website Settings"):m==="error"&&B(`Update check failed: ${b||"offline"}`)},(p=window.NestBooksNative)!=null&&p.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(s=window.NestBooksNative)!=null&&s.checkOtaUpdate||B("Refreshed latest data"),t.rerender()}catch(m){B((m==null?void 0:m.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(p=>{p.onclick=()=>ua(p.dataset.key,p.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>F({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>F({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${o(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await At({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function ae(e,t=!1){var a;const n=((a=e.boot)==null?void 0:a.business)||{};F({title:t?"Additional Business Details":"Edit Company Profile",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${o(n.name||"")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${o(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${o(n.pan||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${Dt.map(i=>`<option ${i===n.state?"selected":""}>${o(i)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${o(n.phone||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${o(n.email||"")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${o(n.website||"")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${o(n.address||"")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${o(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const i=document.getElementById("editBizSheetForm");i.onsubmit=async l=>{l.preventDefault();const d={...n,...Object.fromEntries(new FormData(i).entries())};await _("/api/business",{method:"PUT",body:JSON.stringify(d)}),T(),B("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function sa(){F({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await _("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),T(),B("Password updated")}catch(n){B(n.message)}}}})}async function oa(){const e=await _("/api/template-settings");let t="invoice";function n(){const a=e[t]||{},i=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];F({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([l,d])=>`<option value="${l}" ${t===l?"selected":""}>${d}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${i.map(([l,d])=>`<option value="${l}" ${(a.template_key||"classic")===l?"selected":""}>${o(d)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${o(a.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${o(a.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${a.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${a.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${a.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${a.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${a.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${o(a.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=d=>{t=d.target.value,n()};const l=document.getElementById("tplForm");l.onsubmit=async d=>{d.preventDefault();const c={doc_type:t,template_key:l.template_key.value,accent_color:l.accent_color.value,header_label:l.header_label.value,footer_note:l.footer_note.value,show_logo:l.show_logo.checked,show_hsn:l.show_hsn.checked,show_gst_breakup:l.show_gst_breakup.checked,show_bank_details:l.show_bank_details.checked,show_signature:l.show_signature.checked,show_terms:!0};await _("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),T(),B("Template saved & synced")}}})}n()}async function la(e){const t=await _("/api/prefix-settings");F({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([a,i,l])=>`<div class="field"><label>${o(i)}</label><input class="input" name="${a}" value="${o(t[a]??l)}" placeholder="${l}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const a=document.getElementById("pfxForm");a.onsubmit=async i=>{i.preventDefault(),await _("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(a).entries()))}),T(),B("Prefix settings synced"),await e.reloadBoot()}}})}async function ra(){const e=await _("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");F({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async a=>{a.preventDefault(),await _("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),T(),B("Sequence reset setting saved")}}})}async function da(e){const t=await _("/api/format-settings");F({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${t.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${t.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async a=>{a.preventDefault(),await _("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),T(),B("Print format saved"),await e.reloadBoot()}}})}function ca(e){var n;const t=((n=e.boot)==null?void 0:n.business)||{};F({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${o(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${o(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("bankSetForm");a.onsubmit=async i=>{i.preventDefault(),await _("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(a).entries())})}),T(),B("Bank details synced"),await e.reloadBoot()}}})}async function pa(){const e=await _("/api/auto-payment-reminder");F({title:"Auto Payment Reminders & Notifications",html:`
      <form id="remForm">
        <div class="list-row">
          <div><div class="fw-700">Enable Auto Payment Reminders</div><div class="text-xs muted">Remind buyers about pending invoices around due date</div></div>
          <label class="switch"><input type="checkbox" name="enabled" ${Number(e.enabled)?"checked":""}><span class="slider"></span></label>
        </div>
        <div class="row-2" style="margin-top:12px">
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="before_due_days" value="${o(e.before_due_days??3)}"></div>
          <div class="field"><label>Follow-up Overdue (Days)</label><input class="input" type="number" name="after_due_days" value="${o(e.after_due_days??7)}"></div>
        </div>
        <div class="list-row"><span>Remind on WhatsApp</span><label class="switch"><input type="checkbox" name="send_whatsapp" ${Number(e.send_whatsapp??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Email</span><label class="switch"><input type="checkbox" name="send_email" ${Number(e.send_email??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Due Date</span><label class="switch"><input type="checkbox" name="on_due_date" ${Number(e.on_due_date??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:10px"><label>Message Template</label><textarea class="textarea" name="message_template">${o(e.message_template||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async n=>{n.preventDefault(),await _("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),T(),B("Reminder settings saved")}}})}async function ua(e,t){const a=(await _("/api/document-settings"))[e]||{};F({title:`${t} Settings`,html:`
      <form id="singleDocSetForm">
        ${e==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${a.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${a.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${a.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${a.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${a.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${a.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${o(t)} Settings</button>
      </form>`,onOpen:()=>{const i=document.getElementById("singleDocSetForm");i.onsubmit=async l=>{l.preventDefault();const d={...a,cash_discount:i.cash_discount.checked,additional_charges:i.additional_charges.checked,round_off:i.round_off.checked,show_signature:i.show_signature.checked};i.receive_payment&&(d.receive_payment=i.receive_payment.checked),i.party_balance&&(d.party_balance=i.party_balance.checked),await _("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:d})}),T(),B(`${t} settings synced`)}}})}function ma(e){let t="customers";function n(){var l,d,c;const i=(t==="customers"?((l=e.boot)==null?void 0:l.customers)||[]:t==="suppliers"?((d=e.boot)==null?void 0:d.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(p=>`<option value="${p.id}">${o(p.name)}</option>`).join("");F({title:"Merge Duplicate Records",html:`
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
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(s=>{s.onclick=()=>{t=s.dataset.mt,n()}});const p=document.getElementById("mergeForm");p.onsubmit=async s=>{s.preventDefault();const m=Number(p.source_id.value),b=Number(p.target_id.value);if(!m||!b||m===b)return B("Select two different records to merge");await At({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await _(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:m,target_id:b,duplicate_id:m,primary_id:b})}),T(),B("Records merged & synced"),await e.reloadBoot())}}})}n()}const ba=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],va=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function ge(e){F({title:"Talk To Our Expert",center:!0,html:`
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
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>ct(dt.phoneHref),document.getElementById("supWaBtn").onclick=()=>ct(dt.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>ct(`${dt.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{T(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{T(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{T(),e.navigate("help-center")}}})}function ya(e,t){e.innerHTML=`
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
        ${va.map(([n,a])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${o(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${o(a)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${ba.map(([n,a])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${o(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${o(a)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>ge(t),document.getElementById("hcPhone").onclick=()=>ct(dt.phoneHref),document.getElementById("hcEmail").onclick=()=>ct(dt.mailtoHref),document.getElementById("hcWa").onclick=()=>ct(dt.whatsappUrl)}const ie={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Ae(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const n=String(e||"").replace(/\s*\(New\)$/i,"").trim();return ie[n]||ie[Object.keys(ie).find(a=>a.toLowerCase()===n.toLowerCase())]||"-"}function fa(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],a=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],i=b=>b<20?n[b]:`${a[Math.floor(b/10)]}${b%10?" "+n[b%10]:""}`,l=b=>{const r=Math.floor(b/100),f=b%100;return`${r?n[r]+" Hundred":""}${r&&f?" ":""}${f?i(f):""}`.trim()};let d=[];const c=Math.floor(t/1e7),p=Math.floor(t%1e7/1e5),s=Math.floor(t%1e5/1e3),m=t%1e3;return c&&d.push(`${i(c)} Crore`),p&&d.push(`${i(p)} Lakh`),s&&d.push(`${i(s)} Thousand`),m&&d.push(l(m)),`${d.join(" ")} Rupees Only`}function Et(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function ga(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const n=String(e),a=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),i=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),l=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),d=n.match(/Branch[:\s-]*([^\n,|]+)/i),c=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:a?a[1].trim():n.trim(),ifsc:i?i[1].trim():"-",bank:l?l[1].trim():"-",branch:d?d[1].trim():"-"}}const ue={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!0,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!0,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function he(){try{const e=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...ue,...e}}catch{return{...ue}}}function De(e={}){const t={...he(),...e};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(t))}catch{}return t}function ha(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...ue}}function ot(e,t={},n="Tax Invoice",a=""){var z;const i=he();let l=a;if(!l)try{if(n==="Credit Note"||n==="Sales Return")l=localStorage.getItem("nb_cn_template")||"Classic";else if(n==="Purchase Invoice"||n==="Bill Of Supply")l=localStorage.getItem("nb_pur_template")||"Classic";else{const H=n==="Quotation"?"nb_quotation_template":n==="Debit Note"||n==="Purchase Return"?"nb_dn_template":n==="Delivery Challan"||n==="Inward Delivery Challan"?"nb_dc_template":"nb_invoice_template";l=localStorage.getItem(H)||localStorage.getItem("nb_invoice_template")||"Classic"}}catch{l="Classic"}const d=String(l||"Classic").toLowerCase(),c=Lt(t.logo_url),p=Lt(e.signature_url||""),s=e.items||[],m=Number(e.igst_total||0)>0,b=s.reduce((H,Y)=>H+Number(Y.quantity||0),0),r=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),f=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},y=ga(f.bank||t.bank_details,t.name),u=t.state||"",v=e.place_of_supply||e.customer_state||u,w=Ae(u,t.gstin),P=Ae(v,e.customer_gstin),N=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,k=String(N).split(/\r?\n/).filter(Boolean).map(H=>`<div>${o(H)}</div>`).join(""),$=Math.max(0,11-s.length),C=s.map((H,Y)=>{const et=Number(H.quantity||0),M=Number(H.rate||0),G=Number(H.gst_rate||0),J=Number(H.taxable_amount??et*M),Z=Number(H.cgst??(m?0:J*G/200)),V=Number(H.sgst??(m?0:J*G/200)),tt=Number(H.igst??(m?J*G/100:0)),lt=Number(H.total??J+Z+V+tt);return`
      <tr>
        <td class="c">${Y+1}</td>
        <td><strong>${o(H.product_name||H.description||"Item")}</strong>${H.description&&H.product_name?`<br><span class="muted">${o(H.description)}</span>`:""}</td>
        <td class="c">${o(H.hsn_sac||"-")}</td>
        <td class="r">${Et(et)}</td>
        <td class="c">${o(H.unit||"PCS")}</td>
        <td class="r">${Et(M)}</td>
        <td class="r">${I(J)}</td>
        ${m?`
          <td class="r">${G.toFixed(2)}%</td>
          <td class="r">${I(tt)}</td>
        `:`
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${I(Z)}</td>
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${I(V)}</td>
        `}
        <td class="r"><strong>${I(lt)}</strong></td>
      </tr>`}).join("")+Array.from({length:$}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${m?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),S=d==="tally",x=d==="clean",E=d==="detailed"||d==="modern",h=d==="minimal";if((n==="Delivery Challan"||n==="Inward Delivery Challan")&&!S&&!x&&!E&&!h){const H=nt=>new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(nt||0)),Y=s.map((nt,an)=>{const xe=Number(nt.quantity||0),we=Number(nt.rate||0),_e=Number(nt.taxable_amount??xe*we),sn=Number(nt.total??_e);return`
        <tr>
          <td class="c">${an+1}</td>
          <td><strong>${o(nt.product_name||nt.description||"Item")}</strong>${nt.description&&nt.product_name?`<br><span class="muted">${o(nt.description)}</span>`:""}</td>
          <td class="c">${Et(xe)}</td>
          <td class="c">${o(nt.unit||"")}</td>
          <td class="r">${H(we)}</td>
          <td class="r">${H(_e)}</td>
          <td class="r"><strong>${H(sn)}</strong></td>
        </tr>`}).join(""),et=Math.max(0,14-s.length),M=Array.from({length:et}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),G=i.show_business_slogan?i.business_slogan||"Thank you for doing business with us":"",J=i.show_bottom_slogan?i.bottom_slogan||"Thank you for your business":"",Z=n.toUpperCase(),V=n==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",tt=n==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",lt=e.terms_conditions||t.terms_conditions||"1. This is an electronically generated document. 2. All disputes are subject to buyer city jurisdiction.",rt=String(lt).split(/\r?\n/).filter(Boolean).map(nt=>`<div>${o(nt)}</div>`).join(""),St=Number(e.taxable_total??e.grand_total??0),It=Number(e.grand_total??St);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${o(n)} - ${o(e.number||"")}</title>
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
      ${G?`<div class="slogan-top">${o(G)}</div>`:""}
      <div class="sheet">
        <div class="hdr">
          <div class="hdr-name">${o(t.name||"Nest Books")}</div>
          <div class="hdr-sub">${o(t.address||u||"")}</div>
          <div class="hdr-contact">${t.phone?`📞 ${o(t.phone)}`:""}${t.email?` &nbsp; ✉ ${o(t.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${o(Z)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${V}</span><strong>${o(e.number||"1")}</strong></div>
          <div class="meta-row"><span>${tt}</span><strong>${j(e.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${o(u||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${o(e.customer_name||"Cash Sale")}</div>
          ${e.billing_address?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${o(e.billing_address)}</div>`:""}
          <span class="state-pill">State Code : ${o(P||"None")}</span>
        </div>
        <div class="items-wrap">
          <div class="wm-layer"><div class="wm-text">${o(t.name||"Nest Books")}</div></div>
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
                <td class="c">${Et(b)}</td>
                <td></td>
                <td></td>
                <td class="r">${St.toFixed(2)}</td>
                <td class="r">${H(It)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${o(numberToWords(It))} /-</div>
            </div>
            ${i.show_terms?`
              <div class="terms-box">
                <div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>
                ${rt}
              </div>
            `:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${H(St)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${H(It)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${o(t.name||"Nest Books")}</div>
              </div>
              ${i.show_signature&&e.include_signature!==0&&p?`<img src="${o(p)}" alt="Signature" style="max-height:42px;margin:4px auto">`:'<div style="height:36px"></div>'}
              <div>
                <div class="sig-line"></div>
                <div>Authorised Signatory</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      ${J?`<div class="footer-note">${o(J)}</div>`:""}
      <div class="made-pill">Document Made From &nbsp;<strong>Nest Books</strong></div>
    </body></html>`}const q=S?"#f8fafc":"#dbeafe",O=x||h?"#cbd5e1":"#1e293b",g=`
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
    .sheet { border: ${x||h?"none":`1.5px solid ${O}`}; width: 100%; min-height: 1020px; display: flex; flex-direction: column; background: #fff; }
    .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: ${x?"2px solid #1e3a8a":`1.5px solid ${O}`}; gap: 12px; }
    .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { flex: 1; text-align: ${x||E?"left":"center"}; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid ${O}; background: ${q}; }
    .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
    .copy-box { width: 170px; border-left: 1px solid ${O}; background: ${S?"#fff":"#eff6ff"}; font-size: 9.5px; }
    .copy-row { display: flex; align-items: center; border-bottom: 1px solid #94a3b8; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 22px; text-align: center; font-weight: 700; border-right: 1px solid #94a3b8; padding: 2px 0; }
    .copy-lbl { padding: 2px 6px; }
    .grid-2 { display: table; width: 100%; border-collapse: collapse; border-bottom: 1.5px solid ${O}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 6px 8px; }
    .col-2 + .col-2 { border-left: 1.5px solid ${O}; }
    .kv-row { display: flex; margin-bottom: 2px; }
    .kv-k { width: 112px; color: #1e293b; }
    .kv-v { flex: 1; font-weight: 600; }
    .subhead { background: ${q}; font-weight: 800; text-align: ${x?"left":"center"}; padding: 4px 6px; border-bottom: 1px solid ${O}; font-size: 11px; }
    table.items { width: 100%; border-collapse: collapse; }
    table.items th { background: ${S?"#fff":"#dbeafe"}; border: ${x?"none":`1px solid ${O}`}; border-bottom: 1.5px solid ${x?"#1e3a8a":O}; padding: 4px 5px; font-size: 10px; text-align: center; }
    table.items td { border-left: ${x?"none":`1px solid ${O}`}; border-right: ${x?"none":`1px solid ${O}`}; ${x?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 5px; vertical-align: top; }
    ${E||!S&&!x?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #dbeafe; }":""}
    table.items tr.blank-row td { height: 22px; }
    table.items tfoot td { border-top: 1.5px solid ${O}; border-bottom: 1.5px solid ${O}; background: ${S||x?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 10px; }
    .bottom-grid { display: table; width: 100%; border-collapse: collapse; margin-top: auto; border-top: 1.5px solid ${O}; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${x?"none":`1.5px solid ${O}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .b-block { padding: 6px 8px; border-bottom: 1px solid ${O}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
    .tot-line.hi { background: ${S?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 12px; border-top: 1px solid ${O}; border-bottom: 1.5px solid ${O}; }
    .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-cell { display: table-cell; border: 1px solid ${O}; padding: 3px 6px; font-size: 10px; }
  `;let R=`
    <div class="top-banner">
      ${c?`<div class="logo-wrap"><img src="${o(c)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${o(t.name||"Nest Books Business")}</div>
        <div><strong>${o(t.address||"")}</strong></div>
        <div><strong>${o(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${o(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${o(t.gstin)}</strong></div>`:""}
      </div>
      ${x?`<div style="text-align:right"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${o(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;return S?R=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.5px">${o(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name">${o(t.name||"Nest Books Business")}</div>
          <div>${o(t.address||"")}</div>
          <div>${o(t.phone||"")}${t.email?` · ${o(t.email)}`:""}</div>
          ${t.gstin?`<div><strong>GSTIN: ${o(t.gstin)}</strong> &nbsp; State Code: ${o(w)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${o(e.customer_name||"-")}</div>
            <div>${o(e.billing_address||e.customer_address||"-")}</div>
            <div>GSTIN: ${o(e.customer_gstin||"-")} · State: ${o(v||"-")} (${o(P)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${o(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${j(e.invoice_date||e.quotation_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br>${j(e.valid_until||e.due_date||e.invoice_date)}</div><div class="meta-cell"><strong>Place of Supply</strong><br>${o(v||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${o(f.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${o(f.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${o(f.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br>${j(f.supply_date||e.invoice_date||e.quotation_date)}</div></div>
          </div>
        </div>
      </div>`:E&&(R=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff">${o(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2" style="display:flex;gap:10px;align-items:center">
          ${c?`<div class="logo-wrap"><img src="${o(c)}" alt="Logo"></div>`:""}
          <div>
            <div class="biz-name">${o(t.name||"Nest Books Business")}</div>
            <div>${o(t.address||"")}</div>
            <div>${o(t.phone||"")} ${t.email?`· ${o(t.email)}`:""}</div>
            ${t.gstin?`<div><strong>GSTIN: ${o(t.gstin)}</strong> (Code: ${o(w)})</div>`:""}
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice Number"}</strong><br>${o(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${j(e.invoice_date||e.quotation_date)}</div><div class="meta-cell"><strong>Due / Valid</strong><br>${j(e.valid_until||e.due_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Place of Supply</strong><br>${o(v||"-")}</div><div class="meta-cell"><strong>Supply Date</strong><br>${j(f.supply_date||e.invoice_date)}</div><div class="meta-cell"><strong>Rev. Charge</strong><br>${o(f.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${o(f.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${o(f.vehicle_no||"-")}</div><div class="meta-cell"><strong>State Code</strong><br>${o(w)}</div></div>
          </div>
        </div>
      </div>
      <div style="padding:5px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
        <strong>Dispatch From (Consignor):</strong> ${o(t.name||"-")} · ${o(t.address||"-")} · State: ${o(u||"-")} (Code: ${o(w)})
      </div>`),`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${o(n)} - ${o(e.number||"")}</title>
<style>${g}</style>
</head>
<body>
  <div class="sheet" style="position:relative">
    ${i.show_watermark&&i.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${o(i.watermark)}</div>`:""}
    ${i.show_business_slogan&&i.business_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:3px 6px;border-bottom:1px solid #e2e8f0">▲ ${o(i.business_slogan)}</div>`:""}
    ${i.show_header?R:""}

    ${!S&&!x&&!E?`
    <div class="title-strip">
      <div class="title-main">${o(n.toUpperCase())}</div>
      ${i.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><div class="copy-chk">✓</div><div class="copy-lbl">Original for Recipient</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Duplicate for Transporter</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Triplicate for Supplier</div></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${o(f.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${o(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${j(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${o(u||"-")} &nbsp; State Code : ${o(w)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?j(e.valid_until):o(f.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${o(f.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${j(f.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${o(v||"-")}</span></div>
      </div>
    </div>
    <div style="padding:4px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
      <strong>Dispatch From (Consignor):</strong> ${o(t.name||"-")} · ${o(t.address||"-")} · State: ${o(u||"-")} (Code: ${o(w)})
    </div>
    `:""}

    ${x?`
    <div style="display:table;width:100%;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 8px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div><strong>${o(e.customer_name||"-")}</strong></div>
        <div>${o(e.billing_address||e.customer_address||"-")}</div>
        <div>GSTIN: ${o(e.customer_gstin||"-")}</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div><strong>${o(e.customer_name||"-")}</strong></div>
        <div>${o(e.shipping_address||e.billing_address||e.customer_address||"-")}</div>
        <div>State: ${o(v||"-")} (${o(P)})</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div class="kv-row"><span class="kv-k" style="width:85px">Number</span><span class="kv-v">: ${o(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Date</span><span class="kv-v">: ${j(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Supply</span><span class="kv-v">: ${o(v||"-")}</span></div>
      </div>
    </div>
    `:S?"":`
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${o(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${o(e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${o(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${o(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${o(v||"-")} &nbsp; State Code : ${o(P)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${o(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${o(e.shipping_address||e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${o(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${o(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${o(v||"-")} &nbsp; State Code : ${o(P)}</span></div>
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
          ${m?'<th colspan="2">IGST</th>':'<th colspan="2">CGST</th><th colspan="2">SGST</th>'}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${m?"<th>Rate</th><th>Amount</th>":"<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"}
        </tr>
      </thead>
      <tbody>${C}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Et(b)}</td>
          <td colspan="2"></td>
          <td class="r">${I(e.taxable_total)}</td>
          ${m?`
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
          <td class="c">${o(((z=s[0])==null?void 0:z.hsn_sac)||"-")}</td>
          <td class="r">${Et(b)}</td>
          <td class="r">${I(e.taxable_total)}</td>
          <td class="r">${m?`IGST ${I(e.igst_total)}`:`CGST ${I(e.cgst_total)} + SGST ${I(e.sgst_total)}`}</td>
          <td class="r"><strong>${I(r)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${o(fa(e.grand_total))}</div>
        </div>
        ${i.show_bank_upi?`
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank &amp; Payment Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${o(y.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${o(y.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${o(y.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${o(y.bank)}</span></div>
          ${t.upi_id?`<div class="kv-row"><span class="kv-k" style="width:130px">UPI ID</span><span class="kv-v">: ${o(t.upi_id)}</span></div>`:""}
        </div>`:""}
        ${i.show_terms?`
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${k}
          ${e.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${o(e.notes)}</div>`:""}
        </div>`:""}
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${I(e.taxable_total)}</span></div>
        ${m?`
          <div class="tot-line"><span>Add : IGST</span><span>${I(e.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${I(e.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${I(e.sgst_total)}</span></div>
        `}
        ${Number(e.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${I(e.cash_discount)}</span></div>`:""}
        ${Number(e.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${I(e.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${I(r)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${I(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${I(e.grand_total)}</span></div>
        ${i.show_signature?`
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${o(t.name||"Nest Books")}</strong></div>
          <div>${p?`<img src="${o(p)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory${i.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
        </div>`:""}
      </div>
    </div>
    ${i.show_bottom_slogan&&i.bottom_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:4px;border-top:1px solid #cbd5e1">${o(i.bottom_slogan)} · Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}const Ft=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Fe(e,t,n="all"){const a=`invoices:${n}`,i=t.getScreenState?t.getScreenState(a,{activeChip:"All",dateRange:"all",searchQ:""}):{};let l=i.activeChip||"All",d=i.dateRange||"all",c=i.searchQ||"",p=25;const s=()=>{var f;return(f=t.setScreenState)==null?void 0:f.call(t,a,{activeChip:l,dateRange:d,searchQ:c})};async function m(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const y=await _(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");r(y)}catch(f){B(f.message)}}function b(f){const y=String(f||"").toLowerCase();return y==="paid"?"ref-badge-status paid":y==="partial"?"ref-badge-status partial":y==="draft"||y==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function r(f){const y=f.filter(w=>{if(l==="E-Invoices"&&!String(w.invoice_type||"").toLowerCase().includes("e-invoice")&&!w.irn||l==="Export Invoices"&&!String(w.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(l)&&String(w.status)!==l||!kt(w.invoice_date,d))return!1;if(c.trim()){const P=c.toLowerCase();return String(w.number||"").toLowerCase().includes(P)||String(w.customer_name||"").toLowerCase().includes(P)}return!0}),u=y.slice(0,p);if(n==="retail"&&!f.length){e.innerHTML=`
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
            <input id="invSearchInput" value="${o(c)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(w=>`<button type="button" class="ref-chip ${l===w?"active":""}" data-ichip="${w}">${w}</button>`).join("")}
        </div>

        ${u.length?u.map(w=>{const P=Math.max(0,Number(w.grand_total)-Number(w.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${w.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${o(w.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(w.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${o(w.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${j(w.invoice_date)}</div>
              </div>
              <span class="${b(w.status)}">${o(w.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${w.id}" data-cid="${w.customer_id}" data-bal="${P}">
                <span>🧾</span>
                <span>${P<=0&&w.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${w.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${y.length>u.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${y.length-u.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=w=>{c=w.target.value,s(),r(f)},document.querySelectorAll("[data-ichip]").forEach(w=>{w.onclick=()=>{l=w.dataset.ichip,s(),r(f)}});const v=document.getElementById("loadMoreInvBtn");v&&(v.onclick=()=>{p+=25,r(f)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{F({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Ft.map(w=>`<button type="button" class="filter-chip ${d===w.id?"active":""}" data-fdr="${w.id}">${w.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(w=>`<button type="button" class="filter-chip ${l===w?"active":""}" data-fst="${w}">${w}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(w=>{w.onclick=()=>{d=w.dataset.fdr,s(),T(),r(f)}}),document.querySelectorAll("[data-fst]").forEach(w=>{w.onclick=()=>{l=w.dataset.fst,s(),T(),r(f)}})}})},document.querySelectorAll(".ref-inv-card").forEach(w=>{w.onclick=P=>{P.target.closest(".inv-card-pay")||P.target.closest(".inv-card-more")||Kt(Number(w.dataset.id),t,{onDone:m})}}),document.querySelectorAll(".inv-card-pay").forEach(w=>{w.onclick=P=>{P.stopPropagation();const N=Number(w.dataset.bal||0);if(N<=0){Kt(Number(w.dataset.id),t,{onDone:m});return}gt("customer",{party_id:Number(w.dataset.cid),document_id:Number(w.dataset.id),amount:N},m,t)}}),document.querySelectorAll(".inv-card-more").forEach(w=>{w.onclick=P=>{P.stopPropagation(),Xe(Number(w.dataset.id),m,t)}})}m()}async function Kt(e,t,{onDone:n}={}){var y;const a=document.getElementById("nbDraftOverlay");a&&a.remove();const i=await _(`/api/invoices/${e}`),l=((y=t.boot)==null?void 0:y.business)||{},d=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=ot(i,l,d);Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0));const p=document.createElement("div");p.id="nbDraftOverlay",p.className="ref-overlay-page",p.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${o(i.number)} (${o(i.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(p);const s=document.getElementById("draftPdfFrame");s.srcdoc=c;const m=()=>{p.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=m,document.getElementById("draftDoneBtn").onclick=m,document.getElementById("draftEditTopBtn").onclick=()=>{p.remove(),t.navigate("invoice-create",{editId:i.id})},document.getElementById("draftPrintBtn").onclick=()=>bt(c,i.number);const b=i.invoice_type==="Retail"?"retail_invoice":i.invoice_type==="Proforma"?"proforma_invoice":"invoice",r=xt(b,i.number,i.customer_name||l.name),f=wt(i.customer_name||l.name,l.name);document.getElementById("draftSharePdfBtn").onclick=()=>st({html:c,filename:r,title:`${d} ${i.number}`,text:f,phone:i.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>st({html:c,filename:r,title:`${d} ${i.number}`,text:f,phone:i.customer_phone||"",preferWhatsApp:!0})}async function Xe(e,t,n){var p;const a=await _(`/api/invoices/${e}`),i=((p=n.boot)==null?void 0:p.business)||{},l=Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0)),d=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=a.payments||[];F({title:`${a.number} (${a.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${o(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${j(a.invoice_date)} · Due: ${j(a.due_date)} · ${o(a.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${I(a.grand_total)}</strong> · Paid: <strong>${I(a.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${I(l)}</strong></div>
      </div>

      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.slice(0,5).map(s=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${o(s.product_name||s.description||"Item")} × ${s.quantity} ${o(s.unit||"")}</span>
              <strong>${I(s.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(s=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${j(s.payment_date)} · ${o(s.payment_mode||s.mode||"UPI")}</span>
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
        <button type="button" class="btn btn-outline btn-sm" id="actInvPay" ${l<=0?"disabled":""}>${l<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvDup">Duplicate</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="actInvShareFile">Share File</button>
        <button type="button" class="btn btn-danger btn-sm" id="actInvDel">Delete</button>
      </div>
      ${a.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const s=ot(a,i,d),m=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",b=xt(m,a.number,a.customer_name||i.name),r=wt(a.customer_name||i.name,i.name);document.getElementById("actInvPrint").onclick=()=>bt(s,a.number),document.getElementById("actInvShareFile").onclick=()=>st({html:s,filename:b,title:`${d} ${a.number}`,text:r,phone:a.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{T(),n.navigate("invoice-create",{editId:a.id})},document.getElementById("actInvWa").onclick=()=>st({html:s,filename:b,title:`${d} ${a.number}`,text:r,phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{He({to:a.customer_email||"",subject:`${d} ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find ${d} ${a.number} (${j(a.invoice_date)}).
Grand Total: ${I(a.grand_total)}
Balance Due: ${I(l)}

Regards,
${i.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{T(),gt("customer",{party_id:a.customer_id,document_id:a.id,amount:l||a.grand_total},t,n)},document.getElementById("actInvDup").onclick=async()=>{const y=await _(`/api/invoices/${a.id}/duplicate`,{method:"POST",body:"{}"});T(),B(`Duplicated as ${y.number}`),t()};const f=document.getElementById("actInvCancel");f&&(f.onclick=async()=>{await At({title:"Cancel Invoice",message:`Mark ${a.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await _(`/api/invoices/${a.id}/cancel`,{method:"POST",body:"{}"}),T(),B("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await At({title:"Delete Invoice",message:`Move ${a.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await _(`/api/invoices/${a.id}`,{method:"DELETE"}),T(),B("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function xa(e,t){const n=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let a=n.qSearch||"",i=n.qStatus||"All",l=n.dateRange||"all",d=!!n.showFilters;const c=()=>{var b;return(b=t.setScreenState)==null?void 0:b.call(t,"quotations",{qSearch:a,qStatus:i,dateRange:l,showFilters:d})};async function p(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const b=await _("/api/quotations");m(b)}function s(b,r){const f=String(b||"Pending");return r==="All"?!0:r==="Pending"?f==="Pending"||f==="Draft"||f==="Sent":r==="Accepted"?f==="Accepted"||f==="Converted":r==="Cancelled"?f==="Cancelled"||f==="Rejected":f===r}function m(b){const r=b.filter(v=>!(!s(v.status,i)||!kt(v.quotation_date,l)||a&&!String((v.number||"")+(v.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),f=!b.length&&!a&&i==="All"&&l==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${o(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${d?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(v=>`<button type="button" class="filter-chip ${l===v.id?"active":""}" data-qdr="${v.id}">${v.label}</button>`).join("")}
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
        `:r.length?r.map(v=>`
          <div class="ref-inv-card q-card" data-id="${v.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(v.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${o(v.number)} · ${j(v.quotation_date)}${v.valid_until?` · Valid till ${j(v.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${I(v.grand_total)}</div>
                <span class="${mt(v.status)}" style="margin-top:4px;display:inline-block">${o(v.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const y=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=y;const u=document.getElementById("qEmptyCreateBtn");u&&(u.onclick=y),document.getElementById("qToggleFilterBtn").onclick=()=>{d=!d,c(),m(b)},document.getElementById("qSearchInp").oninput=v=>{a=v.target.value,c(),m(b)},document.querySelectorAll("[data-qdr]").forEach(v=>{v.onclick=()=>{l=v.dataset.qdr,c(),m(b)}}),document.querySelectorAll("[data-qst]").forEach(v=>{v.onclick=()=>{i=v.dataset.qst,c(),m(b)}}),document.querySelectorAll(".q-card").forEach(v=>{v.onclick=()=>_a(Number(v.dataset.id),p,t)})}p()}async function wa(e,t,n={}){var r;const{onDone:a}=n,i=await _(`/api/quotations/${e}`),l=((r=t.boot)==null?void 0:r.business)||{},d=ot(i,l,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${o(i.number)}</h2>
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
    </div>`,document.body.appendChild(c);const p=document.getElementById("qDraftPdfFrame");p.srcdoc=d;const s=()=>{c.remove(),a&&a()};document.getElementById("qDraftCloseBtn").onclick=s,document.getElementById("qDraftDoneBtn").onclick=s,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:i.id})},document.getElementById("qDraftPrintBtn").onclick=()=>bt(d,i.number);const m=xt("quotation",i.number,i.customer_name||l.name),b=wt(i.customer_name||l.name,l.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>st({html:d,filename:m,title:`Quotation ${i.number}`,text:b,phone:i.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>st({html:d,filename:m,title:`Quotation ${i.number}`,text:b,phone:i.customer_phone||"",preferWhatsApp:!0})}async function _a(e,t,n){var l;const a=await _(`/api/quotations/${e}`),i=((l=n.boot)==null?void 0:l.business)||{};F({title:`Quotation ${a.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${o(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${j(a.quotation_date)} · Valid: ${j(a.valid_until)} · Total: <strong>${I(a.grand_total)}</strong></div>
      </div>
      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.map(d=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${o(d.product_name||"Item")} × ${d.quantity}</span><strong>${I(d.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>bt(ot(a,i,"Quotation"),a.number);const d=document.getElementById("qConvertBtn");a.converted_invoice_id&&(d.disabled=!0),d.onclick=async()=>{const c=await _(`/api/quotations/${a.id}/convert`,{method:"POST",body:"{}"});T(),B(`Converted to Invoice ${c.number}`),await n.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>st({html:ot(a,i,"Quotation"),filename:xt("quotation",a.number,a.customer_name||i.name),title:`Quotation ${a.number}`,text:wt(a.customer_name||i.name,i.name),phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{He({subject:`Quotation ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find Quotation ${a.number} for ${I(a.grand_total)}.

Regards,
${i.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{T(),n.navigate("quotation-create",{editId:a.id})},document.getElementById("qDelBtn").onclick=async()=>{await At({title:"Delete Quotation",message:`Archive ${a.number}?`,confirmLabel:"Delete",danger:!0})&&(await _(`/api/quotations/${a.id}`,{method:"DELETE"}),T(),B("Quotation moved to Restore Deleted Docs"),t())}}})}async function $a(e,t){const n=t.getScreenState?t.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let a=n.q||"",i=n.dateRange||"all",l=!!n.showFilters;const d=()=>{var s;return(s=t.setScreenState)==null?void 0:s.call(t,"proforma",{q:a,dateRange:i,showFilters:l})};async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const s=await _("/api/invoices?type=Proforma");p(s)}function p(s){const m=s.filter(y=>!(!kt(y.invoice_date,i)||a&&!String((y.number||"")+(y.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),b=!s.length&&!a&&i==="all";e.innerHTML=`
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
            <input id="pfSearchInp" value="${o(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${l?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(y=>`<button type="button" class="filter-chip ${i===y.id?"active":""}" data-pfdr="${y.id}">${y.label}</button>`).join("")}
          </div>
        `:""}

        ${b?`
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
        `:m.length?m.map(y=>`
          <div class="ref-inv-card pf-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(y.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${o(y.number)} · ${j(y.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${I(y.grand_total)}</div>
                <span class="${mt(y.status)}" style="margin-top:4px;display:inline-block">${o(y.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const r=()=>t.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=r;const f=document.getElementById("pfEmptyCreateBtn");f&&(f.onclick=r),document.getElementById("pfFilterBtn").onclick=()=>{l=!l,d(),p(s)},document.getElementById("pfSearchInp").oninput=y=>{a=y.target.value,d(),p(s)},document.querySelectorAll("[data-pfdr]").forEach(y=>{y.onclick=()=>{i=y.dataset.pfdr,d(),p(s)}}),document.querySelectorAll(".pf-card").forEach(y=>{y.onclick=()=>Xe(Number(y.dataset.id),c,t)})}c()}const Zt={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"}};async function Ba(e,t,n){const a=t.getScreenState?t.getScreenState(n.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let i=a.q||"",l=a.subType||"All",d=a.dateRange||"all",c=!!a.showFilters;const p=()=>{var b;return(b=t.setScreenState)==null?void 0:b.call(t,n.moduleKey,{q:i,subType:l,dateRange:d,showFilters:c})};async function s(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${o(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>t.back();const b=await _(`/api/module-records?module=${encodeURIComponent(n.moduleKey)}`);m(b)}function m(b){const r=b.filter(v=>{const P=(typeof v.data=="string"?(()=>{try{return JSON.parse(v.data)}catch{return{}}})():v.data||{}).sub_type||n.defaultSubType;return!(l!=="All"&&n.subMatch[l]&&P!==n.subMatch[l]||!kt(v.record_date,d)||i&&!String((v.doc_number||"")+(v.party_name||"")+(v.title||"")).toLowerCase().includes(i.toLowerCase()))}),f=!b.length&&!i&&l==="All"&&d==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${o(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="dnSearchInp" value="${o(i)}" placeholder="${o(n.searchPlaceholder)}">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="dnFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${c?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(v=>`<button type="button" class="filter-chip ${d===v.id?"active":""}" data-dndr="${v.id}">${v.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${n.subTabs.map(v=>`<button type="button" class="ref-chip ${l===v?"active":""}" data-dnst="${v}">${v}</button>`).join("")}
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
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${o(n.emptyHeading)}</div>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${o(n.ctaLabel)}</span>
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
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px">${o(n.emptyHeading)}</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${o(n.ctaLabel)}</span>
            </button>
          </div>
        `:r.length?r.map(v=>`
          <div class="ref-inv-card dn-card" data-id="${v.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(v.party_name||v.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${o(v.doc_number||`${n.defaultDocPrefix}-${v.id}`)} · ${j(v.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${I(v.amount)}</div>
                <span class="${mt(v.status)}" style="margin-top:4px;display:inline-block">${o(v.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${o(n.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>t.back();const y=()=>t.navigate("invoice-create",{invoiceType:n.invoiceType});document.getElementById("dnCreateTopBtn").onclick=y;const u=document.getElementById("dnEmptyCreateBtn");u&&(u.onclick=y),document.getElementById("dnFilterBtn").onclick=()=>{c=!c,p(),m(b)},document.getElementById("dnSearchInp").oninput=v=>{i=v.target.value,p(),m(b)},document.querySelectorAll("[data-dndr]").forEach(v=>{v.onclick=()=>{d=v.dataset.dndr,p(),m(b)}}),document.querySelectorAll("[data-dnst]").forEach(v=>{v.onclick=()=>{l=v.dataset.dnst,p(),m(b)}}),document.querySelectorAll(".dn-card").forEach(v=>{v.onclick=()=>{const w=b.find(P=>String(P.id)===v.dataset.id);w&&tn(w,t,{moduleKey:n.moduleKey,onDone:s})}})}s()}function tn(e,t,n={}){var v;const{onDone:a}=n,i=n.moduleKey||e.module_key||"debit-notes",l=Zt[i]||Zt["debit-notes"],d=((v=t.boot)==null?void 0:v.business)||{},c=typeof e.data=="string"?(()=>{try{return JSON.parse(e.data)}catch{return{}}})():e.data||{},p=c.sub_type||l.defaultSubType,s=Array.isArray(c.items)&&c.items.length?c.items:[{product_name:e.title||p,quantity:1,unit:"NOS",rate:e.amount,total:e.amount}],m={number:e.doc_number||`${l.defaultDocPrefix}-${e.id}`,invoice_date:e.record_date,customer_name:e.party_name||"Party",billing_address:c.billing_address||"",customer_gstin:c.customer_gstin||"",customer_phone:c.customer_phone||"",taxable_total:c.taxable_total??e.amount,cgst_total:c.cgst_total||0,sgst_total:c.sgst_total||0,igst_total:c.igst_total||0,grand_total:e.amount,notes:e.notes||"",terms_conditions:c.terms_conditions||"",items:s},b=ot(m,d,p),r=document.createElement("div");r.className="ref-overlay-page",r.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${o(p)} ${o(m.number)}</h2>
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
    </div>`,document.body.appendChild(r),r.querySelector("#dnDraftFrame").srcdoc=b;const f=()=>{r.remove(),a&&a()};r.querySelector("#dnDraftCloseBtn").onclick=f,r.querySelector("#dnDraftDoneBtn").onclick=f,r.querySelector("#dnDraftEditBtn").onclick=()=>{r.remove(),t.navigate("invoice-create",{invoiceType:l.invoiceType,editModuleId:e.id})},r.querySelector("#dnDraftPrintBtn").onclick=()=>bt(b,m.number);const y=xt(l.pdfPrefix,m.number,m.customer_name||d.name),u=wt(m.customer_name||d.name,d.name);r.querySelector("#dnDraftShareBtn").onclick=()=>st({html:b,filename:y,title:`${p} ${m.number}`,text:u,phone:m.customer_phone||""}),r.querySelector("#dnDraftWaBtn").onclick=()=>st({html:b,filename:y,title:`${p} ${m.number}`,text:u,phone:m.customer_phone||"",preferWhatsApp:!0})}async function ka(e,t,{moduleKey:n,title:a}){if(n==="proforma")return $a(e,t);if(Zt[n])return Ba(e,t,Zt[n]);let i="",l="all";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${o(a)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const s=await _(`/api/module-records?module=${encodeURIComponent(n)}`);c(s)}function c(s){const m=s.filter(b=>!(!kt(b.record_date,l)||i&&!String((b.title||"")+(b.party_name||"")+(b.doc_number||"")).toLowerCase().includes(i.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${o(a)} (${m.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${o(i)}" placeholder="Search ${o(a)}...">
        <div class="filter-chips">
          ${Ft.map(b=>`<button type="button" class="filter-chip ${l===b.id?"active":""}" data-mdr="${b.id}">${b.label}</button>`).join("")}
        </div>
        ${m.length?m.map(b=>{var r;return`
          <div class="doc-card mod-rec-card" data-id="${b.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(b.title||b.doc_number||a)}</div><div class="text-xs muted">${o(b.party_name||((r=b.data)==null?void 0:r.party)||"-")} · ${j(b.record_date)}${b.doc_number?` · ${o(b.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${I(b.amount)}</div><span class="${mt(b.status)}">${o(b.status)}</span></div>
            </div>
            ${b.notes?`<div class="text-xs muted">${o(b.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${o(a)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=b=>{i=b.target.value,c(s)},document.querySelectorAll("[data-mdr]").forEach(b=>{b.onclick=()=>{l=b.dataset.mdr,c(s)}}),document.getElementById("modAddBtn").onclick=()=>p(null),document.querySelectorAll(".mod-rec-card").forEach(b=>{b.onclick=()=>{const r=s.find(f=>String(f.id)===b.dataset.id);r&&p(r)}})}async function p(s){var u,v;const m=((u=t.boot)==null?void 0:u.business)||{},b=typeof(s==null?void 0:s.data)=="string"?(()=>{try{return JSON.parse(s.data)}catch{return{}}})():(s==null?void 0:s.data)||{};let r=[];try{r=await _("/api/invoices")}catch{}const f=((v=t.boot)==null?void 0:v.customers)||[],y=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${o(b.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${o(b.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${o(b.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${o(b.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${o(b.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${o(b.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${o(b.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${o(b.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${o(b.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${o(b.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${o(b.valid_until||$t(Q(),15))}"></div>`:"";F({title:s?`Edit ${a}`:`New ${a}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${o((s==null?void 0:s.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${o((s==null?void 0:s.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${o((s==null?void 0:s.record_date)||Q())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${o((s==null?void 0:s.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((s==null?void 0:s.amount)||0)}"></div>
          </div>
          ${y()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(w=>`<option ${((s==null?void 0:s.status)||"Active")===w?"selected":""}>${w}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${o((s==null?void 0:s.notes)||"")}</textarea></div>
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
        </form>`,onOpen:()=>{const w=document.getElementById("modCancelBtn");if(w&&(w.onclick=T),document.getElementById("modLinkCustBtn").onclick=()=>Qt({title:"Pick Customer",items:f,labelFn:k=>k.name,subFn:k=>k.gstin||k.phone||k.state||"",onSelect:k=>{document.getElementById("modPartyInp").value=k.name}}),document.getElementById("modLinkInvBtn").onclick=()=>Qt({title:"Link Existing Invoice",items:r,labelFn:k=>`${k.number} · ${k.customer_name||"Customer"}`,subFn:k=>`${j(k.invoice_date)} · ${I(k.grand_total)}`,onSelect:k=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${a} - ${k.number}`),document.getElementById("modPartyInp").value=k.customer_name||"",document.getElementById("modAmtInp").value=Number(k.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=k.number);const $=document.querySelector('#modRecForm input[name="linked_invoice"]');$&&($.value=k.number)}}),s){document.getElementById("modPrintBtn").onclick=()=>{const $={number:s.doc_number||`${n.toUpperCase()}-${s.id}`,invoice_date:s.record_date,customer_name:s.party_name||"Party",taxable_total:s.amount,grand_total:s.amount,notes:s.notes,items:[{product_name:s.title||a,quantity:1,unit:"NOS",rate:s.amount,total:s.amount}]};bt(ot($,m,a),$.number)},document.getElementById("modWaBtn").onclick=()=>{Vt(`${a}: ${s.title||s.doc_number}
Party: ${s.party_name||"-"}
Date: ${j(s.record_date)}
Amount: ${I(s.amount)}
- ${m.name||"Nest Books"}`)};const k=document.getElementById("modConvertProformaBtn");k&&(k.onclick=async()=>{var x,E;const $=f.find(h=>(h.name||"").toLowerCase()===(s.party_name||"").toLowerCase())||f[0],C=(E=(x=t.boot)==null?void 0:x.products)==null?void 0:E[0];if(!$||!C)return B("Ensure at least 1 customer and 1 product exist");const S=await _("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:$.id,invoice_type:"Tax",invoice_date:Q(),notes:`Converted from Proforma ${s.doc_number||s.title}`,items:[{product_id:C.id,quantity:1,rate:Number(s.amount||C.sale_price||0),gst_rate:Number(C.gst_rate??18)}]})});await _(`/api/module-records/${s.id}`,{method:"PUT",body:JSON.stringify({...s,status:"Completed"})}),T(),B(`Converted to Tax Invoice ${S.number}`),d()})}const P=document.getElementById("modRecForm");P.onsubmit=async k=>{k.preventDefault();const $=Object.fromEntries(new FormData(P).entries()),C=["title","doc_number","record_date","party_name","amount","status","notes"],S={};Object.entries($).forEach(([E,h])=>{C.includes(E)||(S[E]=h)});const x={module_key:n,title:$.title,doc_number:$.doc_number,record_date:$.record_date,party_name:$.party_name,amount:Number($.amount||0),status:$.status,notes:$.notes,data:S};s?await _(`/api/module-records/${s.id}`,{method:"PUT",body:JSON.stringify(x)}):await _("/api/module-records",{method:"POST",body:JSON.stringify(x)}),T(),B(`${a} saved`),d()};const N=document.getElementById("modDelBtn");N&&(N.onclick=async()=>{await _(`/api/module-records/${s.id}`,{method:"DELETE"}),T(),B("Moved to Restore Deleted Docs"),d()})}})}d()}async function qe(e,t,n="customer",a="Payment Receipts"){const i=n==="customer",l=i?"Payment Receipt":"Payment Made",d=t.getScreenState?t.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let c=d.q||"",p=d.dateRange||"all",s=!!d.showFilters;const m=()=>{var f;return(f=t.setScreenState)==null?void 0:f.call(t,`pay:${n}`,{q:c,dateRange:p,showFilters:s})};async function b(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${o(l)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const f=await _(`/api/payments?party_type=${n}`);r(f)}function r(f){const y=f.filter(P=>!(!kt(P.payment_date,p)||c&&!String((P.party_name||"")+(P.reference||"")+(P.payment_mode||P.mode||"")).toLowerCase().includes(c.toLowerCase()))),u=!f.length&&!c&&p==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${o(l)}</h1></div>
        <button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="paySearchInp" value="${o(c)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="payFilterToggleBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${s?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(P=>`<button type="button" class="filter-chip ${p===P.id?"active":""}" data-pdr="${P.id}">${P.label}</button>`).join("")}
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
        `:y.length?y.map(P=>`
          <div class="ref-inv-card pay-row-card" data-id="${P.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(P.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${P.reference?`#${o(P.reference)} · `:""}${j(P.payment_date)} · ${o(P.payment_mode||P.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${i?"#16a34a":"#dc2626"}">${I(P.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const v=()=>t.navigate(i?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=v;const w=document.getElementById("payEmptyCreateBtn");w&&(w.onclick=v),document.getElementById("payFilterToggleBtn").onclick=()=>{s=!s,m(),r(f)},document.getElementById("paySearchInp").oninput=P=>{c=P.target.value,m(),r(f)},document.querySelectorAll("[data-pdr]").forEach(P=>{P.onclick=()=>{p=P.dataset.pdr,m(),r(f)}}),document.querySelectorAll(".pay-row-card").forEach(P=>{P.onclick=()=>{var x;const N=y.find(E=>String(E.id)===P.dataset.id);if(!N)return;const k=N.payment_mode||N.mode||"Cash",$=((x=t.boot)==null?void 0:x.business)||{},C={number:N.reference||`REC-${N.id}`,invoice_date:N.payment_date,customer_name:N.party_name,taxable_total:N.amount,grand_total:N.amount,items:[{product_name:`${i?"Payment Receipt":"Payment"} (${k})${N.reference?` · ${N.reference}`:""}`,quantity:1,unit:"NOS",rate:N.amount,total:N.amount}]},S=ot(C,$,l);F({title:`${i?"Payment Receipt":"Payment Voucher"} #${N.reference||N.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${o(N.party_name||"-")}</div>
              <div class="text-xs muted">${j(N.payment_date)} · Mode: ${o(k)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${I(N.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>bt(S,C.number),document.getElementById("pRecWaBtn").onclick=()=>st({html:S,filename:xt("payment_receipt",C.number,N.party_name||$.name),title:`${l} ${C.number}`,text:wt(N.party_name||$.name,$.name),preferWhatsApp:!0})}})}})}b()}async function Sa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const a=await _("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(i.customer_name)}</div><div class="text-xs muted">${o(i.number)} · ${j(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${I(i.grand_total)}</div><span class="${mt(i.status)}">${o(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${i.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>Ia(n,t),e.querySelectorAll(".so-conv").forEach(i=>{i.onclick=async()=>{await _(`/api/sales-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),B("Converted to Invoice"),await t.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(i=>{i.onclick=async()=>{await _(`/api/sales-orders/${i.dataset.id}`,{method:"DELETE"}),B("Moved to trash"),n()}})}n()}function Ia(e,t){var d,c,p;const n=((d=t.boot)==null?void 0:d.customers)||[],a=((c=t.boot)==null?void 0:c.products)||[],i={customer_id:((p=n[0])==null?void 0:p.id)||"",order_date:Q(),due_date:$t(Q(),10),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].sale_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function l(){F({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(s=>`<option value="${s.id}" ${String(s.id)===String(i.customer_id)?"selected":""}>${o(s.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${i.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${i.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((s,m)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${o(s.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${m}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${m}" type="number" step="0.01" min="0.01" value="${s.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${m}" type="number" step="0.01" min="0" value="${s.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=s=>{i.customer_id=s.target.value},document.getElementById("soDate").onchange=s=>{i.order_date=s.target.value},document.getElementById("soDue").onchange=s=>{i.due_date=s.target.value},document.getElementById("soAddItemBtn").onclick=()=>Qt({title:"Add Product",items:a,labelFn:s=>s.name,subFn:s=>`${I(s.sale_price||0)} · Stock ${Number(s.current_stock??0)}`,onSelect:s=>{i.items.push({product_id:s.id,product_name:s.name,quantity:1,rate:Number(s.sale_price||0),gst_rate:Number(s.gst_rate??18)}),l()}}),document.querySelectorAll(".so-rem").forEach(s=>{s.onclick=()=>{i.items.length>1&&(i.items.splice(Number(s.dataset.idx),1),l())}}),document.querySelectorAll(".so-qty").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].quantity=Number(s.value||1)}}),document.querySelectorAll(".so-rate").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].rate=Number(s.value||0)}}),document.getElementById("soForm").onsubmit=async s=>{s.preventDefault(),await _("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(i.customer_id),order_date:i.order_date,due_date:i.due_date,items:i.items.map(m=>({product_id:Number(m.product_id),quantity:Number(m.quantity),rate:Number(m.rate),gst_rate:Number(m.gst_rate||18)}))})}),T(),B("Sales Order saved"),e()}}})}l()}function Ea(e=""){const t=String(e||"").split(",").map(i=>i.trim()).filter(Boolean);let n="",a="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const i=t[t.length-1].match(/(\d{6})/);i&&(n=i[1])}return t.length>=2&&(a=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:a,pincode:n}}async function Pa(e,t,n={}){var k;const a=((k=t.boot)==null?void 0:k.business)||{},i=n.editId||null,l=n.editModuleId||null,d=n.invoiceType||"Tax";let c=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,p=!1,s=!0,m=null;const b={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:Q(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let r={invoice_type:d,sub_type:d==="PurchaseInvoice"?"Purchase Invoice":d==="DeliveryChallan"?"Delivery Challan":d==="CreditNote"?"Credit Note":d==="DebitNote"?"Debit Note":"",retail_prefix:"",customer_id:"",number:"",invoice_date:Q(),due_date:d==="Retail"?Q():$t(Q(),15),place_of_supply:a.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:d==="Retail"?"This is an electronically generated document.":a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:n.attachmentUrl||"",payment_status:d==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:d==="Retail"?"Cash":"UPI",extra:b,items:[]};function f($){var x,E,h,A;const S=(r.invoice_type==="PurchaseInvoice"?((x=t.boot)==null?void 0:x.suppliers)||[]:((E=t.boot)==null?void 0:E.customers)||[]).find(q=>String(q.id)===String($));S&&(r.customer_gstin=S.gstin||"",r.billing_address=S.billing_address||S.address||"",r.shipping_address=S.shipping_address||S.billing_address||S.address||"",r.place_of_supply=S.state||((A=(h=t.boot)==null?void 0:h.business)==null?void 0:A.state)||"Andhra Pradesh")}if(i)try{const $=await _(`/api/invoices/${i}`);r={...r,invoice_type:$.invoice_type||"Tax",customer_id:$.customer_id,number:$.number||"",invoice_date:$.invoice_date||Q(),due_date:$.due_date||$t(Q(),15),place_of_supply:$.place_of_supply||a.state||"Andhra Pradesh",billing_address:$.billing_address||$.customer_address||"",shipping_address:$.shipping_address||"",customer_gstin:$.customer_gstin||"",cash_discount:Number($.cash_discount||0),additional_charges:Number($.additional_charges||0),round_off_auto:Number($.round_off||0)!==0,terms_conditions:$.terms_conditions||a.terms_conditions||r.terms_conditions,notes:$.notes||"",include_signature:$.include_signature!==0,attachment_url:$.attachment_url||"",payment_status:$.status||"Unpaid",items:($.items||[]).map(C=>({product_id:C.product_id,name:C.product_name||"",hsn_sac:C.hsn_sac||"",quantity:Number(C.quantity||1),unit:C.unit||"PCS",rate:Number(C.rate||0),discount_rate:Number(C.discount_rate||0),gst_rate:Number(C.gst_rate||0)}))}}catch($){B($.message)}else if(l)try{const S=(await _(`/api/module-records?module=${encodeURIComponent(d==="DeliveryChallan"?"delivery-challans":d==="CreditNote"?"credit-notes":"debit-notes")}`)).find(x=>String(x.id)===String(l));if(S){const x=typeof S.data=="string"?(()=>{try{return JSON.parse(S.data)}catch{return{}}})():S.data||{};r={...r,sub_type:x.sub_type||r.sub_type,customer_id:x.customer_id||"",number:S.doc_number||"",invoice_date:S.record_date||Q(),billing_address:x.billing_address||"",customer_gstin:x.customer_gstin||"",notes:S.notes||"",terms_conditions:x.terms_conditions||r.terms_conditions,items:Array.isArray(x.items)?x.items.map(E=>({product_id:E.product_id,name:E.product_name||E.name||"Item",hsn_sac:E.hsn_sac||"",quantity:Number(E.quantity||1),unit:E.unit||"PCS",rate:Number(E.rate||0),discount_rate:Number(E.discount_rate||0),gst_rate:Number(E.gst_rate||0)})):[]}}}catch($){B($.message)}function y(){var H;const $=((H=t.boot)==null?void 0:H.business)||a,C=(r.place_of_supply||$.state)&&$.state&&r.place_of_supply!==$.state;let S=0,x=0,E=0,h=0,A=0,q=0;const O=r.items.map(Y=>{const et=Number(Y.quantity||0),M=Number(Y.rate||0),G=Number(Y.discount_rate||0),J=Number(Y.gst_rate||0),Z=r.tax_inclusive&&J>0?M/(1+J/100):M,V=et*Z,tt=V*(G/100),lt=Math.max(0,V-tt),rt=lt*(J/100),St=C?rt:0,It=C?0:rt/2,nt=C?0:rt/2;return S+=V,x+=tt,E+=lt,h+=It,A+=nt,q+=St,{...Y,effective_rate:Number(Z.toFixed(4)),taxable_amount:lt,cgst:It,sgst:nt,igst:St,total:lt+rt}}),g=E+h+A+q-Number(r.cash_discount||0)+Number(r.additional_charges||0),R=r.round_off_auto?Math.round(g)-g:0,z=Math.max(0,g+R);return{interState:C,subtotal:S,discountTotal:x,taxable:E,cgst:h,sgst:A,igst:q,roundOff:R,grand:z,computedItems:O}}function u($){const C=r.items[$];C&&F({title:`Edit ${C.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${C.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${fe.map(S=>`<option ${S===C.unit?"selected":""}>${S}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${C.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${C.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${ee.map(S=>`<option value="${S}" ${Number(C.gst_rate)===S?"selected":""}>${S}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${o(C.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=S=>{S.preventDefault();const x=Object.fromEntries(new FormData(S.target).entries());r.items[$]={...C,quantity:Number(x.quantity||1),unit:x.unit,rate:Number(x.rate||0),discount_rate:Number(x.discount_rate||0),gst_rate:Number(x.gst_rate||0),hsn_sac:x.hsn_sac},T(),v()}}})}function v(){var H,Y,et;if(r.invoice_type==="Retail"){P();return}const $=((H=t.boot)==null?void 0:H.business)||{},C=r.invoice_type==="PurchaseInvoice"?((Y=t.boot)==null?void 0:Y.suppliers)||[]:((et=t.boot)==null?void 0:et.customers)||[],S=y(),x=C.find(M=>String(M.id)===String(r.customer_id)),E=r.invoice_type==="Retail"?"Retail Invoice":r.invoice_type==="Proforma"?"Proforma Invoice":r.invoice_type==="DebitNote"?"Debit Note":r.invoice_type==="CreditNote"?r.sub_type||"Credit Note":r.invoice_type==="DeliveryChallan"?r.sub_type||"Delivery Challan":r.invoice_type==="PurchaseInvoice"?r.sub_type||"Purchase Invoice":r.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",h=r.invoice_type==="Proforma",A=r.invoice_type==="DebitNote",q=r.invoice_type==="CreditNote",O=r.invoice_type==="DeliveryChallan",g=r.invoice_type==="PurchaseInvoice",R=A||q||O,z=i||l?g?"Edit Purchase Invoice":O?`Edit ${r.sub_type||"Delivery Challan"}`:q?"Edit Credit Note":A?"Edit Debit Note":h?"Edit Proforma Invoice":"Edit Invoice":g?"Create Purchase Invoice":O?`Create ${r.sub_type||"Delivery Challan"}`:q?"Create Credit Note":A?"Create Debit Note":h?"Create Proforma Invoice":"Create Invoice";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${o(z)}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      ${q?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${M}" ${(r.sub_type||"Credit Note")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:O?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${M}" ${(r.sub_type||"Delivery Challan")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:g?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice","Bill Of Supply"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${M}" ${(r.sub_type||"Purchase Invoice")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${o(E)}</span>
            <span style="font-size:13px">▾</span>
          </button>
        </div>
      `}

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice / Voucher No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">${R||g?`<strong style="color:#31398c">${o(r.number||"1")}</strong>`:`Invoice No: <strong style="color:#31398c">${o(r.number||"Auto")}</strong>`}</div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${j(r.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${o($.name||"My Company")}</div>
              ${$.gstin?`<div class="text-xs muted">GSTIN: ${o($.gstin)} · ${o($.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${r.shipping_address?q||g?"✓ Shipping Address":"✓ Dispatch Address":q||g?"+ Shipping Address":"+ Dispatch Address"}
            </button>
          </div>
        </div>

        <!-- Block 3: Buyer / Seller Details -->
        <div class="ref-block">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
            <span>👤</span><span>${g?"Seller Details":"Buyer Details"}</span>
          </div>
          ${x?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${o(x.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${x.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${o(x.gstin)}</div>`:""}
              ${r.billing_address?`<div class="text-xs muted" style="margin-top:2px">${o(r.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${o(r.place_of_supply)}</div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${g?"+ Add Seller":"+ Select Buyer"}</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${r.items.length?`(${r.items.length})`:""}</span>
            </div>
            ${r.items.length?`<label class="text-xs muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="invTaxIncChk" ${r.tax_inclusive?"checked":""}> Tax Incl.</label>`:""}
          </div>

          ${S.computedItems.map((M,G)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${o(M.name)}</strong>
                <strong style="font-size:14px;color:#111827">${I(M.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${M.quantity} ${o(M.unit)} × ${I(M.rate)} · GST ${M.gst_rate}%</span>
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
        ${!i&&!R&&!g?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(r.record_payment_amount||0)>0?`✓ Received ${I(r.record_payment_amount)} (${o(r.record_payment_mode)})`:"+ Receive Payment"}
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
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${r.extra.vehicle_no||r.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            ${O||g?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${r.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            ${g?`
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Purchase Document</span></div>
                <button type="button" id="optAttachDocBtn" style="width:104px;height:124px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden">
                  ${r.attachment_url?`<img src="${o(Lt(r.attachment_url))}" alt="Attached bill" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
                </button>
              </div>
            `:""}

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${r.extra.additional_fields.map((M,G)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${o(M.label)}:</strong> ${o(M.value)}</span>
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
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${r.cash_discount||r.additional_charges||r.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${$.bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${o(r.terms_conditions.split(`
`).slice(0,2).join(`
`))}</span>
                <span>▾</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>✍</span><span style="font-size:15px">Signature and Stamp</span></div>
              <button type="button" class="btn-pill-indigo" id="optSigBtn">${r.include_signature?"Enabled":"+ Add"}</button>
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
          ${i||l?g?"Update Purchase Invoice":R?"Update":h?"Update Proforma Invoice":"Update Invoice":g?"Save Purchase Invoice":R?"Save":h?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,w()}function w(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{var O;const h=y(),A=(((O=t.boot)==null?void 0:O.customers)||[]).find(g=>String(g.id)===String(r.customer_id)),q={number:r.number||"INV1",invoice_date:r.invoice_date,due_date:r.due_date,invoice_type:r.invoice_type,customer_name:(A==null?void 0:A.name)||"Sample Buyer",billing_address:r.billing_address||(A==null?void 0:A.billing_address)||"",customer_gstin:r.customer_gstin||(A==null?void 0:A.gstin)||"",customer_phone:(A==null?void 0:A.phone)||"",customer_state:r.place_of_supply,taxable_total:h.taxable,cgst_total:h.cgst,sgst_total:h.sgst,igst_total:h.igst,grand_total:h.grand,terms_conditions:r.terms_conditions,include_signature:r.include_signature?1:0,items:h.computedItems.map(g=>({product_name:g.name,hsn_sac:g.hsn_sac,quantity:g.quantity,unit:g.unit,rate:g.rate,discount_rate:g.discount_rate,gst_rate:g.gst_rate,total:g.total}))};Na(t,q,r,()=>v())},document.querySelectorAll('input[name="cnSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(r.sub_type=h.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(r.sub_type=h.value,v())}}),document.querySelectorAll('input[name="purSubType"]').forEach(h=>{h.onchange=()=>{h.checked&&(r.sub_type=h.value)}});const $=document.getElementById("optAttachDocBtn");$&&($.onclick=async()=>{const h=await Ot();if(!h)return;const A=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:h.dataBase64,folder:"purchases",filename:h.filename})});r.attachment_url=A.url,B("Purchase document attached"),v()});const C=document.getElementById("optNotesBtn");C&&(C.onclick=()=>{F({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${o(r.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=h=>{h.preventDefault(),r.notes=h.target.notes.value.trim(),T(),v()}}})});const S=document.getElementById("invTypePickBtn");S&&(S.onclick=()=>{F({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(h=>{h.onclick=()=>{var A;if(r.invoice_type=h.dataset.picktype,r.invoice_type==="Retail"){const q=(((A=t.boot)==null?void 0:A.customers)||[]).find(O=>/cash|walk[-\s]?in/i.test(O.name||""));q&&!r.customer_id&&(r.customer_id=q.id,f(q.id)),r.payment_status="Paid"}T(),v()}})}})}),document.getElementById("invMetaBlockBtn").onclick=()=>{F({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${o(r.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(h=>`<option ${r.payment_status===h?"selected":""}>${h}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${o(r.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${o(r.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${Dt.map(h=>`<option ${h===r.place_of_supply?"selected":""}>${o(h)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=h=>{h.preventDefault();const A=Object.fromEntries(new FormData(h.target).entries());r.number=A.number,r.payment_status=A.payment_status,r.invoice_date=A.invoice_date,r.due_date=A.due_date,r.place_of_supply=A.place_of_supply,T(),v()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>Bt(t,()=>v()),document.getElementById("invDispatchBtn").onclick=()=>{F({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${o(r.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${o(r.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=h=>{h.preventDefault(),r.billing_address=h.target.billing.value,r.shipping_address=h.target.shipping.value,T(),v()}}})},document.getElementById("selectBuyerBtn").onclick=()=>zt(t,h=>{r.customer_id=h.id,f(h.id),v()},{mode:r.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>Xt(t,r.items,h=>{r.items=h,v()});const x=document.getElementById("invTaxIncChk");x&&(x.onchange=h=>{r.tax_inclusive=h.target.checked,v()}),document.querySelectorAll(".edit-line-btn").forEach(h=>{h.onclick=()=>u(Number(h.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(h=>{h.onclick=()=>{r.items.splice(Number(h.dataset.idx),1),v()}});const E=document.getElementById("recPaySheetBtn");E&&(E.onclick=()=>{const h=y().grand;F({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${o(r.record_payment_amount||(h?h.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(A=>`<option ${r.record_payment_mode===A?"selected":""}>${A}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=A=>{A.preventDefault();const q=Number(A.target.amount.value||0);r.record_payment_amount=q>0?String(q):"",r.record_payment_mode=A.target.mode.value,q>=h&&h>0?r.payment_status="Paid":q>0&&(r.payment_status="Partial"),T(),v()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{s=!s,v()},s&&(document.getElementById("optTransportBtn").onclick=()=>{F({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${o(r.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${o(r.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${o(r.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${r.extra.reverse_charge==="No"?"selected":""}>No</option><option ${r.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=h=>{h.preventDefault();const A=Object.fromEntries(new FormData(h.target).entries());r.extra={...r.extra,...A},T(),v()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{F({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=h=>{h.preventDefault(),r.extra.additional_fields.push({label:h.target.label.value,value:h.target.value.value}),T(),v()}}})},document.querySelectorAll(".rem-add-field").forEach(h=>{h.onclick=()=>{r.extra.additional_fields.splice(Number(h.dataset.i),1),v()}}),document.getElementById("optOtherBtn").onclick=()=>{F({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${r.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${r.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${r.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${o(r.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=h=>{h.preventDefault(),r.cash_discount=Number(h.target.cash_discount.value||0),r.additional_charges=Number(h.target.additional_charges.value||0),r.round_off_auto=h.target.round_off.checked,r.notes=h.target.notes.value,T(),v()}}})},document.getElementById("optBankBtn").onclick=()=>{var A;const h=((A=t.boot)==null?void 0:A.business)||{};F({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${o(h.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${o(h.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async q=>{q.preventDefault(),await _("/api/business",{method:"PUT",body:JSON.stringify({...h,bank_details:q.target.bank_details.value,upi_id:q.target.upi_id.value})}),await t.reloadBoot(),T(),B("Bank details saved"),v()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{F({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${o(r.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=h=>{h.preventDefault(),r.terms_conditions=h.target.terms.value,T(),v()}}})},document.getElementById("optSigBtn").onclick=()=>{F({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${r.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=h=>{r.include_signature=h.target.checked,v()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const h=y();F({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${I(h.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${I(h.taxable)}</strong></div>
          ${h.interState?`<div class="list-row"><span>IGST</span><strong>${I(h.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${I(h.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${I(h.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${I(h.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${I(h.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>N()}function P(){var q,O;const $=((q=t.boot)==null?void 0:q.business)||{},C=((O=t.boot)==null?void 0:O.customers)||[],S=y(),x=C.find(g=>String(g.id)===String(r.customer_id)),E=Number((S.cgst+S.sgst+S.igst).toFixed(2)),h=g=>Number(g||0).toFixed(2),A=g=>Number(g||0)%1===0?String(Number(g||0)):Number(g||0).toFixed(2);if(e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${m?"Retail Invoice":i?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${m?"Update":i?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${o(r.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${o(r.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${o(r.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${m?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${o($.name||"Flybirdmedia")}</div>
            ${$.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${o($.address)}</div>`:""}
            ${$.state?`<div class="text-sm muted">${o($.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${x?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${o(x.name)}</div>
                ${x.phone||x.email?`<div class="text-xs muted">${o(x.phone||x.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${r.items.map((g,R)=>{const z=Number(g.quantity||0)*Number(g.rate||0)*(1-Number(g.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${o(g.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${R}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${R}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${A(g.quantity)} x ${A(g.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${A(z)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${r.items.length>0||m?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${h(S.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${h(S.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${h(E)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${h(E)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${h(S.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${o(r.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${o(r.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${o(r.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${o(r.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${o(r.terms_conditions)}">
        </div>
      </div>

      ${m?`
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      `:""}
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=g=>{r.invoice_date=g.target.value},document.getElementById("retPrefixInp").oninput=g=>{r.retail_prefix=g.target.value},document.getElementById("retNoInp").oninput=g=>{r.number=g.target.value},document.getElementById("retEditBizBtn").onclick=()=>Bt(t,()=>v()),document.getElementById("retAddBuyerBtn").onclick=()=>Ca(t,g=>{r.customer_id=g.id,f(g.id),v()}),document.getElementById("retPickBuyerListBtn").onclick=()=>zt(t,g=>{r.customer_id=g.id,f(g.id),v()}),document.getElementById("retAddProdBtn").onclick=()=>Xt(t,r.items,g=>{r.items=g,v()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(g=>{g.onclick=()=>u(Number(g.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(g=>{g.onclick=()=>{r.items.splice(Number(g.dataset.idx),1),v()}}),document.getElementById("retOptF1").oninput=g=>{r.extra.opt_f1=g.target.value},document.getElementById("retOptV1").oninput=g=>{r.extra.opt_v1=g.target.value},document.getElementById("retOptF2").oninput=g=>{r.extra.opt_f2=g.target.value},document.getElementById("retOptV2").oninput=g=>{r.extra.opt_v2=g.target.value},document.getElementById("retTermsInp").oninput=g=>{r.terms_conditions=g.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>N(),m){const g=m,R=ot(g,$,"Retail Invoice"),z=xt("retail_invoice",g.number,g.customer_name||$.name),H=wt(g.customer_name||$.name,$.name);document.getElementById("retBarPreview").onclick=()=>Kt(g.id,t),document.getElementById("retBarSend").onclick=()=>st({html:R,filename:z,title:`Retail Invoice ${g.number}`,text:H,phone:g.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>st({html:R,filename:z,title:`Retail Invoice ${g.number}`,text:H,phone:g.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>st({html:R,filename:z,title:`Retail Invoice ${g.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>bt(R,g.number)}}async function N(){var C,S,x;if(p)return;if(!r.customer_id&&r.invoice_type==="Retail"){const E=((C=t.boot)==null?void 0:C.customers)||[],h=E.find(A=>/cash|walk[-\s]?in/i.test(A.name||""))||E[0];h&&(r.customer_id=h.id)}if(!r.customer_id){B("Select a Buyer first");return}if(!r.items.length){B("Add at least one item");return}p=!0;const $=document.getElementById("saveInvoiceBtn");$&&($.disabled=!0,$.textContent="Saving...");try{const E=y(),h=[r.extra.opt_f1&&r.extra.opt_v1?`${r.extra.opt_f1}: ${r.extra.opt_v1}`:"",r.extra.opt_f2&&r.extra.opt_v2?`${r.extra.opt_f2}: ${r.extra.opt_v2}`:""].filter(Boolean),A=[r.notes,r.extra.vehicle_no?`Vehicle: ${r.extra.vehicle_no}`:"",r.extra.challan_no?`Challan: ${r.extra.challan_no}`:"",...h,...r.extra.additional_fields.map(z=>`${z.label}: ${z.value}`)].filter(Boolean).join(" | ");let q=r.number.trim();q&&r.retail_prefix.trim()&&!q.startsWith(r.retail_prefix.trim())&&(q=`${r.retail_prefix.trim()}${q}`);const O={customer_id:Number(r.customer_id),number:q||void 0,invoice_date:r.invoice_date,due_date:r.due_date,place_of_supply:r.place_of_supply,invoice_type:r.invoice_type,billing_address:r.billing_address,shipping_address:r.shipping_address,customer_gstin:r.customer_gstin,cash_discount:Number(r.cash_discount||0),additional_charges:Number(r.additional_charges||0),round_off:Number(E.roundOff.toFixed(2)),terms_conditions:r.terms_conditions,notes:A,attachment_url:r.attachment_url||null,include_signature:r.include_signature?1:0,status:r.payment_status,client_request_id:c,record_payment_amount:r.record_payment_amount?Number(r.record_payment_amount):0,record_payment_mode:r.record_payment_mode,items:E.computedItems.map(z=>({product_id:Number(z.product_id),hsn_sac:z.hsn_sac,quantity:Number(z.quantity||1),unit:z.unit,rate:Number(z.effective_rate||0),discount_rate:Number(z.discount_rate||0),gst_rate:Number(z.gst_rate||0)}))};if(r.invoice_type==="PurchaseInvoice"){await _("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(r.customer_id),supplier_invoice_number:O.number||void 0,purchase_date:r.invoice_date,notes:A,attachment_url:r.attachment_url||null,items:E.computedItems.map(z=>({product_id:Number(z.product_id),quantity:Number(z.quantity||1),unit:z.unit,rate:Number(z.effective_rate||0),gst_rate:Number(z.gst_rate||0)}))})}),await t.reloadBoot(),B("Purchase Invoice saved & stock increased"),t.navigate("purchases");return}if(r.invoice_type==="DebitNote"||r.invoice_type==="CreditNote"||r.invoice_type==="DeliveryChallan"){const z=r.invoice_type==="CreditNote",H=r.invoice_type==="DeliveryChallan",Y=H?"delivery-challans":z?"credit-notes":"debit-notes",et=H?r.sub_type||"Delivery Challan":z?r.sub_type||"Credit Note":r.sub_type||"Debit Note",M=H?"DC":z?"CN":"DN",G=(((S=t.boot)==null?void 0:S.customers)||[]).find(V=>String(V.id)===String(r.customer_id)),J={module_key:Y,doc_number:O.number||`${M}-${Date.now().toString().slice(-4)}`,title:`${et} - ${(G==null?void 0:G.name)||"Party"}`,party_name:(G==null?void 0:G.name)||"Party",record_date:r.invoice_date,amount:Number(E.grand.toFixed(2)),status:"Active",notes:A,data:{sub_type:et,customer_id:Number(r.customer_id),customer_gstin:r.customer_gstin||(G==null?void 0:G.gstin)||"",customer_phone:(G==null?void 0:G.phone)||"",billing_address:r.billing_address,taxable_total:Number(E.taxable.toFixed(2)),cgst_total:Number(E.cgst.toFixed(2)),sgst_total:Number(E.sgst.toFixed(2)),igst_total:Number(E.igst.toFixed(2)),terms_conditions:r.terms_conditions,items:E.computedItems.map(V=>({product_id:V.product_id,product_name:V.name,hsn_sac:V.hsn_sac,quantity:V.quantity,unit:V.unit,rate:V.rate,discount_rate:V.discount_rate,gst_rate:V.gst_rate,total:V.total}))}};let Z;l?(Z=await _(`/api/module-records/${l}`,{method:"PUT",body:JSON.stringify(J)}),Z={id:l,...J,...Z},B(`${et} updated`)):(Z={id:(await _("/api/module-records",{method:"POST",body:JSON.stringify(J)})).id,...J},B(`${et} saved — opening PDF Draft`)),await tn(Z,t,{moduleKey:Y,onDone:()=>t.navigate(`module-${Y}`)});return}const g=i||(m==null?void 0:m.id)||null;let R=g;if(g)await _(`/api/invoices/${g}`,{method:"PUT",body:JSON.stringify(O)}),B("Invoice updated");else{const z=await _("/api/invoices",{method:"POST",body:JSON.stringify(O)});R=z.id,z.number&&(r.number=z.number)}if(await t.reloadBoot(),r.invoice_type==="Retail"&&R)m=await _(`/api/invoices/${R}`),v(),Ta(m,((x=t.boot)==null?void 0:x.business)||{});else if(R){B("Invoice saved — opening PDF Draft");const z=r.invoice_type==="Proforma"?"module-proforma":"invoices";await Kt(R,t,{onDone:()=>t.navigate(z)})}else t.navigate(r.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(E){B(E.message)}finally{p=!1,$&&($.disabled=!1,$.textContent=r.invoice_type==="Retail"?m?"Update":i?"Save":"Create":i?"Update Invoice":"Save Invoice")}}v()}function Na(e,t,n,a){var u;const i=((u=e.boot)==null?void 0:u.business)||{},l=t.invoice_type==="DebitNote",d=t.invoice_type==="CreditNote",c=t.invoice_type==="DeliveryChallan",p=t.invoice_type==="PurchaseInvoice",s=p?"nb_pur_template":c?"nb_dc_template":d?"nb_cn_template":l?"nb_dn_template":"nb_invoice_template";let m=d||p?"Classic":localStorage.getItem(s)||localStorage.getItem("nb_invoice_template")||"Classic";const b={optional:!0,primary:!0,doc:!0,pdf:!0},r=document.createElement("div");r.className="ref-overlay-page";function f(v,w){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${v}" ${w?"checked":""}><span class="slider"></span></label>`}function y(){const v=he(),w=p?(n==null?void 0:n.sub_type)||"Purchase Invoice":c?(n==null?void 0:n.sub_type)||"Delivery Challan":d?(n==null?void 0:n.sub_type)||"Credit Note":l?"Debit Note":t.invoice_type==="Proforma"?"Proforma Invoice":t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",P=(t.items||[]).length>0,N={...t,number:t.number||"INV-1",customer_name:P?t.customer_name:"Sample Buyer Enterprises",billing_address:P?t.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:P?t.customer_gstin:"37AABCU9603R1ZM",taxable_total:P?t.taxable_total:2375,cgst_total:P?t.cgst_total:213.75,sgst_total:P?t.sgst_total:213.75,grand_total:P?t.grand_total:2802.5,include_signature:v.show_signature?1:0,items:P?t.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},k=ot(N,i,w,m);r.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${p?"Purchase Settings":c?"Delivery Challan Settings":d?"Credit Note Settings":l?"Debit Note Settings":"Invoice Settings"}</h2>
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
            <strong style="font-size:16px;color:#1e293b">${p?"Purchase PDF":c?"Delivery Challan PDF":d?"Credit Note PDF":l?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${(d||p?[["Classic","#dbeafe","1px solid #1e293b",p?"PURCHASE INVOICE":"CREDIT NOTE"]]:[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]]).map(([x,E,h,A])=>`
              <button type="button" class="is-tpl-card" data-tpl="${x}" style="text-align:center;background:#fff;border:2px solid ${m===x?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${E};padding:3px 4px;border-bottom:${h==="none"?"1.5px solid #1e3a8a":h}">${A}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${h==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${x==="Tally"||x==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${x==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${m===x?"#31398c":"#334155"}">${x}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${d?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(d?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([x,E,h])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${x}</span>
                ${f(h,v[h])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${E}</div>
            </div>
          `).join("")}
        </div>

        <!-- Optional Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="optional" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Optional Details</span><span>${b.optional?"⌃":"⌄"}</span>
          </button>
          ${b.optional?`
            <div style="margin-top:10px">
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([x,E,h])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${x}</span><span>${E}</span></span>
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
            <span>Primary Details</span><span>${b.primary?"⌃":"⌄"}</span>
          </button>
          ${b.primary?`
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
            <span>Document Settings</span><span>${b.doc?"⌃":"⌄"}</span>
          </button>
          ${b.doc?`
            <div style="margin-top:8px">
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([x,E])=>`
                <div class="list-row" style="padding:10px 0"><span>${x}</span>${f(E,v[E])}</div>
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
            <span>PDF Settings</span><span>${b.pdf?"⌃":"⌄"}</span>
          </button>
          ${b.pdf?`
            <div style="margin-top:8px">
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([x,E,h])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${x}</span>
                    ${h?`<button type="button" class="is-edit-pdf-txt" data-ek="${h}" data-lbl="${x}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${f(E,v[E])}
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
      </div>`;const $=r.querySelector("#isPreviewScaler"),C=r.querySelector("#isPreviewFrame");if(C&&$){const x=$.clientWidth||window.innerWidth-40,E=Math.min(.48,x/794);C.style.transform=`scale(${E})`,$.style.height=`${Math.round(1070*E)}px`,C.onload=()=>{var h,A;try{const q=(A=(h=C.contentDocument)==null?void 0:h.body)==null?void 0:A.scrollHeight;q&&(C.style.height=`${q+20}px`,$.style.height=`${Math.round((q+16)*E)}px`)}catch{}},C.srcdoc=k}r.querySelector("#isBackBtn").onclick=()=>{r.remove(),a&&a()},r.querySelector("#isHelpBtn").onclick=()=>Rt(),r.querySelector("#isGetItBtn").onclick=()=>Bt(e,()=>y()),r.querySelectorAll(".is-tpl-card").forEach(x=>{x.onclick=()=>{m=x.dataset.tpl,localStorage.setItem(s,m),B(`${m} template selected`),y()}}),r.querySelectorAll(".is-sec-toggle").forEach(x=>{x.onclick=()=>{b[x.dataset.sec]=!b[x.dataset.sec],y()}}),r.querySelectorAll(".is-cfg-chk").forEach(x=>{x.onchange=E=>{const h=x.dataset.cfg,A=E.target.checked;De({[h]:A}),h==="doc_round_off"&&(n.round_off_auto=A),h==="doc_tax_inclusive"&&(n.tax_inclusive=A),h==="show_signature"&&(n.include_signature=A),y()}});const S=r.querySelector("#isAddFieldsBtn");S&&(S.onclick=()=>{const x=window.prompt("Custom Field Name (e.g. PO Number)");if(!x)return;const E=window.prompt(`Default value for ${x}:`)||"";n.extra.additional_fields.push({label:x.trim(),value:E.trim()}),B(`Added field ${x}`)}),r.querySelectorAll(".is-prim-row").forEach(x=>{x.onclick=()=>{const E=x.dataset.act;if(E==="company")return Bt(e,()=>y());if(E==="party")return zt(e,()=>y());if(E==="items")return Xt(e,n.items,h=>{n.items=h,y()});B("Configured in Invoice Form")}}),r.querySelectorAll(".is-edit-pdf-txt").forEach(x=>{x.onclick=()=>{const E=x.dataset.ek,h=v[E]||"",A=window.prompt(`Edit ${x.dataset.lbl}`,h);A!==null&&(De({[E]:A.trim()}),y())}}),r.querySelector("#isRenameLabelsBtn").onclick=()=>B("Custom labels follow active template"),r.querySelector("#isResetDefaultBtn").onclick=()=>{ha(),m="Classic",localStorage.setItem("nb_invoice_template","Classic"),B("Invoice settings reset to default"),y()}}document.body.appendChild(r),y()}function Bt(e,t){var p;const n={...((p=e.boot)==null?void 0:p.business)||{}},a=Ea(n.address||"");let i=n.logo_url||"",l=[];const d=document.createElement("div");d.className="ref-overlay-page";function c(){const s=Lt(i);d.innerHTML=`
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:12px">
          <button type="button" id="bizOvCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Edit Business Details</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="bizOvSaveBtn" style="border-radius:8px;padding:6px 18px">Save</button>
      </div>
      <div class="ref-overlay-body">
        <div class="ref-outline-field"><label>GST Number</label><input id="bzGstin" value="${o(n.gstin||"")}" placeholder="27AABCU9603R1ZM"></div>
        <div class="ref-outline-field"><label>Firm Name</label><input id="bzName" value="${o(n.name||"")}" required></div>
        <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${o(n.phone||"")}"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${o(n.address||"")}" placeholder="Street, Building"></div>
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${o(a.city||"")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${Dt.map(m=>`<option ${m===(n.state||"Andhra Pradesh")?"selected":""}>${o(m)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${o(a.pincode||"")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${o(n.pan||"")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${o(n.email||"")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${s?`<img src="${o(s)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${l.map((m,b)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${o(m.label)}:</strong> ${o(m.value)}</span><button type="button" data-re="${b}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>d.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const m=await Ot();if(!m)return;i=(await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:m.dataBase64,folder:"logos",filename:m.filename})})).url,B("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const m=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!m)return;const b=window.prompt(`Value for ${m}`)||"";l.push({label:m,value:b}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const m=document.getElementById("bzAddr").value.trim(),b=document.getElementById("bzCity").value.trim(),r=document.getElementById("bzPin").value.trim();let f=m;b&&!m.toLowerCase().includes(b.toLowerCase())&&(f=[f,b].filter(Boolean).join(", ")),r&&!f.includes(r)&&(f=[f,r].filter(Boolean).join(" - ")),await _("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:f,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:i})}),await e.reloadBoot(),d.remove(),B("Business details saved"),t&&t()}}document.body.appendChild(d),c()}function zt(e,t,n={}){const a=n.mode==="seller";let i="",l=!1,d="all",c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{c=[]}const p=document.createElement("div");p.className="ref-overlay-page";function s(){var r,f;const m=a?((r=e.boot)==null?void 0:r.suppliers)||[]:((f=e.boot)==null?void 0:f.customers)||[],b=m.filter(y=>{if(l&&!c.includes(y.id)||d==="gst"&&!y.gstin||d==="unreg"&&y.gstin)return!1;if(i.trim()){const u=i.toLowerCase();return((y.name||"")+" "+(y.gstin||"")+" "+(y.phone||"")).toLowerCase().includes(u)}return!0});p.innerHTML=`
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
          <input id="plSearchInp" value="${o(i)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${l?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${d==="gst"?"GST Only":d==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${b.length?b.map(y=>{const u=c.includes(y.id),v=[y.billing_address,y.city,y.state,y.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${y.id}">
            <div class="ref-party-card-head">
              <span>${o(y.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${y.id}" style="font-size:16px">${u?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?o(v):"<span>⭐ No address available</span>"}
              ${y.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${o(y.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>p.remove(),document.getElementById("plSearchInp").oninput=y=>{i=y.target.value,s()},document.getElementById("plFavBtn").onclick=()=>{l=!l,s()},document.getElementById("plViewBtn").onclick=()=>{d=d==="all"?"gst":d==="gst"?"unreg":"all",s()},document.getElementById("plImportBtn").onclick=()=>me(e,()=>s(),{mode:n.mode}),document.getElementById("plNewBtn").onclick=()=>me(e,y=>{var w,P;const v=(a?((w=e.boot)==null?void 0:w.suppliers)||[]:((P=e.boot)==null?void 0:P.customers)||[]).find(N=>String(N.id)===String(y));v?(p.remove(),t(v)):s()},{mode:n.mode}),p.querySelectorAll(".pl-star-btn").forEach(y=>{y.onclick=u=>{u.stopPropagation();const v=Number(y.dataset.cid);c=c.includes(v)?c.filter(w=>w!==v):[...c,v],localStorage.setItem("nb_fav_parties",JSON.stringify(c)),s()}}),p.querySelectorAll(".ref-party-card").forEach(y=>{y.onclick=()=>{const u=m.find(v=>String(v.id)===y.dataset.cid);p.remove(),u&&t&&t(u)}})}document.body.appendChild(p),s()}function Ca(e,t){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var p,s,m;const a=document.getElementById("rabName").value.trim();if(!a)return B("Enter Buyer Name");const i=document.getElementById("rabEmail").value.trim(),l=document.getElementById("rabPhone").value.trim(),d=await _("/api/customers",{method:"POST",body:JSON.stringify({name:a,email:i,phone:l,state:((s=(p=e.boot)==null?void 0:p.business)==null?void 0:s.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),B("Buyer added");const c=(((m=e.boot)==null?void 0:m.customers)||[]).find(b=>String(b.id)===String(d.id))||{id:d.id,name:a,email:i,phone:l};t&&t(c)}}function Ta(e,t={}){F({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>T(),document.getElementById("waOpenShareNowBtn").onclick=()=>{T();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",a=e.invoice_type==="Retail"?"retail_invoice":"invoice",i=ot(e,t,n);st({html:i,filename:xt(a,e.number,e.customer_name||t.name),title:`${n} ${e.number}`,text:wt(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function Xt(e,t,n,a={}){const i=a.defaultGstZero?0:null;let l="",d=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const p=t.map(b=>({...b})),s=document.createElement("div");s.className="ref-overlay-page";function m(){var y;const b=((y=e.boot)==null?void 0:y.products)||[],r=b.filter(u=>d&&!c.includes(u.id)?!1:l.trim()?((u.name||"")+" "+(u.hsn_sac||"")).toLowerCase().includes(l.toLowerCase()):!0),f=p.reduce((u,v)=>u+Number(v.quantity||0)*Number(v.rate||0)*(1+Number(v.gst_rate||0)/100),0);s.innerHTML=`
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
          <input id="prlSearchInp" value="${o(l)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${d?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${r.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${r.length?r.map(u=>{const v=p.find(w=>String(w.product_id)===String(u.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${o(u.name)}</div>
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
      </div>`,document.getElementById("prlBackBtn").onclick=()=>s.remove(),document.getElementById("prlDoneBtn").onclick=()=>{s.remove(),n(p)},document.getElementById("prlSearchInp").oninput=u=>{l=u.target.value,m()},document.getElementById("prlFavBtn").onclick=()=>{d=!d,m()},document.getElementById("prlImportBtn").onclick=()=>te(e,()=>m()),document.getElementById("prlNewBtn").onclick=()=>te(e,u=>{p.push({product_id:u.id,name:u.name,hsn_sac:u.hsn_sac||"",quantity:1,unit:u.primary_unit||"PCS",rate:Number(u.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(u.gst_rate??18)}),m()}),s.querySelectorAll(".prl-add-btn").forEach(u=>{u.onclick=()=>{const v=b.find(w=>String(w.id)===u.dataset.pid);v&&(p.push({product_id:v.id,name:v.name,hsn_sac:v.hsn_sac||"",quantity:1,unit:v.primary_unit||"PCS",rate:Number(v.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(v.gst_rate??18)}),m())}}),s.querySelectorAll(".prl-inc").forEach(u=>{u.onclick=()=>{const v=p.find(w=>String(w.product_id)===u.dataset.pid);v&&(v.quantity=Number(v.quantity||0)+1,m())}}),s.querySelectorAll(".prl-dec").forEach(u=>{u.onclick=()=>{const v=p.findIndex(w=>String(w.product_id)===u.dataset.pid);v!==-1&&(p[v].quantity>1?p[v].quantity-=1:p.splice(v,1),m())}}),s.querySelectorAll(".prl-more-btn").forEach(u=>{u.onclick=()=>{const v=Number(u.dataset.pid);c=c.includes(v)?c.filter(w=>w!==v):[...c,v],localStorage.setItem("nb_fav_products",JSON.stringify(c)),B(c.includes(v)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(s),m()}function me(e,t,n={}){const a=n.mode==="seller";F({title:a?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${a?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Dt.map(i=>{var l,d;return`<option ${i===(((d=(l=e.boot)==null?void 0:l.business)==null?void 0:d.state)||"Andhra Pradesh")?"selected":""}>${o(i)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${a?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${a?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const i=document.getElementById("qcForm");i.onsubmit=async l=>{l.preventDefault();const c=await _(a?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i).entries()))});await e.reloadBoot(),T(),B(a?"Seller added":"Customer added"),t&&t(c.id)}}})}function te(e,t){F({title:"Add Product",html:`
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
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${ee.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${fe.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm"),a=document.getElementById("qpCodeLbl"),i=n.querySelector('input[name="hsn_sac"]');n.querySelectorAll('input[name="item_kind"]').forEach(l=>{l.onchange=()=>{if(l.checked){const d=l.value==="Service";a&&(a.textContent=d?"SAC":"HSN"),i&&(i.placeholder=d?"SAC code":"HSN code")}}}),n.onsubmit=async l=>{l.preventDefault();const d=Object.fromEntries(new FormData(n).entries());delete d.item_kind;const c=await _("/api/products",{method:"POST",body:JSON.stringify(d)});await e.reloadBoot(),T(),B("Product added"),t&&t({id:c.id,...d})}}})}function Aa(e=[]){const t=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((t.length?Math.max(...t):0)+1)}async function Da(e,t,n={}){var f,y;const a=((f=t.boot)==null?void 0:f.business)||{},i=n.editId||null;let l=null;if(i)try{l=await _(`/api/quotations/${i}`)}catch(u){B(u.message||"Could not load quotation")}let d=!0,c=!1;const s={prefix:"",number:(l==null?void 0:l.number)||Aa(((y=t.boot)==null?void 0:y.quotations)||[]),quotation_date:(l==null?void 0:l.quotation_date)||Q(),valid_until:(l==null?void 0:l.valid_until)||"",status:(l==null?void 0:l.status)||"Pending",customer_id:(l==null?void 0:l.customer_id)||"",place_of_supply:(l==null?void 0:l.customer_state)||a.state||"",notes:(l==null?void 0:l.notes)||"",terms_conditions:(l==null?void 0:l.terms_conditions)||a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(a.bank_name||a.upi_id),additional_fields:[],items:((l==null?void 0:l.items)||[]).map(u=>({product_id:u.product_id,name:u.product_name||u.name||"Item",hsn_sac:u.hsn_sac||"",quantity:Number(u.quantity||1),unit:u.unit||"PCS",rate:Number(u.rate||0),discount_rate:Number(u.discount_rate||0),gst_rate:Number(u.gst_rate??18)}))};function m(){var C,S;const u=(((C=t.boot)==null?void 0:C.customers)||[]).find(x=>String(x.id)===String(s.customer_id)),v=((S=t.boot)==null?void 0:S.business)||a,w=s.place_of_supply&&v.state&&s.place_of_supply!==v.state;let P=0,N=0;const k=s.items.map(x=>{const E=Number(x.quantity||0),h=Number(x.rate||0),A=Number(x.discount_rate||0),q=Math.max(0,E*h*(1-A/100)),O=q*(Number(x.gst_rate||0)/100);return P+=q,N+=O,{...x,taxable:P,gst:O,total:q+O,isInter:w}}),$=P+N;return{taxable:P,gstTotal:N,grand:$,computedItems:k,cust:u}}function b(){const{cust:u,taxable:v,gstTotal:w,grand:P}=m();return{number:s.number||"1",quotation_date:s.quotation_date,valid_until:s.valid_until,status:s.status,customer_name:(u==null?void 0:u.name)||"Sample Buyer",billing_address:(u==null?void 0:u.billing_address)||"",customer_gstin:(u==null?void 0:u.gstin)||"",customer_phone:(u==null?void 0:u.phone)||"",customer_state:s.place_of_supply||(u==null?void 0:u.state)||"",taxable_total:v,cgst_total:w/2,sgst_total:w/2,igst_total:0,grand_total:P,notes:s.notes,terms_conditions:s.terms_conditions,include_signature:s.include_signature?1:0,items:s.items.map(N=>({product_name:N.name,hsn_sac:N.hsn_sac,quantity:N.quantity,unit:N.unit,rate:N.rate,discount_rate:N.discount_rate,gst_rate:N.gst_rate,total:Number(N.quantity||0)*Number(N.rate||0)*(1-Number(N.discount_rate||0)/100)*(1+Number(N.gst_rate||0)/100)}))}}function r(){var N;const u=((N=t.boot)==null?void 0:N.business)||a,{grand:v,cust:w}=m();e.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${o((s.prefix||"")+(s.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${j(s.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${o(u.name||"Nest Books Business")}</div>
              ${u.gstin?`<div class="text-xs muted">GSTIN: ${o(u.gstin)} · ${o(u.state||"")}</div>`:""}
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
                <strong style="font-size:15px;color:#111827">${o(w.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${w.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${o(w.gstin)}</div>`:""}
              ${w.billing_address?`<div class="text-xs muted" style="margin-top:2px">${o(w.billing_address)}</div>`:""}
              ${w.phone?`<div class="text-xs muted" style="margin-top:2px">${o(w.phone)}</div>`:""}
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
          ${s.items.map((k,$)=>{const C=Number(k.quantity||0)*Number(k.rate||0)*(1-Number(k.discount_rate||0)/100)*(1+Number(k.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${$}" style="font-size:14px;color:#111827;cursor:pointer">${o(k.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${I(C)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${k.quantity} ${o(k.unit)} × ${I(k.rate)} · GST ${k.gst_rate}%${k.discount_rate?` · Disc ${k.discount_rate}%`:""}</span>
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
            <span>${d?"⌃":"⌄"}</span>
          </button>

          ${d?`
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${s.additional_fields.map((k,$)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${o(k.label)}:</strong> ${o(k.value)}</span>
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
                ${s.notes?`<div class="text-xs muted" style="margin-top:3px">${o(s.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${s.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${s.show_bank_details&&(u.bank_name||u.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${o(u.bank_name||"")}${u.upi_id?` · UPI: ${o(u.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${s.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${o(s.terms_conditions)}</textarea>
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
                ${s.contact_person?`<div class="text-xs muted" style="margin-top:3px">${o(s.contact_person)}${s.contact_phone?` (${o(s.contact_phone)})`:""}</div>`:""}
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
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>Fa(t,b(),()=>r()),document.getElementById("qMetaRowBtn").onclick=()=>F({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${s.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${s.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${s.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${s.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${o(s.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${o(s.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${o(s.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=k=>{k.preventDefault(),s.prefix=document.getElementById("qmPrefix").value,s.number=document.getElementById("qmNum").value.trim()||s.number,s.quotation_date=document.getElementById("qmDate").value||s.quotation_date,s.valid_until=document.getElementById("qmValid").value||"",T(),r()}}}),document.getElementById("qBizRowBtn").onclick=()=>Bt(t,()=>r()),document.getElementById("qSelectBuyerBtn").onclick=()=>zt(t,k=>{s.customer_id=k.id,s.place_of_supply=k.state||s.place_of_supply,r()});const P=document.getElementById("qClearBuyerBtn");P&&(P.onclick=()=>{s.customer_id="",r()}),document.getElementById("qAddItemBtn").onclick=()=>Xt(t,s.items,k=>{s.items=k,r()}),e.querySelectorAll(".q-rem-item").forEach(k=>{k.onclick=()=>{s.items.splice(Number(k.dataset.idx),1),r()}}),e.querySelectorAll(".q-edit-item").forEach(k=>{k.onclick=()=>{const $=Number(k.dataset.idx),C=s.items[$];F({title:`Edit ${C.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${C.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${C.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${C.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${ee.map(S=>`<option value="${S}" ${Number(C.gst_rate)===S?"selected":""}>${S}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=S=>{S.preventDefault(),C.quantity=Number(document.getElementById("qiQty").value||1),C.rate=Number(document.getElementById("qiRate").value||0),C.discount_rate=Number(document.getElementById("qiDisc").value||0),C.gst_rate=Number(document.getElementById("qiGst").value||0),T(),r()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{d=!d,r()},d&&(document.getElementById("qAddFieldBtn").onclick=()=>F({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=k=>{k.preventDefault(),s.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),T(),r()}}}),e.querySelectorAll(".q-del-af").forEach(k=>{k.onclick=()=>{s.additional_fields.splice(Number(k.dataset.idx),1),r()}}),document.getElementById("qEditNotesBtn").onclick=()=>F({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${o(s.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=k=>{k.preventDefault(),s.notes=document.getElementById("qNoteText").value.trim(),T(),r()}}}),document.getElementById("qBankBtn").onclick=()=>F({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${o(u.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${o(u.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${o(u.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${o(u.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async k=>{k.preventDefault(),await _("/api/business",{method:"PUT",body:JSON.stringify({...u,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),s.show_bank_details=!0,await t.reloadBoot(),T(),B("Bank details saved"),r()}}}),document.getElementById("qTermsInp").oninput=k=>{s.terms_conditions=k.target.value},document.getElementById("qSignBtn").onclick=()=>F({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${s.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=k=>{s.include_signature=k.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const k=await Ot();if(!k)return;const $=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:k.dataBase64,folder:"signatures",filename:k.filename})});await _("/api/business",{method:"PUT",body:JSON.stringify({...u,signature_url:$.url})}),await t.reloadBoot(),B("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{T(),r()}}}),document.getElementById("qContactBtn").onclick=()=>F({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${o(s.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${o(s.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=k=>{k.preventDefault(),s.contact_person=document.getElementById("qCpName").value.trim(),s.contact_phone=document.getElementById("qCpPhone").value.trim(),T(),r()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!s.customer_id)return B("Select a Buyer first");if(!s.items.length)return B("Add at least one item");c=!0;const k=document.getElementById("saveQuotationBtn");k&&(k.disabled=!0,k.textContent="Saving...");try{const $=[s.notes,s.contact_person?`Contact: ${s.contact_person}${s.contact_phone?` (${s.contact_phone})`:""}`:"",...s.additional_fields.map(E=>`${E.label}: ${E.value}`)].filter(Boolean).join(" | ");let C=s.number.trim();C&&s.prefix&&!C.startsWith(s.prefix)&&(C=`${s.prefix}${C}`);const S={customer_id:Number(s.customer_id),number:C||void 0,quotation_date:s.quotation_date,valid_until:s.valid_until||$t(s.quotation_date,15),place_of_supply:s.place_of_supply,status:s.status||"Pending",notes:$,terms_conditions:s.terms_conditions,items:s.items.map(E=>({product_id:Number(E.product_id),quantity:Number(E.quantity||1),unit:E.unit||"PCS",rate:Number(E.rate||0),discount_rate:Number(E.discount_rate||0),gst_rate:Number(E.gst_rate??18)}))};let x=i;i?(await _(`/api/quotations/${i}`,{method:"PUT",body:JSON.stringify(S)}),B("Quotation updated")):(x=(await _("/api/quotations",{method:"POST",body:JSON.stringify(S)})).id,B("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await wa(x,t,{onDone:()=>t.navigate("quotations")})}catch($){B($.message||"Could not save quotation")}finally{c=!1,k&&(k.disabled=!1,k.textContent=i?"Update Quotation":"Save Quotation")}}}r()}function Fa(e,t,n){var c;const a=((c=e.boot)==null?void 0:c.business)||{};let i=localStorage.getItem("nb_quotation_template")||"Classic";const l=document.createElement("div");l.className="ref-overlay-page";function d(){const p=ot(t,a,"Quotation",i);l.innerHTML=`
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
          ${["Classic","Modern","Minimal"].map(b=>`
            <button type="button" class="qs-tpl-card" data-tpl="${b}" style="text-align:center;background:#fff;border:2px solid ${i===b?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${i===b?"#31398c":"#334155"}">${b}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const s=l.querySelector("#qsPreviewScaler"),m=l.querySelector("#qsPreviewFrame");if(m&&s){const b=s.clientWidth||window.innerWidth-40,r=Math.min(.48,b/794);m.style.transform=`scale(${r})`,s.style.height=`${Math.round(920*r)}px`,m.srcdoc=p}l.querySelector("#qsBackBtn").onclick=()=>{l.remove(),n&&n()},l.querySelector("#qsHelpBtn").onclick=()=>{l.remove(),e.navigate("help-center")},l.querySelector("#qsGetItBtn").onclick=()=>Bt(e,()=>d()),l.querySelector("#qsCustomiseBtn").onclick=()=>Bt(e,()=>d()),l.querySelectorAll(".qs-tpl-card").forEach(b=>{b.onclick=()=>{i=b.dataset.tpl,localStorage.setItem("nb_quotation_template",i),B(`${i} Quotation template selected`),d()}})}document.body.appendChild(l),d()}function en(e={}){let t=[];try{t=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{t=[]}return!t.length&&(e.bank_name||e.bank_details||e.upi_id)&&t.push({id:"default_biz",bank_name:e.bank_name||"Primary Business Account",account_holder:e.name||"",account_no:e.bank_account||"",ifsc:e.ifsc||"",upi_id:e.upi_id||"",branch:""}),t}function qa(e,t){const n=en(t).filter(a=>a.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...e}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function La(e,t){var i;const n=((i=e.boot)==null?void 0:i.business)||{},a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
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
        <input class="input" id="abHolder" value="${o(n.name||"")}" placeholder="Account Holder Name" style="height:50px;border-radius:8px">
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
    </div>`,document.body.appendChild(a),a.querySelector("#abBackBtn").onclick=()=>a.remove(),a.querySelector("#abSaveBtn").onclick=async()=>{const l=a.querySelector("#abBankName").value.trim();if(!l)return B("Bank name is required");const d={ifsc:a.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:l,account_holder:a.querySelector("#abHolder").value.trim(),account_no:a.querySelector("#abAccNo").value.trim(),upi_id:a.querySelector("#abUpi").value.trim(),branch:a.querySelector("#abBranch").value.trim()};qa(d,n);try{const c=`Bank: ${d.bank_name}${d.account_no?` | A/C: ${d.account_no}`:""}${d.ifsc?` | IFSC: ${d.ifsc}`:""}`;await _("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:c,upi_id:d.upi_id||n.upi_id||""})}),await e.reloadBoot()}catch{}a.remove(),B("Bank account saved"),t&&t(d)}}async function Le(e,t,n={}){var f;const a=n.partyType||"customer",i=a==="supplier",l=((f=t.boot)==null?void 0:f.business)||{};let d=[],c=[];try{const[y,u]=await Promise.all([_(`/api/payments?party_type=${a}`),_(i?"/api/purchases":"/api/invoices")]);d=y||[],c=u||[]}catch{}const s={prefix:"",number:String((d.length||0)+1),payment_date:Q(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let m=!1;function b(y){return y?c.filter(u=>String(i?u.supplier_id:u.customer_id)===String(y)&&u.status!=="Cancelled").reduce((u,v)=>u+Math.max(0,Number(v.grand_total||0)-Number(v.paid_amount||0)),0):0}function r(){var A,q,O;const y=((A=t.boot)==null?void 0:A.business)||l,v=(i?((q=t.boot)==null?void 0:q.suppliers)||[]:((O=t.boot)==null?void 0:O.customers)||[]).find(g=>String(g.id)===String(s.customer_id)),w=b(s.customer_id),P=Math.max(0,Number(s.amount||0)),N=Math.max(0,P-w),k=w-P,$=en(y),C=`${s.prefix||""}${s.number||"1"}`,S=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];e.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${i?"Create Payment Made":"Create Receipt"}</h1>
        </div>
        ${v&&P>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${o(C)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${j(s.payment_date)}</span>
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
              <div class="fw-700" style="font-size:16px;color:#111827">${o(v.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${I(w)}</strong>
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
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${o(s.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${S.map(([g,R])=>{const z=s.mode===g;return`
                <button type="button" class="rec-mode-pill" data-mode="${g}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${z?"#31398c":"#cbd5e1"};background:${z?"#eef2ff":"#fff"};color:#111827;font-weight:${z?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${R}</span><span>${g}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${$.map(g=>{const R=`${g.bank_name}${g.account_no?` (${g.account_no.slice(-4)})`:""}`;return`<option value="${o(R)}" ${s.account===R?"selected":""}>${o(R)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${P>0?`
            ${N>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${I(N)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${I(P)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${s.notes?`📝 ${o(s.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${v||P>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${k<0?"#dc2626":"#15803d"}">${k<0?"↗":"↙"} ${I(Math.abs(k))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${i?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>t.back(),document.getElementById("recPickBuyerBtn").onclick=()=>zt(t,g=>{s.customer_id=g.id,r()},{mode:i?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>F({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">${i?"Payment Number":"Receipt Number"}</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${s.prefix?"":"selected"}>${i?"Ex: PM":"Ex: REC"}</option>
              <option value="${i?"PM-":"REC-"}" ${s.prefix===(i?"PM-":"REC-")?"selected":""}>${i?"PM-":"REC-"}</option>
              <option value="${i?"PV-":"PR-"}" ${s.prefix===(i?"PV-":"PR-")?"selected":""}>${i?"PV-":"PR-"}</option>
            </select>
            <input class="input" id="rmNum" value="${o(s.number)}" required>
          </div>
          <div class="field">
            <label>${i?"Payment Date":"Receipt Date"}</label>
            <input class="input" type="date" id="rmDate" value="${o(s.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=g=>{g.preventDefault(),s.prefix=document.getElementById("rmPrefix").value,s.number=document.getElementById("rmNum").value.trim()||s.number,s.payment_date=document.getElementById("rmDate").value||s.payment_date,T(),r()}}}),document.getElementById("recAmountInp").oninput=g=>{s.amount=g.target.value},document.getElementById("recAmountInp").onblur=()=>r(),e.querySelectorAll(".rec-mode-pill").forEach(g=>{g.onclick=()=>{s.mode=g.dataset.mode,r()}}),document.getElementById("recAccountSel").onchange=g=>{if(g.target.value==="__ADD_NEW__"){g.target.value=s.account,La(t,R=>{s.account=`${R.bank_name}${R.account_no?` (${R.account_no.slice(-4)})`:""}`,r()});return}s.account=g.target.value},document.getElementById("recAddNotesBtn").onclick=()=>F({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${o(s.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=g=>{g.preventDefault(),s.notes=document.getElementById("recNoteInp").value.trim(),T(),r()}}});const x=async()=>{var R;if(m)return;if(!s.customer_id)return B(i?"Select a Seller first":"Select a Buyer first");const g=Number(((R=document.getElementById("recAmountInp"))==null?void 0:R.value)||s.amount||0);if(!(g>0))return B("Enter Amount");m=!0;try{const z=c.find(Y=>String(i?Y.supplier_id:Y.customer_id)===String(s.customer_id)&&Number(Y.grand_total||0)-Number(Y.paid_amount||0)>0),H={party_type:a,party_id:Number(s.customer_id),amount:g,payment_date:s.payment_date,mode:s.mode,reference:`${s.prefix||""}${s.number||"1"}`,notes:[s.notes,s.account?`Account: ${s.account}`:""].filter(Boolean).join(" | "),document_id:z?Number(z.id):void 0};await _("/api/payments",{method:"POST",body:JSON.stringify(H)}),await t.reloadBoot(),B(i?"Payment Made saved":"Payment Receipt saved"),t.navigate(i?"payments-made":"payment-receipts")}catch(z){B(z.message||"Could not save receipt")}finally{m=!1}},E=document.getElementById("recTopSaveBtn");E&&(E.onclick=x);const h=document.getElementById("recSaveBtn");h&&(h.onclick=x)}r()}const Ra=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function za(e){var a;(a=document.getElementById("purCreatePickerBd"))==null||a.remove();const t=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),n=document.createElement("div");n.id="purCreatePickerBd",n.className="sheet-backdrop center",n.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),n.onclick=i=>{i.target===n&&n.remove()},n.querySelector("#purPickNewBtn").onclick=()=>{n.remove(),e.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},n.querySelector("#purPickScanBtn").onclick=async()=>{const i=await Ot();if(i)try{const l=await _("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:i.dataBase64,folder:"purchases",filename:i.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,t-1))),n.remove(),B("Purchase bill attached — review & save"),e.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:l.url})}catch(l){B(l.message)}}}function Oa(e,t){let n="sort",a={...e};const i=document.createElement("div");i.className="ref-overlay-page";function l(){const d=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let c="";n==="sort"?c=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,s])=>`
        <button type="button" class="sf-opt-btn ${a.sortBy===p?"active":""}" data-sfval="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.sortBy===p?"#f5c518":"transparent"};background:${a.sortBy===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${a.sortBy===p?"600":"400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.sortBy===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.sortBy===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${s}</span>
        </button>`).join(""):n==="date"?c=Ra.map(p=>`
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
          ${d.map(([p,s])=>`
            <button type="button" class="sf-cat-btn" data-cat="${p}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;font-weight:${n===p?"700":"400"};background:${n===p?"#fefce8":"#fff"};color:${n===p?"#111827":"#4b5563"}">${s}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${c}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="sfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="sfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,i.querySelector("#sfCloseBtn").onclick=()=>i.remove(),i.querySelectorAll(".sf-cat-btn").forEach(p=>{p.onclick=()=>{n=p.dataset.cat,l()}}),i.querySelectorAll(".sf-opt-btn").forEach(p=>{p.onclick=()=>{const s=p.dataset.sfval;n==="sort"?a.sortBy=s:n==="date"?a.dateRange=s:n==="pay"?a.st=s:a.docTab=s,l()}}),i.querySelector("#sfClearBtn").onclick=()=>{a={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},i.remove(),t(a)},i.querySelector("#sfApplyBtn").onclick=()=>{i.remove(),t(a)}}document.body.appendChild(i),l()}async function Ma(e,t){let n="",a="All",i="all",l="latest",d="Created";async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const s=await _("/api/purchases");p(s)}function p(s){let m=s.filter(y=>!(a!=="All"&&String(y.status)!==a||!kt(y.purchase_date,i)||n&&!String((y.number||"")+(y.supplier_name||"")+(y.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase())));m=[...m].sort((y,u)=>l==="oldest"?Number(y.id)-Number(u.id):l==="high"?Number(u.grand_total||0)-Number(y.grand_total||0):l==="low"?Number(y.grand_total||0)-Number(u.grand_total||0):Number(u.id)-Number(y.id));const b=!s.length&&!n&&a==="All"&&i==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="purSearchInp" value="${o(n)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="purFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          <button type="button" class="ref-chip ${d==="Created"?"active":""}" data-putab="Created">Created</button>
        </div>

        ${b?`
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
        `:m.length?m.map(y=>`
          <div class="ref-inv-card pur-row-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(y.supplier_name||"Seller")}</div>
                <div class="text-xs muted" style="margin-top:3px">${o(y.number)}${y.supplier_invoice_number?` · Ref ${o(y.supplier_invoice_number)}`:""} · ${j(y.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${I(y.grand_total)}</div>
                <span class="${mt(y.status)}" style="margin-top:4px;display:inline-block">${o(y.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${I(y.paid_amount||0)}</span>
              <span>Due: ${I(Math.max(0,Number(y.grand_total)-Number(y.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=y=>{n=y.target.value,p(s)},document.getElementById("purFilterBtn").onclick=()=>{Oa({sortBy:l,dateRange:i,st:a,docTab:d},y=>{l=y.sortBy,i=y.dateRange,a=y.st,d=y.docTab,p(s)})};const r=()=>za(t);document.getElementById("purAddBtn").onclick=r;const f=document.getElementById("purEmptyCreateBtn");f&&(f.onclick=r),document.querySelectorAll(".pur-row-card").forEach(y=>{y.onclick=()=>{const u=m.find(v=>String(v.id)===y.dataset.id);u&&ja(u,c,t)}})}c()}function ja(e,t,n){const a=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));F({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${o(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${j(e.purchase_date)} · Vendor Ref: ${o(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${I(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${I(a)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${a<=0?"disabled":""}>${a<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{T(),gt("supplier",{party_id:e.supplier_id,document_id:e.id,amount:a||e.grand_total},t,n)},document.getElementById("purDetPrint").onclick=()=>{var l;const i={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};bt(ot(i,(l=n.boot)==null?void 0:l.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await At({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await _(`/api/purchases/${e.id}`,{method:"DELETE"}),T(),B("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function Ua(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const a=await _("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(i.supplier_name)}</div><div class="text-xs muted">${o(i.number)} · ${j(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${I(i.grand_total)}</div><span class="${mt(i.status)}">${o(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${i.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>Ha(n,t),e.querySelectorAll(".po-conv").forEach(i=>{i.onclick=async()=>{await _(`/api/purchase-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),B("Converted to Purchase & stock increased"),await t.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(i=>{i.onclick=async()=>{await _(`/api/purchase-orders/${i.dataset.id}`,{method:"DELETE"}),B("Moved to trash"),n()}})}n()}function Ha(e,t){var d,c,p;const n=((d=t.boot)==null?void 0:d.suppliers)||[],a=((c=t.boot)==null?void 0:c.products)||[],i={supplier_id:((p=n[0])==null?void 0:p.id)||"",order_date:Q(),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].purchase_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function l(){F({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(s=>`<option value="${s.id}" ${String(s.id)===String(i.supplier_id)?"selected":""}>${o(s.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${i.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((s,m)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${o(s.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${m}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${m}" type="number" step="0.01" min="1" value="${s.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${m}" type="number" step="0.01" min="0" value="${s.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=s=>{i.supplier_id=s.target.value},document.getElementById("poDateInp").onchange=s=>{i.order_date=s.target.value},document.getElementById("poAddItemBtn").onclick=()=>Qt({title:"Add PO Product",items:a,labelFn:s=>s.name,subFn:s=>`Buy: ${I(s.purchase_price||0)}`,onSelect:s=>{i.items.push({product_id:s.id,product_name:s.name,quantity:1,rate:Number(s.purchase_price||0),gst_rate:Number(s.gst_rate??18)}),l()}}),document.querySelectorAll(".po-rem").forEach(s=>{s.onclick=()=>{i.items.length>1&&(i.items.splice(Number(s.dataset.idx),1),l())}}),document.querySelectorAll(".po-qty").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].quantity=Number(s.value||1)}}),document.querySelectorAll(".po-rate").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].rate=Number(s.value||0)}}),document.getElementById("poForm").onsubmit=async s=>{s.preventDefault(),await _("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(i.supplier_id),order_date:i.order_date,items:i.items.map(m=>({product_id:Number(m.product_id),quantity:Number(m.quantity),rate:Number(m.rate),gst_rate:Number(m.gst_rate||18)}))})}),T(),B("Purchase Order saved"),e()}}})}l()}async function Ga(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${X(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const a=await _("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(i.supplier_name||"-")}</div><div class="text-xs muted">${o(i.voucher_number)} · ${j(i.refund_date)} · ${o(i.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${I(i.amount)}</div><span class="${mt(i.status)}">${o(i.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${o(i.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${i.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(i=>{i.onclick=async()=>{await _(`/api/vendor-refund-vouchers/${i.dataset.id}`,{method:"DELETE"}),B("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var l;const i=((l=t.boot)==null?void 0:l.suppliers)||[];F({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${i.map(d=>`<option value="${d.id}">${o(d.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${Q()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async d=>{d.preventDefault();const c=Object.fromEntries(new FormData(d.target).entries()),p=i.find(s=>String(s.id)===String(c.supplier_id));await _("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(p==null?void 0:p.name)||""})}),T(),B("Vendor refund saved"),n()}}})}}n()}async function Wa(e,t){let n="All",a=[];async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[d,c]=await Promise.all([_("/api/expenses"),_("/api/expense-categories").catch(()=>[])]);a=(c||[]).map(p=>p.name),a.length||(a=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),l(d)}function l(d){const c=d.filter(s=>n==="All"||s.category===n),p=c.reduce((s,m)=>s+Number(m.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${I(p)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...a].map(s=>`<button type="button" class="filter-chip ${n===s?"active":""}" data-ecat="${o(s)}">${o(s)}</button>`).join("")}
        </div>
        ${c.length?c.map(s=>`
          <div class="doc-card exp-row-card" data-id="${s.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(s.name||s.category)}</div><div class="text-xs muted">${o(s.category)} · ${j(s.expense_date)} ${s.vendor?`· ${o(s.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${I(s.amount)}</div><span class="${mt(s.status||"Paid")}">${o(s.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${o(s.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${s.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Re(null,a,i),document.querySelectorAll("[data-ecat]").forEach(s=>{s.onclick=()=>{n=s.dataset.ecat,l(d)}}),e.querySelectorAll(".exp-row-card").forEach(s=>{s.onclick=m=>{if(m.target.closest(".exp-del-btn"))return;const b=c.find(r=>String(r.id)===s.dataset.id);b&&Re(b,a,i)}}),e.querySelectorAll(".exp-del-btn").forEach(s=>{s.onclick=async()=>{await _(`/api/expenses/${s.dataset.id}`,{method:"DELETE"}),B("Moved to Restore Deleted Docs"),i()}})}i()}function Re(e,t,n){const a=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];F({title:e?"Edit Business Expense":"Add Business Expense",html:`
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${o((e==null?void 0:e.name)||"")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${a.map(i=>`<option ${(e==null?void 0:e.category)===i?"selected":""}>${o(i)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${e?Number(e.amount||0):""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${o((e==null?void 0:e.expense_date)||Q())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI","Bank Transfer","Cash","Card"].map(i=>`<option ${(e==null?void 0:e.payment_mode)===i?"selected":""}>${i}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${o((e==null?void 0:e.vendor)||"")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${e?"Update Expense":"Save Expense"}</button>
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async i=>{i.preventDefault();const l=JSON.stringify(Object.fromEntries(new FormData(i.target).entries()));e?await _(`/api/expenses/${e.id}`,{method:"PUT",body:l}):await _("/api/expenses",{method:"POST",body:l}),T(),B(e?"Expense updated":"Expense saved & synced"),n()}}})}async function Va(e,t){let n="",a="items";async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const[d,c]=await Promise.all([_("/api/products").catch(()=>{var p;return((p=t.boot)==null?void 0:p.products)||[]}),_("/api/inventory").catch(()=>[])]);l(Array.isArray(d)?d:[],Array.isArray(c)?c:[])}function l(d,c){const p=d.filter(r=>Number(r.current_stock||0)<=Number(r.minimum_stock||0)).length,s=d.reduce((r,f)=>r+Math.max(0,Number(f.current_stock||0))*Number(f.purchase_price||f.sale_price||0),0),m=d.filter(r=>!(a==="low"&&Number(r.current_stock||0)>Number(r.minimum_stock||0)||n&&!String((r.name||"")+(r.sku||"")+(r.hsn_sac||"")).toLowerCase().includes(n.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${d.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Stock Value</span><span>Low Stock Alerts</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${I(s)}</strong>
            <strong style="font-size:15px;color:${p?"#f87171":"#4ade80"}">${p} items</strong>
          </div>
        </section>

        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="items"?"active":""}" data-itab="items">All Items (${d.length})</button>
          <button type="button" class="filter-chip ${a==="low"?"active":""}" data-itab="low">Low Stock (${p})</button>
          <button type="button" class="filter-chip ${a==="moves"?"active":""}" data-itab="moves">Movements (${c.length})</button>
        </div>

        ${a!=="moves"?`
          <input class="input" id="invtSearch" value="${o(n)}" placeholder="Search item, SKU or HSN...">
          ${m.length?m.map(r=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${o(r.name)}</div><div class="text-xs muted">HSN: ${o(r.hsn_sac||"-")} · GST ${Number(r.gst_rate||0)}% · Sale ${I(r.sale_price||0)}</div></div>
                <div style="text-align:right">
                  <div class="fw-700" style="color:${Number(r.current_stock||0)<=Number(r.minimum_stock||0)?"#dc2626":"#16a34a"}">${Number(r.current_stock||0)} ${o(r.primary_unit||"PCS")}</div>
                  <button type="button" class="text-xs fw-700 adj-stock-btn" style="color:#2563eb" data-id="${r.id}" data-name="${o(r.name)}">Adjust Stock</button>
                </div>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No items match filter.</div>'}
        `:`
          ${c.length?c.slice(0,40).map(r=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${o(r.product_name||"Item")}</div><div class="text-xs muted">${o(r.transaction_type||"Adjustment")} · ${j(r.transaction_date)} ${r.reference_number?`· ${o(r.reference_number)}`:""}</div></div>
                <strong style="color:${Number(r.quantity_change)>=0?"#16a34a":"#dc2626"}">${Number(r.quantity_change)>=0?"+":""}${Number(r.quantity_change||0)}</strong>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No stock movements recorded yet.</div>'}
        `}
      </div>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-itab]").forEach(r=>{r.onclick=()=>{a=r.dataset.itab,l(d,c)}});const b=document.getElementById("invtSearch");b&&(b.oninput=r=>{n=r.target.value,l(d,c)}),document.getElementById("invtAddProdBtn").onclick=()=>te(t,i),e.querySelectorAll(".adj-stock-btn").forEach(r=>{r.onclick=()=>{F({title:`Adjust Stock — ${r.dataset.name}`,html:`<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
          </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async f=>{f.preventDefault();const y=Object.fromEntries(new FormData(f.target).entries());await _("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(r.dataset.id),quantity_change:Number(y.qty),notes:y.reason})}),T(),B("Stock updated"),await t.reloadBoot(),i()}}})}})}i()}async function Qa(e,t){var d;let n="customer";const a=()=>{var c,p;return n==="customer"?((c=t.boot)==null?void 0:c.customers)||[]:((p=t.boot)==null?void 0:p.suppliers)||[]};let i=((d=a()[0])==null?void 0:d.id)||"";async function l(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back();const c=i?await _(`/api/ledger?party_type=${n}&party_id=${i}`).catch(()=>({entries:[]})):{entries:[]},p=c.entries||c.rows||(Array.isArray(c)?c:[]),s=a(),m=s.find(u=>String(u.id)===String(i)),b=p.reduce((u,v)=>u+Number(v.debit_amount??v.debit??0),0),r=p.reduce((u,v)=>u+Number(v.credit_amount??v.credit??0),0),f=c.closing_balance??(p.length?p[p.length-1].balance:0);e.innerHTML=`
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
          ${s.length?s.map(u=>`<option value="${u.id}" ${String(u.id)===String(i)?"selected":""}>${o(u.name)}</option>`).join(""):`<option value="">No ${n}s found</option>`}
        </select>

        ${p.length?`
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${I(b)}</strong>
              <strong>${I(r)}</strong>
              <strong style="color:#f5c518">${I(f||0)}</strong>
            </div>
          </section>`:""}

        ${p.length?p.map(u=>{const v=Number(u.debit_amount??u.debit??0),w=Number(u.credit_amount??u.credit??0),P=u.transaction_type||u.particulars||u.description||u.type||"Entry",N=u.entry_date||u.date,k=u.voucher_no||u.ref||"";return`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(P)}</div><div class="text-xs muted">${j(N)} ${k?`· ${o(k)}`:""}</div></div>
              <div style="text-align:right">
                ${v?`<div class="text-xs" style="color:#16a34a">Dr ${I(v)}</div>`:""}
                ${w?`<div class="text-xs" style="color:#dc2626">Cr ${I(w)}</div>`:""}
                ${u.balance!==void 0?`<div class="fw-700 text-xs">Bal ${I(u.balance)}</div>`:""}
              </div>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>'}
      </div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-pt]").forEach(u=>{u.onclick=()=>{var v;n=u.dataset.pt,i=((v=a()[0])==null?void 0:v.id)||"",l()}}),document.getElementById("ledPartySel").onchange=u=>{i=u.target.value,l()};const y=document.getElementById("ledPrintBtn");y&&(y.onclick=()=>{var v;const u={number:`LEDGER-${i}`,invoice_date:Q(),customer_name:(m==null?void 0:m.name)||"Party Ledger",taxable_total:f||0,grand_total:f||0,items:p.map(w=>({product_name:`${j(w.entry_date||w.date)} · ${w.transaction_type||w.particulars||"Entry"} (${w.voucher_no||w.ref||""})`,quantity:1,unit:"-",rate:Number(w.debit_amount??w.debit??0)||Number(w.credit_amount??w.credit??0),total:Number(w.balance??0)}))};bt(ot(u,(v=t.boot)==null?void 0:v.business,"Party Ledger Statement"),`Ledger-${(m==null?void 0:m.name)||""}`)})}l()}async function Ja(e,t){let n="customers",a="";async function i(){var c,p,s,m,b,r;const l=n==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:n==="suppliers"?((p=t.boot)==null?void 0:p.suppliers)||[]:((s=t.boot)==null?void 0:s.products)||[],d=l.filter(f=>!a||String((f.name||"")+(f.phone||"")+(f.gstin||"")+(f.hsn_sac||"")).toLowerCase().includes(a.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((m=t.boot)==null?void 0:m.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((b=t.boot)==null?void 0:b.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((r=t.boot)==null?void 0:r.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${o(a)}" placeholder="Search ${n}...">
        ${d.length?d.map(f=>`
          <div class="doc-card mas-row-card" data-id="${f.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(f.name)}</div><div class="text-xs muted">${o(f.gstin||f.hsn_sac||f.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${I(f.sale_price)}</strong><div class="text-xs muted">Stock ${Number(f.current_stock??0)}</div></div>`:`<span class="text-xs muted">${o(f.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=f=>{a=f.target.value,i()},e.querySelectorAll("[data-mtab]").forEach(f=>{f.onclick=()=>{n=f.dataset.mtab,a="",i()}}),e.querySelectorAll(".mas-row-card").forEach(f=>{f.onclick=()=>{const y=l.find(u=>String(u.id)===f.dataset.id);y&&ze(n,y,t,i)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return me(t,i);if(n==="products")return te(t,i);ze("suppliers",null,t,i)}}i()}function ze(e,t,n,a){if(e==="products"){F({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${o((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${ee.map(d=>`<option value="${d}" ${Number((t==null?void 0:t.gst_rate)??18)===d?"selected":""}>${d}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${fe.map(d=>`<option ${(t==null?void 0:t.primary_unit)===d?"selected":""}>${d}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${o((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const d=document.getElementById("masCanBtn");d&&(d.onclick=T);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await _(`/api/products/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),T(),B("Product deleted"),a()}),document.getElementById("masProdForm").onsubmit=async p=>{p.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));t?await _(`/api/products/${t.id}`,{method:"PUT",body:s}):await _("/api/products",{method:"POST",body:s}),await n.reloadBoot(),T(),B("Product saved"),a()}}});return}const i=e==="customers"?"/api/customers":"/api/suppliers",l=e==="customers"?"Customer":"Vendor";F({title:t?`Edit ${l}`:`Add New ${l}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${o((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${o((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${o((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${o((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Dt.map(d=>{var c,p;return`<option ${d===((t==null?void 0:t.state)||((p=(c=n.boot)==null?void 0:c.business)==null?void 0:p.state)||"Maharashtra")?"selected":""}>${o(d)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${o((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const d=document.getElementById("masCanBtn");d&&(d.onclick=T);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await _(`${i}/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),T(),B(`${l} deleted`),a()}),document.getElementById("masPartyForm").onsubmit=async p=>{p.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));t?await _(`${i}/${t.id}`,{method:"PUT",body:s}):await _(i,{method:"POST",body:s}),await n.reloadBoot(),T(),B(`${l} saved`),a()}}})}async function Ya(e,t){let n="sales";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const i=await _(`/api/reports/${n}`);let l=[];if(n==="gst"&&i&&!Array.isArray(i)&&(i.outward||i.inward)){const c=i.outward||{},p=i.inward||{},s=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),m=Number(p.cgst||0)+Number(p.sgst||0)+Number(p.igst||0)+Number(p.cess||0);l=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(p.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((s-m).toFixed(2))}]}else l=Array.isArray(i)?i:i.rows||[];const d=n==="gst"&&l.length?Number(l[l.length-1].amount||0):l.reduce((c,p)=>c+Number(p.grand_total??p.amount??p.balance??p.stock_value??p.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,p])=>`
            <button type="button" class="filter-chip ${n===c?"active":""}" data-rtype="${c}">${p}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${n.toUpperCase()} (${l.length} rows)</span><strong style="color:#f5c518">${I(d)}</strong></div>
        </section>
        ${l.length?l.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${o(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${I(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{n=c.dataset.rtype,a()}})}a()}async function Ka(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const a=await _("/api/banking"),i=a.accounts||[],l=a.transactions||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${i.length})</h2>
          ${i.map(d=>`
            <div class="list-row">
              <div><div class="fw-700">${o(d.account_name||d.bank_name)}</div><div class="text-xs muted">${o(d.account_type||"Bank")} ${d.ifsc?`· ${o(d.ifsc)}`:""}</div></div>
              <strong>${I(d.current_balance??d.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${l.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${l.slice(0,20).map(d=>`
            <div class="list-row">
              <div><div class="fw-700">${o(d.party_name||d.description||d.txn_type)}</div><div class="text-xs muted">${j(d.txn_date)} · ${o(d.txn_type)}</div></div>
              <strong style="color:${d.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${I(d.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{F({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async d=>{d.preventDefault(),await _("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),T(),B("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!i.length)return B("Add an account first");F({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${i.map(d=>`<option value="${d.id}">${o(d.account_name||d.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${Q()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async d=>{d.preventDefault(),await _("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),T(),B("Transaction saved"),n()}}})}}n()}async function Za(e,t){let n="coa";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[l,d,c,p]=await Promise.all([_("/api/chart-of-accounts").catch(()=>[]),_("/api/journal-entries").catch(()=>[]),_("/api/accounting-reports").catch(()=>[]),_("/api/reports/profit").catch(()=>[])]);i(Array.isArray(l)?l:l.rows||[],Array.isArray(d)?d:d.rows||[],Array.isArray(c)?c:[],Array.isArray(p)?p:[])}function i(l,d,c,p){const s=u=>l.filter(v=>String(v.account_type||v.type||"").toLowerCase()===u).reduce((v,w)=>v+Number(w.closing_balance??w.balance??0),0),m=s("asset"),b=s("liability")+s("equity"),r=s("income"),f=s("expense"),y=p.reduce((u,v)=>u+Number(v.profit||0),0)||r-f;e.innerHTML=`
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
        ${n==="coa"?l.length?l.slice(0,60).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${o(u.account_name||u.name)}</div><div class="text-xs muted">${o(u.account_group||u.type||"")} · ${o(u.account_type||"")}</div></div><strong>${I(u.closing_balance??u.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?d.length?d.slice(0,50).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${o(u.entry_name||u.journal_no||u.narration||"Journal")}</div><div class="text-xs muted">${o(u.journal_no||"")} · ${j(u.entry_date)}${u.debit_account_name?` · ${o(u.debit_account_name)} → ${o(u.credit_account_name||"")}`:""}</div></div><strong>${I(u.amount||u.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${I(m)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${I(b)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${I(r)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${I(f)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${y>=0?"#16a34a":"#dc2626"}">${I(y)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${c.length})</h2>
            ${c.length?c.map(u=>`
              <div class="list-row">
                <div><div class="fw-700">${o(u.report_name)}</div><div class="text-xs muted">${o(u.reference_no)} · ${o(u.date_range)}</div></div>
                <span class="chip chip-paid">${o(u.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(u=>{u.onclick=()=>{n=u.dataset.at,i(l,d,c,p)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?F({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async u=>{u.preventDefault(),await _("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),T(),B("Account added"),a()}}}):n==="journal"?F({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${l.map(u=>`<option value="${u.id}">${o(u.account_name||u.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${l.map(u=>`<option value="${u.id}">${o(u.account_name||u.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${Q()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async u=>{u.preventDefault(),await _("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),T(),B("Journal posted"),a()}}}):(await _("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${Q()})`,date_range:`${Q()} to ${Q()}`,data:{assets:m,liabilities:b,income:r,expense:f,profitNet:y}})}),B("Accounting snapshot saved"),a())}}a()}async function Xa(e,t){var c;const n=((c=t.boot)==null?void 0:c.business)||{};let a=await _("/api/digital-signature/profile").catch(()=>({})),i="intro";function l(){F({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${o(a.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${o(a.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(a.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${a.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${a.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${o(a.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async p=>{p.preventDefault();const s=Object.fromEntries(new FormData(p.target).entries());await _("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(s)}),a={...a,...s},T(),B("Digital Signature verified & saved"),i="intro",d()}}})}function d(){const p=a.signer_name||n.name||"Nest Books User",s=a.masked_id||"************ 1234",m=new Date().toString().replace(/\s*\(.*\)$/,"");if(i==="verify"){e.innerHTML=`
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
                    <div style="font-weight:800;font-size:9px">${o(n.name||"Demo")}</div>
                    <div style="color:#475569">${o(n.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;text-align:center;font-weight:800;padding:3px;border-bottom:1px solid #1e293b;font-size:8.5px">TAX INVOICE</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b;padding:4px 6px;gap:4px">
                    <div><div>Invoice Number : INV1</div><div>Invoice Date : 07-12-2026</div><div>State : ${o(n.state||"Andhra Pradesh")}</div></div>
                    <div><div>Date Of Supply : 07-12-2026</div><div>Reverse Charge : NO</div></div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b">
                    <div style="padding:4px 6px;border-right:1px solid #1e293b"><strong>Details of Receiver | Billed to:</strong><br>Name : Demo<br>State : ${o(n.state||"Andhra Pradesh")}</div>
                    <div style="padding:4px 6px"><strong>Details of Consignee | Shipped to:</strong><br>Name : Demo<br>State : ${o(n.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;font-weight:700;border-bottom:1px solid #1e293b;padding:3px 4px">
                    <span>Sr.</span><span>Name of Product</span><span>QTY</span><span>Unit</span><span>Rate</span><span style="text-align:right">Total</span>
                  </div>
                  <div style="display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;padding:4px;min-height:90px;border-bottom:1px solid #1e293b">
                    <span>1</span><span>Demo Product</span><span>1</span><span>PCS</span><span>0.00</span><span style="text-align:right">₹0.00</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1.2fr 1fr;padding:5px 6px">
                    <div><strong>Terms And Conditions</strong><br>1. Demo terms<br>2. Subject to jurisdiction</div>
                    <div style="text-align:right"><strong>Total : ₹0.00</strong><div style="margin-top:14px">For, ${o(n.name||"Nest Books")}</div><div style="margin-top:10px;color:#475569">Authorised Signatory</div></div>
                  </div>
                </div>
                <div style="text-align:center;font-size:6px;color:#475569;margin-top:4px">Document Made From <strong>Nest Books</strong></div>
              </div>
            </div>
          </div>

          <div class="ref-sticky-footer">
            <button type="button" class="btn btn-primary" id="dsPerformBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Perform Digital Signature</button>
          </div>
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{i="intro",d()},document.getElementById("dsVerHelpBtn").onclick=()=>{F({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=l;return}e.innerHTML=`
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
                  <div>Name : ${o(p)}</div>
                  <div>Aadhaar No : ${o(s)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${o(a.signer_name?m:"Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[["Enhanced Security","They protect documents from unauthorized alterations."],["Fraud Prevention","Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],["Legal Validity","Digital signatures hold legal validity and are widely accepted."]].map(([b,r])=>`
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${b}</div>
                    <div style="font-size:13.5px;color:#64748b;margin-top:3px;line-height:1.45">${r}</div>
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
      </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{i="verify",d()}}d()}async function ti(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const i=(await _("/api/staff")).rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(d=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(d.name)}</div><div class="text-xs muted">${o(d.mobile)} ${d.email?`· ${o(d.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${o(d.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${d.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${d.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const l=(d=null)=>{F({title:d?`Edit ${d.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${o((d==null?void 0:d.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${o((d==null?void 0:d.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${o((d==null?void 0:d.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((d==null?void 0:d.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${d?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const p=Object.fromEntries(new FormData(c.target).entries());p.password||delete p.password,d?await _(`/api/staff/${d.id}`,{method:"PUT",body:JSON.stringify(p)}):await _("/api/staff",{method:"POST",body:JSON.stringify(p)}),T(),B("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>l(null),e.querySelectorAll(".stf-edit-btn").forEach(d=>{d.onclick=()=>{const c=i.find(p=>String(p.id)===d.dataset.id);c&&l(c)}}),e.querySelectorAll(".stf-del-btn").forEach(d=>{d.onclick=async()=>{await _(`/api/staff/${d.dataset.id}`,{method:"DELETE"}),B("Staff removed"),n()}})}n()}async function ei(e,t){let n="records";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[l,d,c]=await Promise.all([_("/api/gst-filing/session").catch(()=>null),_("/api/gst-filing/records").catch(()=>[]),_("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);i(l,Array.isArray(d)?d:[],c)}function i(l,d,c){var s,m,b,r,f,y;const p=c.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${l!=null&&l.gstin?`GSTIN ${o(l.gstin)} · User: ${o(l.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${l!=null&&l.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${d.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${p.length})</button>
        </div>
        ${n==="records"?d.length?d.map(u=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(u.supplier_name||u.supplier_gstin)}</div><div class="text-xs muted">${o(u.return_type)} · ${o(u.invoice_number)} · ${j(u.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${I(u.taxable_amount??u.taxable_value??0)}</strong><div class="text-xs muted">Tax ${I(u.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${u.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((s=c.summary)==null?void 0:s.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((m=c.summary)==null?void 0:m.mismatch)??((b=c.summary)==null?void 0:b.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((r=c.summary)==null?void 0:r.missing)??(((f=c.summary)==null?void 0:f.missing_in_books)??0)+(((y=c.summary)==null?void 0:y.missing_in_portal)??0)}</strong></div>
          </section>
          ${p.slice(0,40).map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${o(u.supplier_name||u.supplier_gstin||"-")}</div><div class="text-xs muted">${o(u.invoice_number)} · Portal ${I(u.portal_tax||0)} vs Books ${I(u.books_tax||0)}</div></div>
                <span class="${mt(u.status==="Matched"?"Paid":"Cancelled")}">${o(u.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(u=>{u.onclick=()=>{n=u.dataset.gt,i(l,d,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var u,v;F({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${o((l==null?void 0:l.gstin)||((v=(u=t.boot)==null?void 0:u.business)==null?void 0:v.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${o((l==null?void 0:l.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async w=>{w.preventDefault(),await _("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(w.target).entries()),connected:!0})}),T(),B("GST session saved"),a()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{F({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${Q().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${Q()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async u=>{u.preventDefault(),await _("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),T(),B("Record added"),a()}}})},e.querySelectorAll(".gst-del-rec").forEach(u=>{u.onclick=async()=>{await _(`/api/gst-filing/records/${u.dataset.id}`,{method:"DELETE"}),B("Removed"),a()}})}a()}async function ni(e,t){const n=await _("/api/tax-settings");e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="taxBackBtn">←</button><h1>Tax &amp; Auto-Sync Settings</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <form id="mobTaxForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${o(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${o(n.pan||"")}"></div>
          <div class="list-row"><span>Tax-Inclusive Pricing Default</span><label class="switch"><input type="checkbox" name="tax_inclusive_default" ${Number(n.tax_inclusive_default)?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Invoice Auto-Sync Enabled</span><label class="switch"><input type="checkbox" name="invoice_autosync" ${Number(n.invoice_autosync)?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:10px"><label>Default Invoice Terms</label><textarea class="textarea" name="terms_conditions">${o(n.terms_conditions||"")}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Tax Settings</button>
        </form>
      </section>
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async a=>{a.preventDefault();const i=a.target;await _("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:i.gstin.value.trim(),pan:i.pan.value.trim(),tax_inclusive_default:i.tax_inclusive_default.checked?1:0,invoice_autosync:i.invoice_autosync.checked?1:0,terms_conditions:i.terms_conditions.value})}),B("Tax settings synced"),await t.reloadBoot()}}async function ai(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const a=await _("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${a.length})</h1></div>
        ${a.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${a.length?a.map(l=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(l.doc_type)} · ${o(l.doc_number)}</div><div class="text-xs muted">${o(l.party_name||"-")} · Deleted ${j(l.deleted_date)}</div></div>
              <strong>${I(l.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${l.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${l.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const i=document.getElementById("resAllBtn");i&&(i.onclick=async()=>{await _("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:a.map(l=>l.id)})}),B("All documents restored"),await t.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(l=>{l.onclick=async()=>{await _(`/api/deleted-documents/${l.dataset.id}/restore`,{method:"POST",body:"{}"}),B("Document restored & synced"),await t.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(l=>{l.onclick=async()=>{await _(`/api/deleted-documents/${l.dataset.id}`,{method:"DELETE"}),B("Removed permanently"),n()}})}n()}const nn=document.getElementById("app"),se={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Pt=new Map;let Nt=null,Oe=0;function ii(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],n=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():t.remove(),!0}const L={boot:null,activeTab:"home",screen:"home",params:{},history:[]},U={get boot(){return L.boot},getScreenState(e,t={}){return Pt.has(e)||Pt.set(e,{...t}),Pt.get(e)},setScreenState(e,t={}){const n=Pt.get(e)||{};Pt.set(e,{...n,...t})},navigate(e,t={}){if(!(L.screen===e&&JSON.stringify(L.params||{})===JSON.stringify(t||{}))){const a=window.scrollY||document.documentElement.scrollTop||0;L.history.push({tab:L.activeTab,screen:L.screen,params:L.params,scrollY:a}),L.history.length>50&&L.history.shift()}["home","pay","settings"].includes(e)&&(L.activeTab=e),L.screen=e,L.params=t,se[L.activeTab]={screen:e,params:t},Nt=0,ut()},switchTab(e){if(e==="contact"){ge(U);return}const t=se[e]||{screen:e,params:{}};if(e!==L.activeTab||t.screen!==L.screen){const n=window.scrollY||document.documentElement.scrollTop||0;L.history.push({tab:L.activeTab,screen:L.screen,params:L.params,scrollY:n}),L.history.length>50&&L.history.shift()}L.activeTab=e,L.screen=t.screen,L.params=t.params,Nt=0,ut()},back(e={}){if(it){ft();return}if(document.getElementById("nbSheetBackdrop")){T();return}if(ii())return;const t=L.history.pop();if(t){L.activeTab=t.tab,L.screen=t.screen,L.params=t.params||{},se[t.tab]={screen:t.screen,params:t.params||{}},Nt=Number(t.scrollY||0),ut();return}if(L.screen!=="home"){L.activeTab="home",L.screen="home",L.params={},Nt=0,ut();return}if(e.fromHardwareBack){const n=Date.now();n-Oe<2e3?oe.exitApp():(Oe=n,B("Press back again to exit"))}},rerender(){ut()},async reloadBoot(){L.boot=await _("/api/bootstrap")},openDrawer(){si()},async logout(){await _("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),W.token="",await at.clearToken(),L.boot=null,L.history=[],Pt.clear(),Gt()}};function Gt(){ft(),T(),Jn(nn,{onLoginSuccess:async()=>{await U.reloadBoot(),L.activeTab="home",L.screen="home",L.history=[],ut()}})}let it=null;function ft(){it&&(it.remove(),it=null)}function si(){var n,a;ft();const e=((n=L.boot)==null?void 0:n.business)||{},t=((a=L.boot)==null?void 0:a.current_user)||{};it=document.createElement("div"),it.className="drawer-backdrop",it.innerHTML=`
    <aside class="drawer-panel">
      <div style="padding:18px 16px;border-bottom:1px solid rgba(255,255,255,0.12)">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:40px;height:40px;border-radius:12px;background:#f5c518;color:#171022;display:grid;place-items:center;font-weight:900">NB</div>
          <div>
            <div style="font-weight:800;font-size:15px">Nest Books</div>
            <div class="text-xs" style="color:#f5c518">${o(e.name||"GST Invoice Manager")}</div>
          </div>
        </div>
        <div class="text-xs" style="color:#cbd5e1;margin-top:8px">${o(t.name||"")} (${o(t.role||"Owner")})</div>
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
    </aside>`,it.onclick=i=>{i.target===it&&ft()},document.body.appendChild(it),it.querySelectorAll("[data-dn]").forEach(i=>{i.onclick=()=>{ft(),U.navigate(i.dataset.dn)}}),it.querySelector("#drawerSwitchBiz").onclick=()=>{ft(),Yt(U)},it.querySelector("#drawerSupport").onclick=()=>{ft(),ge(U)},it.querySelector("#drawerLogout").onclick=()=>{ft(),U.logout()}}function Ht(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const Me={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function ut(){const e=L.screen==="invoice-create"||L.screen==="quotation-create"||L.screen==="receipt-create"||L.screen==="payment-made-create"||L.screen==="digital-signature"||L.screen==="einvoice-setup"||L.screen==="eway-setup"||L.screen==="autosync-sync"||L.screen==="autosync-integration";nn.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${W.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${L.activeTab==="home"?"active":""}" data-tab="home">${Ht(K.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${L.activeTab==="pay"?"active":""}" data-tab="pay">${Ht(K.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${L.activeTab==="settings"?"active":""}" data-tab="settings">${Ht(K.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Ht(K.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>U.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(d=>{d.onclick=()=>U.switchTab(d.dataset.tab)});const n=document.getElementById("screenContent"),a=L.screen,i=()=>a==="home"?Te(n,U):a==="all-modules"?ta(n,U):a==="dashboard"?ea(n,U):a==="pay"?na(n,U):a==="settings"?ia(n,U):a==="help-center"?ya(n,U):a==="invoice-create"?Pa(n,U,L.params):a==="invoices"?Fe(n,U,"all"):a==="retail"?Fe(n,U,"retail"):a==="quotations"?xa(n,U):a==="quotation-create"?Da(n,U,L.params):a==="einvoice-setup"?Yn(n,U):a==="eway-setup"?Kn(n,U):a==="autosync-sync"?Zn(n,U):a==="autosync-integration"?Xn(n,U):a==="payment-receipts"?qe(n,U,"customer","Payment Receipts"):a==="receipt-create"?Le(n,U):a==="payment-made-create"?Le(n,U,{partyType:"supplier"}):a==="payments-made"?qe(n,U,"supplier","Payment Made"):a==="sales-orders"?Sa(n,U):a==="purchases"?Ma(n,U):a==="purchase-orders"?Ua(n,U):a==="vendor-refund-vouchers"?Ga(n,U):a==="expenses"?Wa(n,U):a==="inventory"?Va(n,U):a==="ledgers"?Qa(n,U):a==="masters"?Ja(n,U):a==="reports"?Ya(n,U):a==="banking"?Ka(n,U):a==="accounting"?Za(n,U):a==="digital-signature"?Xa(n,U):a==="staff"?ti(n,U):a==="gst-filing"?ei(n,U):a==="tax-settings"?ni(n,U):a==="restore-deleted"?ai(n,U):Me[a]?ka(n,U,Me[a]):Te(n,U),l=Nt;Nt=null,Promise.resolve(i()).then(()=>{l!==null&&(window.scrollTo(0,l),setTimeout(()=>window.scrollTo(0,l),120))}).catch(d=>{if(B((d==null?void 0:d.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${o((d==null?void 0:d.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${o(W.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const c=document.getElementById("errBackBtn"),p=document.getElementById("errBack2Btn"),s=document.getElementById("errRetryBtn");c&&(c.onclick=()=>U.back()),p&&(p.onclick=()=>U.back()),s&&(s.onclick=()=>ut())})}async function oi(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function li(){await oi(),await xn(),/^http:\/\/192\.168\.1\.16:4173$/i.test(W.serverUrl||"")&&(W.serverUrl="https://nstbooks.flybirdmedia.online",await at.setServerUrl(W.serverUrl)),W.onUnauthorized=()=>{B("Session expired — sign in again"),Gt()},W.onNetworkChange=()=>{L.boot&&ut()};try{await Ee.setStyle({style:le.Light}),await Ee.setBackgroundColor({color:"#F5C518"})}catch{}try{oe.addListener("appStateChange",async({isActive:e})=>{if(e&&W.token&&L.boot)try{L.boot=await _("/api/bootstrap",{timeoutMs:8e3}),ut()}catch{}}),oe.addListener("backButton",()=>{U.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{Se.hide().catch(()=>{})},350),W.token)try{L.boot=await _("/api/bootstrap",{timeoutMs:8e3}),ut()}catch(e){B((e==null?void 0:e.message)||"Please sign in"),Gt()}else Gt();try{await Se.hide()}catch{}}li();export{Ne as E,be as W,yt as _,fn as b};
